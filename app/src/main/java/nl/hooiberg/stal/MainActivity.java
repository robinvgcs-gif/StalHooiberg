package nl.hooiberg.stal;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

/** Stal de Hooiberg: het spel draait in een WebView vanuit de app zelf, ook zonder internet. */
public class MainActivity extends Activity {
    private static final String RELEASES =
            "https://api.github.com/repos/robinvgcs-gif/StalHooiberg/releases/latest";
    private WebView web;
    private volatile boolean busy = false;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        Window w = getWindow();
        w.setStatusBarColor(Color.parseColor("#7A1F17"));
        w.setNavigationBarColor(Color.parseColor("#4A2F1C"));

        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#FBF4E4"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // voor het opslaan van je spel
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "Android");

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                return loader.shouldInterceptRequest(request.getUrl());
            }
        });

        if (saved != null) web.restoreState(saved);
        else web.loadUrl("https://appassets.androidplatform.net/assets/www/index.html");
    }

    /** Wordt vanuit het spel aangeroepen als window.Android. */
    public class Bridge {
        @JavascriptInterface
        public int version() { return BuildConfig.VERSION_CODE; }

        @JavascriptInterface
        public void checkUpdate(boolean loud) {
            if (busy) { if (loud) say("Er wordt al naar een update gezocht…"); return; }
            busy = true;
            new Thread(() -> { try { check(loud); } finally { busy = false; } }).start();
        }
    }

    private void say(String msg) {
        final String js = "window.onUpdateStatus&&window.onUpdateStatus(" + JSONObject.quote(msg) + ")";
        runOnUiThread(() -> web.evaluateJavascript(js, null));
    }

    private HttpURLConnection open(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setInstanceFollowRedirects(true);
        c.setRequestProperty("User-Agent", "StalDeHooiberg-app");
        return c;
    }

    private void check(boolean loud) {
        try {
            if (loud) say("Zoeken naar een nieuwe versie…");
            HttpURLConnection c = open(RELEASES);
            c.setRequestProperty("Accept", "application/vnd.github+json");
            int code = c.getResponseCode();
            if (code != 200) {
                if (loud) say(code == 404
                        ? "Geen update gevonden. Staat de GitHub-repository op openbaar?"
                        : "Kon niet op updates controleren (code " + code + ").");
                return;
            }
            JSONObject o = new JSONObject(readAll(c.getInputStream()));
            int latest = Integer.parseInt(o.getString("tag_name").replaceAll("\\D", ""));
            if (latest <= BuildConfig.VERSION_CODE) {
                if (loud) say("Je hebt al de nieuwste versie (versie " + BuildConfig.VERSION_CODE + ").");
                return;
            }
            String apk = null;
            JSONArray assets = o.getJSONArray("assets");
            for (int i = 0; i < assets.length(); i++) {
                JSONObject a = assets.getJSONObject(i);
                if (a.getString("name").endsWith(".apk")) apk = a.getString("browser_download_url");
            }
            if (apk == null) { if (loud) say("De nieuwe versie heeft nog geen APK."); return; }
            if (!loud) { say("UPDATE:" + latest); return; }
            say("Versie " + latest + " wordt gedownload…");
            File f = new File(getExternalFilesDir(null), "update.apk");
            HttpURLConnection d = open(apk);
            int dc = d.getResponseCode();
            if (dc != 200) { say("Downloaden mislukt (code " + dc + ")."); return; }
            try (InputStream in = d.getInputStream(); OutputStream out = new FileOutputStream(f)) {
                byte[] buf = new byte[16384];
                int n;
                while ((n = in.read(buf)) > 0) out.write(buf, 0, n);
            }
            say("Download klaar. Kies Installeren om bij te werken. Je voortgang blijft bewaard.");
            runOnUiThread(() -> install(f));
        } catch (Exception e) {
            if (loud) say("Geen verbinding met GitHub. Controleer je internet.");
        }
    }

    private void install(File f) {
        if (!getPackageManager().canRequestPackageInstalls()) {
            say("Geef Stal de Hooiberg toestemming om updates te installeren en tik daarna nog eens op Update zoeken.");
            startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                    Uri.parse("package:" + getPackageName())));
            return;
        }
        Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", f);
        Intent i = new Intent(Intent.ACTION_VIEW);
        i.setDataAndType(u, "application/vnd.android.package-archive");
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
        startActivity(i);
    }

    private static String readAll(InputStream in) throws Exception {
        ByteArrayOutputStream b = new ByteArrayOutputStream();
        byte[] buf = new byte[8192];
        int n;
        while ((n = in.read(buf)) > 0) b.write(buf, 0, n);
        in.close();
        return b.toString("UTF-8");
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); web.onResume(); }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.androidBack&&window.androidBack())?'1':'0'", v -> {
            if (v == null || !v.contains("1")) finish();
        });
    }
}
