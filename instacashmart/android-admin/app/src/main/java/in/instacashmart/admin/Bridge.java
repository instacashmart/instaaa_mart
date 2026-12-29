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
    public void connected(boolean connected) {
        main.post(() -> WatchService.showStatus(connected));
    }

    @JavascriptInterface
    public void viewed(String tag) {
        Alerts.viewed(context, tag);
    }

    @JavascriptInterface
    public void notify(String tab, String id, String title, String text) {
        Alerts.request(context, tab, id, title, text);
    }
}
