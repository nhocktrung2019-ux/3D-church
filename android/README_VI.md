# Church Acoustic Pro Android — Build 24.1

Android Studio project dùng Kotlin và AndroidX WebViewAssetLoader để phục vụ HTML nội bộ từ HTTPS app-assets origin.

## Yêu cầu
- JDK 17, Android SDK Platform 35
- Android Gradle Plugin 8.7.3, Kotlin 2.0.21, Gradle 8.9

## Build APK thử nghiệm
```bash
gradle -p android --no-daemon assembleDebug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`.

Microphone chỉ được yêu cầu khi trang yêu cầu audio capture; chỉ tài nguyên audio capture được cấp. File picker chỉ mở theo thao tác nhập tệp của người dùng. APK debug không phải bản phát hành đã ký.
