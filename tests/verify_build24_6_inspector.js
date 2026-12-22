'use strict';
const fs=require('fs');
const vm=require('vm');
const web=fs.readFileSync('web/index.html','utf8');
const android=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
function ok(v,m){if(!v)throw new Error(m)}
ok(web.includes('Church Acoustic Pro Build 24.7 — SPL Coverage Simulation'),'Build 24.7 title missing');
ok(!web.includes('id="b221"')&&!web.includes('b221-')&&!web.includes("['b221'"),'Legacy CBT/Line Array Calculator or navigation still exists');
ok(web.includes('"JBL_CBT70J"')&&web.includes('"JBL_CBT50"'),'CBT speaker models were removed');
ok(web.includes('id="acp-build245-3d-workspace"')&&web.includes('id="acp3d-fit"')&&web.includes('id="acp3d-fullscreen"'),'Build 24.5 viewport features missing');
ok(web.includes('id="acp-build246-professional-inspector"')&&web.includes('window.acpLiveInspector246'),'Build 24.6 inspector missing');
ok(web.includes('id="acp-build247-coverage-engine"')&&web.includes('window.acpCoverage247'),'Build 24.7 coverage engine missing');
ok(web.includes('listenerPlaneHeightM:1.2')&&web.includes('coveragePercent')&&web.includes('p90Db'),'Listener-plane SPL statistics missing');
ok(web.includes('Church-Acoustic-Pro-Build24_7-SPL-Coverage.csv'),'CSV export missing');
ok(web.includes('No frequency-dependent response'),'SPL model limitations not disclosed');
ok(web.includes("host.appendChild(toggle);host.appendChild(panel)"),'Analysis overlays are not mounted in the 3D viewport');
ok(web===android,'Android WebView asset differs from web/index.html');
const scripts=[...web.matchAll(/<script\b(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)];
for(let i=0;i<scripts.length;i++){const source=scripts[i][1];if(!source.trim())continue;try{new vm.Script(source,{filename:'inline-script-'+i+'.js'})}catch(e){throw new Error('Inline JavaScript syntax error in script '+i+': '+e.message)}}
console.log('Build 24.7 regression checks passed ('+scripts.length+' inline scripts syntax-checked).');
