'use strict';
const fs=require('fs'),vm=require('vm');
const web=fs.readFileSync('web/index.html','utf8'),android=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
function ok(v,m){if(!v)throw Error(m)}
ok(web.includes('acp-build249-optimizer-engine'),'Build 24.9 engine missing');
ok(web.includes('acp-build250-global-engine'),'Build 25.0 global optimizer engine missing');
ok(web.includes('acp-build251-delay-engine'),'Build 25.1 delay planner engine missing');
ok(web.includes('acp-build252-zone-engine'),'Build 25.2 seating-zone engine missing');
ok(web.includes('acp-build253-multipoint-engine'),'Build 25.3 multi-point delay engine missing');
ok(web.includes('window.acpMultiPointDelay253'),'Build 25.3 public API missing');
ok(web.includes('9 điểm · Lưới 3 × 3')&&web.includes('a253-results'),'Build 25.3 multi-point controls missing');
ok(web.includes('recommendedDelayMs')&&web.includes('Church-Acoustic-Pro-Build25.3-MultiPoint-Delay.csv'),'Build 25.3 delay summary/export missing');
ok(web.includes('window.acpSeatingZones252'),'Build 25.2 public API missing');
ok(web.includes('PHÂN TÍCH 3 KHU VỰC')&&web.includes('a252-results'),'Build 25.2 zone controls missing');
ok(web.includes('zoneSpreadDb')&&web.includes('Church-Acoustic-Pro-Build25.2-Seating-Zones.csv'),'Build 25.2 zone metrics/CSV missing');
ok(web.includes('model:SPEAKER_DB[s.modelKey].model'),'Build 25.1 delay report model label missing');
ok(web.includes('window.acpDelayPlanner251'),'Build 25.1 public API missing');
ok(web.includes('DSP DELAY PLANNER')&&web.includes('TÍNH DELAY'),'Build 25.1 controls missing');
ok(web.includes('a251-results')&&web.includes('a251-maxdelay'),'Build 25.1 results missing');
ok(web.includes('331.3+0.606*temp'),'Temperature-dependent sound speed missing');
ok(web.includes('recommended_delay_ms'),'Delay CSV export missing');
ok(web.includes('window.acpGlobalOptimizer250'),'Build 25.0 public API missing');
ok(web.includes('CHẠY TỐI ƯU TOÀN HỆ THỐNG')&&web.includes('ÁP DỤNG TẤT CẢ'),'Global optimizer controls missing');
ok(web.includes('a250-before')&&web.includes('a250-after')&&web.includes('a250-overlap')&&web.includes('a250-uncovered'),'Global coverage metrics missing');
ok(web.includes('a250-undo')&&web.includes('a250-export'),'Undo and CSV export controls missing');
ok(web.includes('coordinate descent')&&web.includes('syncEnabled'),'Global optimizer or paired speaker handling missing');
ok(web.includes('listener plane Y=1.2m'),'Listener plane definition missing');
ok(web.includes('window.acpSpeakerOptimizer249'),'Optimizer API missing');
ok(web.includes('TÍNH GÓC TỐI ƯU')&&web.includes('ÁP DỤNG PAN / TILT'),'Optimizer controls missing');
ok(web.includes('a249-before')&&web.includes('a249-after'),'Before/after coverage metrics missing');
ok(!web.includes('id="b221"')&&!web.includes('b221-'),'Removed calculator returned');
ok(web.includes('"JBL_CBT70J"')&&web.includes('"JBL_CBT50"'),'CBT library missing');
ok(web===android,'Android asset differs from web');
const marker='id="acp-build249-optimizer-engine"',at=web.indexOf(marker),open=web.lastIndexOf('<script',at),start=web.indexOf('>',open)+1,end=web.indexOf('</script>',start);
ok(open>=0&&end>start,'Optimizer script malformed');new vm.Script(web.slice(start,end));
const marker250='id="acp-build250-global-engine"',at250=web.indexOf(marker250),open250=web.lastIndexOf('<script',at250),start250=web.indexOf('>',open250)+1,end250=web.indexOf('</script>',start250);
ok(open250>=0&&end250>start250,'Build 25.0 script malformed');new vm.Script(web.slice(start250,end250));
const marker251='id="acp-build251-delay-engine"',at251=web.indexOf(marker251),open251=web.lastIndexOf('<script',at251),start251=web.indexOf('>',open251)+1,end251=web.indexOf('</script>',start251);
ok(open251>=0&&end251>start251,'Build 25.1 script malformed');new vm.Script(web.slice(start251,end251));
console.log('Build 25.2 static regression checks passed.');

const marker252='id="acp-build252-zone-engine"',at252=web.indexOf(marker252),open252=web.lastIndexOf('<script',at252),start252=web.indexOf('>',open252)+1,end252=web.indexOf('</script>',start252);
ok(open252>=0&&end252>start252,'Build 25.2 script malformed');new vm.Script(web.slice(start252,end252));

const marker253='id="acp-build253-multipoint-engine"',at253=web.indexOf(marker253),open253=web.lastIndexOf('<script',at253),start253=web.indexOf('>',open253)+1,end253=web.indexOf('</script>',start253);
ok(open253>=0&&end253>start253,'Build 25.3 script malformed');new vm.Script(web.slice(start253,end253));

ok(web.includes('acp-build254-rt60-engine'),'Build 25.4 RT60 engine missing');
ok(web.includes('window.acpRoomRt60254'),'Build 25.4 public API missing');
ok(web.includes('Sabine')&&web.includes('Eyring')&&web.includes('a254-results'),'Build 25.4 RT60 methods/results missing');
ok(web.includes('Church-Acoustic-Pro-Build25.4-RT60.csv'),'Build 25.4 CSV export missing');
const marker254='id="acp-build254-rt60-engine"',at254=web.indexOf(marker254),open254=web.lastIndexOf('<script',at254),start254=web.indexOf('>',open254)+1,end254=web.indexOf('</script>',start254);
ok(open254>=0&&end254>start254,'Build 25.4 script malformed');new vm.Script(web.slice(start254,end254));

ok(web.includes('acp-build255-treatment-engine'),'Build 25.5 acoustic treatment engine missing');
ok(web.includes('window.acpAcousticTreatment255'),'Build 25.5 public API missing');
ok(web.includes('a255-ceiling-coverage')&&web.includes('a255-side-coverage')&&web.includes('a255-end-coverage'),'Build 25.5 treatment coverage controls missing');
ok(web.includes('Church-Acoustic-Pro-Build25.5-Acoustic-Treatment.csv'),'Build 25.5 CSV export missing');
const marker255='id="acp-build255-treatment-engine"',at255=web.indexOf(marker255),open255=web.lastIndexOf('<script',at255),start255=web.indexOf('>',open255)+1,end255=web.indexOf('</script>',start255);
ok(open255>=0&&end255>start255,'Build 25.5 script malformed');new vm.Script(web.slice(start255,end255));


ok(web.includes('acp-build256-integration-engine'),'Build 25.6 integration engine missing');
ok(web.includes('window.acpIntegratedAcoustic256'),'Build 25.6 public API missing');
ok(web.includes('a256-sync')&&web.includes('a256-export'),'Build 25.6 integration controls missing');
ok(web.includes('Church-Acoustic-Pro-Build25.6-Integrated-Report.csv'),'Build 25.6 CSV export missing');
const marker256='id="acp-build256-integration-engine"',at256=web.indexOf(marker256),open256=web.lastIndexOf('<script',at256),start256=web.indexOf('>',open256)+1,end256=web.indexOf('</script>',start256);
ok(open256>=0&&end256>start256,'Build 25.6 script malformed');new vm.Script(web.slice(start256,end256));
console.log('Build 25.6 integrated acoustic dashboard checks passed.');


// Build 25.7 spatial acoustic map
const spatialAt=web.indexOf('id="acp-build257-spatial-engine"');
ok(spatialAt>=0,'Build 25.7 spatial engine missing');
ok(web.includes('window.acpSpatialMap257'),'Build 25.7 public API missing');
ok(web.includes('a257-export')&&web.includes('a257-treatment'),'Build 25.7 controls missing');
ok(web.includes('Church-Acoustic-Pro-Build25.7-Spatial-Map.csv'),'Build 25.7 CSV export missing');
const spatialOpen=web.lastIndexOf('<script',spatialAt),spatialStart=web.indexOf('>',spatialOpen)+1,spatialEnd=web.indexOf('</script>',spatialStart);
ok(spatialOpen>=0&&spatialEnd>spatialStart,'Build 25.7 script malformed');new vm.Script(web.slice(spatialStart,spatialEnd));
ok(web.includes("typeof archState!=='undefined'")&&web.includes("typeof speakers!=='undefined'"),'Build 25.7 must read app lexical state safely');
console.log('Build 25.7 spatial acoustic map checks passed.');
