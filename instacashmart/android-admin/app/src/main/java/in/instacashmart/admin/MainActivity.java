package in.instacashmart.admin;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup.LayoutParams;
import android.view.WindowInsets;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

/** First run: allow access. After that: admin sign-in, then the dashboard. */
public class MainActivity extends Activity {
    private static final int NOTIFICATIONS = 1;
    private static final int PHOTO = 3;
    private static final int GREEN = Color.rgb(0, 70, 56);

    private LinearLayout root;
    private TextView alertsOff;
    private TextView popup;
    private static MainActivity front;
    private final Runnable hidePopup = () -> popup.setVisibility(View.GONE);

    static void testOutside(android.content.Context context) {
        MainActivity activity = front;
        if (activity == null) return;
        android.app.NotificationManager manager = Alerts.manager(context);
        if (!manager.areNotificationsEnabled() ||
                manager.getNotificationChannel(Alerts.REQUESTS).getImportance() < android.app.NotificationManager.IMPORTANCE_HIGH) {
            activity.alertsOff.performClick();
            return;
        }
        android.app.Notification test = new android.app.Notification.Builder(context, Alerts.REQUESTS)
                .setSmallIcon(R.drawable.ic_notify)
                .setCategory(android.app.Notification.CATEGORY_MESSAGE)
                .setContentTitle("InstaCashMart · Test alert")
                .setContentText("Android notifications work outside the admin app.")
                .setAutoCancel(true).setTimeoutAfter(30000)
                .setContentIntent(android.app.PendingIntent.getActivity(context, 77,
                        new Intent(context, MainActivity.class), android.app.PendingIntent.FLAG_IMMUTABLE))
                .build();
        activity.moveTaskToBack(true);
        new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(() -> {
            if (Watcher.enabled(context) && manager.areNotificationsEnabled()) manager.notify(77, test);
        }, 3500);
    }

    static void inAppAlert(String tab, String tag, String title, String message) {
        MainActivity activity = front;
        if (activity == null || activity.popup == null || activity.web == null) return;
        TextView banner = activity.popup;
        banner.removeCallbacks(activity.hidePopup);
        banner.setText(title + "  ·  View\n" + message);
        banner.setOnClickListener(v -> {
            activity.hidePopup.run();
            String script = "window.dispatchEvent(new CustomEvent('admin-request',{detail:{tab:"
                    + org.json.JSONObject.quote(tab) + ",tag:" + org.json.JSONObject.quote(tag) + "}}))";
            activity.web.evaluateJavascript(script, null);
        });
        banner.setVisibility(View.VISIBLE);
        banner.postDelayed(activity.hidePopup, 6500);
    }

    private WebView web;
    private ValueCallback<Uri[]> photoCallback;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.WHITE);
        if (Build.VERSION.SDK_INT >= 30) {
            root.setOnApplyWindowInsetsListener((view, insets) -> {
                android.graphics.Insets bars = insets.getInsets(
                        WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(root);
        if (Watcher.prefs(this).getBoolean("ready", false)) showDashboard();
        else showWelcome();
    }

    // ---- First screen ----

    private void showWelcome() {
        int gap = dp(16);
        root.setGravity(Gravity.CENTER);

        ImageView mark = new ImageView(this);
        mark.setImageResource(R.drawable.ic_mark);
        root.addView(mark, new LinearLayout.LayoutParams(dp(190), dp(190)));

        add(text("InstaCashMart Admin", 26, true), gap * 2);
        add(text("Get an alert when a customer books a pickup, sends an enquiry, or leaves feedback.", 16, false), gap);
        add(text("Allow notifications for new requests. Background checks may be delayed by Android.", 14, false), gap);

        Button allow = new Button(this);
        allow.setText("Allow access");
        allow.setAllCaps(false);
        allow.setTextSize(17);
        allow.setTextColor(Color.WHITE);
        allow.setBackground(rounded(GREEN, 16));
        allow.setOnClickListener(v -> askNotifications());
        add(allow, gap * 2);

        TextView skip = text("Not now", 16, true);
        skip.setPadding(gap, gap, gap, gap);
        skip.setOnClickListener(v -> finishWelcome());
        add(skip, dp(4));
    }

    private void askNotifications() {
        if (Build.VERSION.SDK_INT >= 33 && !Alerts.manager(this).areNotificationsEnabled()) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, NOTIFICATIONS);
        } else {
            finishWelcome();
        }
    }

    @Override
    public void onRequestPermissionsResult(int request, String[] permissions, int[] results) {
        if (request == NOTIFICATIONS) finishWelcome();
    }

    private void finishWelcome() {
        Watcher.prefs(this).edit().putBoolean("ready", true).apply();
        showDashboard();
    }

    // ---- Sign-in and dashboard ----

    private void showDashboard() {
        root.removeAllViews();
        root.setGravity(Gravity.NO_GRAVITY);

        alertsOff = text("Notifications are off. Tap to turn them on.", 15, true);
        alertsOff.setTextColor(Color.WHITE);
        alertsOff.setBackgroundColor(Color.rgb(166, 60, 20));
        alertsOff.setPadding(dp(16), dp(14), dp(16), dp(14));
        alertsOff.setOnClickListener(v -> startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())));
        root.addView(alertsOff, new LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT));
        updateAlertsOff();

        popup = text("", 15, true);
        popup.setBackgroundColor(GREEN);
        popup.setTextColor(Color.WHITE);
        popup.setMaxLines(3);
        popup.setPadding(dp(12),dp(12),dp(12),dp(12));
        popup.setVisibility(View.GONE);
        root.addView(popup, new LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.WRAP_CONTENT));

        web = Site.open(this, new Site() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                if (Site.isAdminPage(request.getUrl())) return false;
                if (request.isForMainFrame() && request.hasGesture()) openOutside(request.getUrl());
                return true;
            }

            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                view.destroy();
                web = null;
                recreate();
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (photoCallback != null) photoCallback.onReceiveValue(null);
                photoCallback = callback;
                try {
                    startActivityForResult(params.createIntent(), PHOTO);
                } catch (ActivityNotFoundException none) {
                    photoCallback = null;
                    return false;
                }
                return true;
            }
        });
        root.addView(web, new LinearLayout.LayoutParams(LayoutParams.MATCH_PARENT, 0, 1));
        openTab(getIntent());

    }

    private void openTab(Intent intent) {
        String tab = intent.getStringExtra("tab");
        String request = intent.getStringExtra("request");
        Uri.Builder url = Uri.parse(Site.ADMIN).buildUpon();
        if (tab != null && !tab.isEmpty()) url.appendQueryParameter("tab", tab);
        if (request != null && !request.isEmpty()) url.appendQueryParameter("request", request);
        web.loadUrl(url.toString());
    }

    /** Phone numbers and email addresses in customer details. */
    private void openOutside(Uri url) {
        String scheme = String.valueOf(url.getScheme());
        Intent intent;
        switch (scheme) {
            case "tel": intent = new Intent(Intent.ACTION_DIAL, url); break;
            case "mailto": intent = new Intent(Intent.ACTION_SENDTO, url); break;
            case "https": intent = new Intent(Intent.ACTION_VIEW, url); break;
            default: return;
        }
        try {
            startActivity(intent);
        } catch (ActivityNotFoundException none) {
            Toast.makeText(this, "No app can open this", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        if (web != null && !String.valueOf(intent.getStringExtra("tab")).isEmpty() && intent.hasExtra("tab")) {
            openTab(intent);
        }
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        if (request == PHOTO && photoCallback != null) {
            photoCallback.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(result, data));
            photoCallback = null;
        }
    }

    @Override
    protected void onStart() {
        super.onStart();
        Watcher.setVisible(this, true);
    }

    @Override
    protected void onStop() {
        Watcher.setVisible(this, false);
        super.onStop();
    }

    @Override
    protected void onResume() {
        super.onResume();
        front = this;
        updateAlertsOff();
    }

    @Override
    protected void onPause() {
        if (front == this) front = null;
        if (popup != null) hidePopup.run();
        super.onPause();
    }

    private void updateAlertsOff() {
        if (alertsOff == null) return;
        android.app.NotificationManager manager = Alerts.manager(this);
        boolean enabled = manager.areNotificationsEnabled();
        boolean high = manager.getNotificationChannel(Alerts.REQUESTS).getImportance()
                >= android.app.NotificationManager.IMPORTANCE_HIGH;
        alertsOff.setVisibility(enabled && high ? View.GONE : View.VISIBLE);
        alertsOff.setText(enabled ? "Turn on pop-ups for Customer requests" : "Notifications are off. Tap to turn them on.");
        alertsOff.setOnClickListener(v -> startActivity(new Intent(enabled ?
                Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS : Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                .putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName())
                .putExtra(Settings.EXTRA_CHANNEL_ID, Alerts.REQUESTS)));
    }

    @Override
    public void onBackPressed() {
        if (web != null && web.canGoBack()) web.goBack();
        else moveTaskToBack(true);
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    // ---- Small view helpers ----

    private void add(View view, int top) {
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(
                view instanceof Button ? LayoutParams.MATCH_PARENT : LayoutParams.WRAP_CONTENT,
                view instanceof Button ? dp(56) : LayoutParams.WRAP_CONTENT);
        params.setMargins(dp(28), top, dp(28), 0);
        root.addView(view, params);
    }

    private TextView text(String value, int size, boolean bold) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextSize(size);
        view.setTextColor(GREEN);
        view.setGravity(Gravity.CENTER);
        if (bold) view.setTypeface(Typeface.DEFAULT_BOLD);
        return view;
    }

    private GradientDrawable rounded(int color, int radius) {
        GradientDrawable shape = new GradientDrawable();
        shape.setColor(color);
        shape.setCornerRadius(dp(radius));
        return shape;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }
}
