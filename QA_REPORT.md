# QA Report — Church Acoustic Pro Build 24.1

- Base source: Library Build 24.0 HTML, 491,285 bytes.
- Cumulative HTML output: 499,148 bytes.
- Inline JavaScript blocks: 53; all passed `node --check`.
- HTML IDs: 659; duplicate IDs: 0.
- Bridge smoke test: PASS — architecture dimensions, roof rise, stage/audience dimensions transfer to Room Geometry 23.1 and Room Simulation Core 23.7.
- Android manifest XML parse: PASS.
- Android source ZIP integrity: PASS.
- GitHub Actions run #10: SUCCESS. Debug APK assembled, output verified, SHA-256 checksum generated, artifact uploaded.
- APK: 2,658,800 bytes.
- APK SHA-256: `cb773bd611e4b6545976f132a416acb057bfd13050e9c009f5abb2cfc93c0429`.
- APK installation/device testing: NOT RUN. No physical Android device or emulator test was performed.
- Browser visual QA and acoustic measurement validation: NOT RUN.

Limitations: bridge creates a new room snapshot but does not automatically recalculate RT60, reflection or ray tracing. Roof rise remains metadata in the legacy rectangular room core. Architecture is schematic massing, not CAD/BIM/IFC.
