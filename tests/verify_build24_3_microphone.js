'use strict';
const fs = require('fs');
const html = fs.readFileSync('web/index.html', 'utf8');
const manifest = fs.readFileSync('android/app/src/main/AndroidManifest.xml', 'utf8');
const gradle = fs.readFileSync('android/app/build.gradle', 'utf8');
const native = fs.readFileSync('android/app/src/main/java/com/huynhtrungaudio/churchacoustic/MainActivity.kt', 'utf8');
const checks = [
  ['Android native microphone bridge', /addJavascriptInterface\\(ChurchMicBridge\\(\\), "ChurchMic"\\)/.test(native)],
  ['native permission preflight before getUserMedia', /await requestNativeMicPermission32\\(\\);[\\s\\S]*?getUserMedia\\(\\{audio,video:false\\}\\)/.test(html)],
  ['getUserMedia permission flow', /navigator\.mediaDevices\?\.getUserMedia/.test(html)],
  ['audio-only capture', /getUserMedia\(\{audio,video:false\}\)/.test(html)],
  ['echo/noise processing disabled for measurement', /echoCancellation:false,noiseSuppression:false,autoGainControl:false/.test(html)],
  ['Web Audio analyser', /createAnalyser\(\)/.test(html)],
  ['31-band RTA centres', /RTA32_CENTERS\s*=\s*\[/.test(html) && (html.match(/RTA32_CENTERS\s*=\s*\[([\s\S]*?)\]/)?.[1].match(/\d+(?:\.\d+)?/g)?.length || 0) === 31],
  ['input RMS meter UI', /id="rta-input-meter"/.test(html)],
  ['input RMS analysis', /getFloatTimeDomainData\(buf\)/.test(html) && /updateMicInputMeter32\(\)/.test(html)],
  ['microphone track disconnect handling', /micTrack\.addEventListener\('ended'/.test(html)],
  ['stream tracks released on stop', /getTracks\(\)\.forEach\(t=>t\.stop\(\)\)/.test(html)],
  ['no speaker loopback', /source\.connect\(rta32\.analyser\); \/\/.test(html) && !/source\.connect\(rta32\.ctx\.destination\)/.test(html)],
  ['Android RECORD_AUDIO permission', /android\.permission\.RECORD_AUDIO/.test(manifest)],
  ['microphone optional for device compatibility', /android\.hardware\.microphone" android:required="false"/.test(manifest)],
  ['Build 24.3 version metadata', /versionCode 244/.test(gradle) && /versionName '24\.3'/.test(gradle)]
];
for (const [name, ok] of checks) {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name);
  if (!ok) process.exitCode = 1;
}
