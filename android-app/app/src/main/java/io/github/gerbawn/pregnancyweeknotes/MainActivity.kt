package io.github.gerbawn.pregnancyweeknotes

import android.Manifest
import android.annotation.SuppressLint
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.ImageDecoder
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Environment
import android.provider.MediaStore
import android.provider.Settings
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.core.content.FileProvider
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewClientCompat
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.FileOutputStream
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.ConcurrentHashMap

class MainActivity : AppCompatActivity() {
    private lateinit var webView: WebView
    private var backPending = false
    lateinit var updates: UpdateManager
        private set

    private val pendingImageRequests = ConcurrentHashMap<String, Boolean>()
    private var cameraOutputFile: File? = null
    private var cameraRequestId: String? = null

    private val requestPermission = registerForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { refreshNotificationSettings() }

    private val requestMediaPermission = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) { /* result handled by re-invoking pick after grant via JS retry */ }

    private val pickGallery = registerForActivityResult(
        ActivityResultContracts.GetContent()
    ) { uri ->
        val requestId = pendingImageRequests.keys.firstOrNull() ?: return@registerForActivityResult
        pendingImageRequests.clear()
        if (uri == null) {
            deliverImageResult(requestId, false, "已取消")
            return@registerForActivityResult
        }
        saveUriAsNoteImage(requestId, uri)
    }

    private val takePicture = registerForActivityResult(
        ActivityResultContracts.TakePicture()
    ) { ok ->
        val requestId = cameraRequestId
        cameraRequestId = null
        val file = cameraOutputFile
        cameraOutputFile = null
        if (requestId == null) return@registerForActivityResult
        if (!ok || file == null || !file.exists()) {
            deliverImageResult(requestId, false, "已取消")
            file?.delete()
            return@registerForActivityResult
        }
        try {
            val compressed = compressToNoteImage(file)
            file.delete()
            deliverImageResult(requestId, true, compressed.toString())
        } catch (e: Exception) {
            deliverImageResult(requestId, false, e.message ?: "保存照片失败")
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        ensureChannel()
        webView = WebView(this)
        setContentView(webView)

        val noteImagesDir = File(filesDir, "note-images").apply { mkdirs() }
        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .addPathHandler(
                "/note-images/",
                WebViewAssetLoader.InternalStoragePathHandler(this, noteImagesDir)
            )
            .build()

        val settings = webView.settings
        settings.javaScriptEnabled = true
        settings.domStorageEnabled = true
        settings.databaseEnabled = true
        settings.allowFileAccess = false
        settings.cacheMode = WebSettings.LOAD_DEFAULT
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            settings.safeBrowsingEnabled = true
        }

        webView.webViewClient = object : WebViewClientCompat() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? {
                return assetLoader.shouldInterceptRequest(request.url)
            }

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                val url = request.url.toString()
                if (url.startsWith("https://appassets.androidplatform.net/")) return false
                if (url.startsWith("http://") || url.startsWith("https://")) {
                    try {
                        startActivity(Intent(Intent.ACTION_VIEW, request.url))
                    } catch (_: Exception) {
                    }
                    return true
                }
                return false
            }
        }
        webView.webChromeClient = WebChromeClient()
        webView.addJavascriptInterface(AndroidBridge(this), "AndroidBridge")
        updates = UpdateManager(this) {
            if (this::webView.isInitialized && !isFinishing && !isDestroyed) {
                webView.evaluateJavascript(
                    "window.onNativeUpdateState && window.onNativeUpdateState()",
                    null
                )
            }
        }
        webView.loadUrl("https://appassets.androidplatform.net/assets/www/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (backPending) return
                backPending = true
                val callback = this
                webView.evaluateJavascript(
                    "(function(){try{return typeof window.handleAndroidBack==='function' && window.handleAndroidBack()===true;}catch(e){return false;}})()"
                ) { result ->
                    backPending = false
                    if (isFinishing || isDestroyed) return@evaluateJavascript
                    if (result != "true") {
                        callback.isEnabled = false
                        try {
                            onBackPressedDispatcher.onBackPressed()
                        } finally {
                            callback.isEnabled = true
                        }
                    }
                }
            }
        })

        maybeRequestNotificationPermission()
    }

    fun deliverHttpResult(requestId: String, ok: Boolean, status: Int, body: String) {
        runOnUiThread {
            if (!this::webView.isInitialized || isFinishing || isDestroyed) return@runOnUiThread
            val payload = JSONObject()
                .put("id", requestId)
                .put("ok", ok)
                .put("status", status)
                .put("body", body)
            val quoted = JSONObject.quote(payload.toString())
            val script =
                "(function(){try{var p=JSON.parse($quoted);window.__nativeHttpResult&&window.__nativeHttpResult(p.id,p.ok,p.status,p.body);}catch(e){}})()"
            webView.evaluateJavascript(script, null)
        }
    }

    fun deliverImageResult(requestId: String, ok: Boolean, jsonOrError: String) {
        runOnUiThread {
            if (!this::webView.isInitialized || isFinishing || isDestroyed) return@runOnUiThread
            val payload = JSONObject()
                .put("id", requestId)
                .put("ok", ok)
                .put("data", jsonOrError)
            val quoted = JSONObject.quote(payload.toString())
            val script =
                "(function(){try{var p=JSON.parse($quoted);window.__nativeImageResult&&window.__nativeImageResult(p.id,p.ok,p.data);}catch(e){}})()"
            webView.evaluateJavascript(script, null)
        }
    }

    fun pickNoteImage(requestId: String, fromCamera: Boolean) {
        if (fromCamera) {
            if (!ensureCameraPermission()) {
                deliverImageResult(requestId, false, "需要相机权限才能拍照")
                return
            }
            try {
                val dir = File(cacheDir, "camera").apply { mkdirs() }
                val file = File(dir, "capture-" + System.currentTimeMillis() + ".jpg")
                cameraOutputFile = file
                cameraRequestId = requestId
                val uri = FileProvider.getUriForFile(
                    this,
                    applicationContext.packageName + ".fileprovider",
                    file
                )
                takePicture.launch(uri)
            } catch (e: Exception) {
                deliverImageResult(requestId, false, e.message ?: "无法打开相机")
            }
            return
        }
        if (!ensureGalleryPermission()) {
            deliverImageResult(requestId, false, "需要相册权限才能选图")
            return
        }
        pendingImageRequests.clear()
        pendingImageRequests[requestId] = true
        pickGallery.launch("image/*")
    }

    private fun ensureCameraPermission(): Boolean {
        val granted = ContextCompat.checkSelfPermission(this, Manifest.permission.CAMERA) ==
            PackageManager.PERMISSION_GRANTED
        if (granted) return true
        requestMediaPermission.launch(arrayOf(Manifest.permission.CAMERA))
        return false
    }

    private fun ensureGalleryPermission(): Boolean {
        if (Build.VERSION.SDK_INT >= 33) {
            val granted = ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_IMAGES) ==
                PackageManager.PERMISSION_GRANTED
            if (granted) return true
            requestMediaPermission.launch(arrayOf(Manifest.permission.READ_MEDIA_IMAGES))
            return false
        }
        val granted = ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE) ==
            PackageManager.PERMISSION_GRANTED
        if (granted) return true
        requestMediaPermission.launch(arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE))
        return false
    }

    private fun saveUriAsNoteImage(requestId: String, uri: Uri) {
        try {
            val tmp = File(cacheDir, "picked-" + System.currentTimeMillis() + ".img")
            contentResolver.openInputStream(uri)?.use { input ->
                FileOutputStream(tmp).use { output -> input.copyTo(output) }
            } ?: throw IllegalStateException("无法读取图片")
            val json = compressToNoteImage(tmp)
            tmp.delete()
            deliverImageResult(requestId, true, json.toString())
        } catch (e: Exception) {
            deliverImageResult(requestId, false, e.message ?: "保存图片失败")
        }
    }

    private fun compressToNoteImage(source: File): JSONObject {
        val bitmap = decodeScaledBitmap(source, 1600)
            ?: throw IllegalStateException("无法解码图片")
        val dir = File(filesDir, "note-images").apply { mkdirs() }
        val name = "n-" + SimpleDateFormat("yyyyMMdd-HHmmss-SSS", Locale.US).format(Date()) + ".jpg"
        val outFile = File(dir, name)
        FileOutputStream(outFile).use { fos ->
            bitmap.compress(Bitmap.CompressFormat.JPEG, 82, fos)
        }
        if (!bitmap.isRecycled) bitmap.recycle()
        return JSONObject()
            .put("id", name)
            .put("name", name)
            .put("mime", "image/jpeg")
            .put("path", name)
    }

    private fun decodeScaledBitmap(file: File, maxSide: Int): Bitmap? {
        val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(file.absolutePath, bounds)
        var sample = 1
        val w = bounds.outWidth
        val h = bounds.outHeight
        while (w / sample > maxSide || h / sample > maxSide) sample *= 2
        val opts = BitmapFactory.Options().apply { inSampleSize = sample }
        return BitmapFactory.decodeFile(file.absolutePath, opts)
    }

    private fun ensureChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            val mgr = getSystemService(NotificationManager::class.java)
            val channel = NotificationChannel(
                ReminderScheduler.CHANNEL_ID,
                "孕周提醒",
                NotificationManager.IMPORTANCE_HIGH
            )
            channel.description = "每周要点与产检提醒"
            mgr.createNotificationChannel(channel)
        }
    }

    private fun maybeRequestNotificationPermission() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this, Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                requestPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
    }

    override fun onResume() {
        super.onResume()
        refreshNotificationSettings()
        if (this::webView.isInitialized && !isFinishing && !isDestroyed) {
            webView.evaluateJavascript(
                "window.onAppForeground && window.onAppForeground()",
                null
            )
        }
    }

    private fun refreshNotificationSettings() {
        if (this::webView.isInitialized && !isFinishing && !isDestroyed) {
            webView.evaluateJavascript(
                "window.refreshAndroidReminderPermissions && window.refreshAndroidReminderPermissions()",
                null
            )
        }
    }

    fun notificationPermissionStatus(): String {
        val runtimeGranted = Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU ||
            ContextCompat.checkSelfPermission(this, Manifest.permission.POST_NOTIFICATIONS) ==
            PackageManager.PERMISSION_GRANTED
        if (runtimeGranted && NotificationManagerCompat.from(this).areNotificationsEnabled()) {
            return "granted"
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU && !runtimeGranted &&
            shouldShowRequestPermissionRationale(Manifest.permission.POST_NOTIFICATIONS)
        ) {
            return "default"
        }
        return "denied"
    }

    fun enableNotificationsFromSettings() {
        if (notificationPermissionStatus() == "default" &&
            Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU
        ) {
            requestPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
            return
        }
        try {
            startActivity(
                Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS)
                    .putExtra(Settings.EXTRA_APP_PACKAGE, packageName)
            )
        } catch (_: Exception) {
            try {
                startActivity(
                    Intent(
                        Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", packageName, null)
                    )
                )
            } catch (_: Exception) {
            }
        }
    }
}
