# QA Report — Church Acoustic Pro Build 24.2

- Base: Build 24.1 repository source; existing UI and modules retained.
- Added Advanced Surface Acoustics module and synchronized `web/index.html` with Android WebView asset.
- Surface generation supports box walls, apse walls, two sloped gable roof planes, gable-end triangles, floor/stage slabs and estimated column side area.
- Material presets: plaster, concrete, wood, carpet, acoustic panel, glass, audience; octave bands 125, 250, 500, 1000, 2000, 4000 Hz.
- Added geometry validation and versioned surface JSON export.
- Regression test `tests/verify_build24_2_surfaces.js` covers patch count, positive areas, roof slope area, omission of opening markers, validation and material assignment.
- CI workflow now runs Build 24.1 and 24.2 tests before assembling the debug APK.
- APK build and CI test status: pending the Build 24.2 workflow run.

## Known limitations
- Nave/transept/apse overlaps are not boolean-clipped; total patch area may double-count intersections.
- Column surface assumes 0.45 m square section because the source structure schema has no column cross-section.
- Openings are visual markers and are not subtracted from wall surfaces.
- Material absorption coefficients are indicative presets, not certified product data.
- Sabine estimates use reference box volume and uncorrected patch absorption; they are diagnostic only.
- No claim of validated 3D ray tracing, measured acoustic performance, physical Android device installation, or field calibration.
