package com.luna.todomoon;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;

/** Notification channels and builders (task reminders and the morning summary). */
final class Notify {
    private Notify() {}

    static final String CH_SOUND = "tasks";
    static final String CH_QUIET = "tasks_quiet";

    static void ensureChannels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        boolean fa = Store.fa(c);
        NotificationChannel a = new NotificationChannel(CH_SOUND, fa ? "یادآور کارها" : "Task reminders", NotificationManager.IMPORTANCE_HIGH);
        NotificationChannel b = new NotificationChannel(CH_QUIET, fa ? "یادآور بی‌صدا" : "Silent reminders", NotificationManager.IMPORTANCE_DEFAULT);
        b.setSound(null, null);
        b.enableVibration(false);
        nm.createNotificationChannel(a);
        nm.createNotificationChannel(b);
    }

    static PendingIntent openApp(Context c) {
        Intent i = new Intent(c, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        return PendingIntent.getActivity(c, 0, i, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    static Notification.Builder builder(Context c, boolean sound) {
        ensureChannels(c);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26
                ? new Notification.Builder(c, sound ? CH_SOUND : CH_QUIET)
                : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_stat_moon)
         .setColor(0xFF4CA7A1)
         .setAutoCancel(true)
         .setContentIntent(openApp(c));
        return b;
    }
}
