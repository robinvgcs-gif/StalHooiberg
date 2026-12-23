package nl.hooiberg.stal;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.Window;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

import androidx.core.content.FileProvider;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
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
    private FrameLayout root;
    private TextView panel;
    private String lastError;
    private int crashes = 0;
    private boolean resumed = false;
    private volatile boolean ready = false;
    private final Handler ui = new Handler(Looper.getMainLooper());
    private volatile boolean busy = false;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        Window w = getWindow();
        w.setStatusBarColor(Color.parseColor("#7A1F17"));
        w.setNavigationBarColor(Color.parseColor("#4A2F1C"));

        setVolumeControlStream(android.media.AudioManager.STREAM_MUSIC); // volumeknoppen regelen het spelgeluid
        root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#FBF4E4"));
        setContentView(root);
        // Altijd vers laden: je voortgang staat in de opslag van het spel. Een bewaarde
        // WebView-toestand terugzetten kan mislukken en laat dan een leeg scherm achter.
        startGame(false);
    }

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    private void startGame(boolean offline) {
        ready = false;
        panel = null;
        root.removeAllViews();
        if (web != null) web.destroy();
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#FBF4E4"));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));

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
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage m) {
                if (!ready && m.messageLevel() == ConsoleMessage.MessageLevel.ERROR)
                    lastError = m.message() + " (" + m.lineNumber() + ")";
                return false;
            }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (offline && !"appassets.androidplatform.net".equals(u.getHost()))
                    return new WebResourceResponse("text/plain", "utf-8", new ByteArrayInputStream(new byte[0]));
                return loader.shouldInterceptRequest(u);
            }

            // Het tekenproces is gestopt (meestal te weinig geheugen): opnieuw beginnen in de lichte stand.
            @Override
            public boolean onRenderProcessGone(WebView view, RenderProcessGoneDetail detail) {
                if (view != web) return true;
                crashes++;
                root.removeAllViews();
                web.destroy();
                web = null;
                lastError = "Te weinig geheugen";
                if (crashes > 3) showPanel(); else startGame(offline);
                return true;
            }
        });
        web.loadUrl("https://appassets.androidplatform.net/assets/www/index.html" + (crashes > 0 ? "#laag" : ""));
        final WebView mine = web;
        ui.postDelayed(new Runnable() {
            @Override
            public void run() {
                if (ready || web != mine || isFinishing()) return;
                if (!resumed) { ui.postDelayed(this, 5000); return; }
                if (!offline) startGame(true); else showPanel();
            }
        }, 12000);
    }

    /** Noodscherm buiten de WebView om, zodat je nooit vastzit in een leeg scherm. */
    private void showPanel() {
        root.removeAllViews();
        if (web != null) { web.destroy(); web = null; }
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        l.setGravity(Gravity.CENTER);
        l.setPadding(60, 60, 60, 60);
        panel = new TextView(this);
        panel.setTextColor(Color.parseColor("#2A1D12"));
        panel.setTextSize(17);
        panel.setGravity(Gravity.CENTER);
        panel.setText("Het spel wil niet starten. Je voortgang is niet weg.\n\n"
                + (lastError == null ? "" : "Melding: " + lastError + "\n\n")
                + "Versie " + BuildConfig.VERSION_CODE);
        l.addView(panel);
        Button again = new Button(this);
        again.setText("Opnieuw proberen");
        again.setOnClickListener(v -> { crashes = Math.min(crashes, 1); startGame(false); });
        l.addView(again);
        Button upd = new Button(this);
        upd.setText("Nieuwe versie zoeken");
        upd.setOnClickListener(v -> new Bridge().checkUpdate(true));
        l.addView(upd);
        root.addView(l, new FrameLayout.LayoutParams(-1, -1));
    }

    /** Wordt vanuit het spel aangeroepen als window.Android. */
    public class Bridge {
        /** Het spel staat in beeld. */
        @JavascriptInterface
        public void ready() { ready = true; }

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
        runOnUiThread(() -> {
            if (panel != null) panel.setText(msg.startsWith("UPDATE:") ? "Er is een nieuwe versie." : msg);
            else if (web != null) web.evaluateJavascript(js, null);
        });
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
    protected void onPause() { super.onPause(); resumed = false; geluid(false); if (web != null) web.onPause(); }

    @Override
    protected void onResume() { super.onResume(); resumed = true; if (web != null) web.onResume(); geluid(true); }

    /** Geluid stil zodra je de app verlaat, en weer aan als je terugkomt. */
    private void geluid(boolean aan) {
        if (web != null && ready) web.evaluateJavascript("try{SND.hush(" + !aan + ")}catch(e){}", null);
    }

    @Override
    protected void onDestroy() {
        ui.removeCallbacksAndMessages(null);
        if (web != null) { root.removeAllViews(); web.destroy(); web = null; }
        super.onDestroy();
    }

    @SuppressWarnings("deprecation")
    @Override
    public void onBackPressed() {
        if (web == null || !ready) { finish(); return; }
        web.evaluateJavascript("(window.androidBack&&window.androidBack())?'1':'0'", v -> {
            if (v == null || !v.contains("1")) finish();
        });
    }
}
