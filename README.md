# 孕周手记（Android 第一期）

按第十一版设计实现的 Android 应用：设置孕周、按周提醒、手动产检、就医提示与来源说明。

## 包名

`io.github.gerbawn.pregnancyweeknotes`（对应公开仓库路径 `GerBawn/pregnancy-week-notes`）

## 本地构建

需要 JDK 17 与 Android SDK（platform 34、build-tools 34.0.0）。

```bash
cd android-app
./gradlew assembleDebug
```

APK：`android-app/app/build/outputs/apk/debug/app-debug.apk`

## GitHub Actions

推送或手动触发 `.github/workflows/android.yml` 会用 JDK 17 构建 debug APK，并作为 artifact `pregnancy-week-notes-debug` 上传。

## 不要提交

见根目录 `.gitignore`：`_tools/`、`android-app/local.properties`、`**/build/`、`*.apk`、`node_modules/`、模拟器与 `_research/` 等。

## 说明

- 界面资源在 `www/`，由 WebView + `WebViewAssetLoader` 加载
- 提醒通过 `AlarmManager` 本地通知，应用未打开也可按设定时间提醒
- 产检时间表以国内来源为准；WHO 仅作一般说明补充，不另列 8 次产检日程
