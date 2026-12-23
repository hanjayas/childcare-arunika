/* ChildCare Arunika v1.6 — by Arunika Group
   Data 100% lokal (localStorage), tanpa server, tanpa iklan.
   Rujukan: WHO Child Growth Standards 2006 (tabel LMS resmi),
   Kemenkes RI (Buku KIA, SDIDTK/KPSP, imunisasi program),
   IDAI (jadwal imunisasi 0–18 th, MPASI), WHO complementary feeding 2023,
   CDC milestone, AAP (tidur, layar, keamanan).
   Aplikasi edukasi & pencatatan — bukan pengganti dokter anak. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const todayISO=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const parseD=s=>{const[a,b,c]=s.split("-").map(Number);return new Date(a,b-1,c)};
const fmtD=s=>s?parseD(s).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"}):"-";
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=(v,d=1)=>v==null||isNaN(v)?"-":Number(v).toLocaleString("id-ID",{minimumFractionDigits:d,maximumFractionDigits:d});
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2400);
  try{window.AndroidBridge&&AndroidBridge.vibrate&&AndroidBridge.vibrate(18)}catch(e){}}

/* ---------- ikon SVG (garis, satu bahasa visual) ---------- */
const ICONS={
sprout:'<path d="M12 21v-7"/><path d="M12 14c0-3.6-2.7-6-6.5-6 0 3.8 2.4 6.2 6.5 6"/><path d="M12 11.5c0-3.4 2.5-5.7 6.2-5.7 0 3.6-2.3 5.9-6.2 5.7"/><path d="M4.5 21h15"/>',
home:'<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10v9.5h11V10"/><path d="M10 19.5v-5h4v5"/>',
chart:'<path d="M4 4v15.5h16.5"/><path d="m7 15.5 3.6-4.2 3 2.4 4.4-5.7"/><circle cx="18" cy="8" r="1.15" fill="currentColor" stroke="none"/>',
blocks:'<rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/><rect x="8.5" y="4.5" width="7" height="7" rx="1.6"/>',
bowl:'<path d="M4 12.5h16a8 8 0 0 1-16 0Z"/><path d="M9 8.5c0-1.6 1.4-1.9 1.4-3.5M14 8.5c0-1.6 1.4-1.9 1.4-3.5"/><path d="M8.5 20.5h7"/>',
syringe:'<path d="m14.5 4.5 5 5"/><path d="m12 7 5 5-6.8 6.8a2.1 2.1 0 0 1-3-3L12 7Z"/><path d="m5 15-2.2 4.2L7 17"/><path d="m13.5 10.5 1.8-1.8M11 13l1.8-1.8"/>',
note:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9.5 9h5M9.5 13h5M9.5 17h3"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
grid:'<rect x="4.5" y="4.5" width="6.5" height="6.5" rx="1.8"/><rect x="13" y="4.5" width="6.5" height="6.5" rx="1.8"/><rect x="4.5" y="13" width="6.5" height="6.5" rx="1.8"/><rect x="13" y="13" width="6.5" height="6.5" rx="1.8"/>',
baby:'<circle cx="12" cy="8" r="3.6"/><path d="M12 4.4c.2-1.3 1.2-2 2.4-1.9"/><path d="M5.5 20.5c.8-3.6 3.4-5.4 6.5-5.4s5.7 1.8 6.5 5.4"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z"/>',
target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.8"/><circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
clipboard:'<rect x="6" y="5" width="12" height="16" rx="2"/><path d="M9.5 5.5V4A1.5 1.5 0 0 1 11 2.8h2A1.5 1.5 0 0 1 14.5 4v1.5"/><path d="m9.3 13.2 2 2 3.6-4"/>',
flag:'<path d="M5.5 21.5v-17"/><path d="M5.5 5c3.5-2 6.5 1.6 10 0v7c-3.5 1.6-6.5-2-10 0"/>',
leaf:'<path d="M5.5 18.5C5.5 11 10 5.5 19 5c.5 9-5 14-12.5 14"/><path d="M5.5 18.5C8 14 11.5 10.5 16 8"/>',
egg:'<path d="M12 3.5c3 3.4 5.5 7.2 5.5 10.8a5.5 5.5 0 1 1-11 0C6.5 10.7 9 6.9 12 3.5Z"/><circle cx="12" cy="14.5" r="2.3"/>',
ban:'<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>',
alert:'<path d="M12 4 21 19.5H3L12 4Z"/><path d="M12 10v4.2"/><circle cx="12" cy="17.2" r="1" fill="currentColor" stroke="none"/>',
book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.7A1.7 1.7 0 0 0 5 19.7V4.5Z"/><path d="M5 18.5A1.7 1.7 0 0 1 6.7 17H19v4H6.5A1.5 1.5 0 0 1 5 19.5v-1Z"/>',
utensils:'<path d="M7 3.5v7M4.8 3.5v3.2a2.2 2.2 0 0 0 4.4 0V3.5M7 10.5v10"/><path d="M16.5 3.5c1.8 2.2 2.4 5.4 1.2 8l-1.2.3v8.7"/>',
bell:'<path d="M6 16.5v-5a6 6 0 1 1 12 0v5l1.5 3h-15L6 16.5Z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
thermo:'<path d="M10 4a2 2 0 1 1 4 0v9.3a4.5 4.5 0 1 1-4 0V4Z"/><circle cx="12" cy="17.5" r="1.6" fill="currentColor" stroke="none"/><path d="M12 16V8"/>',
pill:'<rect x="3.5" y="8.5" width="17" height="7.5" rx="3.75" transform="rotate(-38 12 12)"/><path d="m8.8 8.8 6.4 6.4"/>',
heart:'<path d="M12 20.3S4 15.6 4 9.9A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.9c0 5.7-8 10.4-8 10.4Z"/>',
bottle:'<path d="M10 3.5h4M10.8 3.5v3L9 8.5v10A2.5 2.5 0 0 0 11.5 21h1A2.5 2.5 0 0 0 15 18.5v-10l-1.8-2v-3"/><path d="M9 13.5h6"/>',
milk:'<path d="M7 4h10l-1.2 16a2 2 0 0 1-2 1.8h-3.6a2 2 0 0 1-2-1.8L7 4Z"/><path d="M7.6 10h8.8"/>',
layers:'<path d="m12 4 8.5 4.2L12 12.4 3.5 8.2 12 4Z"/><path d="m4.5 12.5 7.5 3.7 7.5-3.7"/><path d="m4.5 16.5 7.5 3.7 7.5-3.7"/>',
steth:'<path d="M6 4v5a4 4 0 0 0 8 0V4"/><circle cx="6" cy="4" r="1.4"/><circle cx="14" cy="4" r="1.4"/><path d="M10 13v2.5a5 5 0 0 0 10 0V14"/><circle cx="20" cy="11" r="2.2"/>',
lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 1 1 7 0v2.5"/><circle cx="12" cy="15.2" r="1.3" fill="currentColor" stroke="none"/>',
coffee:'<path d="M5 9h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z"/><path d="M16 10.5h1.8a3 3 0 0 1 0 6H16"/><path d="M8.5 6c0-1.2 1-1.4 1-2.6M12.5 6c0-1.2 1-1.4 1-2.6"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
bookmark:'<path d="M7 4h10v16l-5-3.8L7 20V4Z"/>',
shield:'<path d="M12 3.5 19 6v6c0 4.6-3 7.4-7 8.5C8 19.4 5 16.6 5 12V6l7-2.5Z"/><path d="m9 11.8 2.2 2.2 3.8-4.2"/>',
users:'<circle cx="9" cy="8.5" r="3.2"/><path d="M3.5 20c.6-3.2 2.8-4.8 5.5-4.8s4.9 1.6 5.5 4.8"/><path d="M15.5 5.6a3.2 3.2 0 0 1 0 5.8M17.8 15.5c1.7.7 2.9 2.2 3.3 4.5"/>'
};
function icon(n,cls){
  return `<svg class="ic-svg ${cls||""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||ICONS.sprout}</svg>`;
}

/* ---------- state ---------- */
const KEY="childcare_arunika_v1";
let S={children:[],activeId:null,growth:[],miles:{},kpsp:[],logs:[],vaccines:{},foods:{},pin:"",remindVacc:true};
try{const raw=localStorage.getItem(KEY);if(raw)S=Object.assign(S,JSON.parse(raw))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} syncReminders()}
const kid=()=>S.children.find(c=>c.id===S.activeId)||S.children[0]||null;
const kidGrowth=()=>{const k=kid();return k?S.growth.filter(g=>g.kidId===k.id).sort((a,b)=>a.date<b.date?-1:1):[]};
const kidLogs=()=>{const k=kid();return k?S.logs.filter(l=>l.kidId===k.id).sort((a,b)=>b.ts-a.ts):[]};

function ageInfo(k,at){
  if(!k||!k.dob)return null;
  const dob=parseD(k.dob), now=at?parseD(at):new Date(); now.setHours(0,0,0,0);
  let days=Math.round((now-dob)/864e5);
  let corrDays=days, corrected=false;
  if(k.gestWeeks&&k.gestWeeks<37&&days<730){corrDays=days-(40-k.gestWeeks)*7;corrected=true}
  const months=corrDays/30.4375;
  let label;
  if(corrDays<0)label="belum lahir";
  else if(corrDays<30)label=corrDays+" hari";
  else if(months<24){const m=Math.floor(months),d=Math.round(corrDays-m*30.4375);label=m+" bln"+(d>0?" "+d+" hr":"")}
  else{const y=Math.floor(months/12),m=Math.floor(months%12);label=y+" thn"+(m?" "+m+" bln":"")}
  return{days,corrDays,months,label,corrected};
}

/* ---------- WHO LMS ---------- */
function lmsAt(ind,sex,x){
  const t=WHO[ind][sex]; if(!t)return null;
  let i,frac;
  if(ind==="wfl"||ind==="wfh"){const start=WHO[ind].start;i=Math.floor(x-start);frac=x-start-i}
  else{i=Math.floor(x);frac=x-i}
  i=Math.max(0,Math.min(t.length-2,i)); frac=Math.max(0,Math.min(1,frac));
  const a=t[i],b=t[i+1];
  return[a[0]+(b[0]-a[0])*frac,a[1]+(b[1]-a[1])*frac,a[2]+(b[2]-a[2])*frac];
}
function zScore(ind,sex,x,val){
  if(val==null||!(val>0))return null;
  const lms=lmsAt(ind,sex,x); if(!lms)return null;
  const[L,M,Sd]=lms;
  let z=Math.abs(L)<1e-6?Math.log(val/M)/Sd:(Math.pow(val/M,L)-1)/(L*Sd);
  /* koreksi WHO di luar ±3 SD */
  if(z>3||z<-3){
    const vAt=zz=>Math.abs(L)<1e-6?M*Math.exp(Sd*zz):M*Math.pow(1+L*Sd*zz,1/L);
    if(z>3)z=3+(val-vAt(3))/(vAt(3)-vAt(2));
    else z=-3+(val-vAt(-3))/(vAt(-2)-vAt(-3));
  }
  return z;
}
function valAtZ(ind,sex,x,z){
  const lms=lmsAt(ind,sex,x); if(!lms)return null;
  const[L,M,Sd]=lms;
  return Math.abs(L)<1e-6?M*Math.exp(Sd*z):M*Math.pow(1+L*Sd*z,1/L);
}
function classify(ind,z){
  if(z==null)return null;
  const C=(label,cls)=>({label,cls});
  if(ind==="wfa"){ /* BB/U Kemenkes */
    if(z<-3)return C("Berat sangat kurang","bad"); if(z<-2)return C("Berat kurang","warn");
    if(z<=1)return C("Berat normal","ok"); return C("Risiko berat lebih","warn");}
  if(ind==="lhfa"){ /* TB/U */
    if(z<-3)return C("Sangat pendek","bad"); if(z<-2)return C("Pendek (stunting)","warn");
    if(z<=3)return C("Normal","ok"); return C("Tinggi","ok");}
  if(ind==="hcfa"){
    if(z<-2)return C("Lingkar kepala kecil — periksa","bad");
    if(z>2)return C("Lingkar kepala besar — periksa","warn"); return C("Normal","ok");}
  /* BB/TB & IMT/U */
  if(z<-3)return C("Gizi buruk","bad"); if(z<-2)return C("Gizi kurang","warn");
  if(z<=1)return C("Gizi baik","ok"); if(z<=2)return C("Risiko gizi lebih","warn");
  if(z<=3)return C("Gizi lebih","warn"); return C("Obesitas","bad");
}
function growthZ(k,g){
  const a=ageInfo(k,g.date); if(!a)return{};
  const sex=k.sex==="P"?"f":"m", m=a.months;
  const bmi=(g.w&&g.h)?g.w/Math.pow(g.h/100,2):null;
  const wfhInd=m<24?"wfl":"wfh";
  return{age:a,bmi,
    wfa:zScore("wfa",sex,m,g.w),lhfa:zScore("lhfa",sex,m,g.h),
    hcfa:zScore("hcfa",sex,m,g.hc),bfa:zScore("bfa",sex,m,bmi),
    wfh:(g.w&&g.h)?zScore(wfhInd,sex,g.h,g.w):null,wfhInd};
}

/* ---------- data perkembangan (domain KPSP + milestone CDC, redaksi sendiri) ---------- */
const DOMAINS={kasar:"Motorik kasar",halus:"Motorik halus",bahasa:"Bicara & bahasa",sosial:"Sosial & kemandirian"};
const MILESTONES=[
 {m:2,items:[["kasar","Kepala terangkat saat tengkurap"],["halus","Tangan mulai terbuka, bukan mengepal terus"],["bahasa","Mengoceh bunyi vokal (aa, uu)"],["sosial","Tersenyum saat diajak bicara/disenyumi"]]},
 {m:4,items:[["kasar","Menopang badan dengan siku saat tengkurap"],["kasar","Berguling tengkurap ke telentang"],["halus","Memegang mainan yang diberikan"],["bahasa","Tertawa dan bersuara bergantian"],["sosial","Menoleh ke arah suara orang tua"]]},
 {m:6,items:[["kasar","Duduk dengan sedikit bantuan / mulai mandiri"],["kasar","Berguling dua arah"],["halus","Memindahkan benda antar tangan"],["bahasa","Mengoceh suku kata (ba-ba, ma-ma)"],["sosial","Mengenal wajah familiar, waspada orang asing"]]},
 {m:9,items:[["kasar","Duduk mandiri stabil"],["kasar","Merangkak / bergerak dengan caranya"],["halus","Menjimpit benda kecil dengan ibu jari & telunjuk"],["bahasa","Menoleh saat namanya dipanggil"],["sosial","Cemas berpisah, bermain cilukba"]]},
 {m:12,items:[["kasar","Berdiri berpegangan, merambat"],["kasar","Mungkin melangkah pertama"],["halus","Memasukkan benda ke wadah"],["bahasa","1 kata bermakna selain mama/papa"],["sosial","Melambai dadah, tepuk tangan"]]},
 {m:15,items:[["kasar","Berjalan mandiri beberapa langkah"],["halus","Menumpuk 2 balok"],["bahasa","3–5 kata bermakna"],["sosial","Menunjuk benda yang diinginkan"],["sosial","Minum dari gelas dengan bantuan"]]},
 {m:18,items:[["kasar","Berjalan stabil, mulai berlari kaku"],["halus","Mencoret-coret spontan"],["bahasa","10+ kata, menunjuk bagian tubuh"],["sosial","Bermain pura-pura sederhana (menyuapi boneka)"],["sosial","Membantu melepas pakaian"]]},
 {m:24,items:[["kasar","Berlari, naik tangga berpegangan"],["halus","Menumpuk 4–6 balok"],["bahasa","Merangkai 2 kata (\"mau susu\")"],["bahasa","Kosakata ±50 kata"],["sosial","Makan sendiri dengan sendok, sebagian tumpah"]]},
 {m:30,items:[["kasar","Melompat dua kaki lepas lantai"],["halus","Memutar kenop pintu, membuka tutup"],["bahasa","Kalimat 2–3 kata, dipahami keluarga"],["sosial","Bermain di samping anak lain, mulai bergantian"]]},
 {m:36,items:[["kasar","Naik sepeda roda tiga / memanjat aman"],["halus","Menggambar lingkaran, menggunting kertas"],["bahasa","Kalimat 3+ kata, bertanya \"apa/kenapa\""],["sosial","Memakai pakaian sederhana sendiri"],["sosial","Menyebut nama teman bermain"]]},
 {m:48,items:[["kasar","Berdiri satu kaki beberapa detik"],["halus","Menggambar orang 3+ bagian tubuh"],["bahasa","Bercerita kejadian sederhana berurutan"],["sosial","Bermain peran dengan teman, mengikuti aturan sederhana"]]},
 {m:60,items:[["kasar","Melompat satu kaki, menangkap bola"],["halus","Menulis beberapa huruf/nama sendiri"],["bahasa","Kalimat lengkap, mengenal bunyi awal kata"],["sosial","Mandiri ke toilet, berpakaian sendiri"]]}
];
const REDFLAGS=[
 "Usia berapa pun: kehilangan kemampuan yang sebelumnya sudah bisa (regresi)",
 "3 bulan: tidak tersenyum sosial, tidak mengikuti benda bergerak dengan mata",
 "6 bulan: belum bisa mengangkat kepala stabil, tidak mengoceh",
 "9 bulan: belum duduk mandiri, tidak merespons nama",
 "12 bulan: tidak menunjuk/melambai, tidak ada ocehan suku kata",
 "18 bulan: belum berjalan mandiri, belum ada kata bermakna",
 "24 bulan: kosakata <50 kata, belum merangkai 2 kata, kontak mata sangat kurang",
 "3 tahun: bicara sulit dipahami orang di luar keluarga, tidak bermain pura-pura",
 "Berat badan tidak naik 2 bulan berturut-turut / garis kurva menurun",
 "Demam ≥38°C pada bayi <3 bulan — segera ke IGD/dokter hari itu juga"
];
const STIMULASI=[
 {max:3,t:["Tummy time singkat tapi sering saat terjaga & diawasi","Ajak bicara & tirukan ocehannya, tatap wajah dari dekat","Gantung mainan kontras tinggi 20–30 cm dari wajah"]},
 {max:6,t:["Letakkan mainan sedikit di luar jangkauan untuk memancing berguling","Beri benda aman berbagai tekstur untuk digenggam","Bacakan buku kain/gambar besar 5 menit, tunjuk gambarnya"]},
 {max:12,t:["Bermain cilukba & sembunyi benda untuk melatih ingatan","Sediakan wadah + benda untuk dimasukkan-dikeluarkan","Sebut nama benda saat menunjuknya, ulangi kata anak dengan benar"]},
 {max:24,t:["Ajak menumpuk balok & merobohkannya bergantian","Beri pilihan sederhana: \"apel atau pisang?\" untuk melatih bahasa","Main dorong-tarik, bola gelinding, dan lagu gerak"]},
 {max:36,t:["Menggambar bebas, main adonan, menuang air (motorik halus)","Bermain peran: masak-masakan, dokter-dokteran","Bacakan cerita & tanyakan \"terus apa yang terjadi?\""]},
 {max:60,t:["Permainan aturan sederhana & bergantian giliran","Hitung benda nyata, kenalkan huruf lewat nama sendiri","Ajak membantu tugas rumah ringan: merapikan mainan, menyiram tanaman"]}
];
function ageGuide(months){
  if(months<4)return{sleep:"14–17 jam/hari (termasuk tidur siang)",screen:"Tanpa layar, kecuali video call keluarga",act:"Tummy time bertahap total ±30 menit/hari saat terjaga",src:"AAP safe sleep & media; WHO aktivitas <1 th"};
  if(months<12)return{sleep:"12–16 jam/hari termasuk tidur siang",screen:"Hindari layar <18 bulan kecuali video call",act:"Aktif bergerak di lantai beberapa kali sehari; batasi duduk terikat >1 jam",src:"AAP; WHO aktivitas <1 th"};
  if(months<24)return{sleep:"11–14 jam/hari termasuk tidur siang",screen:"18–24 bln: hanya tontonan berkualitas, dampingi & ajak bicara",act:"≥180 menit aktivitas fisik beragam sepanjang hari",src:"AAP media; WHO aktivitas 1–2 th"};
  if(months<60)return{sleep:"10–13 jam/hari (3–5 th, boleh tanpa tidur siang di ujungnya)",screen:"2–5 th: maks ±1 jam/hari tontonan berkualitas, dampingi",act:"≥180 menit aktivitas, ≥60 menit di antaranya intensitas sedang–kuat (3–4 th)",src:"AAP media; WHO aktivitas 3–4 th"};
  return{sleep:"10–13 jam/hari",screen:"Batasi & dampingi, tanpa layar 1 jam sebelum tidur",act:"Aktif bermain ≥180 menit/hari",src:"AAP; WHO"};
}

/* ---------- imunisasi: program Kemenkes + rekomendasi IDAI (0–5 th; remaja fase berikut) ---------- */
const VACCINES=[
 {id:"hb0",age:0,name:"Hepatitis B (HB-0)",type:"program",note:"<24 jam setelah lahir, setelah vitamin K1"},
 {id:"bcg",age:1,name:"BCG",type:"program",note:"Sesegera mungkin, sebelum 1 bulan"},
 {id:"opv1",age:1,name:"Polio tetes (OPV 1)",type:"program",note:""},
 {id:"dpt1",age:2,name:"DPT-HB-Hib 1",type:"program",note:"Difteri, pertusis, tetanus, hepatitis B, Hib"},
 {id:"opv2",age:2,name:"Polio tetes (OPV 2)",type:"program",note:""},
 {id:"pcv1",age:2,name:"PCV 1",type:"program",note:"Pneumokokus (radang paru/meningitis)"},
 {id:"rv1",age:2,name:"Rotavirus 1",type:"program",note:"Diare berat; mulai sebelum 15 minggu"},
 {id:"dpt2",age:3,name:"DPT-HB-Hib 2",type:"program",note:""},
 {id:"opv3",age:3,name:"Polio tetes (OPV 3)",type:"program",note:""},
 {id:"pcv2",age:3,name:"PCV 2",type:"program",note:""},
 {id:"rv2",age:3,name:"Rotavirus 2",type:"program",note:""},
 {id:"dpt3",age:4,name:"DPT-HB-Hib 3",type:"program",note:""},
 {id:"opv4",age:4,name:"Polio tetes (OPV 4)",type:"program",note:""},
 {id:"ipv1",age:4,name:"Polio suntik (IPV 1)",type:"program",note:""},
 {id:"rv3",age:4,name:"Rotavirus 3",type:"program",note:"Selesai sebelum 8 bulan"},
 {id:"flu6",age:6,name:"Influenza (tahunan)",type:"idai",note:"Mulai 6 bulan, diulang tiap tahun"},
 {id:"mr1",age:9,name:"Campak-Rubella (MR 1)",type:"program",note:""},
 {id:"ipv2",age:9,name:"Polio suntik (IPV 2)",type:"program",note:""},
 {id:"je1",age:9,name:"Japanese Encephalitis",type:"idai",note:"Daerah endemis / anjuran dokter"},
 {id:"pcvb",age:12,name:"PCV booster",type:"program",note:""},
 {id:"hepa1",age:12,name:"Hepatitis A 1",type:"idai",note:"2 dosis jarak 6–18 bulan"},
 {id:"var1",age:12,name:"Varisela (cacar air) 1",type:"idai",note:"12–18 bulan; dosis 2 jarak 6 minggu–3 bulan (1–2 th)"},
 {id:"mmr1",age:12,name:"MMR",type:"idai",note:"Bila belum MR 9 bulan / sesuai anjuran dokter"},
 {id:"mr2",age:18,name:"MR 2 / MMR dosis 2",type:"program",note:"15–18 bulan"},
 {id:"dptb",age:18,name:"DPT-HB-Hib booster",type:"program",note:""},
 {id:"tif1",age:24,name:"Tifoid",type:"idai",note:"Diulang tiap 3 tahun"},
 {id:"hepa2",age:24,name:"Hepatitis A 2",type:"idai",note:"6–18 bulan setelah dosis 1"},
 {id:"dt5",age:60,name:"DT/DTPa + MR/MMR booster",type:"program",note:"5–7 tahun / BIAS kelas 1 SD"}
];

/* ---------- MPASI: bahan lokal (prinsip WHO 2023 + IDAI, cara sajikan ala Solid Starts) ---------- */
const FOODS=[
 {n:"Hati ayam",g:"Protein hewani",age:6,iron:1,how:"Rebus/kukus matang, lumatkan bersama bubur. Kaya zat besi — cukup 1–2× seminggu, jangan tiap hari berlebihan.",warn:"Masak sampai matang sempurna"},
 {n:"Telur ayam",g:"Protein hewani",age:6,alg:"Telur",iron:1,how:"Rebus matang (kuning+putih boleh sejak 6 bln), lumat/cincang. Tidak perlu ditunda karena alergi.",warn:"Jangan telur setengah matang"},
 {n:"Ikan kembung",g:"Protein hewani",age:6,alg:"Ikan",iron:1,how:"Kukus, pisahkan daging dari duri dengan teliti, lumatkan. Omega-3 & protein bagus, harga ramah.",warn:"Cek duri satu-satu"},
 {n:"Daging sapi",g:"Protein hewani",age:6,iron:1,how:"Cincang halus/giling, masak matang dalam bubur saring → cincang kasar sesuai usia.",warn:""},
 {n:"Ayam",g:"Protein hewani",age:6,iron:1,how:"Rebus/kukus matang, suwir sangat halus atau lumatkan dengan kuahnya.",warn:""},
 {n:"Udang",g:"Protein hewani",age:6,alg:"Kerang-kerangan",how:"Kupas, masak matang, cincang halus. Kenalkan porsi kecil dulu, amati reaksi.",warn:"Alergen — amati 2–3 hari"},
 {n:"Tempe",g:"Protein nabati",age:6,alg:"Kedelai",iron:1,how:"Kukus/rebus, lumatkan. Fermentasi membuatnya mudah cerna.",warn:""},
 {n:"Tahu",g:"Protein nabati",age:6,alg:"Kedelai",how:"Kukus, lumatkan/finger food lunak saat 9 bln+.",warn:"Pilih tahu tanpa pengawet berlebih"},
 {n:"Kacang tanah (selai halus)",g:"Protein nabati",age:6,alg:"Kacang tanah",how:"Selai kacang halus diencerkan air/ASI, campur bubur. Pengenalan dini dapat menurunkan risiko alergi kacang.",warn:"JANGAN kacang utuh — tersedak"},
 {n:"Beras / nasi",g:"Karbohidrat",age:6,how:"Bubur saring kental → nasi tim → nasi keluarga. Kental: tidak menetes dari sendok.",warn:"Bubur encer = gizi encer"},
 {n:"Kentang",g:"Karbohidrat",age:6,how:"Kukus, lumatkan; 9 bln+ potong stik lunak seukuran jari.",warn:""},
 {n:"Ubi / labu kuning",g:"Karbohidrat",age:6,how:"Kukus, lumatkan. Manis alami, kaya vitamin A.",warn:""},
 {n:"Jagung",g:"Karbohidrat",age:6,how:"Pipil, masak, haluskan/saring kulit arinya untuk awal.",warn:"Biji utuh = risiko tersedak"},
 {n:"Wortel",g:"Sayur",age:6,how:"Kukus lunak, lumat; 9 bln+ stik lunak yang bisa dilumat lidah.",warn:"Potongan keras mentah jangan"},
 {n:"Bayam / daun kelor",g:"Sayur",age:6,iron:1,how:"Rebus sebentar, cincang halus campur bubur. Kelor sangat padat gizi.",warn:"Jangan dipanaskan berulang"},
 {n:"Brokoli",g:"Sayur",age:6,how:"Kukus sampai lunak; kuntum besar jadi finger food pegangan alami 9 bln+.",warn:""},
 {n:"Pisang",g:"Buah",age:6,how:"Lumatkan; 9 bln+ potong memanjang agar tidak licin.",warn:""},
 {n:"Alpukat",g:"Buah & lemak",age:6,how:"Kerok & lumatkan. Lemak sehat untuk otak.",warn:""},
 {n:"Pepaya / mangga matang",g:"Buah",age:6,how:"Lumatkan; naik tekstur cincang lunak.",warn:""},
 {n:"Minyak / santan / mentega",g:"Lemak tambahan",age:6,how:"Tambahkan ±1 sdt per porsi bubur — menaikkan energi tanpa menambah volume.",warn:""},
 {n:"Yogurt plain",g:"Susu & olahan",age:6,alg:"Susu sapi",how:"Yogurt tawar tanpa gula boleh sebagai bahan makanan sejak 6 bln.",warn:"Susu sapi sebagai minuman utama tunggu 12 bln"},
 {n:"Keju",g:"Susu & olahan",age:6,alg:"Susu sapi",how:"Parut sedikit campur makanan; pilih yang rendah garam.",warn:"Perhatikan garam"},
 {n:"Gandum / roti",g:"Karbohidrat",age:6,alg:"Gandum",how:"Bubur gandum/roti lunak tanpa madu. Kenalkan sebagai alergen juga.",warn:""},
 {n:"Wijen (tahini)",g:"Protein nabati",age:6,alg:"Wijen",how:"Pasta wijen diencerkan, campur bubur/sayur.",warn:"Alergen — porsi kecil dulu"}
];
const RECIPES=[
 {n:"Bubur hati ayam + wortel",age:"6–8 bln",t:"Beras 2 sdm, hati ayam 30 g, wortel 20 g, minyak 1 sdt. Masak jadi bubur kental, saring/lumatkan. ±150 kkal, kaya zat besi."},
 {n:"Bubur ikan kembung + labu",age:"6–8 bln",t:"Beras 2 sdm, daging kembung 40 g (tanpa duri), labu kuning 30 g, santan 1 sdm. Kukus ikan terpisah, campur, lumatkan."},
 {n:"Nasi tim telur + bayam",age:"9–11 bln",t:"Nasi lembek ½ mangkuk 250 ml, telur rebus cincang, bayam cincang, minyak 1 sdt. Tekstur cincang halus."},
 {n:"Perkedel tempe daging mini",age:"9–12 bln",t:"Tempe + daging giling + kentang lumat, bentuk stik seukuran jari, panggang/kukus sampai matang. Finger food protein."},
 {n:"Sup ayam sayur keluarga",age:"12 bln+",t:"Menu keluarga yang sama, potong kecil, garam minimal terpisah untuk anak. Makan bersama = stimulasi sosial."},
 {n:"Smoothie pisang alpukat yogurt",age:"12 bln+",t:"Pisang + alpukat + yogurt plain, blender kental, sajikan dengan sendok (bukan dot). Selingan padat energi."}
];
const MPASI_STAGES=[
 {age:"6–8 bulan",tex:"Lumat & kental (saring → lumat)",freq:"2–3× makan utama + 1–2× selingan",portion:"Mulai 2–3 sdm → ½ mangkuk 250 ml",note:"ASI tetap utama. Protein hewani tiap hari sejak awal."},
 {age:"9–11 bulan",tex:"Cincang halus → cincang kasar + finger food",freq:"3–4× makan utama + 1–2× selingan",portion:"½ mangkuk 250 ml",note:"Masa emas melatih otot mulut — jangan telat naik tekstur."},
 {age:"12–23 bulan",tex:"Makanan keluarga (dipotong aman)",freq:"3–4× makan utama + 1–2× selingan",portion:"¾–1 mangkuk 250 ml",note:"ASI lanjut sampai 2 thn+. Susu sapi boleh jadi minuman, batasi agar tidak menggantikan makan."}
];

/* ---------- mitos vs fakta ---------- */
const MYTHS=[
 {q:"\"MPASI dini biar cepat gemuk, pisang dikerok umur 3 bulan\"",v:"MITOS",a:"MPASI mulai 6 bulan (180 hari). Lebih dini menaikkan risiko infeksi/diare dan bayi belum siap; ASI saja cukup sampai ±6 bulan.",s:"WHO 2023 · IDAI · Kemenkes"},
 {q:"\"Telur & ikan ditunda sampai 1 tahun biar tidak alergi\"",v:"MITOS",a:"Menunda alergen tidak mencegah alergi. Telur, ikan, kacang (bentuk aman) boleh dikenalkan sejak 6 bulan, satu-satu sambil diamati.",s:"IDAI · AAP"},
 {q:"\"Madu sedikit saja buat bayi baru lahir biar bibirnya manis\"",v:"BAHAYA",a:"Madu dilarang <12 bulan dalam bentuk apa pun — risiko botulisme bayi, jarang tapi serius.",s:"WHO · IDAI"},
 {q:"\"Baby walker bikin cepat jalan\"",v:"MITOS",a:"Walker tidak mempercepat jalan; bukti menunjukkan risiko cedera dan kemungkinan menunda motorik. Lantai aman + kaki telanjang lebih baik.",s:"AAP"},
 {q:"\"Demam tinggi karena tumbuh gigi, santai saja\"",v:"MITOS",a:"Tumbuh gigi bisa bikin rewel & suhu naik sedikit, tapi demam ≥38°C bukan karena gigi — cari penyebab lain, apalagi bayi <3 bulan harus segera diperiksa.",s:"AAP · NHS"},
 {q:"\"Bayi kuning dijemur matahari pagi saja cukup\"",v:"MITOS",a:"Jemur bukan terapi kuning yang aman/terukur. Kuning pada bayi baru lahir perlu dinilai kadar bilirubinnya oleh tenaga kesehatan.",s:"AAP"},
 {q:"\"Digendong terus nanti bau tangan / manja\"",v:"MITOS",a:"Bayi menangis adalah komunikasi. Responsif menggendong & menenangkan membangun kelekatan aman, bukan memanjakan.",s:"AAP · UNICEF"},
 {q:"\"Bubur harus encer supaya gampang ditelan\"",v:"MITOS",a:"Bubur kental yang tidak menetes dari sendok: energi & gizi per suapan jauh lebih tinggi. Encer = kenyang air.",s:"IDAI · Kemenkes"},
 {q:"\"Anak harus habis makanannya, paksa saja\"",v:"MITOS",a:"Responsive feeding: anak menentukan berapa banyak, orang tua menentukan apa/kapan/di mana. Memaksa merusak sinyal lapar-kenyang.",s:"WHO 2023"},
 {q:"\"Kaki bayi dibedong kencang lurus biar tidak O\"",v:"MITOS",a:"Bedong ketat meluruskan kaki menaikkan risiko displasia panggul. Bedong longgar di pinggul, berhenti saat bayi mulai berguling.",s:"AAP · AAOS"},
 {q:"\"Layar edukasi bikin bayi <2 tahun lebih pintar\"",v:"MITOS",a:"Di bawah 18 bulan hindari layar selain video call. Otak bayi belajar dari interaksi dua arah, bukan tontonan.",s:"AAP"},
 {q:"\"Susu formula lanjutan (toddler milk) wajib setelah 1 tahun\"",v:"MITOS",a:"WHO: susu formula lanjutan tidak direkomendasikan 12–23 bulan. Makanan keluarga bergizi + ASI/susu hewani biasa cukup.",s:"WHO 2023"}
];
const SOURCES=[
 "WHO Child Growth Standards (2006) — tabel LMS resmi, dihitung lokal di HP",
 "Kemenkes RI — Buku KIA, SDIDTK/KPSP, jadwal imunisasi program",
 "IDAI — Jadwal Imunisasi Anak 0–18 Tahun & rekomendasi MPASI berbasis bukti",
 "WHO Guideline for Complementary Feeding 6–23 Months (2023)",
 "CDC Milestone Tracker / Learn the Signs. Act Early.",
 "AAP — tidur aman, media/layar, Bright Futures (kunjungan preventif)",
 "WHO — aktivitas fisik & tidur anak <5 tahun"
];

/* ---------- navigasi ---------- */
const PAGES=[
 {id:"beranda",ic:"home",label:"Beranda"},{id:"tumbuh",ic:"chart",label:"Tumbuh"},
 {id:"kembang",ic:"blocks",label:"Kembang"},{id:"mpasi",ic:"bowl",label:"MPASI"},
 {id:"imunisasi",ic:"syringe",label:"Imunisasi"},{id:"catat",ic:"note",label:"Catat"},
 {id:"mitos",ic:"search",label:"Mitos"},{id:"menu",ic:"grid",label:"Menu"}
];
const NAV=["beranda","tumbuh","kembang","mpasi","menu"];
let page=(location.hash||"#beranda").slice(1);
if(!PAGES.some(p=>p.id===page))page="beranda";
let ui={chartInd:"wfa",foodQ:"",foodGroup:"Semua",mileBand:null,statPeriod:"harian",statMetric:"asi"};
function go(p){page=p;location.hash=p;render();window.scrollTo(0,0)}
window.__childcareBack=function(){if(page!=="beranda"){go("beranda");return true}return false};
function renderNav(){
  $("#bottomNav").innerHTML=NAV.map(id=>{const p=PAGES.find(x=>x.id===id);
    const on=page===id||(id==="menu"&&["imunisasi","catat","mitos"].includes(page));
    return`<button class="${on?"on":""}" onclick="go('${id}')"><span class="ic">${icon(p.ic)}</span>${p.label}</button>`}).join("");
}
function srcLine(t){return`<div class="src">Sumber: <b>${esc(t)}</b></div>`}
function emptyState(){
  return`<div class="card hero"><h2>${icon("sprout","h-ic")}Selamat datang</h2>
  <p class="mut">Pantau pertumbuhan (kurva WHO), perkembangan (KPSP/milestone), MPASI, dan imunisasi anak 0–5 tahun — semua berbasis rujukan resmi, semua data hanya di HP ini.</p></div>
  <div class="card"><h2>Tambah profil anak</h2><div id="kidForm"></div></div>
  <div class="card"><h2>Kenapa bisa dipercaya?</h2>
  <p class="mut">Setiap panduan mencantumkan sumbernya (WHO, Kemenkes, IDAI, CDC, AAP). Tidak ada iklan, tidak ada jualan suplemen, tidak ada data yang dikirim ke server.</p>
  ${srcLine("WHO · Kemenkes · IDAI · CDC · AAP")}</div>`;
}
function kidFormHTML(k){
  k=k||{};
  return`<label>Nama panggilan anak</label><input id="kf-name" value="${esc(k.name||"")}" placeholder="mis. Dek Ara">
  <div class="grid2"><div><label>Jenis kelamin</label><select id="kf-sex">
    <option value="L" ${k.sex==="L"?"selected":""}>Laki-laki</option>
    <option value="P" ${k.sex==="P"?"selected":""}>Perempuan</option></select></div>
  <div><label>Tanggal lahir</label><input id="kf-dob" type="date" value="${k.dob||todayISO()}"></div></div>
  <div class="grid3"><div><label>BB lahir (kg)</label><input id="kf-bw" type="number" step="0.01" inputmode="decimal" value="${k.birthW??""}" placeholder="3,2"></div>
  <div><label>PB lahir (cm)</label><input id="kf-bl" type="number" step="0.1" inputmode="decimal" value="${k.birthL??""}" placeholder="49"></div>
  <div><label>Usia kandungan (minggu)</label><input id="kf-gest" type="number" inputmode="numeric" value="${k.gestWeeks??40}"></div></div>
  <label>Alergi / catatan khusus (opsional)</label><input id="kf-note" value="${esc(k.note||"")}" placeholder="mis. alergi telur">
  <div style="height:14px"></div>
  <button class="btn" onclick="saveKid('${k.id||""}')">${k.id?"Simpan perubahan":"Mulai pantau"}</button>
  <p class="mut" style="margin-top:10px">Lahir prematur (&lt;37 minggu)? Usia koreksi dipakai otomatis sampai 24 bulan untuk kurva & milestone.</p>`;
}
function saveKid(id){
  const name=$("#kf-name").value.trim(), dob=$("#kf-dob").value;
  if(!name||!dob){toast("Nama & tanggal lahir wajib diisi");return}
  const data={name,dob,sex:$("#kf-sex").value,
    birthW:parseFloat($("#kf-bw").value)||null,birthL:parseFloat($("#kf-bl").value)||null,
    gestWeeks:parseInt($("#kf-gest").value)||40,note:$("#kf-note").value.trim()};
  if(id){Object.assign(S.children.find(c=>c.id===id),data);toast("Profil diperbarui")}
  else{const k={id:uid(),...data};S.children.push(k);S.activeId=k.id;
    if(k.birthW||k.birthL)S.growth.push({id:uid(),kidId:k.id,date:dob,w:k.birthW,h:k.birthL,hc:null});
    toast("Halo, "+name+"!")}
  save();closeModal();render();
}
function openModal(html){$("#modal").classList.remove("dialog");$("#sheet").innerHTML=html;$("#modal").classList.add("on")}
function closeModal(){$("#modal").classList.remove("on","dialog");dlgCb=null}
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeModal()});
/* ---------- dialog dalam aplikasi (pengganti prompt/confirm bawaan) ---------- */
let dlgCb=null;
function showDialog(html){
  $("#modal").classList.add("dialog");
  $("#sheet").innerHTML=html;
  $("#modal").classList.add("on");
  const inp=$("#dlgInput"); if(inp)setTimeout(()=>{inp.focus();inp.select&&inp.select()},60);
}
function dlgHead(ic,title,desc,danger){
  return `<div class="dlg-head"><div class="dlg-ic ${danger?"danger":""}">${icon(ic)}</div>
    <h2>${esc(title)}</h2>${desc?`<p>${esc(desc)}</p>`:""}</div>`;
}
function inputDialog(o,cb){
  dlgCb=cb;
  showDialog(`${dlgHead(o.icon||"note",o.title,o.desc)}
    <input id="dlgInput" class="dlg-input" type="${o.password?"password":"text"}"
      inputmode="${o.inputmode||"text"}" maxlength="${o.maxlength||40}"
      placeholder="${esc(o.placeholder||"")}" value="${esc(o.value||"")}"
      onkeydown="if(event.key==='Enter')dlgOk()">
    ${o.presets?`<div class="dlg-presets">${o.presets.map(v=>
      `<button type="button" class="${String(v)===String(o.value)?"on":""}" onclick="dlgPreset(this,'${esc(String(v))}')">${esc(String(v))}${o.unit?" "+esc(o.unit):""}</button>`).join("")}</div>`:""}
    <div class="dlg-btns"><button class="btn ghost" onclick="closeModal()">Batal</button>
    <button class="btn" onclick="dlgOk()">${esc(o.okText||"Simpan")}</button></div>`);
}
function dlgPreset(btn,v){
  const inp=$("#dlgInput");inp.value=v;
  btn.parentElement.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b===btn));
}
function dlgOk(){
  const inp=$("#dlgInput"),v=inp?inp.value.trim():"",cb=dlgCb;
  closeModal(); if(cb)cb(v);
}
function confirmDialog(o,cb){
  dlgCb=cb;
  showDialog(`${dlgHead(o.icon||"alert",o.title,o.desc,o.danger)}
    <div class="dlg-btns"><button class="btn ghost" onclick="closeModal()">Batal</button>
    <button class="btn ${o.danger?"danger-solid":""}" onclick="dlgOk()">${esc(o.okText||"Ya, lanjut")}</button></div>`);
}

function kidSwitcher(){
  if(S.children.length<2)return"";
  return`<div class="kid-switch">${S.children.map(c=>`<button class="${kid()&&c.id===kid().id?"on":""}" onclick="S.activeId='${c.id}';save();render()">${esc(c.name)}</button>`).join("")}</div>`;
}

/* ---------- BERANDA ---------- */
function nextVaccine(k){
  const a=ageInfo(k); if(!a)return null;
  const done=S.vaccines[k.id]||{};
  return VACCINES.filter(v=>!done[v.id]).sort((x,y)=>x.age-y.age)
    .map(v=>({...v,dueMonths:v.age,overdue:a.months>v.age+1,soon:a.months>=v.age-1}))[0]||null;
}
function pageBeranda(){
  const k=kid(); if(!k)return emptyState();
  const a=ageInfo(k), g=kidGrowth(), last=g[g.length-1];
  const z=last?growthZ(k,last):null;
  const band=MILESTONES.filter(b=>b.m<=Math.max(2,a.months)).pop()||MILESTONES[0];
  const doneMiles=band.items.filter((_,i)=>(S.miles[k.id]||{})[band.m+"-"+i]).length;
  const nv=nextVaccine(k), guide=ageGuide(a.months);
  const stim=STIMULASI.find(s=>a.months<s.max)||STIMULASI[STIMULASI.length-1];
  const stimToday=stim.t[new Date().getDate()%stim.t.length];
  const todayLogs=kidLogs().filter(l=>l.date===todayISO());
  const count=t=>todayLogs.filter(l=>l.type===t).length;
  return`${kidSwitcher()}
  <div class="card hero"><div class="row"><div class="grow">
    <h2>${esc(k.name)} · ${a.label}</h2>
    <div class="mut">${k.sex==="L"?"Laki-laki":"Perempuan"} · lahir ${fmtD(k.dob)}${a.corrected?" · usia koreksi prematur":""}${k.note?" · "+esc(k.note):""}</div></div>
    <span class="hero-baby">${icon(a.months<12?"baby":"sprout")}</span></div>
    <div class="grid3" style="margin-top:14px">
      <div class="stat"><b>${last&&last.w?num(last.w,2):"-"}</b><span>Berat (kg)</span></div>
      <div class="stat amber"><b>${last&&last.h?num(last.h,1):"-"}</b><span>${a.months<24?"Panjang":"Tinggi"} (cm)</span></div>
      <div class="stat terra"><b>${z&&z.wfa!=null?(z.wfa>=0?"+":"")+num(z.wfa,1):"-"}</b><span>Z-score BB/U</span></div>
    </div>
    ${last?`<div class="mut" style="margin-top:8px">Terakhir diukur ${fmtD(last.date)}${z&&z.wfa!=null?" · "+classify("wfa",z.wfa).label:""}</div>`:`<div class="mut" style="margin-top:8px">Belum ada pengukuran — catat di menu Tumbuh.</div>`}
  </div>
  ${nv?`<div class="card"><div class="row"><span class="row-ic">${icon("syringe")}</span><div class="grow">
    <b>Imunisasi berikutnya: ${esc(nv.name)}</b><br>
    <span class="mut">Jadwal usia ${nv.age} bulan · ${nv.type==="program"?"Program Kemenkes (gratis)":"Rekomendasi IDAI"}</span></div>
    ${nv.overdue?'<span class="chip bad">Terlewat</span>':nv.soon?'<span class="chip amber">Segera</span>':""}</div>
    <div style="height:10px"></div><button class="btn ghost" onclick="go('imunisasi')">Lihat jadwal imunisasi</button></div>`:""}
  <div class="card"><h2>${icon("blocks","h-ic")}Perkembangan usia ${band.m} bulan</h2>
    <div class="progress"><i style="width:${band.items.length?doneMiles/band.items.length*100:0}%"></i></div>
    <p class="mut">${doneMiles} dari ${band.items.length} kemampuan teramati</p>
    <button class="btn ghost" onclick="go('kembang')">Cek milestone & stimulasi</button></div>
  <div class="card"><h2>${icon("target","h-ic")}Stimulasi hari ini</h2><p style="margin:4px 0">${esc(stimToday)}</p>
    ${srcLine("SDIDTK Kemenkes · CDC tips")}</div>
  <div class="card"><h2>${icon("note","h-ic")}Catatan hari ini</h2>
    <div class="grid3">
      <div class="stat"><b>${count("asi")+count("sufor")}</b><span>Menyusu/minum</span></div>
      <div class="stat amber"><b>${count("popok")}</b><span>Ganti popok</span></div>
      <div class="stat terra"><b>${count("tidur")}</b><span>Sesi tidur</span></div>
    </div><div style="height:10px"></div>
    <button class="btn ghost" onclick="go('catat')">Catat cepat</button></div>
  <div class="card"><h2>${icon("moon","h-ic")}Panduan usia ${a.label}</h2>
    <table>
      <tr><th style="width:34%">Tidur</th><td>${guide.sleep}</td></tr>
      <tr><th>Layar</th><td>${guide.screen}</td></tr>
      <tr><th>Aktivitas</th><td>${guide.act}</td></tr>
    </table>${srcLine(guide.src)}</div>
  <div class="alert warn">${icon("alert","a-ic")}Aplikasi ini alat bantu pantau & edukasi, bukan pengganti dokter anak / posyandu. Ada tanda bahaya? Segera ke fasilitas kesehatan.</div>`;
}

/* ---------- TUMBUH ---------- */
const IND_LABEL={wfa:"Berat / Umur (BB/U)",lhfa:"Panjang-Tinggi / Umur (TB/U)",wfh:"Berat / Panjang-Tinggi (BB/TB)",hcfa:"Lingkar Kepala / Umur",bfa:"IMT / Umur"};
function chartSVG(k,ind){
  const sex=k.sex==="P"?"f":"m", g=kidGrowth();
  const W=560,H=300,P={l:44,r:14,t:14,b:34};
  const xMax=60;
  const pts=[];
  for(const zLine of[-2,0,2]){
    const line=[];
    for(let m=0;m<=60;m+=2){
      let v;
      if(ind==="wfh"){ /* sumbu x tetap umur: pakai median TB untuk garis acuan BB */
        const hMed=valAtZ("lhfa",sex,m,0); v=valAtZ(m<24?"wfl":"wfh",sex,hMed,zLine);
      }else v=valAtZ(ind,sex,m,zLine);
      line.push([m,v]);
    }
    pts.push({z:zLine,line});
  }
  let vals=pts.flatMap(p=>p.line.map(q=>q[1]));
  const data=g.map(r=>{const a=ageInfo(k,r.date);let v=null;
    if(ind==="wfa")v=r.w; else if(ind==="lhfa")v=r.h; else if(ind==="hcfa")v=r.hc;
    else if(ind==="bfa")v=(r.w&&r.h)?r.w/Math.pow(r.h/100,2):null;
    else v=r.w;
    return v?{m:a.months,v,date:r.date}:null}).filter(Boolean);
  vals=vals.concat(data.map(d=>d.v));
  let yMin=Math.min(...vals),yMax=Math.max(...vals);
  const pad=(yMax-yMin)*0.12||1; yMin-=pad; yMax+=pad;
  const X=m=>P.l+(m/xMax)*(W-P.l-P.r), Y=v=>H-P.b-((v-yMin)/(yMax-yMin))*(H-P.t-P.b);
  const path=line=>line.map((q,i)=>(i?"L":"M")+X(q[0]).toFixed(1)+" "+Y(q[1]).toFixed(1)).join(" ");
  const col=z=>z===0?"#3E7C59":"#C9A227";
  let s=`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kurva pertumbuhan WHO">`;
  for(let m=0;m<=60;m+=12)s+=`<line x1="${X(m)}" y1="${P.t}" x2="${X(m)}" y2="${H-P.b}" stroke="#EDE5D5"/><text x="${X(m)}" y="${H-12}" font-size="12" fill="#71806F" text-anchor="middle">${m} bln</text>`;
  for(const p of pts)s+=`<path d="${path(p.line)}" fill="none" stroke="${col(p.z)}" stroke-width="${p.z===0?2.6:1.8}" stroke-dasharray="${p.z===0?"":"6 5"}"/>
    <text x="${W-P.r-2}" y="${Y(p.line[p.line.length-1][1])-5}" font-size="12" font-weight="700" fill="${col(p.z)}" text-anchor="end">${p.z>0?"+2 SD":p.z<0?"−2 SD":"Median"}</text>`;
  if(data.length>1)s+=`<path d="${path(data.map(d=>[d.m,d.v]))}" fill="none" stroke="#C96F4A" stroke-width="2.4"/>`;
  for(const d of data)s+=`<circle cx="${X(d.m)}" cy="${Y(d.v)}" r="5" fill="#C96F4A" stroke="#fff" stroke-width="2"/>`;
  s+=`<text x="${P.l-6}" y="${Y(yMax-pad)+4}" font-size="12" fill="#71806F" text-anchor="end">${num(yMax-pad,0)}</text>
      <text x="${P.l-6}" y="${Y(yMin+pad)+4}" font-size="12" fill="#71806F" text-anchor="end">${num(yMin+pad,0)}</text></svg>`;
  return s;
}
function pageTumbuh(){
  const k=kid(); if(!k)return emptyState();
  const g=kidGrowth(), last=g[g.length-1], z=last?growthZ(k,last):null;
  const prev=g[g.length-2];
  let velocity="";
  if(last&&prev&&last.w&&prev.w){
    const days=(parseD(last.date)-parseD(prev.date))/864e5;
    if(days>0)velocity=`Kenaikan berat terakhir: <b>${num((last.w-prev.w)*1000/days,0)} gram/hari</b> selama ${Math.round(days)} hari.`;
  }
  const zRow=(ind,val)=>{if(val==null)return"";const c=classify(ind==="wfh"?"wfh":ind,val);
    return`<tr><td>${IND_LABEL[ind]}</td><td><b>${val>=0?"+":""}${num(val,2)} SD</b></td><td><span class="chip ${c.cls}">${c.label}</span></td></tr>`};
  return`${kidSwitcher()}
  <div class="card"><h2>${icon("chart","h-ic")}Kurva pertumbuhan WHO</h2>
    <div class="chips">${Object.keys(IND_LABEL).map(i=>`<button class="${ui.chartInd===i?"on":""}" onclick="ui.chartInd='${i}';render()">${IND_LABEL[i].split(" (")[0]}</button>`).join("")}</div>
    ${chartSVG(k,ui.chartInd)}
    <p class="mut">Garis hijau = median WHO, garis putus-putus = −2 SD & +2 SD. Titik oranye = ${esc(k.name)}. Yang terpenting arah garisnya mengikuti kurva, bukan harus di median.</p>
    ${srcLine("WHO Child Growth Standards 2006 (LMS)")}</div>
  ${last?`<div class="card"><h2>Hasil ukur terakhir · ${fmtD(last.date)}</h2>
    <table>${zRow("wfa",z.wfa)}${zRow("lhfa",z.lhfa)}${zRow("wfh",z.wfh)}${zRow("hcfa",z.hcfa)}${zRow("bfa",z.bfa)}</table>
    ${velocity?`<p class="mut" style="margin-top:8px">${velocity}</p>`:""}
    <p class="mut">Klasifikasi mengikuti Kemenkes (BB/U, TB/U, BB/TB). Z-score &lt;−2 atau tren menurun = konsultasikan ke dokter anak/posyandu.</p></div>`:""}
  <div class="card"><h2>${icon("plus","h-ic")}Catat pengukuran</h2>
    <label>Tanggal</label><input id="g-date" type="date" value="${todayISO()}">
    <div class="grid3">
      <div><label>Berat (kg)</label><input id="g-w" type="number" step="0.01" inputmode="decimal" placeholder="8,50"></div>
      <div><label>Panjang/Tinggi (cm)</label><input id="g-h" type="number" step="0.1" inputmode="decimal" placeholder="72,0"></div>
      <div><label>Lingkar kepala (cm)</label><input id="g-hc" type="number" step="0.1" inputmode="decimal" placeholder="44,0"></div>
    </div>
    <p class="mut">&lt;24 bulan ukur panjang berbaring; ≥24 bulan tinggi berdiri. Timbang tanpa pakaian tebal/popok basah.</p>
    <button class="btn" onclick="addGrowth()">Simpan pengukuran</button></div>
  <div class="card"><h2>Riwayat pengukuran</h2>
    ${g.length?`<table><tr><th>Tanggal</th><th>Usia</th><th>BB</th><th>TB</th><th>LK</th><th></th></tr>
    ${[...g].reverse().map(r=>`<tr><td>${fmtD(r.date)}</td><td>${ageInfo(k,r.date).label}</td><td>${r.w?num(r.w,2):"-"}</td><td>${r.h?num(r.h,1):"-"}</td><td>${r.hc?num(r.hc,1):"-"}</td>
      <td><button class="btn small danger" onclick="delGrowth('${r.id}')">Hapus</button></td></tr>`).join("")}</table>`
    :'<p class="mut">Belum ada data.</p>'}</div>`;
}
function addGrowth(){
  const k=kid(),date=$("#g-date").value;
  const w=parseFloat($("#g-w").value)||null,h=parseFloat($("#g-h").value)||null,hc=parseFloat($("#g-hc").value)||null;
  if(!date||(!w&&!h&&!hc)){toast("Isi tanggal & minimal satu ukuran");return}
  S.growth.push({id:uid(),kidId:k.id,date,w,h,hc});save();toast("Pengukuran tersimpan");render();
}
function delGrowth(id){S.growth=S.growth.filter(g=>g.id!==id);save();render()}

/* ---------- KEMBANG ---------- */
function pageKembang(){
  const k=kid(); if(!k)return emptyState();
  const a=ageInfo(k);
  const autoBand=(MILESTONES.filter(b=>b.m<=Math.max(2,a.months)).pop()||MILESTONES[0]).m;
  const bandM=ui.mileBand||autoBand;
  const band=MILESTONES.find(b=>b.m===bandM);
  const miles=S.miles[k.id]||{};
  const done=band.items.filter((_,i)=>miles[band.m+"-"+i]).length;
  const stim=STIMULASI.find(s=>a.months<s.max)||STIMULASI[STIMULASI.length-1];
  const lastKpsp=[...S.kpsp].filter(x=>x.kidId===k.id).pop();
  return`${kidSwitcher()}
  <div class="card"><h2>${icon("blocks","h-ic")}Milestone perkembangan</h2>
    <p class="mut">Centang yang sudah bisa dilakukan ${esc(k.name)}. Milestone adalah yang bisa dilakukan <b>≥75% anak</b> pada usia itu — bukan lomba, rentang normal itu lebar.</p>
    <div class="chips">${MILESTONES.map(b=>`<button class="${b.m===bandM?"on":""}" onclick="ui.mileBand=${b.m};render()">${b.m} bln</button>`).join("")}</div>
    <div class="progress"><i style="width:${done/band.items.length*100}%"></i></div>
    <p class="mut">${done}/${band.items.length} teramati pada tahap ${band.m} bulan${band.m===autoBand?" (tahap usia saat ini)":""}</p>
    <ul class="list">${band.items.map((it,i)=>{const on=!!miles[band.m+"-"+i];
      return`<li><button class="check ${on?"on":""}" onclick="toggleMile(${band.m},${i})">${on?"✓":""}</button>
      <div class="grow">${esc(it[1])}<br><span class="chip">${DOMAINS[it[0]]}</span></div></li>`}).join("")}</ul>
    ${srcLine("CDC milestone (≥75%) · domain KPSP Kemenkes")}</div>
  <div class="card"><h2>${icon("clipboard","h-ic")}Pra-skrining ala KPSP</h2>
    <p class="mut">KPSP resmi Kemenkes dilakukan tiap 3 bulan (3–24 bln) lalu tiap 6 bulan (24–72 bln) di posyandu/faskes: skor 9–10 Sesuai, 7–8 Meragukan, ≤6 kemungkinan penyimpangan → rujuk.</p>
    ${lastKpsp?`<div class="alert ${lastKpsp.result==="S"?"ok":lastKpsp.result==="M"?"warn":"bad"}">Terakhir ${fmtD(lastKpsp.date)} tahap ${lastKpsp.band} bln: <b>${lastKpsp.score}/${lastKpsp.total}</b> — ${lastKpsp.result==="S"?"Sesuai tahap perkembangan":lastKpsp.result==="M"?"Meragukan — stimulasi intensif 2 minggu lalu ulangi":"Kemungkinan penyimpangan — konsultasikan ke dokter anak"}</div>`:""}
    <button class="btn" onclick="runKpsp(${band.m})">Nilai tahap ${band.m} bulan dari centang di atas</button>
    <p class="mut" style="margin-top:8px">Ini pra-skrining mandiri untuk kewaspadaan dini, bukan pengganti KPSP resmi & pemeriksaan tenaga kesehatan.</p>
    ${srcLine("SDIDTK / KPSP Kemenkes RI")}</div>
  <div class="card"><h2>${icon("target","h-ic")}Ide stimulasi usia ${a.label}</h2>
    <ul class="list">${stim.t.map(t=>`<li><span class="li-ic">${icon("sprout")}</span><div class="grow">${esc(t)}</div></li>`).join("")}</ul>
    ${srcLine("SDIDTK Kemenkes · CDC tips & activities")}</div>
  <div class="card"><h2>${icon("flag","h-ic")}Tanda bahaya — jangan ditunda</h2>
    <ul class="list">${REDFLAGS.map(r=>`<li><span class="li-ic bad">${icon("flag")}</span><div class="grow">${esc(r)}</div></li>`).join("")}</ul>
    ${srcLine("Kemenkes SDIDTK · CDC Act Early · AAP")}</div>`;
}
function toggleMile(band,i){
  const k=kid(); S.miles[k.id]=S.miles[k.id]||{};
  const key=band+"-"+i; S.miles[k.id][key]=!S.miles[k.id][key];
  save();render();
}
function runKpsp(bandM){
  const k=kid(),band=MILESTONES.find(b=>b.m===bandM),miles=S.miles[k.id]||{};
  const score=band.items.filter((_,i)=>miles[band.m+"-"+i]).length,total=band.items.length;
  const ratio=score/total;
  const result=ratio>=0.9?"S":ratio>=0.7?"M":"P";
  S.kpsp.push({id:uid(),kidId:k.id,date:todayISO(),band:bandM,score,total,result});
  save();toast("Pra-skrining tersimpan");render();
}

/* ---------- MPASI ---------- */
function pageMpasi(){
  const k=kid(); if(!k)return emptyState();
  const a=ageInfo(k);
  const tried=S.foods[k.id]||{};
  const groups=["Semua",...new Set(FOODS.map(f=>f.g))];
  const list=FOODS.filter(f=>(ui.foodGroup==="Semua"||f.g===ui.foodGroup)&&
    f.n.toLowerCase().includes(ui.foodQ.toLowerCase()));
  return`${kidSwitcher()}
  <div class="card hero"><h2>${icon("bowl","h-ic")}MPASI berbasis bukti</h2>
    <p class="mut">${a.months<6?`MPASI dimulai usia 6 bulan (180 hari) — ${esc(k.name)} masih ${a.label}, ASI saja yang terbaik saat ini.`:
      a.months<24?`${esc(k.name)} usia ${a.label} — tahap MPASI aktif. ASI lanjut sampai 2 tahun atau lebih.`:
      `${esc(k.name)} sudah makan menu keluarga — tetap jaga keragaman & protein hewani harian.`}</p></div>
  <div class="card"><h2>Tahapan tekstur, frekuensi & porsi</h2>
    <table><tr><th>Usia</th><th>Tekstur</th><th>Frekuensi</th><th>Porsi</th></tr>
    ${MPASI_STAGES.map(s=>`<tr><td><b>${s.age}</b><br><span class="mut">${s.note}</span></td><td>${s.tex}</td><td>${s.freq}</td><td>${s.portion}</td></tr>`).join("")}</table>
    ${srcLine("WHO complementary feeding 2023 · IDAI")}</div>
  <div class="card"><h2>Aturan emas MPASI</h2>
    <ul class="list">
      <li><span class="li-ic">${icon("egg")}</span><div class="grow"><b>Protein hewani tiap hari sejak hari pertama</b> — telur, ikan, ayam, daging, hati. Ini kunci zat besi & cegah stunting.</div></li>
      <li><span class="li-ic">${icon("leaf")}</span><div class="grow"><b>Beragam tiap hari</b> — karbohidrat + protein + lemak tambahan + sayur/buah.</div></li>
      <li><span class="li-ic bad">${icon("ban")}</span><div class="grow"><b>Tanpa gula, garam berlebih, minuman manis</b> — dan madu dilarang &lt;12 bulan.</div></li>
      <li><span class="li-ic">${icon("baby")}</span><div class="grow"><b>Responsive feeding</b> — ikuti sinyal lapar/kenyang, duduk tegak diawasi, tanpa layar/mainan, maks ±30 menit.</div></li>
      <li><span class="li-ic warn">${icon("alert")}</span><div class="grow"><b>Alergen jangan ditunda</b> — kenalkan satu-satu porsi kecil, amati 2–3 hari, catat reaksinya di bawah.</div></li>
    </ul>${srcLine("WHO 2023 (rekomendasi kuat) · IDAI")}</div>
  <div class="card"><h2>${icon("book","h-ic")}Database bahan lokal (${Object.keys(tried).filter(x=>tried[x]&&tried[x].tried).length}/${FOODS.length} sudah dicoba)</h2>
    <input placeholder="Cari bahan… mis. hati, ikan, tempe" value="${esc(ui.foodQ)}" oninput="ui.foodQ=this.value;render();const i=document.querySelector('#foodSearch');i.focus();i.setSelectionRange(i.value.length,i.value.length)" id="foodSearch">
    <div class="chips">${groups.map(g=>`<button class="${ui.foodGroup===g?"on":""}" onclick="ui.foodGroup='${g}';render()">${g}</button>`).join("")}</div>
    ${list.map(f=>{const t=tried[f.n]||{};
      return`<details><summary><span class="food-check ${t.tried?"on":""}">${t.tried?icon("check"):""}</span> ${esc(f.n)} <span class="chip">${f.g}</span>${f.iron?' <span class="chip terra">zat besi</span>':""}${f.alg?' <span class="chip amber">alergen: '+esc(f.alg)+'</span>':""}</summary>
      <p class="mut" style="margin:8px 0">${esc(f.how)}${f.warn?"<br><b>Peringatan: "+esc(f.warn)+"</b>":""}</p>
      <div class="row"><button class="btn small ${t.tried?"ghost":""}" onclick="toggleFood('${esc(f.n)}')">${t.tried?"Sudah dicoba ✓ (ketuk untuk batal)":"Tandai sudah dicoba"}</button>
      ${t.tried?`<select style="width:auto" onchange="foodReaction('${esc(f.n)}',this.value)">
        <option value="">Reaksi: aman</option>
        <option value="ruam" ${t.reaction==="ruam"?"selected":""}>Ruam/gatal</option>
        <option value="muntah" ${t.reaction==="muntah"?"selected":""}>Muntah</option>
        <option value="diare" ${t.reaction==="diare"?"selected":""}>Diare</option>
        <option value="berat" ${t.reaction==="berat"?"selected":""}>Berat: sesak/bengkak</option></select>`:""}</div>
      ${t.reaction==="berat"?'<div class="alert bad">Reaksi berat = hentikan bahan ini & segera ke IGD/dokter.</div>':""}
      </details>`}).join("")||'<p class="mut">Tidak ditemukan.</p>'}
    ${srcLine("Prinsip WHO/IDAI · cara sajikan anti-tersedak ala Solid Starts")}</div>
  <div class="card"><h2>${icon("utensils","h-ic")}Resep padat gizi</h2>
    ${RECIPES.map(r=>`<details><summary>${esc(r.n)} <span class="chip amber">${r.age}</span></summary><p class="mut" style="margin:8px 0">${esc(r.t)}</p></details>`).join("")}
    ${srcLine("Komposisi IDAI: karbo + protein hewani + lemak + sayur/buah")}</div>`;
}
function toggleFood(n){
  const k=kid();S.foods[k.id]=S.foods[k.id]||{};
  const cur=S.foods[k.id][n]||{};
  S.foods[k.id][n]={...cur,tried:!cur.tried,date:todayISO()};
  save();render();
}
function foodReaction(n,v){
  const k=kid();S.foods[k.id][n]={...(S.foods[k.id][n]||{}),reaction:v};
  save();render();
}

/* ---------- IMUNISASI ---------- */
function pageImunisasi(){
  const k=kid(); if(!k)return emptyState();
  const a=ageInfo(k), done=S.vaccines[k.id]||{};
  const doneCount=VACCINES.filter(v=>done[v.id]).length;
  const row=v=>{const d=done[v.id],over=!d&&a.months>v.age+1,due=!d&&a.months>=v.age-1&&a.months<=v.age+1;
    return`<li><button class="check ${d?"on":""}" onclick="toggleVaccine('${v.id}')">${d?"✓":""}</button>
    <div class="grow"><b>${esc(v.name)}</b> <span class="chip ${v.type==="program"?"ok":"amber"}">${v.type==="program"?"Program Kemenkes":"IDAI"}</span>
    ${over?'<span class="chip bad">Terlewat — kejar</span>':due?'<span class="chip amber">Waktunya</span>':""}
    <br><span class="mut">Usia ${v.age} bulan${v.note?" · "+esc(v.note):""}${d?" · diberikan "+fmtD(d):""}</span></div></li>`};
  return`${kidSwitcher()}
  <div class="card"><h2>${icon("syringe","h-ic")}Jadwal imunisasi 0–5 tahun</h2>
    <div class="progress"><i style="width:${doneCount/VACCINES.length*100}%"></i></div>
    <p class="mut">${doneCount}/${VACCINES.length} tercatat · usia ${esc(k.name)} ${a.label}. Ketuk kotak untuk menandai sudah diberikan.</p>
    <ul class="list">${VACCINES.map(row).join("")}</ul>
    <div class="alert warn">Terlewat bukan berarti mengulang dari awal — imunisasi kejar ditentukan tenaga kesehatan. Jadwal dapat berubah; selalu cocokkan dengan Buku KIA & anjuran dokter. Vaksin remaja (HPV 9–14 th, Td/Tdap, dengue) masuk fase 6–18 tahun.</div>
    ${srcLine("Kemenkes (program) · IDAI jadwal 0–18 tahun")}</div>
  <div class="card"><h2>${icon("bell","h-ic")}Pengingat imunisasi</h2>
    <p class="mut">Notifikasi 3 hari sebelum jadwal berikutnya (perlu izin notifikasi).</p>
    <button class="btn ${S.remindVacc?"ghost":""}" onclick="toggleRemind()">${S.remindVacc?"Pengingat aktif ✓ (ketuk untuk matikan)":"Aktifkan pengingat"}</button></div>
  <div class="card"><h2>Setelah imunisasi</h2>
    <ul class="list">
      <li><span class="li-ic">${icon("thermo")}</span><div class="grow">Demam ringan & rewel 1–2 hari itu wajar; kompres hangat di bekas suntikan, susui lebih sering.</div></li>
      <li><span class="li-ic">${icon("pill")}</span><div class="grow">Obat penurun panas hanya bila anak tidak nyaman, dosis sesuai berat badan & anjuran dokter/apoteker.</div></li>
      <li><span class="li-ic bad">${icon("flag")}</span><div class="grow">Segera periksa bila demam tinggi menetap, kejang, sesak, bengkak wajah, atau anak tampak sangat lemas.</div></li>
    </ul>${srcLine("Kemenkes · IDAI")}</div>`;
}
function toggleVaccine(id){
  const k=kid();S.vaccines[k.id]=S.vaccines[k.id]||{};
  if(S.vaccines[k.id][id])delete S.vaccines[k.id][id];
  else S.vaccines[k.id][id]=todayISO();
  save();render();
}
function toggleRemind(){
  S.remindVacc=!S.remindVacc;save();
  if(S.remindVacc)try{window.AndroidBridge&&AndroidBridge.requestNotificationPermission&&AndroidBridge.requestNotificationPermission()}catch(e){}
  toast(S.remindVacc?"Pengingat imunisasi aktif":"Pengingat dimatikan");render();
}
function syncReminders(){
  try{
    if(!window.AndroidBridge||!AndroidBridge.syncReminders)return;
    const once=[];
    if(S.remindVacc)for(const k of S.children){
      const done=S.vaccines[k.id]||{},dob=parseD(k.dob);
      for(const v of VACCINES){
        if(done[v.id])continue;
        const due=new Date(dob);due.setMonth(due.getMonth()+v.age);due.setDate(due.getDate()-3);due.setHours(8,0,0,0);
        if(due.getTime()>Date.now())once.push({id:2000+once.length,epochMillis:due.getTime(),
          title:"Imunisasi "+k.name,body:v.name+" dijadwalkan usia "+v.age+" bulan. Siapkan Buku KIA ya."});
        break;
      }
    }
    AndroidBridge.syncReminders(JSON.stringify({daily:[],once}));
  }catch(e){}
}

/* ---------- CATAT HARIAN ---------- */
const LOG_TYPES={asi:["heart","ASI"],sufor:["bottle","Sufor"],pompa:["milk","Pompa ASI"],popok:["layers","Popok"],tidur:["moon","Tidur"],makan:["bowl","Makan"],obat:["pill","Obat/vitamin"],suhu:["thermo","Suhu"]};
/* ---------- statistik catatan (harian/mingguan/bulanan/tahunan) ---------- */
const STAT_METRICS={
  asi:{label:"ASI",unit:"×",fn:ls=>ls.filter(l=>l.type==="asi").length},
  ml:{label:"Sufor/Pompa",unit:"ml",fn:ls=>ls.filter(l=>l.type==="sufor"||l.type==="pompa").reduce((a,l)=>a+(parseFloat(l.value)||0),0)},
  popok:{label:"Popok",unit:"×",fn:ls=>ls.filter(l=>l.type==="popok").length},
  tidur:{label:"Tidur",unit:"jam",fn:ls=>ls.filter(l=>l.type==="tidur").reduce((a,l)=>a+(parseFloat(l.value)||0),0)/60},
  makan:{label:"Makan",unit:"×",fn:ls=>ls.filter(l=>l.type==="makan").length},
  suhu:{label:"Suhu maks",unit:"°C",fn:ls=>{const v=ls.filter(l=>l.type==="suhu").map(l=>parseFloat(l.value)||0);return v.length?Math.max(...v):0}}
};
function statBuckets(k,period){
  const a=ageInfo(k),today=new Date();today.setHours(0,0,0,0);
  const dob=parseD(k.dob),out=[];
  const add=(label,start,end)=>out.push({label,start,end});
  if(period==="harian"){
    const n=Math.max(1,Math.min(14,a.days+1));
    for(let i=n-1;i>=0;i--){const st=new Date(today);st.setDate(st.getDate()-i);
      const en=new Date(st);en.setDate(en.getDate()+1);
      add(st.getDate()+"/"+(st.getMonth()+1),st,en)}
  }else if(period==="mingguan"){
    const n=Math.max(1,Math.min(12,Math.floor(a.days/7)+1));
    for(let i=n-1;i>=0;i--){const en=new Date(today);en.setDate(en.getDate()-i*7+1);
      const st=new Date(en);st.setDate(st.getDate()-7);
      add(st.getDate()+"/"+(st.getMonth()+1),st,en)}
  }else if(period==="bulanan"){
    const n=Math.max(1,Math.min(12,Math.floor(a.months)+1));
    for(let i=n-1;i>=0;i--){const st=new Date(today.getFullYear(),today.getMonth()-i,1);
      const en=new Date(st.getFullYear(),st.getMonth()+1,1);
      add(st.toLocaleDateString("id-ID",{month:"short"}),st,en)}
  }else{ /* tahunan: per tahun usia anak */
    const n=Math.max(1,Math.min(6,Math.floor(a.months/12)+1));
    for(let i=0;i<n;i++){const st=new Date(dob);st.setFullYear(st.getFullYear()+i);
      const en=new Date(dob);en.setFullYear(en.getFullYear()+i+1);
      add(i+"–"+(i+1)+" th",st,en)}
  }
  return out;
}
function statsCard(k,logs){
  const a=ageInfo(k),period=ui.statPeriod,metric=STAT_METRICS[ui.statMetric];
  let buckets=statBuckets(k,period);
  let vals=buckets.map(b=>metric.fn(logs.filter(l=>{const d=parseD(l.date);return d>=b.start&&d<b.end})));
  const firstData=vals.findIndex(v=>v>0);
  if(firstData>0){buckets=buckets.slice(firstData);vals=vals.slice(firstData)}
  const max=Math.max(...vals,0.001);
  const rangeLogs=logs.filter(l=>{const d=parseD(l.date);return d>=buckets[0].start&&d<buckets[buckets.length-1].end});
  const firstLog=rangeLogs.length?parseD(rangeLogs[rangeLogs.length-1].date):buckets[0].start;
  const rangeStart=firstLog>buckets[0].start?firstLog:buckets[0].start;
  const rangeDays=Math.max(1,Math.round((Math.min(buckets[buckets.length-1].end,Date.now()+864e5)-rangeStart)/864e5));
  const total=metric.fn(rangeLogs);
  const last=vals[vals.length-1],prev=vals.length>1?vals[vals.length-2]:null;
  const trend=prev&&prev>0?Math.round((last-prev)/prev*100):null;
  const W=640,H=220,padX=34,top=30,base=H-36;
  const pts=buckets.map((b,i)=>({
    x:buckets.length===1?W/2:padX+i*(W-padX*2)/(buckets.length-1),
    y:base-(base-top)*vals[i]/max, v:vals[i], label:b.label
  }));
  const smooth=ps=>{
    if(ps.length<2)return "";
    let d=`M ${ps[0].x} ${ps[0].y}`;
    for(let i=0;i<ps.length-1;i++){
      const p0=ps[Math.max(0,i-1)],p1=ps[i],p2=ps[i+1],p3=ps[Math.min(ps.length-1,i+2)];
      const c1x=p1.x+(p2.x-p0.x)/6,c1y=p1.y+(p2.y-p0.y)/6;
      const c2x=p2.x-(p3.x-p1.x)/6,c2y=p2.y-(p3.y-p1.y)/6;
      d+=` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  };
  const line=smooth(pts);
  const area=pts.length>1?`${line} L ${pts[pts.length-1].x} ${base} L ${pts[0].x} ${base} Z`:"";
  const grid=[0.25,0.5,0.75,1].map(f=>{
    const y=base-(base-top)*f;
    return `<line x1="${padX-14}" y1="${y}" x2="${W-padX+14}" y2="${y}" stroke="#EFE7D8" stroke-width="1.2"/>`;
  }).join("");
  const dots=pts.map((pt,i)=>{
    const cur=i===pts.length-1;
    return `${cur?`<circle cx="${pt.x}" cy="${pt.y}" r="11" fill="#E0952F" opacity="0.18"/>`:""}
      <circle cx="${pt.x}" cy="${pt.y}" r="${cur?6:4.2}" fill="${cur?"#E0952F":"#3E7C59"}" stroke="#FFFDF8" stroke-width="2.2"/>
      ${pt.v?`<text x="${pt.x}" y="${pt.y-13}" text-anchor="middle" font-size="12.5" font-weight="700" fill="#263028">${num(pt.v,metric.unit==="jam"||metric.unit==="°C"?1:0)}</text>`:""}
      <text x="${pt.x}" y="${H-13}" text-anchor="middle" font-size="11.5" fill="#71806F">${pt.label}</text>`;
  }).join("");
  const periodLabel={harian:"14 hari terakhir",mingguan:"per minggu",bulanan:"per bulan",tahunan:"per tahun usia"}[period];
  const focus=a.months<6?"Usia <6 bulan: pantau terutama ASI, popok basah, dan tidur.":
    a.months<24?"Usia MPASI: pantau makan, ASI/susu, popok, dan tidur.":
    "Usia prasekolah: pantau makan, tidur, dan aktivitas harian.";
  const tot=(t)=>rangeLogs.filter(l=>l.type===t);
  return `<div class="card"><h2>${icon("chart","h-ic")}Statistik catatan</h2>
    <div class="seg">${[["harian","Harian"],["mingguan","Mingguan"],["bulanan","Bulanan"],["tahunan","Tahunan"]]
      .map(x=>`<button class="${period===x[0]?"on":""}" onclick="ui.statPeriod='${x[0]}';render()">${x[1]}</button>`).join("")}</div>
    <div class="chips">${Object.keys(STAT_METRICS).map(m=>
      `<button class="${ui.statMetric===m?"on":""}" onclick="ui.statMetric='${m}';render()">${STAT_METRICS[m].label}</button>`).join("")}</div>
    <div class="chart-wrap"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
      <defs><linearGradient id="statArea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5D987E" stop-opacity="0.38"/>
        <stop offset="1" stop-color="#5D987E" stop-opacity="0.02"/></linearGradient></defs>
      ${grid}
      ${area?`<path d="${area}" fill="url(#statArea)"/>`:""}
      ${line?`<path d="${line}" fill="none" stroke="#3E7C59" stroke-width="3.2" stroke-linecap="round"/>`:""}
      <line x1="${padX-14}" y1="${base}" x2="${W-padX+14}" y2="${base}" stroke="#E4DAC8" stroke-width="1.5"/>
      ${dots}</svg></div>
    <p class="mut">${metric.label} · ${periodLabel} · titik oranye = periode berjalan.
      Total <b>${num(total,metric.unit==="jam"||metric.unit==="°C"?1:0)} ${metric.unit}</b>
      ${ui.statMetric!=="suhu"?`· rata-rata <b>${num(total/rangeDays,1)} ${metric.unit}/hari</b>`:""}
      ${trend!==null?`· vs periode lalu <span class="${trend>=0?"trend-up":"trend-down"}">${trend>=0?"+":""}${trend}%</span>`:""}</p>
    <table><tr><th>Jenis</th><th>Total periode ini</th><th>Rata-rata/hari</th></tr>
      <tr><td>ASI</td><td>${tot("asi").length}× (${num(tot("asi").reduce((x,l)=>x+(parseFloat(l.value)||0),0),0)} mnt)</td><td>${num(tot("asi").length/rangeDays,1)}×</td></tr>
      <tr><td>Sufor/pompa</td><td>${num(STAT_METRICS.ml.fn(rangeLogs),0)} ml</td><td>${num(STAT_METRICS.ml.fn(rangeLogs)/rangeDays,0)} ml</td></tr>
      <tr><td>Popok</td><td>${tot("popok").length}×</td><td>${num(tot("popok").length/rangeDays,1)}×</td></tr>
      <tr><td>Tidur tercatat</td><td>${num(STAT_METRICS.tidur.fn(rangeLogs),1)} jam</td><td>${num(STAT_METRICS.tidur.fn(rangeLogs)/rangeDays,1)} jam</td></tr>
      <tr><td>Makan/MPASI</td><td>${tot("makan").length}×</td><td>${num(tot("makan").length/rangeDays,1)}×</td></tr>
      <tr><td>Obat/vitamin</td><td>${tot("obat").length}×</td><td>${num(tot("obat").length/rangeDays,1)}×</td></tr>
    </table>
    <p class="mut" style="margin-top:8px">${focus} Rentang mengikuti umur ${esc(k.name)} (${a.label}) — periode sebelum lahir tidak ditampilkan.</p></div>`;
}
function pageCatat(){
  const k=kid(); if(!k)return emptyState();
  const logs=kidLogs(), today=logs.filter(l=>l.date===todayISO());
  const sum=(t,f)=>today.filter(l=>l.type===t).reduce((s,l)=>s+(parseFloat(l.value)||0),0);
  const sleepH=today.filter(l=>l.type==="tidur").reduce((s,l)=>s+(parseFloat(l.value)||0),0);
  return`${kidSwitcher()}
  <div class="card"><h2>${icon("note","h-ic")}Catat cepat</h2>
    <div class="quick">${Object.keys(LOG_TYPES).map(t=>`<button onclick="quickLog('${t}')"><span class="ic">${icon(LOG_TYPES[t][0])}</span>${LOG_TYPES[t][1]}</button>`).join("")}</div>
    <p class="mut" style="margin-top:10px">Ketuk untuk mencatat sekarang; detail (ml/menit/°C) ditanyakan bila perlu.</p></div>
  <div class="card"><h2>Ringkasan hari ini</h2>
    <div class="grid3">
      <div class="stat"><b>${today.filter(l=>l.type==="asi").length}×</b><span>ASI (${num(sum("asi"),0)} mnt)</span></div>
      <div class="stat amber"><b>${num(sum("sufor")+sum("pompa"),0)}</b><span>ml sufor/pompa</span></div>
      <div class="stat terra"><b>${today.filter(l=>l.type==="popok").length}×</b><span>Popok</span></div>
      <div class="stat"><b>${num(sleepH/60,1)}</b><span>Jam tidur tercatat</span></div>
      <div class="stat amber"><b>${today.filter(l=>l.type==="makan").length}×</b><span>Makan/MPASI</span></div>
      <div class="stat terra"><b>${today.filter(l=>l.type==="suhu").length?num(Math.max(...today.filter(l=>l.type==="suhu").map(l=>parseFloat(l.value)||0)),1)+"°":"-"}</b><span>Suhu tertinggi</span></div>
    </div>
    <p class="mut" style="margin-top:8px">Bayi baru lahir: menyusu 8–12×/hari, popok basah ≥6×/hari setelah hari ke-4 adalah tanda asupan cukup. Demam ≥38°C pada bayi &lt;3 bulan = segera periksa.</p>
    ${srcLine("AAP · IDAI ASI eksklusif")}</div>
  ${statsCard(k,logs)}
  <div class="card"><h2>${icon("note","h-ic")}Riwayat catatan</h2>
    ${logs.length?(()=>{let lastDay="";return logs.slice(0,80).map(l=>{
      const head=l.date!==lastDay?(lastDay=l.date,`<div class="log-day">${l.date===todayISO()?"Hari ini":fmtD(l.date)}</div>`):"";
      return head+`<ul class="list"><li><span class="li-ic">${icon(LOG_TYPES[l.type][0])}</span>
      <div class="grow"><b>${LOG_TYPES[l.type][1]}</b>${l.value!=null?" · "+num(l.value,l.unit==="°C"?1:0)+" "+esc(l.unit||""):""}${l.note?" · "+esc(l.note):""}
      <br><span class="mut">${new Date(l.ts).toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}</span></div>
      <button class="btn small danger" onclick="delLog('${l.id}')">Hapus</button></li></ul>`}).join("")})()
    :'<p class="mut">Belum ada catatan.</p>'}</div>`;
}
function quickLog(type){
  const k=kid(),meta=LOG_TYPES[type];
  const conf={
    asi:{desc:"Berapa lama menyusunya? Kosongkan bila tidak tahu.",value:"15",unit:"menit",inputmode:"numeric",presets:[5,10,15,20,30]},
    sufor:{desc:"Berapa ml yang diminum?",value:"60",unit:"ml",inputmode:"numeric",presets:[30,60,90,120,150]},
    pompa:{desc:"Berapa ml hasil pompanya?",value:"60",unit:"ml",inputmode:"numeric",presets:[30,60,90,120,150]},
    tidur:{desc:"Berapa lama tidurnya?",value:"60",unit:"menit",inputmode:"numeric",presets:[30,45,60,90,120]},
    suhu:{desc:"Suhu tubuh saat ini. Demam ≥38°C pada bayi <3 bulan = segera periksa.",value:"36,8",unit:"°C",inputmode:"decimal",presets:["36,5","37,0","37,5","38,0","38,5"]},
    popok:{desc:"Jenis popoknya apa?",value:"basah",presets:["basah","BAB","keduanya"]},
    obat:{desc:"Nama obat/vitamin dan dosisnya.",value:"",placeholder:"mis. vitamin D 400 IU"},
    makan:{desc:"Menu apa yang dimakan?",value:"",placeholder:"mis. bubur hati ayam + wortel"}
  }[type];
  inputDialog({icon:meta[0],title:"Catat "+meta[1],desc:conf.desc,value:conf.value,
    placeholder:conf.placeholder||"",inputmode:conf.inputmode,presets:conf.presets,
    unit:conf.presets&&type!=="popok"?conf.unit:"",okText:"Catat"},v=>{
    let value=null,note="";
    if(conf.unit){
      if(v!==""){
        value=parseFloat(v.replace(",","."));
        if(isNaN(value)||value<0){toast("Angka tidak valid");return}
      }
    }else note=v;
    S.logs.push({id:uid(),kidId:k.id,type,date:todayISO(),ts:Date.now(),value,unit:conf.unit||"",note});
    save();toast(meta[1]+" tercatat");render();
  });
}
function delLog(id){S.logs=S.logs.filter(l=>l.id!==id);save();render()}

/* ---------- MITOS ---------- */
function pageMitos(){
  return`<div class="card hero"><h2>${icon("search","h-ic")}Mitos vs Fakta</h2>
    <p class="mut">Kata orang tua itu niatnya baik — tapi keputusan kesehatan anak pakai bukti. Ini yang paling sering beredar di keluarga Indonesia.</p></div>
  <div class="card">${MYTHS.map(m=>`<details><summary>${esc(m.q)} <span class="chip ${m.v==="BAHAYA"?"bad":"amber"}">${m.v}</span></summary>
    <p style="margin:8px 0 2px">${esc(m.a)}</p>${srcLine(m.s)}</details>`).join("")}</div>
  <div class="alert warn">Menemukan klaim viral soal anak? Cek dulu: siapa sumbernya, apakah lembaga resmi (WHO/Kemenkes/IDAI), dan apakah menjanjikan hasil instan. Ragu = tanya dokter anak.</div>`;
}

/* ---------- MENU / PROFIL / LAPORAN ---------- */
function reportText(){
  const k=kid();if(!k)return"";
  const a=ageInfo(k),g=kidGrowth(),last=g[g.length-1],z=last?growthZ(k,last):null;
  const done=S.vaccines[k.id]||{};
  const lines=[`LAPORAN TUMBUH KEMBANG — ChildCare Arunika`,
    `Nama: ${k.name} (${k.sex==="L"?"Laki-laki":"Perempuan"}), lahir ${fmtD(k.dob)}, usia ${a.label}${a.corrected?" (koreksi prematur)":""}`,
    k.note?`Catatan: ${k.note}`:"",
    ``,`PENGUKURAN TERAKHIR${last?" ("+fmtD(last.date)+")":""}`,
    last?`BB ${last.w?num(last.w,2)+" kg":"-"} · TB ${last.h?num(last.h,1)+" cm":"-"} · LK ${last.hc?num(last.hc,1)+" cm":"-"}`:"Belum ada",
    z&&z.wfa!=null?`BB/U z=${num(z.wfa,2)} (${classify("wfa",z.wfa).label})`:"",
    z&&z.lhfa!=null?`TB/U z=${num(z.lhfa,2)} (${classify("lhfa",z.lhfa).label})`:"",
    z&&z.wfh!=null?`BB/TB z=${num(z.wfh,2)} (${classify("wfh",z.wfh).label})`:"",
    ``,`RIWAYAT UKUR:`,...g.map(r=>`- ${fmtD(r.date)} usia ${ageInfo(k,r.date).label}: BB ${r.w?num(r.w,2):"-"} kg, TB ${r.h?num(r.h,1):"-"} cm, LK ${r.hc?num(r.hc,1):"-"} cm`),
    ``,`IMUNISASI SUDAH: ${VACCINES.filter(v=>done[v.id]).map(v=>v.name).join(", ")||"-"}`,
    `IMUNISASI BELUM: ${VACCINES.filter(v=>!done[v.id]).map(v=>v.name+" ("+v.age+" bln)").join(", ")||"-"}`,
    ``,`Dibuat ${fmtD(todayISO())} · Kurva WHO Child Growth Standards · Bukan pengganti penilaian dokter.`];
  return lines.filter(x=>x!=="").join("\n");
}
function pageMenu(){
  const k=kid();
  return`${kidSwitcher()}
  <div class="menu-grid">
    <button class="menu-item" onclick="go('imunisasi')"><span class="ic">${icon("syringe")}</span><b>Imunisasi</b><span>Jadwal Kemenkes + IDAI</span></button>
    <button class="menu-item" onclick="go('catat')"><span class="ic">${icon("note")}</span><b>Catat Harian</b><span>ASI, popok, tidur, suhu</span></button>
    <button class="menu-item" onclick="go('mitos')"><span class="ic">${icon("search")}</span><b>Mitos vs Fakta</b><span>Klaim viral, dicek buktinya</span></button>
    <button class="menu-item" onclick="shareReport()"><span class="ic">${icon("steth")}</span><b>Laporan Dokter</b><span>Ringkasan siap bagikan</span></button>
  </div>
  <div class="card"><h2>${icon("users","h-ic")}Profil anak</h2>
    ${S.children.length?`<ul class="list">${S.children.map(c=>`<li><div class="grow"><b>${esc(c.name)}</b>
      <br><span class="mut">${c.sex==="L"?"Laki-laki":"Perempuan"} · ${ageInfo(c).label} · lahir ${fmtD(c.dob)}</span></div>
      <button class="btn small ghost" onclick="editKid('${c.id}')">Ubah</button>
      <button class="btn small danger" onclick="delKid('${c.id}')">Hapus</button></li>`).join("")}</ul>`
    :'<p class="mut">Belum ada profil.</p>'}
    <div style="height:10px"></div>
    <button class="btn ghost" onclick="openModal('<h2>Tambah anak</h2>'+kidFormHTML())">${icon("plus","b-ic")}Tambah anak</button></div>
  <div class="card"><h2>${icon("shield","h-ic")}Keamanan &amp; cadangan</h2>
    <p class="mut">Semua data hanya di HP ini (tanpa server). Ekspor cadangan berkala agar tidak hilang saat ganti HP.</p>
    <div class="grid2">
      <button class="btn ghost" onclick="exportData()">Ekspor cadangan</button>
      <label class="btn ghost" style="text-align:center;margin:0">Impor cadangan<input type="file" accept=".json,application/json" style="display:none" onchange="importData(this)"></label>
    </div>
    <div style="height:10px"></div>
    <button class="btn ghost" onclick="setPin()">${S.pin?"PIN aktif ✓ — ubah / matikan":"Aktifkan PIN kunci aplikasi"}</button></div>
  <div class="card"><h2>${icon("book","h-ic")}Sumber rujukan</h2>
    <ul class="list">${SOURCES.map(s=>`<li><span class="li-ic">${icon("bookmark")}</span><div class="grow">${esc(s)}</div></li>`).join("")}</ul>
    <p class="mut">Fase berikutnya (6–18 tahun): pubertas, kesehatan mental, tidur & layar remaja, imunisasi HPV/Td, skrining berkala AAP Bright Futures.</p></div>
  <div class="card" style="text-align:center">
    <div class="about-logo">${icon("sprout")}</div>
    <h2>ChildCare Arunika v1.6</h2>
    <p class="mut">by <b>Arunika Group</b><br>Tumbuh kembang 0–5 tahun berbasis bukti, ringan & privat.</p>
    <button class="btn amber" onclick="window.open('https://saweria.co/jelipopo','_blank')">${icon("coffee","b-ic")}Dukung via Saweria</button>
  </div>`;
}
function editKid(id){openModal("<h2>Ubah profil</h2>"+kidFormHTML(S.children.find(c=>c.id===id)))}
function delKid(id){
  const c=S.children.find(x=>x.id===id);
  confirmDialog({icon:"alert",danger:true,title:"Hapus profil "+c.name+"?",
    desc:"Semua data "+c.name+" (pertumbuhan, milestone, imunisasi, catatan) ikut terhapus dan tidak bisa dibatalkan.",
    okText:"Ya, hapus"},()=>{
  S.children=S.children.filter(x=>x.id!==id);
  S.growth=S.growth.filter(g=>g.kidId!==id);S.logs=S.logs.filter(l=>l.kidId!==id);
  S.kpsp=S.kpsp.filter(x=>x.kidId!==id);
  delete S.miles[id];delete S.vaccines[id];delete S.foods[id];
  if(S.activeId===id)S.activeId=S.children[0]?S.children[0].id:null;
  save();render();toast("Profil dihapus");
  });
}
function shareReport(){
  if(!kid()){toast("Tambah profil anak dulu");return}
  const t=reportText();
  try{if(window.AndroidBridge&&AndroidBridge.shareReport){AndroidBridge.shareReport("Laporan ChildCare Arunika",t);return}}catch(e){}
  if(navigator.share){navigator.share({title:"Laporan ChildCare Arunika",text:t}).catch(()=>{})}
  else{navigator.clipboard&&navigator.clipboard.writeText(t);toast("Laporan disalin")}
}
function exportData(){
  const t=JSON.stringify(S,null,1),name="childcare-arunika-cadangan.json";
  try{if(window.AndroidBridge&&AndroidBridge.shareText){AndroidBridge.shareText(name,t);return}}catch(e){}
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download=name;a.click();
}
function importData(input){
  const f=input.files[0];if(!f)return;
  f.text().then(t=>{try{const d=JSON.parse(t);
    if(!d||!Array.isArray(d.children))throw 0;
    confirmDialog({icon:"shield",title:"Impor cadangan?",
      desc:"Data saat ini akan ditimpa isi file cadangan. Pastikan file-nya benar.",
      okText:"Ya, impor"},()=>{
      S=Object.assign(S,d);save();render();toast("Cadangan terimpor ✓");
    });
  }catch(e){toast("File cadangan tidak valid")}});
}
function setPin(){
  if(S.pin){
    inputDialog({icon:"lock",title:"PIN saat ini",desc:"Masukkan PIN yang sekarang untuk mengubah atau mematikannya.",
      password:true,inputmode:"numeric",maxlength:6,placeholder:"PIN",okText:"Lanjut"},cur=>{
      if(cur!==S.pin){toast("PIN salah");return}
      inputDialog({icon:"lock",title:"PIN baru",desc:"4–6 digit angka. Kosongkan lalu simpan untuk mematikan PIN.",
        password:true,inputmode:"numeric",maxlength:6,placeholder:"PIN baru",okText:"Simpan"},next=>{
        if(next&&!/^\d{4,6}$/.test(next)){toast("PIN harus 4–6 digit angka");return}
        S.pin=next||"";save();toast(S.pin?"PIN diperbarui":"PIN dimatikan");render();
      });
    });
    return;
  }
  inputDialog({icon:"lock",title:"Buat PIN kunci",desc:"4–6 digit angka untuk mengunci aplikasi. Jangan sampai lupa ya.",
    password:true,inputmode:"numeric",maxlength:6,placeholder:"PIN",okText:"Aktifkan"},p=>{
    if(!/^\d{4,6}$/.test(p)){toast("PIN harus 4–6 digit angka");return}
    S.pin=p;save();toast("PIN aktif");render();
  });
}
function pinGate(){
  if(!S.pin||sessionStorage.getItem("cc_unlocked")==="1")return false;
  $("#app").innerHTML=`<div class="card" style="text-align:center;margin-top:40px">
    <div class="about-logo">${icon("lock")}</div><h2>ChildCare terkunci</h2>
    <p class="mut">Masukkan PIN untuk membuka data anak.</p>
    <input id="pinIn" type="password" inputmode="numeric" maxlength="6" placeholder="PIN" style="text-align:center;font-size:22px;letter-spacing:6px">
    <div style="height:12px"></div><button class="btn" onclick="tryPin()">Buka</button></div>`;
  renderNav();return true;
}
function tryPin(){
  if($("#pinIn").value===S.pin){sessionStorage.setItem("cc_unlocked","1");render()}
  else toast("PIN salah");
}

/* ---------- render utama ---------- */
function render(){
  if(pinGate())return;
  const k=kid(),a=k?ageInfo(k):null;
  $("#ageChip").textContent=k?k.name+" · "+a.label:"0–5 tahun";
  const pages={beranda:pageBeranda,tumbuh:pageTumbuh,kembang:pageKembang,mpasi:pageMpasi,
    imunisasi:pageImunisasi,catat:pageCatat,mitos:pageMitos,menu:pageMenu};
  $("#app").innerHTML=(pages[page]||pageBeranda)();
  if(!k&&$("#kidForm"))$("#kidForm").innerHTML=kidFormHTML();
  renderNav();
}
window.addEventListener("hashchange",()=>{const p=(location.hash||"#beranda").slice(1);
  if(PAGES.some(x=>x.id===p)&&p!==page){page=p;render();window.scrollTo(0,0)}});

/* mode demo untuk screenshot/QC: ?demo=1 (tidak pernah aktif di APK) */
if(location.search.includes("demo=1")&&!S.children.length){
  const dob=new Date();dob.setMonth(dob.getMonth()-8);dob.setDate(dob.getDate()-12);
  const iso=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  const k={id:"demo",name:"Dek Ara",sex:"P",dob:iso(dob),birthW:3.2,birthL:49,gestWeeks:39,note:""};
  S.children=[k];S.activeId="demo";
  const gm=(mo,w,h,hc)=>{const d=new Date(dob);d.setMonth(d.getMonth()+mo);
    return{id:uid()+mo,kidId:"demo",date:iso(d),w,h,hc}};
  S.growth=[gm(0,3.2,49,34),gm(2,5.1,57.5,38.5),gm(4,6.4,62.5,41),gm(6,7.3,66.5,43),gm(8,8.0,69.5,44.5)];
  S.miles={demo:{"6-0":1,"6-1":1,"6-2":1,"6-3":1,"6-4":1}};
  S.vaccines={demo:{hb0:iso(dob),bcg:iso(dob),opv1:iso(dob),dpt1:iso(dob),opv2:iso(dob),pcv1:iso(dob),rv1:iso(dob),dpt2:iso(dob),opv3:iso(dob),pcv2:iso(dob),rv2:iso(dob),dpt3:iso(dob),opv4:iso(dob),ipv1:iso(dob),rv3:iso(dob),flu6:iso(dob)}};
  S.foods={demo:{"Hati ayam":{tried:true},"Telur ayam":{tried:true},"Ikan kembung":{tried:true},"Tempe":{tried:true},"Beras / nasi":{tried:true},"Wortel":{tried:true},"Pisang":{tried:true}}};
  const now=Date.now();
  S.logs=[];
  for(let d=20;d>=0;d--){
    const dt=new Date(now-d*864e5),date=iso(dt);
    const asiN=6+((d*7)%4);
    for(let i=0;i<asiN;i++)S.logs.push({id:"demo-asi-"+d+"-"+i,kidId:"demo",type:"asi",date,ts:dt.getTime()-36e5*(12-i*2),value:12+((d+i)%9),unit:"menit",note:""});
    for(let i=0;i<5+((d*3)%3);i++)S.logs.push({id:"demo-popok-"+d+"-"+i,kidId:"demo",type:"popok",date,ts:dt.getTime()-36e5*(11-i*2),value:null,unit:"",note:i%3?"basah":"BAB"});
    S.logs.push({id:"demo-tidur-"+d,kidId:"demo",type:"tidur",date,ts:dt.getTime()-36e5*4,value:70+((d*13)%50),unit:"menit",note:""});
    if(d<14)for(let i=0;i<2+(d%2);i++)S.logs.push({id:"demo-makan-"+d+"-"+i,kidId:"demo",type:"makan",date,ts:dt.getTime()-36e5*(9-i*4),value:null,unit:"",note:i?"Bubur hati ayam":"Pure pisang"});
  }
  S.logs.sort((x,y)=>y.ts-x.ts);
  /* demo tidak disimpan ke localStorage */
}
render();
syncReminders();
