package com.luna.todomoon;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.Calendar;
import java.util.Locale;

/** The page's saved state (the same JSON it keeps in localStorage), plus the date rules the page uses. */
final class Store {
    private Store() {}

    static SharedPreferences prefs(Context c) {
        return c.getSharedPreferences("todomoon", Context.MODE_PRIVATE);
    }

    static void save(Context c, String json, String lang) {
        prefs(c).edit().putString("state", json).putString("lang", lang == null ? "en" : lang).apply();
    }

    static JSONObject state(Context c) {
        try { return new JSONObject(prefs(c).getString("state", "{}")); } catch (Exception e) { return new JSONObject(); }
    }

    static boolean fa(Context c) { return "fa".equals(prefs(c).getString("lang", "en")); }

    static JSONObject settings(JSONObject st) {
        JSONObject s = st.optJSONObject("settings");
        return s == null ? new JSONObject() : s;
    }

    /** "YYYY-MM-DD" in local time, like the page's dayKey(). */
    static String dayKey(Calendar d) {
        return String.format(Locale.US, "%04d-%02d-%02d", d.get(Calendar.YEAR), d.get(Calendar.MONTH) + 1, d.get(Calendar.DAY_OF_MONTH));
    }

    /** Saturday = 0 … Friday = 6, like the page's wdOf(). */
    static int weekday(Calendar d) {
        return d.get(Calendar.DAY_OF_WEEK) % 7;   // SUNDAY=1 → 1, SATURDAY=7 → 0
    }

    static boolean isRepeating(JSONObject t) {
        JSONArray r = t.optJSONArray("repeat");
        return r != null && r.length() > 0;
    }

    static String createdDay(JSONObject t) {
        Calendar c = Calendar.getInstance();
        c.setTimeInMillis(t.optLong("created", System.currentTimeMillis()));
        return dayKey(c);
    }

    /** Is task t scheduled on day d? (page: dueOn) */
    static boolean dueOn(JSONObject t, Calendar d) {
        String k = dayKey(d);
        if (isRepeating(t)) {
            JSONArray r = t.optJSONArray("repeat");
            int wd = weekday(d);
            boolean hit = false;
            for (int i = 0; i < r.length(); i++) if (r.optInt(i, -1) == wd) { hit = true; break; }
            return hit && k.compareTo(createdDay(t)) >= 0;
        }
        return k.equals(t.optString("due", ""));
    }

    /** Is task t done for day d? (page: doneOn) */
    static boolean doneOn(JSONObject t, Calendar d) {
        if (isRepeating(t)) {
            JSONObject on = t.optJSONObject("doneOn");
            return on != null && on.optBoolean(dayKey(d), false);
        }
        return t.optBoolean("done", false);
    }
}
