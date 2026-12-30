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
    @Override public int onStartCommand(Intent intent, int flags, int id) {
        if (!Watcher.enabled(this) || !Watcher.live(this)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        NotificationChannel channel = new NotificationChannel("connection_v2", "Live alerts", NotificationManager.IMPORTANCE_LOW);
        channel.setShowBadge(false);
        channel.setSound(null, null);
        getSystemService(NotificationManager.class).createNotificationChannel(channel);
        Notification notification = new Notification.Builder(this, channel.getId())
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle("Live alerts enabled")
            .setContentText("Manage in Dashboard › Menu")
            .setOngoing(true).setOnlyAlertOnce(true)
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
