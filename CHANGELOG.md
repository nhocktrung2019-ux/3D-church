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
