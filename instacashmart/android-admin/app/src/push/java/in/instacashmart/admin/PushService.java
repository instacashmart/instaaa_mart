package in.instacashmart.admin;

import android.os.Handler;
import android.os.Looper;
import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;
import java.util.Map;

public class PushService extends FirebaseMessagingService {
    @Override public void onNewToken(String token) {
        new Handler(Looper.getMainLooper()).post(() -> Push.save(getApplicationContext(), token));
    }

    @Override public void onMessageReceived(RemoteMessage message) {
        Map<String,String> data = message.getData();
        String tag = data.get("tag");
        String tab = data.get("tab");
        String event = data.get("event");
        if (tag == null || event == null || tab == null || !tag.startsWith(tab + "/") ||
                !event.startsWith(tag + ":") || data.get("title") == null) return;
        new Handler(Looper.getMainLooper()).post(() -> {
            if (!Watcher.enabled(this) || !Watcher.live(this) ||
                !Watcher.prefs(this).getString("adminUid", "").equals(data.get("uid"))) return;
            Alerts.deliver(getApplicationContext(), tab, tag, data.get("title"),
                    "Tap to view the request in InstaCashMart.", event);
        });
    }
}
