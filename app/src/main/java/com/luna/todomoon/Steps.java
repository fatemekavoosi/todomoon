package com.luna.todomoon;

import android.Manifest;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;

import java.util.Calendar;

/**
 * Today's steps from the phone's step-counter sensor. The sensor counts steps since the phone booted, even while the
 * app is closed; we keep the count at the start of each day (taken at the first reading of the day, normally the
 * just-after-midnight refresh) and report the difference.
 */
final class Steps {
    private Steps() {}

    interface Live { void stop(); }

    private static boolean allowed(Context c) {
        return Build.VERSION.SDK_INT < 29 || c.checkSelfPermission(Manifest.permission.ACTIVITY_RECOGNITION) == PackageManager.PERMISSION_GRANTED;
    }

    private static Sensor sensor(Context c) {
        SensorManager sm = c.getSystemService(SensorManager.class);
        return sm == null ? null : sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
    }

    /** Today's steps, or -1 when there's no sensor or no permission. */
    static int today(Context c) {
        if (!allowed(c) || sensor(c) == null) return -1;
        SharedPreferences p = Store.prefs(c);
        if (!Store.dayKey(Calendar.getInstance()).equals(p.getString("stepDay", ""))) return 0;
        return p.getInt("stepToday", 0);
    }

    /** Keep listening while the app is on screen. */
    static Live listen(Context c) {
        Sensor s = sensor(c);
        if (s == null || !allowed(c)) return null;
        SensorManager sm = c.getSystemService(SensorManager.class);
        SensorEventListener l = new SensorEventListener() {
            @Override public void onSensorChanged(SensorEvent e) { record(c, e.values[0]); }
            @Override public void onAccuracyChanged(Sensor sensor, int accuracy) { }
        };
        sm.registerListener(l, s, SensorManager.SENSOR_DELAY_NORMAL);
        return () -> sm.unregisterListener(l);
    }

    /** Take one reading (for the midnight refresh and the widget), then call done. */
    static void sample(Context c, Runnable done) {
        Sensor s = sensor(c);
        if (s == null || !allowed(c)) { done.run(); return; }
        SensorManager sm = c.getSystemService(SensorManager.class);
        Handler h = new Handler(Looper.getMainLooper());
        final boolean[] finished = { false };
        SensorEventListener l = new SensorEventListener() {
            @Override public void onSensorChanged(SensorEvent e) {
                record(c, e.values[0]);
                finish();
            }
            @Override public void onAccuracyChanged(Sensor sensor, int accuracy) { }
            void finish() {
                if (finished[0]) return;
                finished[0] = true;
                sm.unregisterListener(this);
                done.run();
            }
        };
        sm.registerListener(l, s, SensorManager.SENSOR_DELAY_NORMAL);
        h.postDelayed(() -> {
            if (!finished[0]) { finished[0] = true; sm.unregisterListener(l); done.run(); }
        }, 4000);
    }

    static synchronized void record(Context c, float value) {
        SharedPreferences p = Store.prefs(c);
        String day = Store.dayKey(Calendar.getInstance());
        float last = p.getFloat("stepLast", -1f);
        float base = p.getFloat("stepBase", value);
        String sday = p.getString("stepDay", "");
        if (!day.equals(sday)) {
            base = (last >= 0 && last <= value) ? last : value;   // new day starts from the last count we saw
        } else if (last >= 0 && value < last) {
            base = value - (last - base);                          // phone rebooted: the counter restarted from 0
        }
        int today = (int) Math.max(0, value - base);
        p.edit().putFloat("stepLast", value).putFloat("stepBase", base).putString("stepDay", day).putInt("stepToday", today).apply();
    }
}
