# Church Acoustic Pro — Build 24.2

## Thành phần
- `web/index.html`: ứng dụng Web tích hợp, giữ giao diện tổng thể và các module tích lũy.
- `android/`: dự án Android Studio Kotlin + WebViewAssetLoader; WebView asset đã đồng bộ Build 24.2.
- `.github/workflows/android-apk.yml`: CI chạy kiểm thử hình học và tự động build APK debug.

## Build 24.2 — Advanced Surface Acoustics
- Tạo surface patches từ mô hình nhà thờ 3D Build 24.0: tường bao, cung thánh, hai mặt mái nghiêng, hồi mái, sàn, sân khấu và cột.
- Mỗi patch có diện tích, tâm, pháp tuyến, nhóm, cấu kiện nguồn và vật liệu.
- Thư viện vật liệu tham khảo gồm vữa, bê tông, gỗ, thảm, tấm tiêu âm, kính và ghế + người nghe; hệ số hấp thụ octave 125–4000 Hz.
- Gán vật liệu theo nhóm, kiểm tra patch, xem tổng diện tích/hấp thụ tương đương và xuất Surface JSON.
- API: `window.acpAcousticSurfaceModel242` với `build()`, `validate()`, `getSurfaces()`, `getData()`.

## Chạy Web
Mở `web/index.html` bằng trình duyệt hiện đại. Các thư viện giao diện/3D vẫn tải từ CDN nên cần Internet.

## Android Studio
Yêu cầu JDK 17, Android SDK Platform 35, Android Gradle Plugin 8.7.3, Kotlin 2.0.21 và Gradle 8.9.
Build local: `gradle -p android --no-daemon assembleDebug`.

## APK thử nghiệm
Push lên nhánh `main` kích hoạt GitHub Actions. Tải artifact `Church-Acoustic-Pro-Build24.2-Experimental-APK` trong tab Actions. Đây là APK debug, chưa phải bản release ký chính thức.

## Kiểm thử
CI chạy:
- `node tests/verify_build24_1_bridge.js`
- `node tests/verify_build24_2_surfaces.js`

## Giới hạn kỹ thuật quan trọng
- Patch bề mặt là hình học tham số sơ bộ, chưa cắt boolean phần giao nhau giữa nave/transept/apse.
- Tiết diện cột giả định 0.45 × 0.45 m; marker cửa/cửa sổ không trừ khỏi diện tích tường.
- Hệ số hấp thụ là giá trị tham khảo, cần thay bằng dữ liệu hãng/đo đạc.
- RT60 Sabine hiển thị chỉ là chỉ báo sơ bộ. Build 24.2 chưa tự động cập nhật bộ giải RT60/ray tracing cũ và không tuyên bố ray tracing 3D đã được xác thực.


## Build 24.5 — Professional 3D Workspace
- Removed the standalone CBT / Line Array Calculator panel; CBT speaker models and speaker placement tools remain available.
- The 3D workspace has a larger responsive viewport, improved styling, Fit and Fullscreen controls, and viewport resize recovery.
- Web and Android WebView assets are kept identical.
- Run source regression checks with `node tests/verify_build24_5_workspace.js`.

## Build 24.6 — Professional 3D Acoustic Inspector
- Adds a compact live engineering inspector inside the 3D viewport with speaker count, distinct model count, nave dimensions, and selected-speaker position / Pan / Tilt / Gain.
- Adds a one-click JSON snapshot export for the current architecture and speaker layout. The snapshot is explicitly labeled as application state, not a calibrated acoustic measurement.
- Preserves the Build 24.5 responsive 3D workspace, Fit / Fullscreen controls, CBT speaker model library, and speaker placement workflow.
- Keeps `web/index.html` and the Android WebView asset synchronized.
- Run regression checks with `node tests/verify_build24_6_inspector.js`.
