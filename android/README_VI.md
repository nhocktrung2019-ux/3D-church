# Church Acoustic Pro Android v4.6

Dự án Android Studio dạng WebView, đóng gói mã nguồn HTML v4.6 trong assets.

## Yêu cầu
- Android Studio phiên bản mới
- JDK 17
- Android SDK Platform 35
- Android Gradle Plugin 8.7.3
- Gradle 8.9

## Mở và build
1. Mở thư mục `android/` bằng Android Studio.
2. Chờ Gradle Sync tải các plugin/dependencies.
3. Chọn Build > Build Bundle(s) / APK(s) > Build APK(s).

Hoặc chạy ở máy đã cài Gradle 8.9:
```bash
gradle -p android assembleDebug
```

APK debug đầu ra:
`android/app/build/outputs/apk/debug/app-debug.apk`

## Quyền Android
- Internet: tải các thư viện giao diện/3D được tham chiếu qua CDN.
- Microphone: dùng RTA khi người dùng cấp quyền.
- File picker: nhập dữ liệu/tệp trong các chức năng có hỗ trợ.

Lưu ý: đây là APK debug, chưa phải bản release đã ký. Cần kiểm tra thực tế trên thiết bị Android, đặc biệt WebGL, microphone, quyền tệp và hiệu năng 3D.
