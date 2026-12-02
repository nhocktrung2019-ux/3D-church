'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','web','index.html'),'utf8');
const section=html.match(/<!-- BUILD 24\.2: ADVANCED SURFACE ACOUSTICS -->[\s\S]*?<script>([\s\S]*?)<\/script>/);
assert(section,'Build 24.2 script exists');
class El{constructor(id){this.id=id;this.value=id==='b242-group'?'roof':id==='b242-material'?'acoustic':'';this.listeners={};this.textContent='';this.innerHTML=''}addEventListener(k,f){this.listeners[k]=f}}
const ids=['b242-status','b242-metrics','b242-table-wrap','b242-build','b242-export','b242-check','b242-group','b242-material','b242-apply'];
const els=Object.fromEntries(ids.map(id=>[id,new El(id)]));
const model={schema:'acp.church-structure',version:'24.0',parameters:{width:20,naveLength:30,wallHeight:10,roofRise:3,apseLength:8},parts:[
 {type:'box',name:'Nave',a:[0,0,0],b:[20,30,10]},
 {type:'gable',name:'Nave roof',a:[0,0,10],b:[20,30,13]},
 {type:'apse',name:'Apse',a:[4,30,0],b:[16,38,8]},
 {type:'column',name:'Column 1',a:[4,4,0],b:[4,4,8]},
 {type:'slab',name:'Stage',a:[4,20,.45],b:[16,35,.9]},
 {type:'window',name:'Window marker',a:[-.03,5,3],b:[.03,6.3,6]}
]};
const window={acpChurchStructure240:{getModel:()=>model}};
const ctx={window,document:{getElementById:id=>els[id]||null},Blob:function(){},URL:{createObjectURL:()=>'',revokeObjectURL(){}},setTimeout(){}};
vm.runInNewContext(section[1],ctx);
const api=window.acpAcousticSurfaceModel242;
const data=api.build();
assert.equal(data.version,'24.2');
assert.equal(data.surfaces.length,14);
assert.ok(data.surfaces.every(s=>s.areaM2>0&&s.centerM.length===3&&s.normal.length===3));
assert.ok(!data.surfaces.some(s=>s.name==='Window marker'));
const roof=data.surfaces.filter(s=>s.group==='roof');
assert.equal(roof.length,2);
assert.ok(Math.abs(roof[0].areaM2-Math.hypot(10,3)*30)<.01);
assert.equal(api.validate().ok,true);
els['b242-material'].value='acoustic';
els['b242-group'].value='roof';
els['b242-apply'].listeners.click();
assert.ok(api.getSurfaces().filter(s=>s.group==='roof').every(s=>s.material==='acoustic'));
assert.ok(data.summary.octaveBandsHz.join(',')==='125,250,500,1000,2000,4000');
console.log('PASS Build 24.2 surface geometry/material smoke test');
