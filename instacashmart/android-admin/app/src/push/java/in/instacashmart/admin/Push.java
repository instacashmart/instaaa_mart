package in.instacashmart.admin;

import android.content.Context;
import com.google.firebase.FirebaseApp;
import com.google.firebase.messaging.FirebaseMessaging;

final class Push {
    static void register(Context context) {
        if (FirebaseApp.getApps(context).isEmpty()) return;
        FirebaseMessaging.getInstance().getToken().addOnSuccessListener(token -> save(context, token));
    }

    static void save(Context context, String token) {
        if (!Watcher.enabled(context)) return;
        if (token.equals(Watcher.prefs(context).getString("pushToken", ""))) return;
        Watcher.prefs(context).edit().putString("pushToken", token).remove("pushReady").apply();
        Watcher.refresh(context);
    }

    static void clear(Context context) {
        if (!FirebaseApp.getApps(context).isEmpty() && Watcher.enabled(context) == false)
            FirebaseMessaging.getInstance().deleteToken();
    }
}
