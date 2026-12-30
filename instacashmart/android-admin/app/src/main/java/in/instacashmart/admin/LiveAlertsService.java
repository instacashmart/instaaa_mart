package in.instacashmart.admin;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;

public class LiveAlertsService extends Service {
    static boolean running;
    static final String STATUS = "connection_v2";

    static void ensureChannel(android.content.Context context) {
        NotificationChannel channel = new NotificationChannel(STATUS, "Background status", NotificationManager.IMPORTANCE_LOW);
        channel.setDescription("Quiet connection notice only. Customer requests use a separate channel.");
        channel.setShowBadge(false);
        channel.setSound(null, null);
        channel.enableVibration(false);
        context.getSystemService(NotificationManager.class).createNotificationChannel(channel);
    }

    @Override public int onStartCommand(Intent intent, int flags, int id) {
        if (!Watcher.enabled(this) || !Watcher.live(this) || Watcher.pushReady(this)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        ensureChannel(this);
        Notification notification = new Notification.Builder(this, STATUS)
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle("InstaCashMart Admin")
            .setContentText("Connected")
            .setCategory(Notification.CATEGORY_SERVICE).setOngoing(false).setOnlyAlertOnce(true)
            .setContentIntent(PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE))
            .build();
        if (Build.VERSION.SDK_INT >= 34) startForeground(1, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        else startForeground(1, notification);
        running = true;
        Watcher.refresh(this);
        return START_STICKY;
    }

    @Override public void onDestroy() {
        running = false;
        Watcher.refresh(this);
        super.onDestroy();
    }
    @Override public IBinder onBind(Intent intent) { return null; }
}
