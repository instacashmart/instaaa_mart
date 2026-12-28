package in.instacashmart.admin;

import android.app.job.JobInfo;
import android.app.job.JobScheduler;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.util.Log;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebView;

import java.util.concurrent.TimeUnit;

/** A hidden dashboard page (?watch) that listens for new customer requests. Main thread only. */
class Watcher {
    private static final int JOB = 1;
    private static WebView web;

    static SharedPreferences prefs(Context context) {
        return context.getSharedPreferences("app", Context.MODE_PRIVATE);
    }

    static boolean enabled(Context context) {
        return prefs(context).getBoolean("watch", false);
    }

    static void enable(Context context) {
        prefs(context).edit().putBoolean("watch", true).apply();
        // Safety net: reconnects every 15 minutes if Android stopped the service.
        JobScheduler jobs = context.getSystemService(JobScheduler.class);
        if (jobs.getPendingJob(JOB) == null) {
            jobs.schedule(new JobInfo.Builder(JOB, new ComponentName(context, WatchJob.class))
                    .setPeriodic(TimeUnit.MINUTES.toMillis(15))
                    .setRequiredNetworkType(JobInfo.NETWORK_TYPE_ANY)
                    .setPersisted(true)
                    .build());
        }
        startService(context);
    }

    static void disable(Context context) {
        prefs(context).edit().putBoolean("watch", false).apply();
        context.getSystemService(JobScheduler.class).cancel(JOB);
        context.stopService(new Intent(context, WatchService.class));
        disconnect();
    }

    static void startService(Context context) {
        try {
            context.startForegroundService(new Intent(context, WatchService.class));
        } catch (RuntimeException blocked) {
            // Android can refuse this from the background; the 15-minute job still checks.
            Log.w("Watcher", "Service not started", blocked);
        }
    }

    static void connect(Context context) {
        disconnect();
        Context app = context.getApplicationContext();
        web = Site.open(app, new Site() {
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                disconnect(); // The next job run reconnects.
                WatchService.showStatus(false);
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
