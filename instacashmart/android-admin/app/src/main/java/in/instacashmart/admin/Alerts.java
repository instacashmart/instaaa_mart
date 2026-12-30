package in.instacashmart.admin;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;

class Alerts {
    static final String REQUESTS = "requests";
    private static final int REQUEST_ID = 2;
    // Allow time for a heads-up alert even if its card is already on screen.
    private static final android.os.Handler main = new android.os.Handler(android.os.Looper.getMainLooper());
    private static final java.util.Map<String, Long> posted = new java.util.HashMap<>();
    private static final java.util.Map<String, Long> seen = new java.util.HashMap<>();

    static void viewed(Context context, String tag) {
        main.post(() -> {
            long now = android.os.SystemClock.elapsedRealtime();
            seen.entrySet().removeIf(e -> now - e.getValue() > 30000);
            seen.put(tag, now);
            if (!posted.containsKey(tag)) manager(context).cancel(tag, REQUEST_ID);
        });
    }

    static NotificationManager manager(Context context) {
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        NotificationChannel requests =
                new NotificationChannel(REQUESTS, "Customer requests", NotificationManager.IMPORTANCE_HIGH);
        requests.enableVibration(true);
        requests.setShowBadge(true);
        manager.createNotificationChannel(requests);
        return manager;
    }

    static void request(Context context, String tab, String id, String title, String text) {
        long start = android.os.SystemClock.elapsedRealtime();
        posted.put(id, start);
        main.postDelayed(() -> {
            if (!posted.remove(id, start)) return;
            Long viewedAt = seen.remove(id);
            if (viewedAt != null && viewedAt >= start - 30000) manager(context).cancel(id, REQUEST_ID);
        }, 6500);
        NotificationManager manager = manager(context);
        Notification hidden = base(context, REQUESTS, tab, id).setContentTitle(title).build();
        manager.notify(id, REQUEST_ID, base(context, REQUESTS, tab, id)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setCategory(Notification.CATEGORY_MESSAGE)
                .setAutoCancel(false)
                .setNumber(1)
                // Customer names stay off a locked screen.
                .setVisibility(Notification.VISIBILITY_PRIVATE)
                .setPublicVersion(hidden)
                .build());
    }

    private static Notification.Builder base(Context context, String channel, String tab, String tag) {
        Intent open = new Intent(context, MainActivity.class).setAction("open." + tab + "." + tag)
                .putExtra("tab", tab).putExtra("request", tag);
        return new Notification.Builder(context, channel)
                .setSmallIcon(R.drawable.ic_notify)
                .setColor(0xFF00765B)
                .setContentIntent(PendingIntent.getActivity(context, 0, open,
                        PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
    }
}
