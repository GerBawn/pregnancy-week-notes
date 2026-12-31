package io.github.gerbawn.pregnancyweeknotes

import android.content.Context
import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.content.pm.Signature
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import androidx.core.content.FileProvider
import org.json.JSONObject
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

/**
 * Checks GitHub Releases for a newer version, downloads the debug APK into the app cache,
 * verifies package name and signing certificate, then opens the system install screen.
 * The user always confirms installation in the system UI.
 */
class UpdateManager(private val context: Context, private val onChanged: () -> Unit) {
    companion object {
        const val LATEST_URL = "https://api.github.com/repos/GerBawn/pregnancy-week-notes/releases/latest"
        const val EXPECTED_PACKAGE = "io.github.gerbawn.pregnancyweeknotes"
        private const val MAX_APK_BYTES = 200L * 1024 * 1024
        private val ALLOWED_HOSTS = listOf("api.github.com", "github.com", "githubusercontent.com")
    }

    private val main = Handler(Looper.getMainLooper())
    private val lock = Any()

    // idle | checking | latest | available | checkFailed | downloading | verifying |
    // needInstallPermission | installerOpened | error
    @Volatile private var status = "idle"
    @Volatile private var latestVersion = ""
    @Volatile private var message = ""
    @Volatile private var progress = -1
    private var apkUrl: String? = null
    private var apkName: String? = null
    private var verifiedFile: File? = null
    private var busy = false

    private val updateDir: File get() = File(context.cacheDir, "updates")

    fun currentVersionName(): String = try {
        context.packageManager.getPackageInfo(context.packageName, 0).versionName ?: ""
    } catch (_: Exception) {
        ""
    }

    private fun currentVersionCode(): Long = try {
        val info = context.packageManager.getPackageInfo(context.packageName, 0)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) info.longVersionCode else @Suppress("DEPRECATION") info.versionCode.toLong()
    } catch (_: Exception) {
        -1L
    }

    fun stateJson(): String = JSONObject()
        .put("status", status)
        .put("currentVersion", currentVersionName())
        .put("latestVersion", latestVersion)
        .put("message", message)
        .put("progress", progress)
        .toString()

    private fun set(newStatus: String, newMessage: String = "", newProgress: Int = -1) {
        status = newStatus
        message = newMessage
        progress = newProgress
        main.post { onChanged() }
    }

    private fun startWork(block: () -> Unit): Boolean {
        synchronized(lock) {
            if (busy) return false
            busy = true
        }
        Thread {
            try {
                block()
            } catch (e: Exception) {
                set("error", "更新失败，请稍后再试。")
            } finally {
                synchronized(lock) { busy = false }
            }
        }.start()
        return true
    }

    /** Queries the latest release. Network failures are silent: status becomes checkFailed and nothing pops up. */
    fun check() {
        if (status == "downloading" || status == "verifying") return
        startWork {
            set("checking")
            try {
                val body = httpGetText(LATEST_URL)
                val json = JSONObject(body)
                if (json.optBoolean("draft", false) || json.optBoolean("prerelease", false)) {
                    set("latest")
                    return@startWork
                }
                val tag = json.optString("tag_name", "")
                val version = UpdateVersions.display(tag)
                latestVersion = version
                if (!UpdateVersions.isNewer(tag, currentVersionName())) {
                    apkUrl = null
                    set("latest")
                    return@startWork
                }
                val assets = json.optJSONArray("assets")
                var foundUrl: String? = null
                var foundName: String? = null
                val expected = "pregnancy-week-notes-$version.apk"
                val legacy = "pregnancy-week-notes-$version-debug.apk"
                if (assets != null) {
                    for (i in 0 until assets.length()) {
                        val a = assets.getJSONObject(i)
                        val name = a.optString("name", "")
                        if (name == expected) {
                            foundUrl = a.optString("browser_download_url", "")
                            foundName = name
                            break
                        }
                    }
                    if (foundUrl == null) {
                        for (i in 0 until assets.length()) {
                            val a = assets.getJSONObject(i)
                            val name = a.optString("name", "")
                            if (name == legacy) {
                                foundUrl = a.optString("browser_download_url", "")
                                foundName = name
                                break
                            }
                        }
                    }
                    if (foundUrl == null) {
                        for (i in 0 until assets.length()) {
                            val a = assets.getJSONObject(i)
                            val name = a.optString("name", "")
                            if (name.startsWith("pregnancy-week-notes-") && name.endsWith(".apk")) {
                                foundUrl = a.optString("browser_download_url", "")
                                foundName = name
                                break
                            }
                        }
                    }
                }
                if (foundUrl.isNullOrEmpty() || !isAllowedUrl(foundUrl)) {
                    apkUrl = null
                    set("error", "新版本 " + version + " 没有可下载的安装包。")
                    return@startWork
                }
                apkUrl = foundUrl
                apkName = foundName
                verifiedFile = null
                set("available")
            } catch (_: Exception) {
                // Offline, timeout, rate limit: do not disturb normal use.
                if (status == "checking") set("checkFailed")
            }
        }
    }

    /** Downloads, verifies, then opens the system installer. Called only when the user taps 下载并安装. */
    fun downloadAndInstall() {
        if (status == "needInstallPermission" && verifiedFile?.exists() == true) {
            main.post { openInstallerOrAskPermission(verifiedFile!!) }
            return
        }
        val url = apkUrl ?: return
        if (status != "available" && status != "error" && status != "installerOpened") return
        startWork {
            val dir = updateDir
            dir.mkdirs()
            dir.listFiles()?.forEach { it.delete() }
            val part = File(dir, "update.apk.part")
            val target = File(dir, apkName ?: "update.apk")
            try {
                set("downloading", "", 0)
                download(url, part)
            } catch (_: Exception) {
                part.delete()
                set("error", "下载失败，请检查网络后重试。")
                return@startWork
            }
            if (!part.renameTo(target)) {
                part.delete()
                set("error", "下载失败，请稍后再试。")
                return@startWork
            }
            set("verifying")
            val problem = verify(target)
            if (problem != null) {
                target.delete()
                set("error", problem)
                return@startWork
            }
            verifiedFile = target
            main.post { openInstallerOrAskPermission(target) }
        }
    }

    private fun openInstallerOrAskPermission(file: File) {
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !context.packageManager.canRequestPackageInstalls()) {
                set("needInstallPermission", "需要先允许「孕周手记」安装应用，允许后返回再点一次。")
                val intent = Intent(
                    Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + context.packageName)
                ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                context.startActivity(intent)
                return
            }
            val uri = FileProvider.getUriForFile(context, context.packageName + ".fileprovider", file)
            val intent = Intent(Intent.ACTION_VIEW)
                .setDataAndType(uri, "application/vnd.android.package-archive")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            context.startActivity(intent)
            set("installerOpened", "已打开系统安装界面，请在系统界面中确认安装。")
        } catch (_: Exception) {
            set("error", "无法打开系统安装界面。")
        }
    }

    /** Returns null when the APK is acceptable, otherwise a Chinese explanation. */
    fun verify(file: File): String? {
        val pm = context.packageManager
        @Suppress("DEPRECATION")
        val sigFlag = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P)
            PackageManager.GET_SIGNING_CERTIFICATES else PackageManager.GET_SIGNATURES
        val archive = pm.getPackageArchiveInfo(file.absolutePath, sigFlag)
            ?: return "安装包无法识别，已停止安装。"
        if (archive.packageName != EXPECTED_PACKAGE) {
            return "安装包不是「孕周手记」，已停止安装。"
        }
        val installed = try {
            pm.getPackageInfo(context.packageName, sigFlag)
        } catch (_: Exception) {
            return "无法读取当前应用的签名，已停止安装。"
        }
        val archiveCerts = certDigests(archive)
        val installedCerts = certDigests(installed)
        if (archiveCerts.isEmpty() || installedCerts.isEmpty() || archiveCerts != installedCerts) {
            return "安装包签名与当前应用不一致，已停止安装。"
        }
        val archiveCode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) archive.longVersionCode
        else @Suppress("DEPRECATION") archive.versionCode.toLong()
        val installedCode = currentVersionCode()
        if (installedCode >= 0 && archiveCode < installedCode) {
            return "安装包的内部版本低于当前版本，已停止安装。"
        }
        return null
    }

    private fun certDigests(info: PackageInfo): Set<String> {
        val sigs: Array<Signature>? = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            info.signingInfo?.apkContentsSigners
        } else {
            @Suppress("DEPRECATION")
            info.signatures
        }
        if (sigs == null) return emptySet()
        val md = MessageDigest.getInstance("SHA-256")
        return sigs.map { md.digest(it.toByteArray()).joinToString("") { b -> "%02x".format(b) } }.toSet()
    }

    private fun isAllowedUrl(url: String): Boolean = try {
        val u = URL(url)
        u.protocol == "https" && ALLOWED_HOSTS.any { u.host == it || u.host.endsWith(".$it") }
    } catch (_: Exception) {
        false
    }

    private fun open(url: String): HttpURLConnection {
        var current = url
        repeat(6) {
            if (!isAllowedUrl(current)) throw IOException("blocked url")
            val conn = URL(current).openConnection() as HttpURLConnection
            conn.instanceFollowRedirects = false
            conn.connectTimeout = 15000
            conn.readTimeout = 30000
            conn.setRequestProperty("User-Agent", "pregnancy-week-notes-android")
            conn.setRequestProperty("Accept", "application/vnd.github+json, application/octet-stream, */*")
            val code = conn.responseCode
            if (code in 300..399) {
                val next = conn.getHeaderField("Location")
                conn.disconnect()
                if (next == null) throw IOException("redirect without location")
                current = URL(URL(current), next).toString()
            } else {
                if (code != 200) {
                    conn.disconnect()
                    throw IOException("http " + code)
                }
                return conn
            }
        }
        throw IOException("too many redirects")
    }

    private fun httpGetText(url: String): String {
        val conn = open(url)
        try {
            return conn.inputStream.bufferedReader().use { it.readText() }
        } finally {
            conn.disconnect()
        }
    }

    private fun download(url: String, dest: File) {
        val conn = open(url)
        try {
            val total = conn.contentLengthLong
            if (total > MAX_APK_BYTES) throw IOException("too large")
            var read = 0L
            var lastPct = -1
            conn.inputStream.use { input ->
                dest.outputStream().use { out ->
                    val buf = ByteArray(64 * 1024)
                    while (true) {
                        val n = input.read(buf)
                        if (n < 0) break
                        out.write(buf, 0, n)
                        read += n
                        if (read > MAX_APK_BYTES) throw IOException("too large")
                        if (total > 0) {
                            val pct = ((read * 100) / total).toInt()
                            if (pct != lastPct && pct % 2 == 0) {
                                lastPct = pct
                                progress = pct
                                main.post { onChanged() }
                            }
                        }
                    }
                }
            }
            if (read < 1024) throw IOException("empty download")
            if (total > 0 && read != total) throw IOException("incomplete download")
        } finally {
            conn.disconnect()
        }
    }
}
