'use strict';
const fs=require('fs');
const web=fs.readFileSync('web/index.html','utf8'),android=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(!web.includes('id="b221"')&&!web.includes('b221-')&&!web.includes("['b221'"),'Build 22.1 CBT/Line Array Calculator or navigation still exists');
ok(web.includes('"JBL_CBT70J"')&&web.includes('"JBL_CBT50"'),'CBT speaker model entries unexpectedly removed');
ok(web.includes('id="acp-build245-3d-style"'),'Build 24.5 3D styles missing');
ok(web.includes('id="acp3d-fit"')&&web.includes('id="acp3d-fullscreen"'),'3D Fit/Fullscreen controls missing');
ok(web.includes('ResizeObserver'),'3D viewport resize recovery missing');
ok(web===android,'Android WebView asset is not synchronized with web/index.html');
console.log('Build 24.5 workspace regression checks passed.');
