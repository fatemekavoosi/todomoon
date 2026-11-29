package com.luna.todomoon;

import android.Manifest;
import android.app.Activity;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.ArrayList;
import java.util.List;

/**
 * The app itself is the todomoon web page (assets/www/index.html) running in a WebView.
 * The page talks to Android through window.AndroidBridge: it hands over its saved state so reminders,
 * the widget and the morning summary work while the app is closed, and it reads today's step count.
 */
public class MainActivity extends Activity {
    private WebView web;
    private Steps.Live liveSteps;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        web.setBackgroundColor(0xFF58B88B);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(true);
        web.setWebViewClient(new WebViewClient());
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");
        web.loadUrl("file:///android_asset/www/index.html");

        askPermissions();
        Notify.ensureChannels(this);
        Reminders.scheduleAll(this);
    }

    private void askPermissions() {
        List<String> need = new ArrayList<>();
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
            need.add(Manifest.permission.POST_NOTIFICATIONS);
        if (Build.VERSION.SDK_INT >= 29 && checkSelfPermission(Manifest.permission.ACTIVITY_RECOGNITION) != PackageManager.PERMISSION_GRANTED)
            need.add(Manifest.permission.ACTIVITY_RECOGNITION);
        if (!need.isEmpty()) requestPermissions(need.toArray(new String[0]), 7);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        super.onRequestPermissionsResult(code, perms, results);
        startSteps();   // step permission may have just been granted
    }

    @Override
    protected void onResume() {
        super.onResume();
        startSteps();
        // pick up tasks ticked on the widget while the app was in the background
        web.evaluateJavascript("window.__widgetSync && window.__widgetSync()", null);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (liveSteps != null) { liveSteps.stop(); liveSteps = null; }
        TodoWidget.updateAll(this);
    }

    private void startSteps() {
        if (liveSteps == null) liveSteps = Steps.listen(this);
    }

    /** The audio file the user picked for reminders comes back here. */
    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request != Sound.PICK || result != RESULT_OK || data == null || data.getData() == null) return;
        Uri src = data.getData();
        new Thread(() -> {
            String res = Sound.save(getApplicationContext(), src);
            runOnUiThread(() -> web.evaluateJavascript("window.__soundPicked && window.__soundPicked('" + res + "')", null));
        }).start();
    }

    @Override
    public void onBackPressed() {
        // let the page go back between its own pages first; leave the app only from Home
        web.evaluateJavascript("(window.__androidBack && window.__androidBack()) ? '1' : '0'", v -> {
            if (v == null || !v.contains("1")) finish();
        });
    }

    /** Methods the page can call as window.AndroidBridge.*. */
    private class Bridge {
        @JavascriptInterface
        public void saveState(String json, String lang) {
            Store.save(MainActivity.this, json, lang);
            Reminders.scheduleAll(MainActivity.this);
            TodoWidget.updateAll(MainActivity.this);
        }

        @JavascriptInterface
        public int getStepsToday() {
            return Steps.today(MainActivity.this);
        }

        /** Tasks ticked on the widget since the page last looked, as a JSON array; clears the list. */
        @JavascriptInterface
        public String takeWidgetToggles() {
            return TodoWidget.takeQueue(MainActivity.this);
        }

        /** Can this phone's launcher place a widget straight from the app? */
        @JavascriptInterface
        public boolean canPinWidget() {
            return TodoWidget.canPin(MainActivity.this);
        }

        /** Asks the launcher to place a widget ("today", "count" or "steps") on the home screen. */
        @JavascriptInterface
        public boolean pinWidget(String kind) {
            return TodoWidget.pin(MainActivity.this, kind);
        }

        /** Name of the reminder sound picked from the user's files ("" = the phone's default sound). */
        @JavascriptInterface
        public String getSoundName() {
            return Sound.name(MainActivity.this);
        }

        /** Opens the phone's file picker for audio files; no storage permission is needed. */
        @JavascriptInterface
        public void pickSound() {
            runOnUiThread(() -> Sound.pick(MainActivity.this));
        }

        @JavascriptInterface
        public void resetSound() {
            Sound.reset(MainActivity.this);
        }

        /** Posts a sample reminder so the user can hear the current sound. */
        @JavascriptInterface
        public void testSound(String title) {
            NotificationManager nm = getSystemService(NotificationManager.class);
            nm.notify(900002, Notify.builder(MainActivity.this, true)
                    .setContentTitle("todomoon")
                    .setContentText(title)
                    .build());
        }
    }
}
