'use strict';
const fs=require('fs');const vm=require('vm');
const web=fs.readFileSync('web/index.html','utf8'),android=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
function ok(v,m){if(!v)throw Error(m)}
ok(web.includes('acp-build248-ray-engine'),'Build 24.8 ray engine missing');
ok(web.includes('window.acpRayTrace248'),'Build 24.8 public API missing');
ok(web.includes('TỔNG TIA MÔ PHỎNG')&&web.includes('ĐIỂM PHỦ CHỒNG'),'Ray diagnostics missing');
ok(!web.includes('id="b221"')&&!web.includes('b221-'),'Removed calculator returned');
ok(web.includes('"JBL_CBT70J"')&&web.includes('"JBL_CBT50"'),'CBT speaker library missing');
ok(web===android,'Android asset is not synchronized');
const marker='id="acp-build248-ray-engine"',at=web.indexOf(marker),open=web.lastIndexOf('<script',at),start=web.indexOf('>',open)+1,end=web.indexOf('</script>',start);
ok(open>=0&&end>start,'Ray engine script malformed');new vm.Script(web.slice(start,end));
console.log('Build 24.8 regression checks passed.');
