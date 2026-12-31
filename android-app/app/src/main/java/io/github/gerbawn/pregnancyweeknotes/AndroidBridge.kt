package io.github.gerbawn.pregnancyweeknotes

import android.util.Base64
import android.webkit.JavascriptInterface
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import org.json.JSONArray
import org.json.JSONObject
import java.io.BufferedReader
import java.io.File
import java.io.OutputStreamWriter
import java.net.HttpURLConnection
import java.net.URL
import java.nio.charset.StandardCharsets
import java.util.concurrent.Executors

class AndroidBridge(private val activity: MainActivity) {
    private val executor = Executors.newCachedThreadPool()

    @JavascriptInterface
    fun getNotificationPermission(): String {
        return activity.notificationPermissionStatus()
    }

    @JavascriptInterface
    fun openNotificationSettings() {
        activity.runOnUiThread { activity.enableNotificationsFromSettings() }
    }

    @JavascriptInterface
    fun requestNotificationPermission(): String {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return "granted"
        val ok = ContextCompat.checkSelfPermission(
            activity, Manifest.permission.POST_NOTIFICATIONS
        ) == PackageManager.PERMISSION_GRANTED
        return if (ok) "granted" else "denied"
    }

    @JavascriptInterface
    fun scheduleReminders(json: String) {
        try {
            val arr = JSONArray(json)
            val items = mutableListOf<ReminderItem>()
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                items.add(
                    ReminderItem(
                        id = o.getInt("id"),
                        title = o.getString("title"),
                        body = o.optString("body", ""),
                        atMillis = o.getLong("at"),
                        type = o.optString("type", "general")
                    )
                )
            }
            ReminderScheduler.scheduleAll(activity.applicationContext, items)
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    @JavascriptInterface
    fun getAppVersion(): String = activity.updates.currentVersionName()

    @JavascriptInterface
    fun getUpdateState(): String = activity.updates.stateJson()

    @JavascriptInterface
    fun checkForUpdate() {
        activity.updates.check()
    }

    @JavascriptInterface
    fun downloadAndInstallUpdate() {
        activity.updates.downloadAndInstall()
    }

    @JavascriptInterface
    fun notifyNow(title: String, body: String) {
        val builder = NotificationCompat.Builder(activity, ReminderScheduler.CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_notification)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            ContextCompat.checkSelfPermission(activity, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED
        ) {
            NotificationManagerCompat.from(activity)
                .notify((System.currentTimeMillis() % Int.MAX_VALUE).toInt(), builder.build())
        }
    }

    @JavascriptInterface
    fun httpRequest(
        requestId: String,
        method: String,
        url: String,
        headersJson: String,
        body: String,
        timeoutMs: Int
    ) {
        executor.execute {
            var conn: HttpURLConnection? = null
            try {
                val u = URL(url)
                conn = (u.openConnection() as HttpURLConnection).apply {
                    requestMethod = method.uppercase()
                    connectTimeout = timeoutMs.coerceIn(3000, 120000)
                    readTimeout = timeoutMs.coerceIn(3000, 120000)
                    doInput = true
                    instanceFollowRedirects = true
                }
                try {
                    val headers = JSONObject(headersJson.ifBlank { "{}" })
                    val keys = headers.keys()
                    while (keys.hasNext()) {
                        val k = keys.next()
                        conn.setRequestProperty(k, headers.getString(k))
                    }
                } catch (_: Exception) {
                }
                val upper = method.uppercase()
                if (upper != "GET" && upper != "HEAD" && body.isNotEmpty()) {
                    conn.doOutput = true
                    OutputStreamWriter(conn.outputStream, StandardCharsets.UTF_8).use { it.write(body) }
                }
                val code = conn.responseCode
                val stream = if (code in 200..299) conn.inputStream else conn.errorStream
                val text = stream?.bufferedReader(StandardCharsets.UTF_8)?.use(BufferedReader::readText) ?: ""
                activity.deliverHttpResult(requestId, true, code, text)
            } catch (e: Exception) {
                activity.deliverHttpResult(
                    requestId,
                    false,
                    0,
                    e.message ?: "网络请求失败"
                )
            } finally {
                conn?.disconnect()
            }
        }
    }

    @JavascriptInterface
    fun pickNoteImage(requestId: String, fromCamera: Boolean) {
        activity.runOnUiThread {
            activity.pickNoteImage(requestId, fromCamera)
        }
    }

    @JavascriptInterface
    fun deleteNoteImage(path: String): Boolean {
        return try {
            val file = resolveNoteImage(path) ?: return false
            if (file.exists()) file.delete() else true
        } catch (_: Exception) {
            false
        }
    }

    @JavascriptInterface
    fun readNoteImageDataUrl(path: String): String {
        return try {
            val file = resolveNoteImage(path) ?: return ""
            if (!file.exists() || file.length() > 3_500_000) return ""
            val bytes = file.readBytes()
            val mime = when (file.extension.lowercase()) {
                "png" -> "image/png"
                "webp" -> "image/webp"
                "gif" -> "image/gif"
                else -> "image/jpeg"
            }
            "data:$mime;base64," + Base64.encodeToString(bytes, Base64.NO_WRAP)
        } catch (_: Exception) {
            ""
        }
    }

    private fun resolveNoteImage(path: String): File? {
        val clean = path.trim().removePrefix("/").removePrefix("note-images/")
        if (clean.isEmpty() || clean.contains("..")) return null
        val dir = File(activity.filesDir, "note-images")
        val file = File(dir, clean)
        if (!file.canonicalPath.startsWith(dir.canonicalPath)) return null
        return file
    }
}
