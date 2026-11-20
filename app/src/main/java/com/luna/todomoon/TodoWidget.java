package com.luna.todomoon;

import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.LinearGradient;
import android.graphics.Paint;
import android.graphics.Path;
import android.graphics.RectF;
import android.graphics.Shader;
import android.graphics.Typeface;
import android.os.Bundle;
import android.text.TextPaint;
import android.text.TextUtils;
import android.widget.RemoteViews;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Calendar;
import java.util.List;
import java.util.Locale;

/**
 * Home-screen widget, design "C": a mint notepad like the logo — black outline, spiral rings on top, a sparkle,
 * black ink in the app's own fonts (Chewy; Lalezar for Persian, right-to-left).
 * Widgets can't use custom fonts directly, so the whole card is drawn into a bitmap at the widget's real size.
 * Shows today's tasks, the next countdown, or steps — whichever is picked in Settings › Widget.
 */
public class TodoWidget extends AppWidgetProvider {
    private static final int INK = 0xFF071612, MINT_TOP = 0xFF64C498, MINT_BOT = 0xFF4FA880;
    private static Typeface chewy, lalezar;

    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        PendingResult done = goAsync();
        Steps.sample(c, () -> { updateAll(c); done.finish(); });
    }

    @Override
    public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle options) {
        m.updateAppWidget(id, views(c, m, id));   // resized: redraw at the new size
    }

    static void updateAll(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        int[] ids = m.getAppWidgetIds(new ComponentName(c, TodoWidget.class));
        if (ids == null) return;
        for (int id : ids) m.updateAppWidget(id, views(c, m, id));
    }

    private static RemoteViews views(Context c, AppWidgetManager m, int id) {
        Bundle o = m.getAppWidgetOptions(id);
        int wDp = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 280);
        int hDp = o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 150);
        if (wDp <= 0) wDp = 280;
        if (hDp <= 0) hDp = 150;
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_c);
        v.setImageViewBitmap(R.id.w_img, render(c, wDp, hDp));
        v.setOnClickPendingIntent(R.id.w_root, Notify.openApp(c));
        return v;
    }

    // ---------------------------------------------------------------- drawing

    private static Bitmap render(Context c, int wDp, int hDp) {
        if (chewy == null) chewy = Typeface.createFromAsset(c.getAssets(), "www/fonts/Chewy-Regular.ttf");
        if (lalezar == null) lalezar = Typeface.createFromAsset(c.getAssets(), "www/fonts/Lalezar-Regular.ttf");
        float dp = c.getResources().getDisplayMetrics().density;
        // keep the bitmap reasonably small (widgets have a memory budget)
        float scale = Math.min(dp, 900f / wDp);
        int W = Math.max(1, Math.round(wDp * scale)), H = Math.max(1, Math.round(hDp * scale));
        Bitmap bmp = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(bmp);
        D d = new D(cv, scale, W, H, Store.fa(c));

        // the notepad: leave room above for the spiral rings
        float top = d.u(12), inset = d.u(4);
        RectF card = new RectF(inset, top, W - inset, H - inset);
        Paint fill = new Paint(Paint.ANTI_ALIAS_FLAG);
        fill.setShader(new LinearGradient(0, top, 0, H, MINT_TOP, MINT_BOT, Shader.TileMode.CLAMP));
        cv.drawRoundRect(card, d.u(18), d.u(18), fill);
        Paint line = d.stroke(3f);
        cv.drawRoundRect(card, d.u(18), d.u(18), line);
        // spiral rings
        Paint ring = d.stroke(3.6f);
        Paint dot = d.fill();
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
        d.sparkle(d.x(W - d.u(26)), top + d.u(22), d.u(7));

        JSONObject st = Store.state(c), set = Store.settings(st);
        String kind = set.optString("widget", "today");
        float padX = d.u(20), contentTop = top + d.u(14);
        if ("steps".equals(kind)) drawSteps(c, d, set, padX, contentTop);
        else if ("count".equals(kind)) drawCount(d, st, padX, contentTop);
        else drawToday(d, st, padX, contentTop);
        return bmp;
    }

    private static void drawToday(D d, JSONObject st, float padX, float y0) {
        Calendar now = Calendar.getInstance();
        JSONArray tasks = st.optJSONArray("tasks");
        List<JSONObject> open = new ArrayList<>(), done = new ArrayList<>();
        if (tasks != null) for (int i = 0; i < tasks.length(); i++) {
            JSONObject t = tasks.optJSONObject(i);
            if (t != null && Store.dueOn(t, now)) (Store.doneOn(t, now) ? done : open).add(t);
        }
        int total = open.size() + done.size();
        float titleSize = d.u(23);
        float base = y0 + titleSize;
        d.text(d.fa ? "کارهای امروز" : "Today", padX, base, titleSize, 1f, d.W * 0.6f, false);
        if (total > 0) d.text(d.n(done.size()) + "/" + d.n(total), d.W - padX - d.u(18), base, d.u(19), 1f, d.W * 0.3f, true);

        float rowH = d.u(27), y = base + d.u(14);
        if (total == 0) { d.text(d.fa ? "برای امروز کاری نیست." : "Nothing for today.", padX, y + d.u(18), d.u(17), 0.75f, d.W - 2 * padX, false); return; }
        List<JSONObject> rows = new ArrayList<>(open);
        rows.addAll(done);
        for (JSONObject t : rows) {
            if (y + rowH > d.H - d.u(10)) break;
            boolean isDone = done.contains(t);
            float box = d.u(15), bx = padX, cy = y + rowH / 2f;
            RectF r = new RectF(d.x(bx), cy - box / 2, d.x(bx + box), cy + box / 2);
            r.sort();
            if (isDone) d.cv.drawRoundRect(r, d.u(4), d.u(4), d.fill());
            d.cv.drawRoundRect(r, d.u(4), d.u(4), d.stroke(2.6f));
            float tx = bx + box + d.u(10), avail = d.W - tx - padX;
            float w = d.text(t.optString("text"), tx, cy + d.u(6), d.u(17), isDone ? 0.55f : 1f, avail, false);
            if (isDone) {   // strike through the middle of the words
                Paint s = d.stroke(2f);
                s.setAlpha(150);
                float sy = cy + (d.fa ? d.u(0.5f) : d.u(1f));
                d.cv.drawLine(d.x(tx - d.u(2)), sy, d.x(tx + w + d.u(2)), sy, s);
            }
            y += rowH;
        }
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
        float title = d.u(22);
        if (best == null) {
            d.text(d.fa ? "روزشمار" : "Countdown", padX, y0 + title, title, 1f, d.W * 0.7f, false);
            d.text(d.fa ? "هنوز تاریخی اضافه نشده." : "No dates added yet.", padX, y0 + title + d.u(34), d.u(17), 0.75f, d.W - 2 * padX, false);
            return;
        }
        int days = daysBetween(today, bestDay);
        d.text(best, padX, y0 + title, title, 1f, d.W - 2 * padX - d.u(30), false);
        float bigSize = Math.min(d.u(56), d.H * 0.42f), by = y0 + title + d.u(10) + bigSize * 0.92f;
        float bw = d.text(days == 0 ? (d.fa ? "امروز!" : "Today!") : d.n(days), padX, by, bigSize, 1f, d.W * 0.6f, false);
        if (days > 0) d.text(d.fa ? "روز مانده" : (days == 1 ? "day left" : "days left"), padX + bw + d.u(10), by - d.u(4), d.u(19), 0.85f, d.W * 0.4f, false);
        if (by + d.u(26) < d.H - d.u(6)) d.text(prettyDate(bestDay, d.fa), padX, by + d.u(24), d.u(14), 0.7f, d.W - 2 * padX, false);
    }

    private static void drawSteps(Context c, D d, JSONObject set, float padX, float y0) {
        int steps = Math.max(0, Steps.today(c));
        int goal = set.optInt("stepGoal", 8000);
        float pct = goal > 0 ? Math.min(1f, steps / (float) goal) : 0f;
        float title = d.u(22);
        d.text(d.fa ? "قدم‌شمار" : "Steps", padX, y0 + title, title, 1f, d.W * 0.6f, false);
        float bigSize = Math.min(d.u(46), d.H * 0.34f), by = y0 + title + d.u(8) + bigSize * 0.92f;
        float bw = d.text(d.n(steps), padX, by, bigSize, 1f, d.W * 0.6f, false);
        d.text(d.fa ? "از " + d.n(goal) + " قدم" : "of " + d.n(goal) + " steps", padX + bw + d.u(10), by - d.u(4), d.u(16), 0.8f, d.W * 0.4f, false);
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

    private static String prettyDate(String k, boolean fa) {
        Calendar d = parse(k);
        if (fa) {
            android.icu.text.SimpleDateFormat f = new android.icu.text.SimpleDateFormat("d MMMM y", new android.icu.util.ULocale("fa_IR@calendar=persian"));
            return f.format(d.getTime());
        }
        return new java.text.SimpleDateFormat("MMMM d, yyyy", Locale.US).format(d.getTime());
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
