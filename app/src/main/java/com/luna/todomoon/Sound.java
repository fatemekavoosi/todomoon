package com.luna.todomoon;

import android.app.Activity;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.provider.OpenableColumns;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

/**
 * The reminder sound the user picked from their own files.
 * The file is copied into the app (so it keeps working if the original moves) and served to the system
 * through SoundProvider. Android fixes a notification channel's sound when the channel is created, so each
 * new sound gets a fresh channel id and the old channel is removed.
 */
final class Sound {
    private Sound() {}

    static final int PICK = 41;
    static final long MAX_BYTES = 30L * 1024 * 1024;
    static final String DEFAULT_CHANNEL = "tasks";

    private static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("sound", Context.MODE_PRIVATE);
    }

    /** Display name of the chosen file, or "" for the phone's default sound. */
    static String name(Context c) {
        return file(c) == null ? "" : prefs(c).getString("name", "");
    }

    static File file(Context c) {
        String f = prefs(c).getString("file", "");
        if (f.isEmpty()) return null;
        File x = new File(dir(c), f);
        return x.exists() ? x : null;
    }

    static File dir(Context c) {
        File d = new File(c.getFilesDir(), "sounds");
        if (!d.exists()) d.mkdirs();
        return d;
    }

    /** content:// address of the chosen sound, or null for the default sound. */
    static Uri uri(Context c) {
        File f = file(c);
        if (f == null) return null;
        Uri u = new Uri.Builder().scheme("content").authority(SoundProvider.authority(c)).appendPath(f.getName()).build();
        // the system plays notification sounds from its own process; let it read this one
        for (String pkg : new String[]{"com.android.systemui", "android"}) {
            try { c.grantUriPermission(pkg, u, Intent.FLAG_GRANT_READ_URI_PERMISSION); } catch (Exception ignored) {}
        }
        return u;
    }

    static String channelId(Context c) {
        return file(c) == null ? DEFAULT_CHANNEL : prefs(c).getString("channel", DEFAULT_CHANNEL);
    }

    static void pick(Activity a) {
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT)
                .addCategory(Intent.CATEGORY_OPENABLE)
                .setType("audio/*");
        a.startActivityForResult(i, PICK);
    }

    /** Copies the picked file into the app and switches reminders to it. Returns "ok", "big" or "fail". */
    static String save(Context c, Uri src) {
        String name = "sound", mime = c.getContentResolver().getType(src);
        long size = -1;
        try (Cursor q = c.getContentResolver().query(src, new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE}, null, null, null)) {
            if (q != null && q.moveToFirst()) {
                if (!q.isNull(0)) name = q.getString(0);
                if (!q.isNull(1)) size = q.getLong(1);
            }
        } catch (Exception ignored) {}
        if (size > MAX_BYTES) return "big";

        String ext = "";
        int dot = name.lastIndexOf('.');
        if (dot > 0 && name.length() - dot <= 6) ext = name.substring(dot).toLowerCase();
        File out = new File(dir(c), "tone_" + System.currentTimeMillis() + ext);
        long total = 0;
        try (InputStream in = c.getContentResolver().openInputStream(src); OutputStream os = new FileOutputStream(out)) {
            if (in == null) return "fail";
            byte[] buf = new byte[64 * 1024];
            int n;
            while ((n = in.read(buf)) > 0) {
                total += n;
                if (total > MAX_BYTES) { os.close(); out.delete(); return "big"; }
                os.write(buf, 0, n);
            }
        } catch (Exception e) {
            out.delete();
            return "fail";
        }
        if (total == 0) { out.delete(); return "fail"; }

        File old = file(c);
        String oldChannel = channelId(c);
        String label = dot > 0 ? name.substring(0, dot) : name;
        prefs(c).edit()
                .putString("file", out.getName())
                .putString("name", label)
                .putString("mime", mime == null ? "audio/*" : mime)
                .putString("channel", "tasks_" + System.currentTimeMillis())
                .apply();
        if (old != null) old.delete();
        dropChannel(c, oldChannel);
        Notify.ensureChannels(c);
        return "ok";
    }

    /** Back to the phone's default sound. */
    static void reset(Context c) {
        File old = file(c);
        String oldChannel = channelId(c);
        prefs(c).edit().clear().apply();
        if (old != null) old.delete();
        dropChannel(c, oldChannel);
        Notify.ensureChannels(c);
    }

    static String mime(Context c) {
        return prefs(c).getString("mime", "audio/*");
    }

    private static void dropChannel(Context c, String id) {
        if (Build.VERSION.SDK_INT < 26 || id == null || id.equals(DEFAULT_CHANNEL)) return;
        try { c.getSystemService(NotificationManager.class).deleteNotificationChannel(id); } catch (Exception ignored) {}
    }
}
