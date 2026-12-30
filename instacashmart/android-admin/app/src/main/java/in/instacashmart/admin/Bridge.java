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
    public void signedIn(boolean admin) {
        main.post(() -> {
            if (admin) Watcher.enable(context);
            else Watcher.disable(context);
        });
    }

    @JavascriptInterface
    public boolean liveAlerts() { return Watcher.live(context); }

    @JavascriptInterface
    public void setLiveAlerts(boolean enabled) {
        main.post(() -> Watcher.setLive(context, enabled));
    }

    @JavascriptInterface
    public void alertSettings() {
        main.post(() -> context.startActivity(new android.content.Intent(android.provider.Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
            .putExtra(android.provider.Settings.EXTRA_APP_PACKAGE, context.getPackageName())
            .putExtra(android.provider.Settings.EXTRA_CHANNEL_ID, Alerts.REQUESTS)
            .addFlags(android.content.Intent.FLAG_ACTIVITY_NEW_TASK)));
    }

    @JavascriptInterface
    public void viewed(String tag) {
        Alerts.viewed(context, tag);
    }

    @JavascriptInterface
    public void notify(String tab, String id, String title, String text) {
        main.post(() -> {
            if (!Watcher.enabled(context)) return;
            Alerts.request(context, tab, id, title, text);
            MainActivity.inAppAlert(tab, id, title, text);
        });
    }
}
