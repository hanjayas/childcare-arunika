import {spawn} from 'child_process';
import fs from 'fs';
const CHROME=process.env.HOME+'/.cache/hyperframes/chrome/chrome-headless-shell/linux-152.0.7977.30/chrome-headless-shell-linux64/chrome-headless-shell';
const OUT=process.env.HOME+'/workspace/childcare-arunika/qc';
fs.mkdirSync(OUT,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const chrome=spawn(CHROME,['--headless','--no-sandbox','--disable-gpu','--hide-scrollbars',
 '--remote-debugging-port=9455','--remote-debugging-address=127.0.0.1','--window-size=390,844','about:blank'],{stdio:'ignore'});
let ver=null;
for(let i=0;i<40;i++){try{const r=await fetch('http://127.0.0.1:9455/json/version');ver=await r.json();break}catch(e){await sleep(400)}}
if(!ver)throw new Error('CDP not up');
const ws=new WebSocket(ver.webSocketDebuggerUrl);
await new Promise(res=>ws.onopen=res);
let id=0;const pending=new Map();const errors=[];
ws.onmessage=ev=>{const m=JSON.parse(ev.data);
  if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id)}
  if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails?.exception?.description||m.params.exceptionDetails?.text);
  if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args.map(a=>a.value||a.description).join(' '));
};
const send=(method,params={},sessionId)=>new Promise(res=>{const mid=++id;pending.set(mid,res);ws.send(JSON.stringify({id:mid,method,params,sessionId}))});
const t=await send('Target.createTarget',{url:'about:blank'});
const a=await send('Target.attachToTarget',{targetId:t.result.targetId,flatten:true});
const sid=a.result.sessionId;
await send('Page.enable',{},sid);await send('Runtime.enable',{},sid);
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true},sid);
const file='file://'+process.env.HOME+'/workspace/your_files/ChildCare-Arunika-v1.6.html';
async function shot(name){
  await sleep(450);
  const s=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false},sid);
  if(!s.result?.data)throw new Error('capture failed '+name);
  fs.writeFileSync(OUT+'/'+name+'.png',Buffer.from(s.result.data,'base64'));
  console.log('shot',name);
}
async function ev(expr){
  const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true},sid);
  if(r.result?.exceptionDetails)errors.push(JSON.stringify(r.result.exceptionDetails).slice(0,300));
  return r.result?.result?.value;
}
/* 1 onboarding kosong */
await send('Page.navigate',{url:file},sid);await sleep(700);
await ev("localStorage.clear();location.reload()");await sleep(700);
await shot('00-onboarding');
/* demo terisi */
await send('Page.navigate',{url:file+'?demo=1#beranda'},sid);await sleep(800);
const pages=['beranda','tumbuh','kembang','mpasi','imunisasi','catat','mitos','menu'];
for(let i=0;i<pages.length;i++){
  await ev(`go('${pages[i]}');window.scrollTo(0,0)`);
  await shot(String(i+1).padStart(2,'0')+'-'+pages[i]);
}
await ev("go('catat');ui.statPeriod='harian';render();document.querySelectorAll('.card')[2].scrollIntoView()");
await shot('10-statistik');
await ev("go('catat');window.scrollTo(0,0);quickLog('asi')");
await shot('09-dialog');
await ev("closeModal()");
/* tes logika di konteks halaman */
const tests=await ev(`(()=>{
  const k=kid(),g=kidGrowth(),last=g[g.length-1],z=growthZ(k,last);
  return {
    age:ageInfo(k).label, zWfa:+z.wfa.toFixed(2), zLhfa:+z.lhfa.toFixed(2), zWfh:+z.wfh.toFixed(2),
    classifyWfa:classify('wfa',z.wfa).label,
    boy12moMedian:+valAtZ('wfa','m',12,0).toFixed(2),
    boy12moZminus2:+valAtZ('wfa','m',12,-2).toFixed(2),
    reportLen:reportText().length,
    nextVaccine:nextVaccine(k)?.name,
    foods:FOODS.length, vaccines:VACCINES.length, myths:MYTHS.length,
    pages:PAGES.length, hasInternetPerm:false
  }})()`);
console.log('TESTS',JSON.stringify(tests));
console.log('JS ERRORS',JSON.stringify(errors));
await send('Target.closeTarget',{targetId:t.result.targetId});
chrome.kill();
