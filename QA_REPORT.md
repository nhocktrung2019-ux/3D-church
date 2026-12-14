# QA Report — Church Acoustic Pro Build 24.2

- Base: Build 24.1 repository source; existing UI and modules retained.
- Added Advanced Surface Acoustics module and synchronized `web/index.html` with Android WebView asset.
- Surface generation supports box walls, apse walls, two sloped gable roof planes, gable-end triangles, floor/stage slabs and estimated column side area.
- Material presets: plaster, concrete, wood, carpet, acoustic panel, glass, audience; octave bands 125, 250, 500, 1000, 2000, 4000 Hz.
- Added geometry validation and versioned surface JSON export.
- Regression test `tests/verify_build24_2_surfaces.js` covers patch count, positive areas, roof slope area, omission of opening markers, validation and material assignment.
- CI workflow now runs Build 24.1 and 24.2 tests before assembling the debug APK.
- Build 24.2 Android CI completed successfully on 2026-12-02; debug APK artifact uploaded (2,602,320 bytes).

## Known limitations
- Nave/transept/apse overlaps are not boolean-clipped; total patch area may double-count intersections.
- Column surface assumes 0.45 m square section because the source structure schema has no column cross-section.
- Openings are visual markers and are not subtracted from wall surfaces.
- Material absorption coefficients are indicative presets, not certified product data.
- Sabine estimates use reference box volume and uncorrected patch absorption; they are diagnostic only.
- No claim of validated 3D ray tracing, measured acoustic performance, physical Android device installation, or field calibration.


## Build 24.3 microphone QA
- Added a 2048-sample RMS input meter using AnalyserNode.getFloatTimeDomainData; display is explicitly dBFS and is not represented as calibrated dB SPL.
- Added track-ended handling, stop/reset behavior, and CI assertions for audio-only capture, Android RECORD_AUDIO declaration, track release, and no speaker loopback.
- Automated source-level checks do not prove microphone hardware operation, WebView permission prompt behavior on a physical Android device, or acoustic calibration. Those remain field tests.


## Build 24.4 microphone permission QA
- Native Android RECORD_AUDIO preflight now runs from the explicit RTA Start button action before WebView getUserMedia.
- WebChromeClient still grants only RESOURCE_AUDIO_CAPTURE and denies non-audio requests.
- Single in-flight permission request and JS allow/deny callback added.
- Automated source checks added. Physical Android dialog and hardware microphone testing remain outstanding.


## Build 24.5 QA — calculator removal and 3D workspace
- Removed standalone Build 22.1 calculator markup, script, module navigation, and stale recalc hook.
- Verified CBT model records remain in SPEAKER_DB; only the calculator module was removed.
- Added responsive 3D viewport styling, Fit and Fullscreen controls, and resize/orientation recovery.
- Android WebView index is synchronized byte-for-byte with web/index.html.
- Source-level regression checks added to CI. Actual GPU/WebGL, touch and fullscreen behavior still require physical-device testing.
