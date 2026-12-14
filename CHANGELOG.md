# Changelog — Build 24.2

## Added
- Added Advanced Surface Acoustics module, deriving planar surface patches from the parametric church model.
- Segmented gable roofs into two true sloped planes plus triangular gable-end patches; added wall, apse, slab/stage and column surface estimates.
- Added material library presets (plaster, concrete, wood, carpet, acoustic panel, glass, audience) with octave-band absorption coefficients from 125 Hz to 4 kHz.
- Added per-group material assignment, geometry validation, surface metrics and versioned JSON export.
- Added Node regression tests for geometry, roof slope area, unique patch IDs, normals and material overrides; CI runs both Build 24.1 and 24.2 tests before APK assembly.
- Synced Android WebView asset to Build 24.2 and retained existing modules and UI layout.

## Engineering limits
- Surface patches are preliminary and are not boolean-clipped at nave/transept/apse intersections.
- Column side area uses an assumed 0.45 m square section; openings are markers and are not deducted from wall area.
- Absorption values are indicative presets, not certified product data or field measurements.
- Sabine display is a rough indicator only; Build 24.2 does not silently replace legacy RT60 or claim validated 3D ray tracing.
 — Build 24.1
- Added Architecture / Acoustic Geometry Bridge from 3D Church Structure 24.0 to Room Geometry 23.1 and Room Simulation Core 23.7.
- Added a versioned bridge snapshot JSON export and integration validation.
- Improved Android WebView microphone permission handling and file chooser support.
- Added GitHub Actions experimental debug APK build and SHA-256 checksum.
- Preserved cumulative acoustic modules and legacy project formats.


## Build 24.3 — Microphone diagnostics
- Added live input RMS meter (dBFS) beside the RTA input controls to distinguish a granted microphone from a signal actually arriving.
- Added microphone-track interruption handling and explicit reset of the input meter when RTA stops.
- Kept capture audio-only, disabled echo cancellation/noise suppression/automatic gain control for measurement, and avoided routing microphone audio to speakers.
- Added automated microphone integration checks to CI; hardware microphone and calibrated SPL validation still require a physical-device test.


## Build 24.4 — Android microphone permission preflight
- Added a native Android permission bridge called directly from the RTA Start button before WebView requests the audio stream.
- Android runtime permission result is returned to the page; getUserMedia starts only after permission is granted.
- Kept WebChromeClient audio-only permission handling as a second authorization gate and denied non-audio capture requests.
- Added single-flight protection against duplicate permission dialogs and source-level regression tests.
- Physical-device prompt behavior still requires validation on the installed APK.


## Build 24.5 — CBT calculator removal & professional 3D workspace
- Removed the standalone Build 22.1 Line Array / CBT calculator panel, navigation entry, and stale recalculation hook.
- Retained CBT loudspeaker model entries in the speaker database and existing speaker placement/editing workflows.
- Expanded the 3D viewport responsively for desktop and Android; refreshed technical styling and toolbar touch targets.
- Added Fit and Fullscreen controls plus resize/orientation recovery for the Three.js viewport.
- Synchronized the Android WebView asset with the canonical web application.
- Added automated source checks for calculator removal, CBT model preservation, 3D controls, and Web/Android asset parity.
- This UI upgrade does not claim new acoustic prediction accuracy or replace physical calibration.
