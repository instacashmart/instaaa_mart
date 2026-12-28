package in.instacashmart.admin;

import android.app.job.JobParameters;
import android.app.job.JobService;
import android.os.Handler;
import android.os.Looper;

/** Refreshes the connection and catches up on anything missed. */
public class WatchJob extends JobService {
    private static final long CHECK_MS = 45_000;
    private final Handler main = new Handler(Looper.getMainLooper());

    @Override
    public boolean onStartJob(JobParameters params) {
        if (!Watcher.enabled(this)) return false;
        Watcher.connect(this);
        if (WatchService.running == null) Watcher.startService(this);
        main.postDelayed(() -> finish(params), CHECK_MS);
        return true;
    }

    private void finish(JobParameters params) {
        if (WatchService.running == null) Watcher.disconnect();
        jobFinished(params, false);
    }

    @Override
    public boolean onStopJob(JobParameters params) {
        main.removeCallbacksAndMessages(null);
        return true;
    }
}
