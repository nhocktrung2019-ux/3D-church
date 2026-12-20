'use strict';
const fs=require('fs');
const web=fs.readFileSync('web/index.html','utf8');
const android=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(web.includes('Church Acoustic Pro Build 24.6'),'Build 24.6 application title missing');
ok(!web.includes('id="b221"')&&!web.includes('b221-')&&!web.includes("['b221'"),'Legacy CBT/Line Array Calculator or navigation still exists');
ok(web.includes('"JBL_CBT70J"')&&web.includes('"JBL_CBT50"'),'CBT speaker models were removed');
ok(web.includes('id="acp-build245-3d-style"')&&web.includes('id="acp3d-fit"')&&web.includes('id="acp3d-fullscreen"'),'Build 24.5 viewport features missing');
ok(web.includes('id="acp-build246-professional-inspector"'),'Build 24.6 inspector styles missing');
ok(web.includes('window.acpLiveInspector246'),'Build 24.6 live inspector API missing');
ok(web.includes('a246-export')&&web.includes('Church-Acoustic-Pro-Build24_6-Live-Snapshot.json'),'Live snapshot export missing');
ok(web.includes('ResizeObserver'),'Responsive viewport recovery missing');
ok(web===android,'Android WebView asset is not synchronized with web/index.html');
console.log('Build 24.6 professional 3D inspector regression checks passed.');
