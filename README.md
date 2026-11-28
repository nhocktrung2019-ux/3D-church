# Church Acoustic Pro

Repository chính thức cho dự án Church Acoustic Pro.

## Thành phần
- `web/index.html`: bản HTML Church Acoustic 3D Pro v4.6.
- `android/`: dự án Android Studio dạng WebView, đóng gói cùng HTML trong `app/src/main/assets/index.html`.
- `.github/workflows/android-apk.yml`: tự động build APK debug và lưu APK dưới dạng workflow artifact.

## Chạy Web
Mở `web/index.html` bằng trình duyệt hiện đại. Một số thư viện giao diện/3D được tải từ CDN nên cần kết nối Internet.

## Android Studio
Mở thư mục `android/` bằng Android Studio (JDK 17, Android SDK Platform 35). Dự án dùng Android Gradle Plugin 8.7.3 và Gradle 8.9.
Có thể build bằng lệnh `gradle -p android assembleDebug`.

## Tự động build APK
Mỗi lần push lên nhánh `main`, GitHub Actions sẽ build `android/app/build/outputs/apk/debug/app-debug.apk` và upload artifact tên `Church-Acoustic-Pro-debug-apk`. Có thể chạy thủ công trong tab Actions.

## Ghi chú kỹ thuật
APK hiện là bản debug để kiểm thử/cài đặt nội bộ; chưa phải bản release đã ký để phát hành. Mô hình SPL/RT60 và các mô phỏng là công cụ ước lượng theo giả định được mô tả trong ứng dụng, không thay thế phép đo hiện trường hoặc xác nhận kỹ thuật âm học.
