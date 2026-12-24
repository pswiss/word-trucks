package com.truckwords.game;

import android.app.Activity;
import android.app.ActivityManager;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.view.KeyEvent;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;

/** Shows the game, which is packed inside the app. The internet is used only to fetch word sets. */
public class Main extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private static final String LIBRARY = "https://raw.githubusercontent.com/pswiss/word-trucks/";
    private static final int PICK = 1;
    private static final int MAX_LIST = 60 * 1024 * 1024;
    private WebView web;
    private TextToSpeech tts;
    private volatile boolean ttsReady;
    /** True when the phone's voice is a man's: then it is pitched up like Luke's. */
    private volatile boolean lowVoice;
    /** True only while the "say it" game is open: then the volume buttons are the grown-up's secret signals. */
    private volatile boolean catchKeys;
    private String shared;
    private ValueCallback<Uri[]> picking;
    private boolean left;
    private boolean answered;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            getWindow().getAttributes().layoutInDisplayCutoutMode =
                    WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
        }
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                String url = r.getUrl().toString();
                if (!url.startsWith(ORIGIN)) {
                    // the word set library is the only place the page may reach
                    boolean web = url.startsWith("http:") || url.startsWith("https:");
                    return !web || url.startsWith(LIBRARY) ? null
                            : new WebResourceResponse("text/plain", "utf-8", 403, "Blocked", new HashMap<String, String>(),
                                    new ByteArrayInputStream(new byte[0]));
                }
                String path = r.getUrl().getPath().substring(1);
                try {
                    return new WebResourceResponse(type(path), path.endsWith("jpg") || path.endsWith("woff2") || path.endsWith("wasm") || path.endsWith("bin") ? null : "utf-8",
                            getAssets().open(path));
                } catch (IOException e) {
                    return null;
                }
            }

            /** Android may close the page to save memory while another app is in front. Then the game starts again. */
            @Override
            public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                startAgain();
                return true;
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                // the page may load itself again, and go nowhere else
                return !r.getUrl().toString().startsWith(ORIGIN);
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (picking != null) picking.onReceiveValue(null);
                picking = cb;
                String[] accept = p.getAcceptTypes();
                boolean image = accept != null && accept.length > 0 && accept[0].startsWith("image");
                Intent i = new Intent(image ? Intent.ACTION_GET_CONTENT : Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType(image ? "image/*" : "*/*");
                if (!image) {
                    // word sets: start in Downloads, and allow several at once
                    i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                    i.putExtra("android.provider.extra.INITIAL_URI",
                            Uri.parse("content://com.android.externalstorage.documents/document/primary%3ADownload"));
                }
                try {
                    startActivityForResult(i, PICK);
                } catch (ActivityNotFoundException e) {
                    picking = null;
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "Native");
        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status != TextToSpeech.SUCCESS) return;
                int r = tts.setLanguage(Locale.US);
                pickVoice();
                ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            }
        });
        tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
            @Override
            public void onStart(String id) {
            }

            @Override
            public void onDone(String id) {
                js("nativeSpoken(" + id + ")");
            }

            @Override
            public void onError(String id) {
                js("nativeSpoken(" + id + ")");
            }
        });
        // after a restart the shared list has been taken already
        if (state == null) takeShared(getIntent());
        setContentView(web);
        web.loadUrl(ORIGIN + "index.html");
    }

    /** Luke's recordings are a man's voice pitched up, so one of the phone's own male voices fits best, if it has one. */
    private void pickVoice() {
        try {
            for (Voice v : tts.getVoices()) {
                String n = v.getName().toLowerCase(Locale.US);
                if (n.matches("en-us-x-(iom|iol|tpd)-.*") && !v.isNetworkConnectionRequired()
                        && !v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)
                        && tts.setVoice(v) == TextToSpeech.SUCCESS) {
                    lowVoice = true;
                    return;
                }
            }
        } catch (RuntimeException e) {
            // some speech engines can't list their voices: keep the default one
        }
    }

    /** What the page can ask the phone to do. Only the packed page is ever loaded, so nothing else can reach this. */
    private class Bridge {
        @JavascriptInterface
        public void say(String text, float rate, float pitch, int id) {
            if (!ttsReady) {
                js("nativeSpoken(" + id + ")");
                return;
            }
            tts.setSpeechRate(rate);
            tts.setPitch(lowVoice ? pitch : 0.95f);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, String.valueOf(id));
        }

        @JavascriptInterface
        public void hush() {
            if (ttsReady) tts.stop();
        }

        @JavascriptInterface
        public boolean voice() {
            return ttsReady;
        }

        @JavascriptInterface
        public void keys(boolean on) {
            catchKeys = on;
        }

        /** The train game lies on its side, so that a whole sentence fits. */
        @JavascriptInterface
        public void wide(final boolean on) {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    setRequestedOrientation(on ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_FULL_USER);
                }
            });
        }

        @JavascriptInterface
        public void copy(String text) {
            final String t = text;
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    ClipboardManager c = (ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    c.setPrimaryClip(ClipData.newPlainText("Word set request", t));
                }
            });
        }

        /** Erases everything the app has stored, as "Clear storage" in the phone's settings does. Android then closes the app. */
        @JavascriptInterface
        public boolean erase() {
            ActivityManager m = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
            return m != null && m.clearApplicationUserData();
        }

        @JavascriptInterface
        public void restart() {
            runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    startAgain();
                }
            });
        }

        @JavascriptInterface
        public String shared() {
            synchronized (Main.this) {
                String s = shared;
                shared = null;
                return s == null ? "" : s;
            }
        }
    }

    private void js(final String code) {
        runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (web != null) web.evaluateJavascript(code, null);
            }
        });
    }

    /** Takes a word list that another app shared or opened with this one. */
    private void takeShared(Intent i) {
        if (i == null || (i.getFlags() & Intent.FLAG_ACTIVITY_LAUNCHED_FROM_HISTORY) != 0) return;
        String a = i.getAction();
        final Uri u;
        String text = null;
        if (Intent.ACTION_SEND.equals(a)) {
            text = i.getStringExtra(Intent.EXTRA_TEXT);
            u = (Uri) i.getParcelableExtra(Intent.EXTRA_STREAM);
        } else if (Intent.ACTION_VIEW.equals(a)) {
            u = i.getData();
        } else {
            return;
        }
        // only files that another app hands over, never this app's own files
        if (u == null || !"content".equals(u.getScheme())) {
            give(text);
            return;
        }
        new Thread(new Runnable() {
            @Override
            public void run() {
                try (InputStream in = getContentResolver().openInputStream(u)) {
                    ByteArrayOutputStream o = new ByteArrayOutputStream();
                    byte[] b = new byte[65536];
                    int n;
                    while ((n = in.read(b)) > 0) {
                        o.write(b, 0, n);
                        if (o.size() > MAX_LIST) return;
                    }
                    give(o.toString("UTF-8"));
                } catch (Exception e) {
                    give("?");
                }
            }
        }).start();
    }

    private void give(String text) {
        if (text == null) return;
        synchronized (this) {
            shared = text;
        }
        js("window.nativeShared&&nativeShared()");
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        takeShared(i);
    }

    @Override
    protected void onActivityResult(int code, int result, Intent data) {
        super.onActivityResult(code, result, data);
        if (code != PICK || picking == null) return;
        Uri[] got = null;
        if (result == RESULT_OK && data != null) {
            ClipData many = data.getClipData();
            if (many != null) {
                got = new Uri[many.getItemCount()];
                for (int n = 0; n < got.length; n++) got[n] = many.getItemAt(n).getUri();
            } else if (data.getData() != null) {
                got = new Uri[]{data.getData()};
            }
        }
        picking.onReceiveValue(got);
        picking = null;
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        if (catchKeys) {
            String k = null;
            switch (e.getKeyCode()) {
                case KeyEvent.KEYCODE_VOLUME_UP:
                case KeyEvent.KEYCODE_CAMERA:
                case KeyEvent.KEYCODE_ENTER:
                case KeyEvent.KEYCODE_HEADSETHOOK:
                    k = "up";
                    break;
                case KeyEvent.KEYCODE_VOLUME_DOWN:
                    k = "down";
                    break;
                default:
            }
            if (k != null) {
                if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) js("nativeKey('" + k + "')");
                return true;
            }
        }
        return super.dispatchKeyEvent(e);
    }

    private static String type(String p) {
        if (p.endsWith("html")) return "text/html";
        if (p.endsWith("js")) return "text/javascript";
        if (p.endsWith("txt")) return "text/plain";
        if (p.endsWith("json")) return "application/json";
        if (p.endsWith("wasm")) return "application/wasm";
        if (p.endsWith("bin")) return "application/octet-stream";
        if (p.endsWith("woff2")) return "font/woff2";
        return "image/jpeg";
    }

    @Override
    public void onWindowFocusChanged(boolean has) {
        super.onWindowFocusChanged(has);
        if (has) {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                    | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                    | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
        }
    }

    private void startAgain() {
        if (web == null) return;
        ViewGroup p = (ViewGroup) web.getParent();
        if (p != null) p.removeView(web);
        web.destroy();
        web = null;
        catchKeys = false;
        if (picking != null) picking = null;
        recreate();
    }

    @Override
    protected void onPause() {
        super.onPause();
        left = true;
        if (web != null) web.onPause();
    }

    /** On the way back the page is asked if it is awake. If it doesn't answer, the game starts again. */
    @Override
    protected void onResume() {
        super.onResume();
        if (web == null) return;
        web.onResume();
        if (!left) return;
        left = false;
        answered = false;
        final WebView asked = web;
        asked.invalidate();
        asked.evaluateJavascript("window.awake?awake():0", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                answered = true;
            }
        });
        asked.postDelayed(new Runnable() {
            @Override
            public void run() {
                if (!answered && !left && web == asked) startAgain();
            }
        }, 8000);
    }

    @Override
    protected void onDestroy() {
        tts.shutdown();
        if (web != null) web.destroy();
        web = null;
        super.onDestroy();
    }
}
