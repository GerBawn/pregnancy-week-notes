package io.github.gerbawn.pregnancyweeknotes

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.os.Build
import android.webkit.JavascriptInterface
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import org.json.JSONArray

class AndroidBridge(private val context: Context) {
    @JavascriptInterface
    fun getNotificationPermission(): String {
        val activity = context as? MainActivity
        if (activity != null) return activity.notificationPermissionStatus()
        return if (NotificationManagerCompat.from(context).areNotificationsEnabled()) "granted" else "denied"
    }

    @JavascriptInterface
    fun openNotificationSettings() {
        val activity = context as? MainActivity ?: return
        activity.runOnUiThread { activity.enableNotificationsFromSettings() }
    }

    @JavascriptInterface
    fun requestNotificationPermission(): String {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) return "granted"
        val ok = ContextCompat.checkSelfPermission(
            context, Manifest.permission.POST_NOTIFICATIONS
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
            ReminderScheduler.scheduleAll(context.applicationContext, items)
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    @JavascriptInterface
    fun getAppVersion(): String {
        val activity = context as? MainActivity ?: return ""
        return activity.updates.currentVersionName()
    }

    @JavascriptInterface
    fun getUpdateState(): String {
        val activity = context as? MainActivity ?: return ""
        return activity.updates.stateJson()
    }

    @JavascriptInterface
    fun checkForUpdate() {
        val activity = context as? MainActivity ?: return
        activity.updates.check()
    }

    @JavascriptInterface
    fun downloadAndInstallUpdate() {
        val activity = context as? MainActivity ?: return
        activity.updates.downloadAndInstall()
    }

    @JavascriptInterface
    fun notifyNow(title: String, body: String) {
        val builder = NotificationCompat.Builder(context, ReminderScheduler.CHANNEL_ID)
            .setSmallIcon(R.drawable.ic_notification)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED
        ) {
            NotificationManagerCompat.from(context).notify((System.currentTimeMillis() % Int.MAX_VALUE).toInt(), builder.build())
        }
    }
}
