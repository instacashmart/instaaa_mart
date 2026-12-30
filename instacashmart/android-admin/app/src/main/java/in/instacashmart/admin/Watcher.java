package in.instacashmart.admin;

import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;

import java.util.concurrent.TimeUnit;

/** A hidden dashboard page (?watch) that listens for new customer requests. Main thread only. */
class Watcher {
    private static final int JOB = 1;
    private static WebView web;
    private static boolean visible;
    private static boolean checking;

    static void setVisible(Context context, boolean value) {
        visible = value;
        refresh(context);
    }

    static void setChecking(Context context, boolean value) {
        checking = value;
        if (value && enabled(context)) {
            connect(context);
            if (!visible) startService(context);
        }
        refresh(context);
    }

    static boolean live(Context context) {
        return prefs(context).getBoolean("liveAlerts", true);
    }

    static void setLive(Context context, boolean value) {
        prefs(context).edit().putBoolean("liveAlerts", value).apply();
        if (!value) context.stopService(new Intent(context, LiveAlertsService.class));
        refresh(context);
    }

    static boolean pushReady(Context context) {
        return prefs(context).getBoolean("pushReady", false);
    }

    static void startService(Context context) {
        if (!enabled(context) || !live(context) || pushReady(context) || LiveAlertsService.running) return;
        try {
            context.startForegroundService(new Intent(context, LiveAlertsService.class));
        } catch (RuntimeException blocked) {
            // Keep the user's preference. Retry on the next foreground visit or scheduled check.
            android.util.Log.w("Watcher", "Android deferred the service start", blocked);
        }
    }

    static void refresh(Context context) {
        if (pushReady(context) && LiveAlertsService.running)
            context.stopService(new Intent(context, LiveAlertsService.class));
        if (visible) startService(context);
        if (enabled(context) && (visible || checking || LiveAlertsService.running)) {
            if (web == null) connect(context);
        } else {
            disconnect();
        }
    }

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("app", Context.MODE_PRIVATE);
    }

    static boolean enabled(Context context) {
        return prefs(context).getBoolean("watch", false);
    }

    static void enable(Context context) {
        prefs(context).edit().putBoolean("watch", true).apply();
        // Android schedules background sync without a persistent notification.
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        if (jobs.getPendingJob(JOB) == null) {
            jobs.schedule(new JobInfo.Builder(JOB, new ComponentName(context, WatchJob.class))
                    .setPeriodic(TimeUnit.MINUTES.toMillis(15))
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                    .setPersisted(true)
                    .build());
        }
        startService(context);
        if (visible && web == null) connect(context);
    }

    static void disable(Context context) {
        prefs(context).edit().putBoolean("watch", false).apply();
        context.getSystemService(JobScheduler.class).cancel(JOB);
        Push.clear(context);
        prefs(context).edit().remove("pushReady").remove("pushToken").remove("adminUid").apply();
        checking = false;
        context.stopService(new Intent(context, LiveAlertsService.class));
        disconnect();
    }

    static void connect(Context context) {
        disconnect();
        Context app = context.getApplicationContext();
        web = Site.open(app, new Site() {
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                disconnect(); // The next job run reconnects.
                refresh(app);
                return true;
            }
        });
        web.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);
        web.loadUrl(Site.ADMIN + "?watch");
    }

    static void disconnect() {
        if (web != null) web.destroy();
        web = null;
    }
}
