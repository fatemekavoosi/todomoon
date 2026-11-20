package com.luna.todomoon;

import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;

/** Shows reminders, handles Snooze, the morning summary, the daily refresh, and re-arms alarms after a reboot. */
public class ReminderReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent in) {
        String a = in.getAction() == null ? "" : in.getAction();
        JSONObject set = Store.settings(Store.state(c));
        JSONObject notif = set.optJSONObject("notif");
        boolean sound = notif == null || notif.optBoolean("sound", true);
        boolean fa = Store.fa(c);
        NotificationManager nm = c.getSystemService(NotificationManager.class);

        switch (a) {
            case Reminders.REMIND: {
                String text = in.getStringExtra("text"), time = in.getStringExtra("time");
                int code = in.getIntExtra("code", 1);
                Notification.Builder b = Notify.builder(c, sound)
                        .setContentTitle(text)
                        .setContentText((fa ? "یادآور کار · " : "Task reminder · ") + time)
                        .setCategory(Notification.CATEGORY_REMINDER);
                if (set.optBoolean("snooze", true)) {
                    int min = set.optInt("snoozeMin", 10);
                    Intent s = new Intent(c, ReminderReceiver.class).setAction(Reminders.SNOOZE)
                            .putExtra("text", text).putExtra("time", time).putExtra("code", code);
                    PendingIntent pi = PendingIntent.getBroadcast(c, code ^ 0x5a5a, s, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
                    b.addAction(new Notification.Action.Builder(null, fa ? toFa(min) + " دقیقه بعد" : "In " + min + " min", pi).build());
                }
                nm.notify(code, b.build());
                break;
            }
            case Reminders.SNOOZE: {
                nm.cancel(in.getIntExtra("code", 1));
                Reminders.snooze(c, in.getStringExtra("text"), in.getStringExtra("time"), set.optInt("snoozeMin", 10));
                break;
            }
            case Reminders.MORNING: {
                int n = tasksToday(c);
                nm.notify(900001, Notify.builder(c, sound)
                        .setContentTitle("todomoon")
                        .setContentText(fa ? (n == 0 ? "امروز کاری برنامه‌ریزی نشده." : "امروز " + toFa(n) + " کار داری.")
                                           : (n == 0 ? "Nothing planned for today." : "You have " + n + " task" + (n == 1 ? "" : "s") + " today."))
                        .build());
                Reminders.scheduleAll(c);
                break;
            }
            case Reminders.REFRESH:
            case Intent.ACTION_BOOT_COMPLETED:
            case Intent.ACTION_MY_PACKAGE_REPLACED: {
                PendingResult done = goAsync();
                Steps.sample(c, () -> {
                    Reminders.scheduleAll(c);
                    TodoWidget.updateAll(c);
                    done.finish();
                });
                break;
            }
            default:
                break;
        }
    }

    static int tasksToday(Context c) {
        JSONArray tasks = Store.state(c).optJSONArray("tasks");
        if (tasks == null) return 0;
        Calendar d = Calendar.getInstance();
        int n = 0;
        for (int i = 0; i < tasks.length(); i++) {
            JSONObject t = tasks.optJSONObject(i);
            if (t != null && Store.dueOn(t, d) && !Store.doneOn(t, d)) n++;
        }
        return n;
    }

    static String toFa(int n) {
        String s = String.valueOf(n), d = "۰۱۲۳۴۵۶۷۸۹";
        StringBuilder b = new StringBuilder();
        for (char ch : s.toCharArray()) b.append(Character.isDigit(ch) ? d.charAt(ch - '0') : ch);
        return b.toString();
    }
}
