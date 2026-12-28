package in.instacashmart.admin;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;

class Alerts {
    private static final String REQUESTS = "requests";
    private static final String STATUS = "status";

    static NotificationManager manager(Context context) {
        NotificationManager manager = context.getSystemService(NotificationManager.class);
        NotificationChannel requests =
                new NotificationChannel(REQUESTS, "Customer requests", NotificationManager.IMPORTANCE_HIGH);
        requests.enableVibration(true);
        manager.createNotificationChannel(requests);
        manager.createNotificationChannel(
                new NotificationChannel(STATUS, "Background connection", NotificationManager.IMPORTANCE_MIN));
        return manager;
    }

    static void request(Context context, String tab, String id, String title, String text) {
        NotificationManager manager = manager(context);
        Notification hidden = base(context, REQUESTS, tab).setContentTitle(title).build();
        manager.notify(id, 2, base(context, REQUESTS, tab)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(new Notification.BigTextStyle().bigText(text))
                .setAutoCancel(true)
                // Customer names stay off a locked screen.
                .setVisibility(Notification.VISIBILITY_PRIVATE)
                .setPublicVersion(hidden)
                .build());
    }

    static Notification status(Context context, boolean connected) {
        manager(context);
        return base(context, STATUS, "")
                .setContentTitle(connected ? "Watching for customer requests" : "Connecting…")
                .setOngoing(true)
                .build();
    }

    private static Notification.Builder base(Context context, String channel, String tab) {
        Intent open = new Intent(context, MainActivity.class).setAction("open." + tab).putExtra("tab", tab);
        return new Notification.Builder(context, channel)
                .setSmallIcon(R.drawable.ic_notify)
                .setColor(0xFF00765B)
                .setContentIntent(PendingIntent.getActivity(context, 0, open,
                        PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
    }
}
