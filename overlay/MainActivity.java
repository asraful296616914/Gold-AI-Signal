package com.goldai.signal;

import android.Manifest;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;
import android.webkit.WebView;

import java.io.ByteArrayOutputStream;
import java.io.InputStream;

import androidx.activity.OnBackPressedCallback;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;
import com.google.firebase.messaging.FirebaseMessaging;

public class MainActivity extends BridgeActivity {

    private String shellJs = "";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        loadShell();
        installShell();
        installBackHandler();
        SignalMessagingService.ensureChannel(this);
        askNotificationPermission();
        subscribeToSignals();
    }

    private void askNotificationPermission() {
        if (Build.VERSION.SDK_INT >= 33
                && ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS)
                != PackageManager.PERMISSION_GRANTED) {
            ActivityCompat.requestPermissions(this, new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1001);
        }
    }

    private void subscribeToSignals() {
        try {
            FirebaseMessaging.getInstance().subscribeToTopic("signals");
        } catch (Exception ignored) {
            // Firebase is not configured in this build (no google-services.json): app still works, push is off.
        }
    }

    /** App-only mobile UI (hamburger menu) lives in www/shell.js and is injected into the live site. */
    private void loadShell() {
        try (InputStream is = getAssets().open("public/shell.js");
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = is.read(buf)) > 0) {
                out.write(buf, 0, n);
            }
            shellJs = out.toString("UTF-8");
        } catch (Exception ignored) {
            shellJs = "";
        }
    }

    private void installShell() {
        if (shellJs.isEmpty() || getBridge() == null) {
            return;
        }
        getBridge().getWebView().setWebViewClient(new BridgeWebViewClient(getBridge()) {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                if (url != null && url.contains("goldailab.up.railway.app")) {
                    view.evaluateJavascript(shellJs, null);
                }
            }
        });
    }

    /** Back button: close menu / go to the app home page; on home it minimises the app. */
    private void installBackHandler() {
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (getBridge() == null) {
                    moveTaskToBack(true);
                    return;
                }
                getBridge().getWebView().evaluateJavascript(
                        "(function(){try{return window.__giBack?window.__giBack():'0'}catch(e){return '0'}})()",
                        value -> {
                            if (value != null && value.contains("1")) {
                                return;
                            }
                            moveTaskToBack(true);
                        });
            }
        });
    }
}
