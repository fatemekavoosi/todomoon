package com.luna.todomoon;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;

/**
 * Turns the saved tasks into system alarms so reminders arrive even when the app is closed.
 * Re-run whenever the page saves, after a reboot, and once a day (the REFRESH alarm), always covering the next 7 days.
 */
final class Reminders {
    private Reminders() {}

    static final String REMIND = "com.luna.todomoon.REMIND";
    static final String SNOOZE = "com.luna.todomoon.SNOOZE";
    static final String MORNING = "com.luna.todomoon.MORNING";
    static final String REFRESH = "com.luna.todomoon.REFRESH";
    private static final int CODE_MORNING = 900001, CODE_REFRESH = 900002;

    static synchronized void scheduleAll(Context c) {
        cancelAll(c);
        JSONObject st = Store.state(c), set = Store.settings(st);
        JSONObject notif = set.optJSONObject("notif");
        if (notif == null) notif = new JSONObject();
        boolean remindOn = set.optBoolean("remind", true) && notif.optBoolean("tasks", true);
        int lead = set.optInt("lead", 0);
        long now = System.currentTimeMillis();
        List<String> codes = new ArrayList<>();

        JSONArray tasks = st.optJSONArray("tasks");
        if (remindOn && tasks != null) {
            for (int day = 0; day < 7; day++) {
                Calendar d = Calendar.getInstance();
                d.add(Calendar.DAY_OF_MONTH, day);
                for (int i = 0; i < tasks.length(); i++) {
                    JSONObject t = tasks.optJSONObject(i);
                    if (t == null) continue;
                    String time = t.optString("time", "");
                    if (time.isEmpty() || t.isNull("time") || !t.optBoolean("remind", true)) continue;
                    if (!Store.dueOn(t, d) || Store.doneOn(t, d)) continue;
                    long at = at(d, time) - lead * 60_000L;
                    if (at <= now) continue;
                    int code = (t.optString("id") + Store.dayKey(d)).hashCode() & 0x7fffffff;
                    Intent in = new Intent(c, ReminderReceiver.class).setAction(REMIND)
                            .putExtra("text", t.optString("text"))
                            .putExtra("time", time)
                            .putExtra("code", code);
                    set(c, at, pending(c, code, in));
                    codes.add(String.valueOf(code));
                }
            }
        }

        // morning summary
        if (notif.optBoolean("morning", false)) {
            Calendar d = Calendar.getInstance();
            long at = at(d, notif.optString("morningAt", "08:00"));
            if (at <= now) { d.add(Calendar.DAY_OF_MONTH, 1); at = at(d, notif.optString("morningAt", "08:00")); }
            set(c, at, pending(c, CODE_MORNING, new Intent(c, ReminderReceiver.class).setAction(MORNING)));
        }

        // daily refresh just after midnight: new day's alarms, step baseline, widget
        Calendar r = Calendar.getInstance();
        r.add(Calendar.DAY_OF_MONTH, 1);
        set(c, at(r, "00:05"), pending(c, CODE_REFRESH, new Intent(c, ReminderReceiver.class).setAction(REFRESH)));

        Store.prefs(c).edit().putString("alarmCodes", String.join(",", codes)).apply();
    }

    /** Snooze one reminder for the chosen number of minutes. */
    static void snooze(Context c, String text, String time, int minutes) {
        int code = (text + time + "snooze").hashCode() & 0x7fffffff;
        Intent in = new Intent(c, ReminderReceiver.class).setAction(REMIND)
                .putExtra("text", text).putExtra("time", time).putExtra("code", code);
        set(c, System.currentTimeMillis() + minutes * 60_000L, pending(c, code, in));
    }

    private static void cancelAll(Context c) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        String saved = Store.prefs(c).getString("alarmCodes", "");
        if (!saved.isEmpty()) for (String s : saved.split(",")) {
            try {
                int code = Integer.parseInt(s);
                PendingIntent pi = PendingIntent.getBroadcast(c, code, new Intent(c, ReminderReceiver.class).setAction(REMIND),
                        PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
                if (pi != null) { am.cancel(pi); pi.cancel(); }
            } catch (NumberFormatException ignored) { }
        }
        PendingIntent m = PendingIntent.getBroadcast(c, CODE_MORNING, new Intent(c, ReminderReceiver.class).setAction(MORNING),
                PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
        if (m != null) { am.cancel(m); m.cancel(); }
    }

    private static PendingIntent pending(Context c, int code, Intent in) {
        return PendingIntent.getBroadcast(c, code, in, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    private static void set(Context c, long at, PendingIntent pi) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (Build.VERSION.SDK_INT >= 31 && !am.canScheduleExactAlarms()) am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
        else am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi);
    }

    private static long at(Calendar day, String hhmm) {
        Calendar c = (Calendar) day.clone();
        String[] p = hhmm.split(":");
        c.set(Calendar.HOUR_OF_DAY, Integer.parseInt(p[0].trim()));
        c.set(Calendar.MINUTE, p.length > 1 ? Integer.parseInt(p[1].trim()) : 0);
        c.set(Calendar.SECOND, 0);
        c.set(Calendar.MILLISECOND, 0);
        return c.getTimeInMillis();
    }
}
