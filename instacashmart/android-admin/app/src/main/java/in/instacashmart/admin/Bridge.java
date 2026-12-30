package in.instacashmart.admin;

import android.content.Context;
import android.os.Handler;
import android.os.Looper;
import android.webkit.JavascriptInterface;

/** Called by src/adminAlerts.jsx as window.AdminAlerts. */
class Bridge {
    private final Context context;
    private final Handler main = new Handler(Looper.getMainLooper());

    Bridge(Context context) {
        this.context = context;
    }

    @JavascriptInterface
    public void signedIn(boolean admin, String uid) {
        main.post(() -> {
            if (!admin) {
                Watcher.disable(context);
                return;
            }
            if (!uid.equals(Watcher.prefs(context).getString("adminUid", ""))) {
                Watcher.prefs(context).edit().putString("adminUid", uid).remove("pushReady").apply();
            }
            Watcher.enable(context);
            Push.register(context);
        });
    }

    @JavascriptInterface
    public boolean liveAlerts() { return Watcher.live(context); }

    @JavascriptInterface
    public void setLiveAlerts(boolean enabled) {
        main.post(() -> Watcher.setLive(context, enabled));
    }

    @JavascriptInterface
    public void statusSettings() {
        main.post(() -> {
            LiveAlertsService.ensureChannel(context);
            context.startActivity(new android.content.Intent(android.provider.Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
                .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, context.getPackageName())
                .putExtra(android.provider.Settings.EXTRA_CHANNEL_ID, LiveAlertsService.STATUS)
                .addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK));
        });
    }

    @JavascriptInterface
    public void alertSettings() {
        main.post(() -> context.startActivity(new android.content.Intent(android.provider.Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
            .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, context.getPackageName())
            .putExtra(android.provider.Settings.EXTRA_CHANNEL_ID, Alerts.REQUESTS)
            .addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)));
    }

    @JavascriptInterface
    public String pushToken() {
        return Watcher.enabled(context) ? Watcher.prefs(context).getString("pushToken", "") : "";
    }

    @JavascriptInterface
    public boolean pushReady() { return Watcher.pushReady(context); }

    @JavascriptInterface
    public void registered(String token, String uid) {
        main.post(() -> {
            if (!Watcher.enabled(context) || !token.equals(pushToken()) ||
                !uid.equals(Watcher.prefs(context).getString("adminUid", ""))) return;
            Watcher.prefs(context).edit().putBoolean("pushReady", true).apply();
            Watcher.refresh(context);
        });
    }

    @JavascriptInterface
    public void testOutside() {
        main.post(() -> MainActivity.testOutside(context));
    }

    @JavascriptInterface
    public void viewed(String tag) {
        Alerts.viewed(context, tag);
    }

    @JavascriptInterface
    public void notify(String tab, String id, String title, String text, String event) {
        main.post(() -> {
            if (!Watcher.enabled(context)) return;
            Alerts.deliver(context, tab, id, title, text, event);
        });
    }
}
