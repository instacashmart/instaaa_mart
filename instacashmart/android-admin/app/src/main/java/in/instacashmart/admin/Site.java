package in.instacashmart.admin;

import android.annotation.SuppressLint;
import android.content.Context;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.IOException;

/** Serves the dashboard packed in the APK at the shop's own address. */
class Site extends WebViewClient {
    static final String HOST = "www.instacashmart.in";
    static final String ADMIN = "https://" + HOST + "/admin";

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    static WebView open(Context context, Site client) {
        WebView web = new WebView(context);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        web.addJavascriptInterface(new Bridge(context.getApplicationContext()), "AdminAlerts");
        web.setWebViewClient(client);
        return web;
    }

    static boolean isAdminPage(Uri url) {
        return "https".equals(url.getScheme()) && HOST.equals(url.getHost()) && "/admin".equals(url.getPath());
    }

    @Override
    public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
        Uri url = request.getUrl();
        if (!HOST.equals(url.getHost()) || url.getPath() == null) return null;
        String path = isAdminPage(url) ? "/index.html" : url.getPath();
        try {
            return new WebResourceResponse(mime(path), "UTF-8", view.getContext().getAssets().open("web" + path));
        } catch (IOException notPacked) {
            return null; // Product photos come from the live website.
        }
    }

    @Override
    public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
        return !isAdminPage(request.getUrl());
    }

    private static String mime(String path) {
        switch (path.substring(path.lastIndexOf('.') + 1)) {
            case "html": return "text/html";
            case "js": return "text/javascript";
            case "css": return "text/css";
            case "svg": return "image/svg+xml";
            case "png": return "image/png";
            case "woff2": return "font/woff2";
            default: return "application/octet-stream";
        }
    }
}
