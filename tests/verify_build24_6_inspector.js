'use strict';
const fs=require('fs'),vm=require('vm');
const web=fs.readFileSync('web/index.html','utf8'),android=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
function ok(v,m){if(!v)throw Error(m)}
ok(web.includes('acp-build249-optimizer-engine'),'Build 24.9 engine missing');
ok(web.includes('window.acpSpeakerOptimizer249'),'Optimizer API missing');
ok(web.includes('TÍNH GÓC TỐI ƯU')&&web.includes('ÁP DỤNG PAN / TILT'),'Optimizer controls missing');
ok(web.includes('a249-before')&&web.includes('a249-after'),'Before/after coverage metrics missing');
ok(!web.includes('id="b221"')&&!web.includes('b221-'),'Removed calculator returned');
ok(web.includes('"JBL_CBT70J"')&&web.includes('"JBL_CBT50"'),'CBT library missing');
ok(web===android,'Android asset differs from web');
const marker='id="acp-build249-optimizer-engine"',at=web.indexOf(marker),open=web.lastIndexOf('<script',at),start=web.indexOf('>',open)+1,end=web.indexOf('</script>',start);
ok(open>=0&&end>start,'Optimizer script malformed');new vm.Script(web.slice(start,end));
console.log('Build 24.9 static regression checks passed.');
