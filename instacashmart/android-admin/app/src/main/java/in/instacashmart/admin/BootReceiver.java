package in.instacashmart.admin;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        if (!Watcher.enabled(context)) return;
        Watcher.enable(context);
    }
}
