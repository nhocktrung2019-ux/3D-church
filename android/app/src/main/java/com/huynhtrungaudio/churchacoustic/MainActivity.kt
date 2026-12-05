package com.huynhtrungaudio.churchacoustic

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Bundle
import android.webkit.*
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.content.ContextCompat
import androidx.webkit.WebViewAssetLoader

class MainActivity : ComponentActivity() {
    private lateinit var web: WebView
    private var pendingPermission: PermissionRequest? = null
    private var pendingJsPermissionCallback = false
    private var permissionRequestInFlight = false
    private var fileCallback: ValueCallback<Array<Uri>>? = null

    private val audioPermission =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
            permissionRequestInFlight = false
            val request = pendingPermission
            pendingPermission = null
            if (granted && request != null) {
                request.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE))
            } else {
                request?.deny()
            }
            if (pendingJsPermissionCallback) {
                pendingJsPermissionCallback = false
                if (::web.isInitialized && !isFinishing) {
                    web.evaluateJavascript("window.onNativeMicPermissionResult && window.onNativeMicPermissionResult($granted)", null)
                }
            }
        }

    private val filePicker =
        registerForActivityResult(ActivityResultContracts.StartActivityForResult()) { result ->
            val data = if (result.resultCode == RESULT_OK)
                WebChromeClient.FileChooserParams.parseResult(result.resultCode, result.data)
            else null
            fileCallback?.onReceiveValue(data)
            fileCallback = null
        }

    private inner class ChurchMicBridge {
        @JavascriptInterface
        fun requestPermission() {
            runOnUiThread { requestMicPermissionFromWeb() }
        }
    }

    private fun requestMicPermissionFromWeb() {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO)
            == PackageManager.PERMISSION_GRANTED) {
            web.evaluateJavascript("window.onNativeMicPermissionResult && window.onNativeMicPermissionResult(true)", null)
            return
        }
        if (permissionRequestInFlight) return
        pendingJsPermissionCallback = true
        permissionRequestInFlight = true
        audioPermission.launch(Manifest.permission.RECORD_AUDIO)
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        web = WebView(this)
        setContentView(web)
        web.addJavascriptInterface(ChurchMicBridge(), "ChurchMic")
        val loader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this)).build()
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.allowFileAccess = false
        web.settings.allowContentAccess = true
        web.settings.mediaPlaybackRequiresUserGesture = false
        web.settings.javaScriptCanOpenWindowsAutomatically = false
        web.settings.setSupportMultipleWindows(false)
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) =
                loader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url
                return if (url.host == "appassets.androidplatform.net") false else {
                    if (url.scheme == "https") startActivity(Intent(Intent.ACTION_VIEW, url))
                    true
                }
            }
        }
        web.webChromeClient = object : WebChromeClient() {
            override fun onPermissionRequest(request: PermissionRequest) {
                runOnUiThread {
                    val audioOnly = request.resources.isNotEmpty() && request.resources.all {
                        it == PermissionRequest.RESOURCE_AUDIO_CAPTURE
                    }
                    if (!audioOnly) {
                        request.deny()
                        return@runOnUiThread
                    }
                    if (ContextCompat.checkSelfPermission(this@MainActivity, Manifest.permission.RECORD_AUDIO)
                        == PackageManager.PERMISSION_GRANTED) {
                        request.grant(arrayOf(PermissionRequest.RESOURCE_AUDIO_CAPTURE))
                    } else if (!permissionRequestInFlight && pendingPermission == null) {
                        pendingPermission = request
                        permissionRequestInFlight = true
                        audioPermission.launch(Manifest.permission.RECORD_AUDIO)
                    } else {
                        request.deny()
                    }
                }
            }

            override fun onShowFileChooser(view: WebView, callback: ValueCallback<Array<Uri>>,
                params: FileChooserParams): Boolean {
                fileCallback?.onReceiveValue(null)
                fileCallback = callback
                val intent = Intent(Intent.ACTION_GET_CONTENT).apply {
                    addCategory(Intent.CATEGORY_OPENABLE)
                    type = "*/*"
                }
                filePicker.launch(intent)
                return true
            }
        }
        if (savedInstanceState == null)
            web.loadUrl("https://appassets.androidplatform.net/assets/index.html")
        else web.restoreState(savedInstanceState)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        web.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        if (web.canGoBack()) web.goBack() else super.onBackPressed()
    }

    override fun onDestroy() {
        fileCallback?.onReceiveValue(null)
        fileCallback = null
        pendingPermission?.deny()
        pendingPermission = null
        pendingJsPermissionCallback = false
        web.destroy()
        super.onDestroy()
    }
}
