# Church Acoustic Pro — Build 24.1

## Thành phần
- `web/index.html`: ứng dụng Web tích hợp Build 24.1.
- `android/`: dự án Android Studio Kotlin + WebViewAssetLoader.
- `.github/workflows/android-apk.yml`: tự động build APK debug và upload artifact.

## Build 24.1
- Bridge đồng bộ kích thước kiến trúc 3D 24.0 sang Room Geometry 23.1 và Room Simulation Core 23.7.
- Đồng bộ rộng, dài tổng, cao tường, độ nâng mái, bục và vùng khán giả.
- Xuất snapshot JSON phiên bản 24.1 và kiểm tra trạng thái tích hợp.
- Android WebView dùng HTTPS asset origin, quyền microphone theo yêu cầu audio capture và file picker cho nhập JSON.

## Chạy Web
Mở `web/index.html` bằng trình duyệt hiện đại. Thư viện giao diện/3D hiện vẫn tải từ CDN nên cần Internet.

## Android Studio
Yêu cầu JDK 17, Android SDK Platform 35, Android Gradle Plugin 8.7.3, Kotlin 2.0.21 và Gradle 8.9.
Build local: `gradle -p android --no-daemon assembleDebug`.

## APK thử nghiệm
Push lên nhánh `main` sẽ kích hoạt GitHub Actions. Mở tab Actions và tải artifact `Church-Acoustic-Pro-Build24.1-Experimental-APK`. Đây là APK debug, chưa ký release và chưa được xác nhận tương thích trên mọi thiết bị.

## Giới hạn kỹ thuật
Bridge cập nhật hình học và tạo Room Core snapshot; không tự chạy lại RT60, reflection hoặc ray tracing. Room Core hiện lưu độ nâng mái dạng metadata trên baseline hình hộp. Cần chạy lại từng bộ giải và xác minh bằng phép đo hiện trường.
