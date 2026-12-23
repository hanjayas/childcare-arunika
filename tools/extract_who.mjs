import {getTable, lookupLms} from './who-pkg/package/dist/index.js';
import fs from 'fs';
const r=(x,d)=>Math.round(x*10**d)/10**d;
const out={};
for(const ind of ['wfa','lhfa','hcfa','bfa']){
  out[ind]={};
  for(const sex of ['male','female']){
    const t=getTable(ind,sex), rows=[];
    for(let m=0;m<=60;m++){ const day=Math.min(1856,Math.round(m*30.4375));
      const {l,m:med,s}=lookupLms(t,day); rows.push([r(l,4),r(med,4),r(s,5)]); }
    out[ind][sex==='male'?'m':'f']=rows;
  }
}
for(const [ind,lo,hi] of [['wfl',45,110],['wfh',65,120]]){
  out[ind]={start:lo};
  for(const sex of ['male','female']){
    const t=getTable(ind,sex), rows=[];
    for(let cm=lo;cm<=hi;cm++){ const {l,m:med,s}=lookupLms(t,cm); rows.push([r(l,4),r(med,4),r(s,5)]); }
    out[ind][sex==='male'?'m':'f']=rows;
  }
}
fs.writeFileSync('src/who-lms.json',JSON.stringify(out));
console.log('wfa boys 12mo',out.wfa.m[12],'girls',out.wfa.f[12]);
console.log('lhfa boys 12mo',out.lhfa.m[12],'bytes',JSON.stringify(out).length);
