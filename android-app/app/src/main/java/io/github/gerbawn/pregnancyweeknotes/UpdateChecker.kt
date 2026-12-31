package io.github.gerbawn.pregnancyweeknotes

import org.xml.sax.SAXParseException
import org.xml.sax.helpers.DefaultHandler
import java.io.ByteArrayInputStream
import java.io.ByteArrayOutputStream
import java.io.IOException
import java.net.ConnectException
import java.net.HttpURLConnection
import java.net.NoRouteToHostException
import java.net.SocketException
import java.net.SocketTimeoutException
import java.net.URI
import java.net.URL
import java.net.UnknownHostException
import javax.net.ssl.SSLException
import javax.xml.parsers.DocumentBuilderFactory

internal class UpdateCheckException(val reason: String) : IOException(reason)
internal data class UpdateAsset(val name: String, val url: String)
internal data class ApiUpdate(val tag: String, val assets: List<UpdateAsset>, val ignored: Boolean = false)
internal enum class CheckKind { LATEST, AVAILABLE, NO_APK, FAILED }
internal data class UpdateCheckResult(
    val kind: CheckKind,
    val version: String = "",
    val asset: UpdateAsset? = null,
    val message: String = ""
)
internal data class CheckHttpResponse(val code: Int, val location: String? = null, val body: String = "")

/** Update discovery without Android dependencies. Downloading and installing remain in UpdateManager. */
internal class UpdateChecker(
    private val parseApi: (String) -> ApiUpdate,
    private val request: (String, String) -> CheckHttpResponse = { url, method -> httpRequest(url, method) }
) {
    private val failures = mutableListOf<String>()

    fun check(currentVersion: String): UpdateCheckResult {
        failures.clear()
        try {
            val body = fetch(LATEST_URL).body
            val api = parseApi(body)
            if (api.ignored) return UpdateCheckResult(CheckKind.LATEST)
            if (UpdateVersions.parse(api.tag) == null) fail("返回的版本号无效")
            val version = UpdateVersions.display(api.tag)
            if (!UpdateVersions.isNewer(api.tag, currentVersion)) {
                return UpdateCheckResult(CheckKind.LATEST, version)
            }
            val asset = selectAsset(version, api.assets)
            if (asset != null) return UpdateCheckResult(CheckKind.AVAILABLE, version, asset)
            failures.add("GitHub 接口：新版本没有可用的安装包")
        } catch (e: Exception) {
            failures.add("GitHub 接口：" + describe(e))
        }

        var tag: String? = null
        try {
            tag = latestPageTag()
        } catch (e: Exception) {
            failures.add("Release 页面：" + describe(e))
        }
        if (tag == null) {
            try {
                tag = parseAtom(fetch(ATOM_URL).body)
            } catch (e: Exception) {
                failures.add("Release 订阅：" + describe(e))
            }
        }
        val found = tag ?: return failed()
        val version = UpdateVersions.display(found)
        if (!UpdateVersions.isNewer(found, currentVersion)) {
            return UpdateCheckResult(CheckKind.LATEST, version)
        }
        try {
            val assets = parseAssets(fetch("$REPO/releases/expanded_assets/$found").body, found)
            val asset = selectAsset(version, assets)
            return if (asset != null) UpdateCheckResult(CheckKind.AVAILABLE, version, asset)
            else UpdateCheckResult(CheckKind.NO_APK, version, message = "新版本 $version 没有可下载的安装包。")
        } catch (e: Exception) {
            failures.add("安装包列表：" + describe(e))
        }

        // The asset list may be unavailable; confirm that a conventional download URL exists.
        try {
            for (name in listOf("pregnancy-week-notes-$version.apk", "pregnancy-week-notes-$version-debug.apk")) {
                if (!STABLE.matches(found)) fail("返回的版本号无效")
                val url = "$REPO/releases/download/$found/$name"
                val response = safeRequest(url, "HEAD")
                if (response.code in 300..399) {
                    redirect(url, response)
                    return UpdateCheckResult(CheckKind.AVAILABLE, version, UpdateAsset(name, url))
                }
                if (response.code == 200) {
                    return UpdateCheckResult(CheckKind.AVAILABLE, version, UpdateAsset(name, url))
                }
                if (response.code != 404) httpError(response.code)
            }
            return UpdateCheckResult(CheckKind.NO_APK, version, message = "新版本 $version 没有可下载的安装包。")
        } catch (e: Exception) {
            failures.add("安装包地址：" + describe(e))
        }
        return failed(version)
    }

    private fun failed(version: String = "") = UpdateCheckResult(
        CheckKind.FAILED,
        version,
        message = "暂时无法检查更新：" + failures.joinToString("；") + "。请稍后再试。"
    )

    private data class Page(val url: String, val body: String)

    private fun safeRequest(url: String, method: String = "GET"): CheckHttpResponse {
        if (!isAllowedUrl(url)) fail("跳转到了不允许的地址")
        return request(url, method)
    }

    private fun redirect(current: String, response: CheckHttpResponse): String {
        val location = response.location
        if (location.isNullOrBlank()) fail("服务器跳转地址缺失")
        val next = try {
            URL(URL(current), location).toString()
        } catch (_: Exception) {
            fail("服务器跳转地址无效")
        }
        if (!isAllowedUrl(next)) fail("跳转到了不允许的地址")
        return next
    }

    private fun fetch(start: String): Page {
        var current = start
        repeat(6) {
            val response = safeRequest(current)
            if (response.code in 300..399) {
                current = redirect(current, response)
            } else {
                if (response.code != 200) httpError(response.code)
                return Page(current, response.body)
            }
        }
        fail("服务器跳转次数过多")
    }

    private fun latestPageTag(): String {
        var current = LATEST_PAGE
        repeat(6) {
            val response = safeRequest(current)
            if (response.code in 300..399) {
                current = redirect(current, response)
                tagFromUrl(current)?.let { return it }
            } else {
                if (response.code != 200) httpError(response.code)
                // Some responses return the release page directly instead of redirecting.
                for (m in Regex("""<include-fragment\b[^>]*>""", RegexOption.IGNORE_CASE).findAll(response.body)) {
                    val src = attribute(m.value, "src") ?: continue
                    val absolute = absoluteUrl(src) ?: continue
                    val prefix = "$REPO/releases/expanded_assets/"
                    if (absolute.startsWith(prefix)) {
                        val tag = absolute.removePrefix(prefix)
                        if (STABLE.matches(tag)) return tag
                    }
                }
                fail("返回内容无法解析")
            }
        }
        fail("服务器跳转次数过多")
    }

    companion object {
        const val LATEST_URL = "https://api.github.com/repos/GerBawn/pregnancy-week-notes/releases/latest"
        private const val REPO = "https://github.com/GerBawn/pregnancy-week-notes"
        const val LATEST_PAGE = "$REPO/releases/latest"
        const val ATOM_URL = "$REPO/releases.atom"
        private const val ATOM_NS = "http://www.w3.org/2005/Atom"
        private val ALLOWED_HOSTS = listOf("api.github.com", "github.com", "githubusercontent.com")
        private val STABLE = Regex("""[vV]?\d+(?:\.\d+){0,2}""")

        fun isAllowedUrl(url: String): Boolean = try {
            val u = URL(url)
            u.protocol == "https" && ALLOWED_HOSTS.any { u.host == it || u.host.endsWith(".$it") }
        } catch (_: Exception) {
            false
        }

        fun selectAsset(version: String, assets: List<UpdateAsset>): UpdateAsset? {
            val valid = assets.filter { isAllowedUrl(it.url) }
            return valid.firstOrNull { it.name == "pregnancy-week-notes-$version.apk" }
                ?: valid.firstOrNull { it.name == "pregnancy-week-notes-$version-debug.apk" }
                ?: valid.filter { it.name.startsWith("pregnancy-week-notes-") && it.name.endsWith(".apk") }
                    .sortedBy { if (it.name.endsWith("-debug.apk")) 1 else 0 }
                    .firstOrNull()
        }

        private fun fail(reason: String): Nothing = throw UpdateCheckException(reason)

        private fun httpError(code: Int): Nothing {
            val detail = when (code) {
                403, 429 -> "（访问受限或请求过于频繁）"
                404 -> "（未找到内容）"
                else -> ""
            }
            fail("服务器返回 HTTP $code$detail")
        }

        private fun absoluteUrl(value: String): String? = try {
            val decoded = value.replace("&amp;", "&").replace("&#x2f;", "/", ignoreCase = true)
            URL(URL("https://github.com/"), decoded).toString()
        } catch (_: Exception) {
            null
        }

        private fun repoPath(url: String): String? = try {
            val u = URI(url)
            if (u.scheme == "https" && u.host == "github.com" && u.userInfo == null &&
                u.port == -1 && u.rawQuery == null && u.rawFragment == null) {
                val prefix = "/GerBawn/pregnancy-week-notes/"
                val path = u.rawPath ?: ""
                if (path.startsWith(prefix)) path.removePrefix(prefix) else null
            } else null
        } catch (_: Exception) {
            null
        }

        private fun tagFromUrl(url: String): String? {
            val path = repoPath(url) ?: return null
            if (!path.startsWith("releases/tag/")) return null
            val tag = path.removePrefix("releases/tag/")
            return tag.takeIf { STABLE.matches(it) && UpdateVersions.parse(it) != null }
        }

        fun parseAtom(body: String): String {
            try {
                if (Regex("""<!\s*(DOCTYPE|ENTITY)""", RegexOption.IGNORE_CASE).containsMatchIn(body)) {
                    fail("返回内容无法解析")
                }
                val factory = DocumentBuilderFactory.newInstance()
                factory.isNamespaceAware = true
                val builder = factory.newDocumentBuilder()
                builder.setEntityResolver { _, _ -> throw org.xml.sax.SAXException("external entity") }
                builder.setErrorHandler(object : DefaultHandler() {
                    override fun error(e: SAXParseException) { throw e }
                    override fun fatalError(e: SAXParseException) { throw e }
                })
                val root = builder.parse(ByteArrayInputStream(body.toByteArray(Charsets.UTF_8))).documentElement
                if (root.localName != "feed" || root.namespaceURI != ATOM_NS) fail("返回内容无法解析")
                var best: String? = null
                var entry = root.firstChild
                while (entry != null) {
                    if (entry.localName == "entry" && entry.namespaceURI == ATOM_NS) {
                        var child = entry.firstChild
                        while (child != null) {
                            if (child is org.w3c.dom.Element && child.localName == "link" &&
                                child.namespaceURI == ATOM_NS &&
                                (child.getAttribute("rel").isEmpty() || child.getAttribute("rel") == "alternate")) {
                                val tag = tagFromUrl(child.getAttribute("href"))
                                if (tag != null) {
                                    val previous = best
                                    if (previous == null || UpdateVersions.isNewer(tag, previous)) best = tag
                                }
                            }
                            child = child.nextSibling
                        }
                    }
                    entry = entry.nextSibling
                }
                return best ?: fail("没有找到正式版本")
            } catch (e: UpdateCheckException) {
                throw e
            } catch (_: Exception) {
                fail("返回内容无法解析")
            }
        }

        private fun attribute(tag: String, name: String): String? {
            val attrs = Regex("""([^\s=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))""")
            for (m in attrs.findAll(tag)) {
                if (m.groupValues[1].equals(name, ignoreCase = true)) {
                    return m.groups[2]?.value ?: m.groups[3]?.value ?: m.groups[4]?.value
                }
            }
            return null
        }

        fun parseAssets(body: String, tag: String): List<UpdateAsset> {
            val assets = mutableListOf<UpdateAsset>()
            var recognized = false
            val prefix = "releases/download/$tag/"
            val clean = body.replace(Regex("""<!--[\s\S]*?-->"""), "")
            for (m in Regex("""<a\b[^>]*>""", RegexOption.IGNORE_CASE).findAll(clean)) {
                val href = attribute(m.value, "href") ?: continue
                val url = absoluteUrl(href) ?: continue
                val path = repoPath(url) ?: continue
                if (path.startsWith("archive/refs/tags/") || path.startsWith(prefix)) recognized = true
                if (!path.startsWith(prefix)) continue
                val name = path.removePrefix(prefix)
                if (Regex("""[A-Za-z0-9._+-]+\.apk""").matches(name)) {
                    assets.add(UpdateAsset(name, url))
                }
            }
            if (!recognized) fail("返回内容无法解析")
            return assets
        }

        fun describe(e: Throwable): String {
            var current: Throwable? = e
            val seen = java.util.Collections.newSetFromMap(java.util.IdentityHashMap<Throwable, Boolean>())
            while (current != null && seen.add(current)) {
                when (current) {
                    is UpdateCheckException -> return current.reason
                    is UnknownHostException -> return "无法解析域名，请检查网络"
                    is SocketTimeoutException -> return "连接或读取超时"
                    is SSLException -> return "安全连接失败"
                    is ConnectException, is NoRouteToHostException -> return "无法连接，请检查网络"
                }
                current = current.cause
            }
            return when (e) {
                is SocketException -> "无法连接，请检查网络"
                is IOException -> "网络连接失败或中断"
                else -> "返回内容无法解析或检测异常"
            }
        }

        private fun httpRequest(url: String, method: String): CheckHttpResponse {
            val conn = URL(url).openConnection() as HttpURLConnection
            try {
                conn.requestMethod = method
                conn.instanceFollowRedirects = false
                conn.connectTimeout = 12000
                conn.readTimeout = 15000
                conn.setRequestProperty("User-Agent", "pregnancy-week-notes-android")
                conn.setRequestProperty("Accept", if (url == LATEST_URL) "application/vnd.github+json" else "*/*")
                val code = conn.responseCode
                val location = conn.getHeaderField("Location")
                if (code != 200 || method == "HEAD") return CheckHttpResponse(code, location)
                val out = ByteArrayOutputStream()
                conn.inputStream.use { input ->
                    val buf = ByteArray(8192)
                    while (true) {
                        val n = input.read(buf)
                        if (n < 0) break
                        if (out.size() + n > 4 * 1024 * 1024) fail("返回内容过大")
                        out.write(buf, 0, n)
                    }
                }
                return CheckHttpResponse(code, location, String(out.toByteArray(), Charsets.UTF_8))
            } finally {
                conn.disconnect()
            }
        }
    }
}
