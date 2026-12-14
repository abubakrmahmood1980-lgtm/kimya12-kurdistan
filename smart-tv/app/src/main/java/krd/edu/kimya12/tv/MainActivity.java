package krd.edu.kimya12.tv;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.Window;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

/**
 * Kimya 12 Kurdistan — Native 100% Offline Smart TV (Android TV / Google TV / Fire TV) Activity
 * Features Leanback 10-foot UI, full D-Pad/Channel/Number Remote Control bridge,
 * keep-screen-on study mode, and strict zero-network local asset serving.
 */
public class MainActivity extends Activity {

    private static final String VIRTUAL_HOST = "appassets.local";
    private static final String ENTRY_URL = "https://" + VIRTUAL_HOST + "/index.html?tv=1";

    private FrameLayout rootContainer;
    private WebView webView;
    private long lastBackPressedMs = 0L;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Keep Smart TV screen awake during lessons, diagrams, and simulations
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        rootContainer = new FrameLayout(this);
        rootContainer.setBackgroundColor(Color.parseColor("#061014"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#061014"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setScrollBarStyle(View.SCROLLBARS_INSIDE_OVERLAY);
        webView.setFocusable(true);
        webView.setFocusableInTouchMode(true);
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
        ));

        rootContainer.addView(webView);
        setContentView(rootContainer);

        enableImmersiveTVFullscreen();
        applyThemeColors("glass-dark");

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setTextZoom(100);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new OfflineAssetWebViewClient());
        webView.addJavascriptInterface(new TVBridge(), "kimyaTV");

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            webView.loadUrl(ENTRY_URL);
        }
        webView.requestFocus();
    }

    @SuppressWarnings("deprecation")
    private void enableImmersiveTVFullscreen() {
        Window window = getWindow();
        if (window == null) return;
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            window.setDecorFitsSystemWindows(false);
            WindowInsetsController ctrl = window.getInsetsController();
            if (ctrl != null) {
                ctrl.hide(WindowInsets.Type.statusBars() | WindowInsets.Type.navigationBars());
                ctrl.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            }
        } else {
            window.getDecorView().setSystemUiVisibility(
                    View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                            | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                            | View.SYSTEM_UI_FLAG_FULLSCREEN
                            | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
            );
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) {
            enableImmersiveTVFullscreen();
        }
    }

    private void applyThemeColors(String themeId) {
        int barColor;
        if ("academic-paper".equals(themeId) || "light".equals(themeId)) {
            barColor = Color.parseColor("#f7f6f2");
        } else if ("blueprint-chalk".equals(themeId)) {
            barColor = Color.parseColor("#051629");
        } else if ("gamified-vivid".equals(themeId)) {
            barColor = Color.parseColor("#10122b");
        } else {
            barColor = Color.parseColor("#061014");
        }
        if (rootContainer != null) rootContainer.setBackgroundColor(barColor);
        if (webView != null) webView.setBackgroundColor(barColor);
    }

    // Native TV Remote Control Key Interception (D-Pad, OK, Back, Channel +/-, Menu, 1-4)
    @Override
    public boolean dispatchKeyEvent(KeyEvent event) {
        if (event.getAction() == KeyEvent.ACTION_DOWN && webView != null) {
            String tvAction = mapRemoteKeyToAction(event.getKeyCode());
            if (tvAction != null) {
                if ("back".equals(tvAction)) {
                    handleTVBack();
                } else {
                    dispatchToWebTV(tvAction);
                }
                return true;
            }
        }
        return super.dispatchKeyEvent(event);
    }

    private String mapRemoteKeyToAction(int keyCode) {
        switch (keyCode) {
            case KeyEvent.KEYCODE_DPAD_UP:
                return "up";
            case KeyEvent.KEYCODE_DPAD_DOWN:
                return "down";
            case KeyEvent.KEYCODE_DPAD_LEFT:
                return "left";
            case KeyEvent.KEYCODE_DPAD_RIGHT:
                return "right";
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER:
            case KeyEvent.KEYCODE_NUMPAD_ENTER:
            case KeyEvent.KEYCODE_BUTTON_A:
                return "ok";
            case KeyEvent.KEYCODE_BACK:
            case KeyEvent.KEYCODE_ESCAPE:
            case KeyEvent.KEYCODE_BUTTON_B:
                return "back";
            case KeyEvent.KEYCODE_CHANNEL_UP:
            case KeyEvent.KEYCODE_PAGE_UP:
            case KeyEvent.KEYCODE_MEDIA_PREVIOUS:
                return "channel_up";
            case KeyEvent.KEYCODE_CHANNEL_DOWN:
            case KeyEvent.KEYCODE_PAGE_DOWN:
            case KeyEvent.KEYCODE_MEDIA_NEXT:
                return "channel_down";
            case KeyEvent.KEYCODE_SEARCH:
            case KeyEvent.KEYCODE_PROG_RED:
                return "search";
            case KeyEvent.KEYCODE_MENU:
            case KeyEvent.KEYCODE_INFO:
            case KeyEvent.KEYCODE_PROG_GREEN:
                return "tools";
            case KeyEvent.KEYCODE_1:
            case KeyEvent.KEYCODE_NUMPAD_1:
                return "1";
            case KeyEvent.KEYCODE_2:
            case KeyEvent.KEYCODE_NUMPAD_2:
                return "2";
            case KeyEvent.KEYCODE_3:
            case KeyEvent.KEYCODE_NUMPAD_3:
                return "3";
            case KeyEvent.KEYCODE_4:
            case KeyEvent.KEYCODE_NUMPAD_4:
                return "4";
            default:
                return null;
        }
    }

    private void dispatchToWebTV(String action) {
        if (webView == null) return;
        webView.evaluateJavascript(
                "if (window.__kimyaTVKey) { window.__kimyaTVKey('" + action + "'); }",
                null
        );
    }

    private void handleTVBack() {
        if (webView == null) {
            finish();
            return;
        }
        webView.evaluateJavascript(
                "(function(){ return window.__kimyaHandleBack ? Boolean(window.__kimyaHandleBack()) : false; })()",
                value -> {
                    if ("true".equals(value)) return;
                    long now = System.currentTimeMillis();
                    if (now - lastBackPressedMs < 2200L) {
                        finish();
                    } else {
                        lastBackPressedMs = now;
                        Toast.makeText(
                                MainActivity.this,
                                "بۆ دەرچوون لە ئەپەکە جارێکی تر BACK دابگرە",
                                Toast.LENGTH_SHORT
                        ).show();
                    }
                }
        );
    }

    private class OfflineAssetWebViewClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            if (url == null) return forbiddenResponse();
            String scheme = url.getScheme();
            String host = url.getHost();
            if (!"https".equalsIgnoreCase(scheme) || !VIRTUAL_HOST.equalsIgnoreCase(host)) {
                return forbiddenResponse();
            }

            String rawPath = url.getPath();
            if (rawPath == null || rawPath.isEmpty() || "/".equals(rawPath)) {
                rawPath = "index.html";
            } else if (rawPath.startsWith("/")) {
                rawPath = rawPath.substring(1);
            }
            if (rawPath.contains("..") || rawPath.startsWith("/")) {
                return forbiddenResponse();
            }

            try {
                InputStream stream = getAssets().open("www/" + rawPath);
                String mime = detectMimeType(rawPath);
                String encoding = isTextMime(mime) ? "UTF-8" : null;
                Map<String, String> headers = new HashMap<>();
                headers.put("Access-Control-Allow-Origin", "https://" + VIRTUAL_HOST);
                headers.put("Cache-Control", "no-cache");
                return new WebResourceResponse(mime, encoding, 200, "OK", headers, stream);
            } catch (IOException ex) {
                return notFoundResponse();
            }
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri url = request.getUrl();
            return !(url != null
                    && "https".equalsIgnoreCase(url.getScheme())
                    && VIRTUAL_HOST.equalsIgnoreCase(url.getHost()));
        }
    }

    private WebResourceResponse forbiddenResponse() {
        return new WebResourceResponse("text/plain", "UTF-8", 403, "Forbidden", null, new ByteArrayInputStream(new byte[0]));
    }

    private WebResourceResponse notFoundResponse() {
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, new ByteArrayInputStream(new byte[0]));
    }

    private static String detectMimeType(String path) {
        String lower = path.toLowerCase(Locale.ROOT);
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs") || lower.endsWith(".cjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".gif")) return "image/gif";
        if (lower.endsWith(".ico")) return "image/x-icon";
        if (lower.endsWith(".ttf")) return "font/ttf";
        if (lower.endsWith(".otf")) return "font/otf";
        if (lower.endsWith(".woff")) return "font/woff";
        if (lower.endsWith(".woff2")) return "font/woff2";
        if (lower.endsWith(".json")) return "application/json";
        return "application/octet-stream";
    }

    private static boolean isTextMime(String mime) {
        return mime.startsWith("text/")
                || "application/javascript".equals(mime)
                || "application/json".equals(mime)
                || "image/svg+xml".equals(mime);
    }

    public class TVBridge {
        @JavascriptInterface
        public boolean isTV() {
            return true;
        }

        @JavascriptInterface
        public void setTheme(final String themeId) {
            runOnUiThread(() -> applyThemeColors(themeId));
        }

        @JavascriptInterface
        public void exitApp() {
            runOnUiThread(MainActivity.this::finish);
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onResume() {
        super.onResume();
        enableImmersiveTVFullscreen();
        if (webView != null) {
            webView.onResume();
            webView.requestFocus();
        }
    }

    @Override
    protected void onPause() {
        if (webView != null) webView.onPause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            rootContainer.removeView(webView);
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
