package com.luna.todomoon;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.os.Build;
import android.os.Bundle;
import android.text.TextPaint;
import android.text.TextUtils;
import android.view.View;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Locale;

/**
 * Home-screen widgets, design "C": a mint notepad like the logo — black outline, spiral rings on top, a sparkle,
 * black ink in the app's own fonts (Chewy; Lalezar for Persian, right-to-left).
 * Widgets can't use custom fonts directly, so everything is drawn into bitmaps at the widget's real size.
 *
 * There are three widgets, each its own entry in the phone's widget list and addable any number of times:
 * this class is "Today's tasks" (tap a task to tick it), CountWidget the next countdown, StepsWidget today's steps.
 */
public class TodoWidget extends AppWidgetProvider {
    static final String TOGGLE = "com.luna.todomoon.WIDGET_TOGGLE";
    private static final int INK = 0xFF071612, MINT_TOP = 0xFF64C498, MINT_BOT = 0xFF4FA880;
    private static final int[] ROWS = { R.id.w_row0, R.id.w_row1, R.id.w_row2, R.id.w_row3, R.id.w_row4, R.id.w_row5, R.id.w_row6, R.id.w_row7 };
    private static final int[] IMGS = { R.id.w_img0, R.id.w_img1, R.id.w_img2, R.id.w_img3, R.id.w_img4, R.id.w_img5, R.id.w_img6, R.id.w_img7 };
    // layout sizes in dp (match res/layout/widget_tasks.xml)
    private static final int PAD_SIDE = 12, PAD_TOP = 20, PAD_BOTTOM = 8, HEAD_H = 42, ROW_H = 34;
    private static Typeface chewy, lalezar;

    /** Which widget this provider draws: "today", "count" or "steps". */
    String kind() { return "today"; }

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        PendingResult done = goAsync();
        Steps.sample(c, () -> { updateAll(c); done.finish(); });
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        m.updateAppWidget(id, views(c, m, id, kind()));   // resized: redraw at the new size
    }

    @Override
    public void onReceive(Context c, Intent in) {
        if (TOGGLE.equals(in.getAction())) {
            toggle(c, in.getStringExtra("id"), in.getStringExtra("day"), in.getBooleanExtra("done", true));
            updateAll(c);
            Reminders.scheduleAll(c);   // a ticked task no longer needs its reminder
            return;
        }
        super.onReceive(c, in);
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        for (Class<?> cls : new Class<?>[] { TodoWidget.class, CountWidget.class, StepsWidget.class }) {
            int[] ids = m.getAppWidgetIds(new ComponentName(c, cls));
            if (ids == null) continue;
            String k = kindOf(cls);
            for (int id : ids) m.updateAppWidget(id, views(c, m, id, k));
        }
    }

    static String kindOf(Class<?> cls) {
        return cls == CountWidget.class ? "count" : cls == StepsWidget.class ? "steps" : "today";
    }

    static Class<?> classOf(String kind) {
        return "count".equals(kind) ? CountWidget.class : "steps".equals(kind) ? StepsWidget.class : TodoWidget.class;
    }

    /** Asks the launcher to place a widget of this kind on the home screen (Android 8+, if the launcher supports it). */
    static boolean pin(Context c, String kind) {
        if (Build.VERSION.SDK_INT < 26) return false;
        AppWidgetManager m = c.getSystemService(AppWidgetManager.class);
        if (m == null || !m.isRequestPinAppWidgetSupported()) return false;
        return m.requestPinAppWidget(new ComponentName(c, classOf(kind)), null, null);
    }

    static boolean canPin(Context c) {
        if (Build.VERSION.SDK_INT < 26) return false;
        AppWidgetManager m = c.getSystemService(AppWidgetManager.class);
        return m != null && m.isRequestPinAppWidgetSupported();
    }

    // ---------------------------------------------------------------- ticking from the widget

    /**
     * Ticks or unticks a task in Android's copy of the state (so the widget and reminders update at once) and
     * queues the change; the page applies the queue next time it opens (takeQueue), keeping its stats right.
     */
    static void toggle(Context c, String id, String day, boolean done) {
        if (id == null || day == null) return;
        try {
            JSONObject st = Store.state(c);
            JSONArray tasks = st.optJSONArray("tasks");
            if (tasks == null) return;
            long now = System.currentTimeMillis();
            for (int i = 0; i < tasks.length(); i++) {
                JSONObject t = tasks.optJSONObject(i);
                if (t == null || !id.equals(t.optString("id"))) continue;
                if (Store.isRepeating(t)) {
                    JSONObject on = t.optJSONObject("doneOn");
                    if (on == null) { on = new JSONObject(); t.put("doneOn", on); }
                    if (done) on.put(day, true); else on.remove(day);
                } else {
                    t.put("done", done);
                    t.put("doneAt", done ? (Object) now : JSONObject.NULL);
                }
                break;
            }
            JSONArray q = new JSONArray(Store.prefs(c).getString("widgetQueue", "[]"));
            q.put(new JSONObject().put("id", id).put("day", day).put("done", done).put("at", now));
            Store.prefs(c).edit().putString("state", st.toString()).putString("widgetQueue", q.toString()).commit();
        } catch (Exception ignored) {}
    }

    /** Hands the queued widget ticks to the page and clears the queue. */
    static String takeQueue(Context c) {
        String q = Store.prefs(c).getString("widgetQueue", "[]");
        Store.prefs(c).edit().remove("widgetQueue").commit();
        return q;
    }

    // ---------------------------------------------------------------- building the widgets

    private static RemoteViews views(Context c, AppWidgetManager m, int id, String kind) {
        Bundle o = m.getAppWidgetOptions(id);
        int wDp = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 280);
        int hDp = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 150);
        if (wDp <= 0) wDp = 280;
        if (hDp <= 0) hDp = 150;
        loadFonts(c);
        if ("today".equals(kind)) return todayViews(c, id, wDp, hDp);

        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_c);
        float scale = scaleFor(c, wDp);
        Bitmap bmp = blank(wDp, hDp, scale);
        D d = new D(new Canvas(bmp), scale, bmp.getWidth(), bmp.getHeight(), Store.fa(c));
        float top = drawCard(d);
        JSONObject st = Store.state(c);
        float padX = d.u(20), contentTop = top + d.u(14);
        if ("steps".equals(kind)) drawSteps(c, d, Store.settings(st), padX, contentTop);
        else drawCount(d, st, padX, contentTop);
        v.setImageViewBitmap(R.id.w_img, bmp);
        v.setOnClickPendingIntent(R.id.w_root, Notify.openApp(c));
        return v;
    }

    private static RemoteViews todayViews(Context c, int widgetId, int wDp, int hDp) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_tasks);
        boolean fa = Store.fa(c);
        float scale = scaleFor(c, wDp);

        // the notepad behind everything
        Bitmap bg = blank(wDp, hDp, scale);
        drawCard(new D(new Canvas(bg), scale, bg.getWidth(), bg.getHeight(), fa));
        v.setImageViewBitmap(R.id.w_bg, bg);
        v.setOnClickPendingIntent(R.id.w_root, Notify.openApp(c));

        // today's tasks: open ones first, then the ticked ones
        Calendar now = Calendar.getInstance();
        String day = Store.dayKey(now);
        JSONArray tasks = Store.state(c).optJSONArray("tasks");
        List<JSONObject> open = new ArrayList<>(), done = new ArrayList<>();
        if (tasks != null) for (int i = 0; i < tasks.length(); i++) {
            JSONObject t = tasks.optJSONObject(i);
            if (t != null && Store.dueOn(t, now)) (Store.doneOn(t, now) ? done : open).add(t);
        }
        int total = open.size() + done.size();

        int innerW = Math.max(60, wDp - 2 * PAD_SIDE);
        Bitmap head = blank(innerW, HEAD_H, scale);
        D h = new D(new Canvas(head), scale, head.getWidth(), head.getHeight(), fa);
        float titleSize = h.u(26), base = h.u(30);
        h.text(fa ? "کارهای امروز" : "Today", h.u(8), base, titleSize, 1f, h.W * 0.6f, false);
        // the count ends before the sparkle in the corner
        if (total > 0) h.text(h.n(done.size()) + "/" + h.n(total), h.W - h.u(26), base, h.u(21), 1f, h.W * 0.3f, true);
        v.setImageViewBitmap(R.id.w_head, head);

        int fit = Math.max(1, Math.min(ROWS.length, (hDp - PAD_TOP - HEAD_H - PAD_BOTTOM - 4) / ROW_H));
        List<JSONObject> rows = new ArrayList<>(open);
        rows.addAll(done);
        for (int i = 0; i < ROWS.length; i++) {
            if (total == 0 && i == 0) {
                Bitmap b = blank(innerW, ROW_H, scale);
                D r = new D(new Canvas(b), scale, b.getWidth(), b.getHeight(), fa);
                r.text(fa ? "برای امروز کاری نیست." : "Nothing for today.", r.u(8), r.u(24), r.u(19), 0.75f, r.W - r.u(16), false);
                v.setImageViewBitmap(IMGS[0], b);
                v.setViewVisibility(ROWS[0], View.VISIBLE);
                v.setOnClickPendingIntent(ROWS[0], Notify.openApp(c));
                continue;
            }
            if (i >= fit || i >= rows.size()) { v.setViewVisibility(ROWS[i], View.GONE); continue; }
            JSONObject t = rows.get(i);
            boolean isDone = done.contains(t);
            v.setImageViewBitmap(IMGS[i], drawRow(t.optString("text"), isDone, innerW, scale, fa));
            v.setViewVisibility(ROWS[i], View.VISIBLE);
            Intent tap = new Intent(c, TodoWidget.class).setAction(TOGGLE)
                    .putExtra("id", t.optString("id")).putExtra("day", day).putExtra("done", !isDone);
            PendingIntent pi = PendingIntent.getBroadcast(c, widgetId * 16 + i, tap, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
            v.setOnClickPendingIntent(ROWS[i], pi);
        }
        return v;
    }

    /** One task row: a checkbox (filled when done) and the task text, struck through when done. */
    private static Bitmap drawRow(String text, boolean isDone, int wDp, float scale, boolean fa) {
        Bitmap b = blank(wDp, ROW_H, scale);
        D d = new D(new Canvas(b), scale, b.getWidth(), b.getHeight(), fa);
        float box = d.u(18), bx = d.u(8), cy = d.H / 2f;
        RectF r = new RectF(d.x(bx), cy - box / 2, d.x(bx + box), cy + box / 2);
        r.sort();
        if (isDone) {
            d.cv.drawRoundRect(r, d.u(4), d.u(4), d.fill());
            // a mint tick inside the filled box
            Paint tick = d.stroke(2.4f);
            tick.setColor(MINT_TOP);
            Path p = new Path();
            p.moveTo(d.x(bx + box * 0.24f), cy + box * 0.02f);
            p.lineTo(d.x(bx + box * 0.43f), cy + box * 0.22f);
            p.lineTo(d.x(bx + box * 0.78f), cy - box * 0.2f);
            d.cv.drawPath(p, tick);
        }
        d.cv.drawRoundRect(r, d.u(4), d.u(4), d.stroke(2.6f));
        float tx = bx + box + d.u(10), avail = d.W - tx - d.u(8);
        float w = d.text(text, tx, cy + d.u(7), d.u(19.5f), isDone ? 0.55f : 1f, avail, false);
        if (isDone) {   // strike through the middle of the words
            Paint s = d.stroke(2f);
            s.setAlpha(150);
            float sy = cy + (fa ? d.u(0.5f) : d.u(1f));
            d.cv.drawLine(d.x(tx - d.u(2)), sy, d.x(tx + w + d.u(2)), sy, s);
        }
        return b;
    }

    // ---------------------------------------------------------------- drawing

    private static void loadFonts(Context c) {
        if (chewy == null) chewy = Typeface.createFromAsset(c.getAssets(), "www/fonts/Chewy-Regular.ttf");
        if (lalezar == null) lalezar = Typeface.createFromAsset(c.getAssets(), "www/fonts/Lalezar-Regular.ttf");
    }

    /** Pixels per dp for the bitmaps, kept modest so all the pictures fit the widget memory budget. */
    private static float scaleFor(Context c, int wDp) {
        return Math.min(c.getResources().getDisplayMetrics().density, 800f / wDp);
    }

    private static Bitmap blank(int wDp, int hDp, float scale) {
        return Bitmap.createBitmap(Math.max(1, Math.round(wDp * scale)), Math.max(1, Math.round(hDp * scale)), Bitmap.Config.ARGB_8888);
    }

    /** The notepad card with its spiral rings and sparkle; returns the card's top edge. */
    private static float drawCard(D d) {
        Canvas cv = d.cv;
        float top = d.u(12), inset = d.u(4);
        RectF card = new RectF(inset, top, d.W - inset, d.H - inset);
        Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        fill.setShader(new LinearGradient(0, top, 0, d.H, MINT_TOP, MINT_BOT, Shader.TileMode.CLAMP));
        cv.drawRoundRect(card, d.u(18), d.u(18), fill);
        cv.drawRoundRect(card, d.u(18), d.u(18), d.stroke(3f));
        Paint ring = d.stroke(3.6f), dot = d.fill();
        for (float f : new float[] { 0.22f, 0.5f, 0.78f }) {
            float x = card.left + card.width() * f;
            Path p = new Path();
            p.moveTo(x, top + d.u(10));
            p.lineTo(x, top - d.u(2));
            p.quadTo(x, top - d.u(10), x + d.u(8), top - d.u(8));
            cv.drawPath(p, ring);
            cv.drawCircle(x, top + d.u(10), d.u(3.2f), dot);
        }
        // sparkle in the top corner (top-right in English, top-left in Persian)
        d.sparkle(d.x(d.W - d.u(26)), top + d.u(22), d.u(7));
        return top;
    }

    private static void drawCount(D d, JSONObject st, float padX, float y0) {
        Calendar now = Calendar.getInstance();
        JSONArray evs = st.optJSONArray("events");
        String best = null, bestDay = null, today = Store.dayKey(now);
        if (evs != null) for (int i = 0; i < evs.length(); i++) {
            JSONObject e = evs.optJSONObject(i);
            if (e == null) continue;
            String k = next(e, now);
            if (k.length() == 10 && k.compareTo(today) >= 0 && (bestDay == null || k.compareTo(bestDay) < 0)) { bestDay = k; best = e.optString("title"); }
        }
        float title = d.u(25);
        if (best == null) {
            d.text(d.fa ? "روزشمار" : "Countdown", padX, y0 + title, title, 1f, d.W * 0.7f, false);
            d.text(d.fa ? "هنوز تاریخی اضافه نشده." : "No dates added yet.", padX, y0 + title + d.u(36), d.u(19), 0.75f, d.W - 2 * padX, false);
            return;
        }
        int days = daysBetween(today, bestDay);
        d.text(best, padX, y0 + title, title, 1f, d.W - 2 * padX - d.u(30), false);
        float bigSize = Math.min(d.u(56), d.H * 0.42f), by = y0 + title + d.u(10) + bigSize * 0.92f;
        float bw = d.text(days == 0 ? (d.fa ? "امروز!" : "Today!") : d.n(days), padX, by, bigSize, 1f, d.W * 0.6f, false);
        if (days > 0) d.text(d.fa ? "روز مانده" : (days == 1 ? "day left" : "days left"), padX + bw + d.u(10), by - d.u(4), d.u(21), 0.85f, d.W * 0.4f, false);
        if (by + d.u(28) < d.H - d.u(6)) d.text(prettyDate(bestDay, d.fa, Store.settings(st).optString("cal", "")), padX, by + d.u(26), d.u(16), 0.7f, d.W - 2 * padX, false);
    }

    private static void drawSteps(Context c, D d, JSONObject set, float padX, float y0) {
        int steps = Math.max(0, Steps.today(c));
        int goal = set.optInt("stepGoal", 8000);
        float pct = goal > 0 ? Math.min(1f, steps / (float) goal) : 0f;
        float title = d.u(25);
        d.text(d.fa ? "قدم‌شمار" : "Steps", padX, y0 + title, title, 1f, d.W * 0.6f, false);
        float bigSize = Math.min(d.u(46), d.H * 0.34f), by = y0 + title + d.u(8) + bigSize * 0.92f;
        float bw = d.text(d.n(steps), padX, by, bigSize, 1f, d.W * 0.6f, false);
        d.text(d.fa ? "از " + d.n(goal) + " قدم" : "of " + d.n(goal) + " steps", padX + bw + d.u(10), by - d.u(4), d.u(18), 0.8f, d.W * 0.4f, false);
        // progress bar: black outline, ink fill
        float barY = by + d.u(14), barH = d.u(12);
        if (barY + barH < d.H - d.u(8)) {
            RectF bar = new RectF(d.x(padX), barY, d.x(d.W - padX - d.u(6)), barY + barH);
            bar.sort();
            float fw = bar.width() * pct;
            RectF in = d.fa ? new RectF(bar.right - fw, bar.top, bar.right, bar.bottom) : new RectF(bar.left, bar.top, bar.left + fw, bar.bottom);
            if (fw > 1) d.cv.drawRoundRect(in, barH / 2, barH / 2, d.fill());
            d.cv.drawRoundRect(bar, barH / 2, barH / 2, d.stroke(2.4f));
        }
    }

    // ---------------------------------------------------------------- helpers

    /** Drawing context: scale, mirroring for right-to-left, fonts, digits. */
    private static final class D {
        final Canvas cv; final float s; final int W, H; final boolean fa;
        D(Canvas cv, float s, int W, int H, boolean fa) { this.cv = cv; this.s = s; this.W = W; this.H = H; this.fa = fa; }
        float u(float v) { return v * s; }
        /** x measured from the reading start (left in English, right in Persian). */
        float x(float v) { return fa ? W - v : v; }
        String n(int v) { return fa ? ReminderReceiver.toFa(v) : String.format(Locale.US, "%,d", v); }
        Paint stroke(float w) {
            Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
            p.setStyle(Paint.Style.STROKE); p.setStrokeWidth(u(w)); p.setColor(INK);
            p.setStrokeCap(Paint.Cap.ROUND); p.setStrokeJoin(Paint.Join.ROUND);
            return p;
        }
        Paint fill() { Paint p = new Paint(Paint.ANTI_ALIAS_FLAG); p.setColor(INK); return p; }
        /** Draws text starting at reading-start offset `from`; `atEnd` anchors it to the far side instead. Returns its width. */
        float text(String s, float from, float baseline, float size, float alpha, float maxW, boolean atEnd) {
            TextPaint p = new TextPaint(Paint.ANTI_ALIAS_FLAG);
            p.setTypeface(fa ? lalezar : chewy);
            p.setTextSize(size);
            p.setColor(INK);
            p.setAlpha(Math.round(alpha * 255));
            String t = TextUtils.ellipsize(s, p, maxW, TextUtils.TruncateAt.END).toString();
            // `from` is measured from the reading start; normally the text starts there, with atEnd it ends there.
            // Persian reads from the right, so its anchors are mirrored.
            p.setTextAlign((fa ^ atEnd) ? Paint.Align.RIGHT : Paint.Align.LEFT);
            cv.drawText(t, x(from), baseline, p);
            return p.measureText(t);
        }
        void sparkle(float cx, float cy, float r) {
            Path p = new Path();
            p.moveTo(cx, cy - r);
            p.quadTo(cx + r * 0.12f, cy - r * 0.12f, cx + r, cy);
            p.quadTo(cx + r * 0.12f, cy + r * 0.12f, cx, cy + r);
            p.quadTo(cx - r * 0.12f, cy + r * 0.12f, cx - r, cy);
            p.quadTo(cx - r * 0.12f, cy - r * 0.12f, cx, cy - r);
            p.close();
            cv.drawPath(p, fill());
        }
    }

    /** Next date of a countdown (yearly ones roll over to next year once passed). */
    private static String next(JSONObject e, Calendar now) {
        String date = e.optString("date", "");
        if (!e.optBoolean("yearly", false) || date.length() < 10) return date;
        String today = Store.dayKey(now);
        String k = now.get(Calendar.YEAR) + date.substring(4);
        return k.compareTo(today) < 0 ? (now.get(Calendar.YEAR) + 1) + date.substring(4) : k;
    }

    /** A date in the calendar picked in Settings › Calendar (default: Solar Hijri in Persian, Gregorian otherwise). */
    private static String prettyDate(String k, boolean fa, String cal) {
        Calendar d = parse(k);
        String icuCal = "persian".equals(cal) ? "persian"
                : "islamic-umalqura".equals(cal) ? "islamic-umalqura"
                : "gregory".equals(cal) ? "gregorian"
                : (fa ? "persian" : "gregorian");
        android.icu.text.SimpleDateFormat f = new android.icu.text.SimpleDateFormat(fa ? "d MMMM y" : "MMMM d, y",
                new android.icu.util.ULocale((fa ? "fa_IR" : "en_US") + "@calendar=" + icuCal));
        return f.format(d.getTime());
    }

    private static int daysBetween(String a, String b) {
        return (int) Math.round((parse(b).getTimeInMillis() - parse(a).getTimeInMillis()) / 86_400_000.0);
    }

    private static Calendar parse(String k) {
        Calendar c = Calendar.getInstance();
        c.clear();
        c.set(Integer.parseInt(k.substring(0, 4)), Integer.parseInt(k.substring(5, 7)) - 1, Integer.parseInt(k.substring(8, 10)));
        return c;
    }
}
