package in.instacashmart.admin;

import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;

public class WatchService extends Service {
    private static final int STATUS = 1;
    static WatchService running;

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (Build.VERSION.SDK_INT >= 34) {
            startForeground(STATUS, Alerts.status(this, false), ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
        } else {
            startForeground(STATUS, Alerts.status(this, false));
        }
        if (!Watcher.enabled(this)) {
            stopSelf();
            return START_NOT_STICKY;
        }
        running = this;
        Watcher.connect(this);
        return START_STICKY;
    }

    static void showStatus(boolean connected) {
        if (running != null) Alerts.manager(running).notify(STATUS, Alerts.status(running, connected));
    }

    @Override
    public void onDestroy() {
        running = null;
        Watcher.disconnect();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
