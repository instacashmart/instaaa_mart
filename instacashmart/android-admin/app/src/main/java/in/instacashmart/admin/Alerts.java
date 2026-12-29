package in.instacashmart.admin;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;

class Alerts {
    private static final String REQUESTS = "requests";
    // Use a new channel so installed copies also get the non-badging setting.
    private static final String STATUS = "connection_v2";
    private static final int REQUEST_ID = 2;
    private static final java.util.LinkedHashSet<String> viewed = new java.util.LinkedHashSet<>();

    static synchronized void viewed(Context context, String tag) {
        // The dashboard snapshot can arrive just before the background listener.
        viewed.add(tag);
        if (viewed.size() > 256) viewed.remove(viewed.iterator().next());
        context.getSystemService(NotificationManager.class).cancel(tag, REQUEST_ID);
    }


    static NotificationManager manager(Context context) {
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        NotificationChannel requests =
                new NotificationChannel(REQUESTS, "Customer requests", NotificationManager.IMPORTANCE_HIGH);
        requests.enableVibration(true);
        requests.setShowBadge(true);
        manager.createNotificationChannel(requests);
        NotificationChannel connection = new NotificationChannel(
                STATUS, "Background connection", NotificationManager.IMPORTANCE_MIN);
        connection.setShowBadge(false);
        manager.createNotificationChannel(connection);
        return manager;
    }

    static synchronized void request(Context context, String tab, String id, String title, String text) {
        if (viewed.contains(id)) return;
        NotificationManager manager = manager(context);
        Notification hidden = base(context, REQUESTS, tab, id).setContentTitle(title).build();
        manager.notify(id, REQUEST_ID, base(context, REQUESTS, tab, id)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setAutoCancel(false)
                .setNumber(1)
                // Customer names stay off a locked screen.
                .setVisibility(Notification.VISIBILITY_PRIVATE)
                .setPublicVersion(hidden)
                .build());
    }

    static Notification status(Context context, boolean connected) {
        manager(context);
        return base(context, STATUS, "", "")
                .setContentTitle(connected ? "Watching for customer requests" : "Connecting…")
                .setOngoing(true)
                .build();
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
