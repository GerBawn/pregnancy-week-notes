package io.github.gerbawn.pregnancyweeknotes

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build

data class ReminderItem(
    val id: Int,
    val title: String,
    val body: String,
    val atMillis: Long,
    val type: String
)

object ReminderScheduler {
    const val CHANNEL_ID = "pregnancy_reminders"
    private const val PREFS = "pregnancy_reminders_prefs"
    private const val KEY_JSON = "items_json"

    fun scheduleAll(context: Context, items: List<ReminderItem>) {
        val am = context.getSystemService(Context.ALARM_SERVICE) as AlarmManager
        // Cancel previous ids in our ranges
        for (id in 1000 until 1030) cancelOne(context, am, id)
        for (id in 2000 until 2100) cancelOne(context, am, id)

        val now = System.currentTimeMillis()
        val kept = items.filter { it.atMillis > now + 5_000 }
        for (item in kept) {
            val intent = Intent(context, ReminderReceiver::class.java).apply {
                action = "io.github.gerbawn.pregnancyweeknotes.REMIND"
                putExtra("id", item.id)
                putExtra("title", item.title)
                putExtra("body", item.body)
                putExtra("type", item.type)
            }
            val pi = PendingIntent.getBroadcast(
                context,
                item.id,
                intent,
                PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
            )
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, item.atMillis, pi)
                } else {
                    am.setExact(AlarmManager.RTC_WAKEUP, item.atMillis, pi)
                }
            } catch (_: SecurityException) {
                am.setAndAllowWhileIdleCompat(item.atMillis, pi)
            }
        }
        // Persist for boot reschedule
        val json = org.json.JSONArray()
        for (item in kept) {
            val o = org.json.JSONObject()
            o.put("id", item.id)
            o.put("title", item.title)
            o.put("body", item.body)
            o.put("at", item.atMillis)
            o.put("type", item.type)
            json.put(o)
        }
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .edit().putString(KEY_JSON, json.toString()).apply()
    }

    fun rescheduleFromPrefs(context: Context) {
        val raw = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
            .getString(KEY_JSON, null) ?: return
        try {
            val arr = org.json.JSONArray(raw)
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
            scheduleAll(context, items)
        } catch (_: Exception) {
        }
    }

    private fun cancelOne(context: Context, am: AlarmManager, id: Int) {
        val intent = Intent(context, ReminderReceiver::class.java).apply {
            action = "io.github.gerbawn.pregnancyweeknotes.REMIND"
        }
        val pi = PendingIntent.getBroadcast(
            context,
            id,
            intent,
            PendingIntent.FLAG_NO_CREATE or PendingIntent.FLAG_IMMUTABLE
        )
        if (pi != null) {
            am.cancel(pi)
            pi.cancel()
        }
    }

    private fun AlarmManager.setAndAllowWhileIdleCompat(at: Long, pi: PendingIntent) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
        } else {
            set(AlarmManager.RTC_WAKEUP, at, pi)
        }
    }
}
