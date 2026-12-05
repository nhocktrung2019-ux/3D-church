'use strict';
const fs = require('fs');
const html = fs.readFileSync('web/index.html', 'utf8');
const native = fs.readFileSync('android/app/src/main/java/com/huynhtrungaudio/churchacoustic/MainActivity.kt', 'utf8');
const manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml', 'utf8');
const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
const checks = [
  ['RTA audio-only capture', /getUserMedia\(\{audio,video:false\}\)/.test(html)],
  ['31-band RTA centres', /RTA32_CENTERS\s*=\s*\[/.test(html) && (html.match(/RTA32_CENTERS\s*=\s*\[([\s\S]*?)\]/)?.[1].match(/\d+(?:\.\d+)?/g)?.length || 0) === 31],
  ['input RMS meter is present', /id="rta-input-meter"/.test(html)],
  ['input RMS analyser is active', /getFloatTimeDomainData\(buf\)/.test(html) && /updateMicInputMeter32\(\)/.test(html)],
  ['microphone track-ended handling', /micTrack\.addEventListener\('ended'/.test(html)],
  ['microphone stream tracks are released', /getTracks\(\)\.forEach\(t=>t\.stop\(\)\)/.test(html)],
  ['microphone is not routed to speakers', /source\.connect\(rta32\.analyser\); \/\//.test(html) && !/source\.connect\(rta32\.ctx\.destination\)/.test(html)],
  ['measurement processing constraints retained', /echoCancellation:false,noiseSuppression:false,autoGainControl:false/.test(html)],
  ['native JS bridge is registered', /addJavascriptInterface\(ChurchMicBridge\(\), "ChurchMic"\)/.test(native)],
  ['native bridge requests Android RECORD_AUDIO', /audioPermission\.launch\(Manifest\.permission\.RECORD_AUDIO\)/.test(native)],
  ['runtime permission result returns to WebView', /onNativeMicPermissionResult\(\$granted\)/.test(native)],
  ['RTA preflight precedes getUserMedia', /await requestNativeMicPermission32\(\);\s*rta32\.stream=await navigator\.mediaDevices\.getUserMedia/.test(html)],
  ['WebView grants audio capture only', /request\.grant\(arrayOf\(PermissionRequest\.RESOURCE_AUDIO_CAPTURE\)\)/.test(native)],
  ['non-audio capture is denied', /if \(!audioOnly\)\s*\{\s*request\.deny\(\)/.test(native)],
  ['Android manifest declares RECORD_AUDIO', /android\.permission\.RECORD_AUDIO/.test(manifest)],
  ['Build 24.4 version metadata', /versionCode 244/.test(gradle) && /versionName '24\.4'/.test(gradle)]
];
for (const [name, ok] of checks) {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name);
  if (!ok) process.exitCode = 1;
}
