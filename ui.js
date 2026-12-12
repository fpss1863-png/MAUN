'use strict';
/* MAUN — الواجهة، الإعدادات، الملفات، الحساب، الصوت، مساعد السائق */
const MC=window.MAUN_CONFIG||{};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// ============ أيقونات SVG (بدل الإيموجي): مقاس وخط موحّد ومحاذاة مركزية داخل الأزرار ============
const IP={
 car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16.9 10 15 10c-.7 0-1.4-.5-1.8-1.2C12.8 8.1 11.9 8 11 8H7c-1 0-1.9.7-2.2 1.6L4 12.5c-.9.4-1.5 1-1.5 2.2V16c0 .6.4 1 1 1h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/>',
 alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
 stop:'<path d="M7.9 2h8.2L22 7.9v8.2L16.1 22H7.9L2 16.1V7.9z"/><path d="M8.5 12h7"/>',
 signal:'<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="17" r="1.6"/>',
 lanes:'<path d="M8 3 5 21M16 3l3 18M12 5v3M12 11v3M12 17v3"/>',
 speed:'<path d="M3.3 17a9 9 0 1 1 17.4 0"/><path d="m12 13 4-4"/>',
 ai:'<rect x="5" y="5" width="14" height="14" rx="2.5"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
 shield:'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
 radar:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19.1 4.9a10 10 0 0 1 0 14.2M4.9 19.1a10 10 0 0 1 0-14.2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 coffee:'<path d="M17 8h1a4 4 0 0 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M6 2v3M10 2v3M14 2v3"/>',
 sound:'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
 display:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
 cam:'<path d="m23 7-7 5 7 5z"/><rect x="1" y="5" width="15" height="14" rx="2"/>',
 film:'<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 9h5M2 15h5M17 9h5M17 15h5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 userplus:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6"/>',
 login:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5M15 12H3"/>',
 logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
 sync:'<path d="M21 12a9 9 0 1 1-2.6-6.3L21 8"/><path d="M21 3v5h-5"/>',
 cloudup:'<path d="M12 13v8M8 17l4-4 4 4"/><path d="M20 16.6A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.3"/>',
 refresh:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5M21 12a9 9 0 0 1-15.5 6.2L3 16M3 21v-5h5"/>',
 trash:'<path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
 pencil:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 x:'<path d="M18 6 6 18M6 6l12 12"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 play:'<path d="M7 4.5v15l12.5-7.5z"/>',
 pause:'<path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/>',
 chev:'<path d="m15 18-6-6 6-6"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 upload:'<path d="M12 3v12M7 8l5-5 5 5M5 21h14"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>',
 sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
 chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
 moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
 circ:'<circle cx="12" cy="12" r="8"/>',
 palette:'<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'
};
const IC=(n,f)=>`<svg class="ic${f?' f':''}" viewBox="0 0 24 24" aria-hidden="true">${IP[n]||''}</svg>`;
const TAG=(i,t,k)=>`<span class="tg${k?' '+k:''}">${IC(i)}<span>${t}</span></span>`;

const uuid=()=>crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c=='x'?r:r&3|8).toString(16)});
const blobToDataURL=b=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
const fileToDataURL=(f,max=640)=>new Promise((ok,no)=>{const im=new Image(),u=URL.createObjectURL(f);
  im.onload=()=>{const r=Math.min(1,max/Math.max(im.width,im.height)),c=el('canvas');c.width=Math.round(im.width*r);c.height=Math.round(im.height*r);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.78))};
  im.onerror=()=>no(new Error('صورة غير صالحة'));im.src=u});

// ============ الإعدادات (كل خيار يوقف المعالجة فعلياً) ============
const DEF={lanes:1,showLanes:1,curves:1,cars:1,approach:1,cutin:1,leadmove:1,showSpeed:1,speedSign:1,signs:1,showSigns:1,overspeed:1,
  radar:0,radarDist:500,sound:1,visual:1,vol:.7,sens:'mid',tInfo:'chime',tWarn:'soft',tDanger:'low',gaugeStyle:'ring',gaugeSize:'m',
  yolo:1,yoloSize:640,yoloConf:.4,yoloNames:'',camId:'',camH:720,camHeight:1.3,breakOn:1,breakMin:120,showTrip:1,fit:'cover',showTypes:1,camFps:30,procFps:30,showFps:0,showConf:1,fov:65};
const ST=Object.assign({},DEF);
Object.defineProperty(ST,'detect',{get(){return !!(this.cars||this.signs)}});
window.setAR=r=>{UI.ar=r;const w=$('camwrap');w.style.aspectRatio=String(r);w.style.width=ST.fit==='contain'?`min(100vw,calc(100dvh*${r}))`:`max(100vw,calc(100dvh*${r}))`};
window.SENSF=()=>({low:1.25,mid:1,high:.8}[ST.sens]||1);
// ============ المظهر: سمة + لون مميّز + حجم نص (عام، لا يتغير بتغير السيارة) ============
const LOOK=Object.assign({theme:'dark',accent:'silver',hs:1,dim:1},(()=>{try{return JSON.parse(localStorage.getItem('maun_look')||'{}')}catch(e){return{}}})());
const saveLook=()=>{try{localStorage.setItem('maun_look',JSON.stringify(LOOK))}catch(e){}};
function applyLook(){const r=document.documentElement;r.dataset.theme=LOOK.theme;r.dataset.accent=LOOK.accent;r.style.setProperty('--hs',String(LOOK.hs));
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content={dark:'#050506',amoled:'#000000',light:'#eceff3'}[LOOK.theme]||'#000000'}
const loadST=id=>{let o={};try{o=JSON.parse(localStorage.getItem('maun_set_'+(id||'default'))||'{}')}catch(e){}Object.assign(ST,DEF,o);if(/pip |yolo |export /i.test(ST.yoloNames||''))ST.yoloNames=''};
const saveST=()=>{try{localStorage.setItem('maun_set_'+Cars.activeId(),JSON.stringify(ST))}catch(e){}};

// ============ الصوت: هادئ، قابل للتخصيص، بدون تكرار مزعج ============
const COOL={info:15000,warn:6000,danger:2500};
const TONES={ // [تردد, بداية, مدة, نوع, شدة]
  soft:{info:[[392,0,.5,'sine',.5]],warn:[[392,0,.4,'sine',.55],[494,.22,.5,'sine',.55]],danger:[[392,0,.35,'sine',.7],[494,.2,.35,'sine',.7],[587,.4,.6,'sine',.7]]},
  electronic:{info:[[880,0,.1,'triangle',.3]],warn:[[880,0,.1,'triangle',.35],[1175,.14,.12,'triangle',.35]],danger:[[880,0,.1,'triangle',.45],[1175,.14,.1,'triangle',.45],[880,.28,.14,'triangle',.45]]},
  chime:{info:[[988,0,.9,'sine',.3]],warn:[[988,0,.8,'sine',.35],[1318,.18,.9,'sine',.35]],danger:[[988,0,.7,'sine',.45],[1318,.16,.7,'sine',.45],[1568,.32,1,'sine',.45]]},
  low:{info:[[220,0,.4,'sine',.6]],warn:[[220,0,.3,'sine',.7],[196,.3,.45,'sine',.7]],danger:[[220,0,.3,'sine',.85],[220,.4,.3,'sine',.85],[165,.8,.55,'sine',.85]]}};
const Snd={ctx:null,last:{},
  unlock(){try{this.ctx=this.ctx||new(window.AudioContext||window.webkitAudioContext)();if(this.ctx.state==='suspended')this.ctx.resume()}catch(e){}},
  say(t){if(!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(t);u.lang='ar-SA';u.rate=1.05;u.volume=ST.vol;speechSynthesis.speak(u)}catch(e){}},
  play(level,key,text,force){if(!ST.sound&&!force)return false;const now=performance.now(),tone=ST[{info:'tInfo',warn:'tWarn',danger:'tDanger'}[level]]||'soft';
    const cd=Math.max(COOL[level],tone==='human'?7000:0);if(!force&&now-(this.last[key]||-1e9)<cd)return false;this.last[key]=now;
    if(tone==='human'){this.say(text||'انتبه');return true}
    this.unlock();if(!this.ctx)return false;const c=this.ctx;
    for(const[f,t0,d,ty,v]of(TONES[tone]||TONES.soft)[level]){const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;
      o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*ST.vol*.6,t+.025);g.gain.exponentialRampToValueAtTime(.0008,t+d);
      o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.05)}
    return true}};
window.beep=s=>Snd.play(s?'danger':'warn','lane'+(s?'D':'W'),'انتبه، انحراف عن المسار');   // تنبيهات المسار القديمة تمر من النظام الجديد
window.speak=t=>{if(ST.tDanger==='human')Snd.say(t)};
document.addEventListener('pointerdown',()=>Snd.unlock());

// ============ التنبيهات المرئية ============
function toast(text,level,side){if(!ST.visual||!text)return;UI.flash(text,level,level==='danger'?3200:2600);
  if(side){const e=$(side==='L'?'edgeL':'edgeR');e.classList.add('on');setTimeout(()=>e.classList.remove('on'),1600)}}
const Alert={last:{},log:[],fire(key,level,text,o={}){const now=performance.now(),cd=o.cd||COOL[level];
  if(now-(this.last[key]||-1e9)<cd)return false;this.last[key]=now;if(window.UI)UI.touch();this.log.push({key,level,text,t:Date.now()});if(this.log.length>50)this.log.shift();
  toast(text,level,o.side);Snd.play(level,key,o.say||text,true);return true}};

// ============ الرادارات (قائمة يوفرها المستخدم — لا توجد قاعدة بيانات مدمجة) ============
const hav=(a,b,c,d)=>{const R=6371e3,r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const bearing=(a,b,c,d)=>{const r=Math.PI/180,y=Math.sin((d-b)*r)*Math.cos(c*r),x=Math.cos(a*r)*Math.sin(c*r)-Math.sin(a*r)*Math.cos(c*r)*Math.cos((d-b)*r);return(Math.atan2(y,x)/r+360)%360};
const Radar={list:[],near:null,
  load(){try{this.list=JSON.parse(localStorage.getItem('maun_radars')||'[]')}catch(e){this.list=[]}},
  parse(t){t=(t||'').trim();let a=[];if(!t)return[];
    if(t[0]==='['){try{a=JSON.parse(t).map(r=>({lat:+r.lat,lon:+r.lon,name:r.name||'',limit:r.limit?+r.limit:null}))}catch(e){return null}}
    else a=t.split(/\n+/).map(l=>l.split(/[,;\t]/).map(s=>s.trim())).filter(p=>p.length>=2&&p[0]!==''&&!isNaN(+p[0])&&!isNaN(+p[1])).map(p=>({lat:+p[0],lon:+p[1],name:p[2]||'',limit:p[3]?+p[3]:null}));
    return a.filter(r=>Math.abs(r.lat)<=90&&Math.abs(r.lon)<=180)},
  pos(c){if(!ST.radar||!this.list.length){this.near=null;return}let near=null;
    this.list.forEach((r,i)=>{const d=hav(c.latitude,c.longitude,r.lat,r.lon);if(d<5000&&(!near||d<near.d))near={r,d};if(d>ST.radarDist)return;
      if(c.heading!=null&&!isNaN(c.heading)&&(c.speed||0)>2){const diff=Math.abs(((bearing(c.latitude,c.longitude,r.lat,r.lon)-c.heading+540)%360)-180);if(diff>60)return}  // خلفي أو جانبي
      Alert.fire('radar'+i,'warn',`رادار ثابت على بعد ${Math.round(d/50)*50} م`+(r.limit?` · الحد ${r.limit}`:''),{cd:90000})});
    this.near=near}};

// ============ مساعد السائق: تتبع السيارات، المسافة، الاقتراب، تغيير المسار، تحرك الأمامية ============
const VEHW={car:1.8,truck:2.5,bus:2.5,motorcycle:.8};
const slope=(H,f)=>{const n=H.length,t0=H[0].t;let sx=0,sy=0,sxx=0,sxy=0;for(const p of H){const x=(p.t-t0)/1000,y=f(p);sx+=x;sy+=y;sxx+=x*x;sxy+=x*y}const den=n*sxx-sx*sx;return den>1e-6?(n*sxy-sx*sy)/den:0};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const Assist={tr:[],nid:1,lead:null,leadM:null,dark:false,stopSince:0,armed:false,df:0,
  onDet(r){if(!ST.cars)return;const now=performance.now();this.tr.forEach(t=>t.hit=false);
    for(const v of r){if(!VEH.has(v.class))continue;const[x,y,w,h]=v.bbox,cx=x+w/2;let best=null,bs=0;
      for(const t of this.tr){if(t.hit)continue;const l=t.h[t.h.length-1],i=iou([x,y,w,h],[l.x,l.y,l.w,l.h]),dc=Math.hypot(cx-(l.x+l.w/2),y+h-(l.y+l.h));
        if((i>.2||dc<w*.4)&&i+(dc<w*.5?.1:0)>bs){bs=i+(dc<w*.5?.1:0);best=t}}
      if(!best){best={id:this.nid++,cls:v.class,h:[],miss:0,score:v.score};this.tr.push(best)}
      best.hit=true;best.miss=0;best.score=.7*best.score+.3*v.score;best.h.push({t:now,x,y,w,h});if(best.h.length>26)best.h.shift()}
    this.tr.forEach(t=>{if(!t.hit)t.miss++});this.tr=this.tr.filter(t=>t.miss<=4&&now-t.h[t.h.length-1].t<1500)},
  isOwn(d){const[x,y,w,h]=d.bbox,cx=x+w/2;return y+h>=PH*.9&&w>=PW*.2&&Math.abs(cx-PW/2)<=PW*.3},   // صندوق ملتصق بأسفل الصورة وواسع ومتمركز = غطاء سيارتك، لا سيارة أمامك   // صندوق يمتد تحت خط الغطاء = جزء من سيارتك
  staticOwn(t,now){if(!spdOK()||spd<25)return false;const H=t.h.filter(p=>now-p.t<3500);if(H.length<8||H[H.length-1].t-H[0].t<2500)return false;
    const r=f=>Math.max(...H.map(f))-Math.min(...H.map(f)),mw=H.reduce((s,p)=>s+p.w,0)/H.length;
    return r(p=>p.w)/mw<.04&&r(p=>p.y+p.h)<PH*.012&&r(p=>p.x+p.w/2)<PW*.015},       // صندوق ثابت تماماً وأنت تسير = جزء من سيارتك
  vpY(){if(!pts||pts.length<4)return null;const[l0,r0,r1,l1]=pts,a1=(l1[0]-l0[0])/(l1[1]-l0[1]),b1=l0[0]-a1*l0[1],a2=(r1[0]-r0[0])/(r1[1]-r0[1]),b2=r0[0]-a2*r0[1];
    if(!isFinite(a1)||!isFinite(a2)||Math.abs(a1-a2)<1e-6)return null;const y=(b2-b1)/(a1-a2);return y>0&&y<PH?y:null},
  metrics(t,now){const H=t.h.filter(p=>now-p.t<1600);if(H.length<5)return null;const L=H[H.length-1];if((L.t-H[0].t)<1000)return null;
    const g=slope(H,p=>Math.log(p.w)),t0=H[0].t,xs=H.map(p=>(p.t-t0)/1000),ys=H.map(p=>Math.log(p.w)),mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;
    let sxy=0,sxx=0,syy=0;xs.forEach((x,i)=>{sxy+=(x-mx)*(ys[i]-my);sxx+=(x-mx)**2;syy+=(ys[i]-my)**2});const r2=syy>1e-9?sxy*sxy/(sxx*syy):0;   // جودة الانحدار: ضجيج الصندوق ما يُحسب اقتراب
    const f=(PW/2)/Math.tan(ST.fov*Math.PI/360),dW=f*(VEHW[t.cls]||1.8)/L.w,by=L.y+L.h,vp=this.vpY(),dH=vp!=null&&by>vp+5?f*ST.camHeight/(by-vp):null;
    const agree=dH?Math.min(dW,dH)/Math.max(dW,dH):.5,raw=Math.max(3,Math.min(150,dH?(dW+dH)/2:dW));t.dS=t.dS?t.dS*.7+raw*.3:raw;
    const big=L.w>=PW*.05,conf=(t.h.length>=6&&big&&t.score>.6&&r2>.5)?(agree>.75?'جيدة':agree>.5?'متوسطة':'منخفضة'):'منخفضة';
    return{d:t.dS,conf,g,r2,big,ttc:g>.03?1/g:null,L,by,cx:L.x+L.w/2}},
  rel(m){if(!Hi||wasLost||!(S[0].c||S[1].c))return null;const[bx,by]=apply(Hf,m.cx,m.by);if(by<0||by>BH+60)return null;   // خارج نطاق قراءة المسار: لا نحكم
    const yy=Math.min(BH,by),A=S[0],B=S[1],lx=A.c?xat(A.c,yy):xat(B.c,yy)-laneW,rx=B.c?xat(B.c,yy):lx+laneW;if(rx-lx<5)return null;
    const lwImg=Math.abs(apply(Hi,rx,yy)[0]-apply(Hi,lx,yy)[0]),ratio=m.L.w/lwImg;if(ratio<.25||ratio>1.15)return null;   // عرض السيارة لا يطابق عرض المسار = قراءة مشكوك فيها
    return(bx-lx)/(rx-lx)},
  checkDark(){const c=this.dc||(this.dc=el('canvas'));c.width=16;c.height=9;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(pc,0,0,16,9);
    const d=x.getImageData(0,0,16,9).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;this.dark=s/144<14},
  update(){const now=performance.now();if(++this.df%30==0)this.checkDark();
    if(!ST.cars||!this.tr.length){this.lead=this.leadM=null;if(ST.leadmove)this.checkLead(null,null,now);return}
    const lowConf=!(Hi&&!wasLost&&(S[0].c||S[1].c))||clarity<.4;let lead=null,lm=null;
    for(const t of this.tr){if(t.own||(t.own=this.staticOwn(t,now)))continue;const m=this.metrics(t,now);t.m=m;if(!m)continue;t.rel=this.rel(m);
      if(t.rel!=null){t.relH=(t.relH||[]).concat([{t:now,r:t.rel}]).filter(p=>now-p.t<1400);
        if(t.rel>.2&&t.rel<.8)t.inN=Math.min(6,(t.inN||0)+1);else if(t.rel<.08||t.rel>.92)t.inN=0;else t.inN=Math.max(0,(t.inN||0)-1);t.inLane=t.inN>=3}   // ثبات: لازم تبقى داخل المسار عدة قراءات
      else t.inLane=Math.abs(m.cx-PW/2)<PW*.14&&m.by>PH*.6&&m.big;
      if(t.inLane&&m.big&&(!lead||m.d<lm.d)){lead=t;lm=m}}
    this.lead=lead;this.leadM=lm;if(this.dark)return;
    if(lead&&ST.approach)this.approach(lead,lm,lowConf||lead.rel==null);
    if(ST.cutin&&!lowConf)for(const t of this.tr)this.cut(t);
    if(ST.leadmove)this.checkLead(lead,lm,now)},
  approach(t,m,lowConf){if(t.h.length<6||t.score<.55||!m.big||m.r2<.6)return;
    const headway=spdOK()&&spd>20&&m.conf==='جيدة'&&m.d/(spd/3.6)<.9;
    if(m.ttc!=null){const vc=m.d*m.g;if(vc<1.5||vc>55)return;   // سرعة الاقتراب لازم تكون منطقية
      const danger=!lowConf&&m.conf!=='منخفضة'&&m.g>.07&&m.ttc<2.2&&m.d<45,warn=m.g>.05&&m.ttc<3.5&&m.d<50;
      if(danger){Alert.fire('appr','danger','اقتربت من المركبة',{say:'انتبه، سيارة قريبة'});return}if(warn){Alert.fire('appr','warn','اقتربت من المركبة',{say:'السيارة الأمامية تقترب'});return}}
    if(headway)Alert.fire('appr','warn','اقتربت من المركبة',{say:'المسافة قريبة'})},
  cut(t){if(!t.m||t.rel==null||t.inLane||!t.relH||t.relH.length<5)return;const H=t.relH,n=H.length;if((H[n-1].t-H[0].t)<700)return;
    const left=t.rel<=.12,v=slope(H,p=>p.r);if(left?v<=.10:v>=-.10)return;
    const mid=H[n>>1],v1=(mid.r-H[0].r)/(((mid.t-H[0].t)/1000)||1),v2=(H[n-1].r-mid.r)/(((H[n-1].t-mid.t)/1000)||1);   // اتجاه ثابت = تغيير مسار حقيقي وليس تمايل
    if(Math.sign(v1)!==Math.sign(v2)||Math.abs(v1)<.05||Math.abs(v2)<.05)return;
    const tEdge=((left?.12:.88)-t.rel)/v;if(tEdge<0||tEdge>2.6||(t.m.d>45&&t.m.by<PH*.6))return;
    const side=left?'L':'R';Alert.fire('cut'+side,tEdge<1.2&&t.m.d<28?'danger':'warn','مركبة تقترب من مسارك',{side});t.cutSide=side;t.cutT=performance.now()},
  checkLead(lead,m,now){if(spdOK()&&spd<=2){this.stopSince=this.stopSince||now}else{this.stopSince=0;this.armed=false;return}
    if(now-this.stopSince<2500||!lead||!m||m.d>30)return;const h=lead.h,old=h.filter(p=>now-p.t>900&&now-p.t<3200),rec=h.filter(p=>now-p.t<=900);
    if(old.length<3||rec.length<2)return;const mean=a=>a.reduce((s,x)=>s+x,0)/a.length,ow=mean(old.map(p=>p.w)),ob=mean(old.map(p=>p.y+p.h));
    if(!this.armed){const rw=Math.max(...old.map(p=>p.w))-Math.min(...old.map(p=>p.w)),rb=Math.max(...old.map(p=>p.y+p.h))-Math.min(...old.map(p=>p.y+p.h));
      if(rw/ow<.05&&rb<PH*.012)this.armed=true;return}
    if(mean(rec.map(p=>p.w))/ow<.93&&mean(rec.map(p=>p.y+p.h))-ob<-PH*.012){this.armed=false;Alert.fire('lead','info','السيارة الأمامية تحركت',{cd:12000})}},
  avail(){if(!ST.cars)return'';if(this.dark)return'الرؤية ضعيفة — تحليل السيارات متوقف';if(!window.detOK())return'كاشف السيارات غير جاهز';return''},
  draw(c,k){const now=performance.now();
    if(ST.showSigns)for(const v of dets){if(v.class!=='stop sign'&&v.class!=='traffic light')continue;const[x,y,w,h]=v.bbox;c.strokeStyle='rgba(245,184,75,.9)';c.lineWidth=2;rr(c,x*k,y*k,w*k,h*k,6);c.stroke();
      c.fillStyle='rgba(245,184,75,.95)';c.font='600 15px system-ui';c.fillText(v.class==='stop sign'?'وقوف':'إشارة',x*k,y*k-6)}
    if(!ST.cars)return;
    for(const t of this.tr){const m=t.m,L=t.h[t.h.length-1];if(!m||now-L.t>700)continue;const lead=t===this.lead,cut=t.cutT&&now-t.cutT<1500;
      c.lineWidth=lead||cut?2.5:1.2;c.strokeStyle=cut?'rgba(245,184,75,.95)':lead?'rgba(62,207,142,.95)':'rgba(255,255,255,.35)';rr(c,L.x*k,L.y*k,L.w*k,L.h*k,10);c.stroke();
      if(lead){const lab=`≈ ${Math.round(m.d)} م · ${m.conf}`+(m.ttc&&m.ttc<6?` · ${m.ttc.toFixed(1)} ث`:'');c.font='600 16px system-ui';const w=c.measureText(lab).width+18;
        c.fillStyle='rgba(8,9,10,.7)';rr(c,L.x*k,L.y*k-28,w,24,12);c.fill();c.fillStyle='#e9ebee';c.fillText(lab,L.x*k+9,L.y*k-11)}}}};
window.Assist=Assist;
// ---- صياغة رسمية لحالة القراءة ----
const FORMAL=[[/^تمام$/,'قراءة واضحة','ok'],[/^خط واحد$/,'قراءة جزئية','warn'],[/^(من الذاكرة|لا توجد خطوط|فقدت الخطوط)/,'قراءة غير واضحة','idle'],[/انحراف نحو اليمين/,'انحراف نحو اليمين','alert'],[/انحراف نحو اليسار/,'انحراف نحو اليسار','alert'],
  [/اقتربت من خط اليمين/,'اقتراب من الخط الأيمن','warn'],[/اقتربت من خط اليسار/,'اقتراب من الخط الأيسر','warn'],[/يتعلم وضعك/,'جارٍ تهيئة القراءة','idle'],[/معايرة تلقائية/,'جارٍ المعايرة','idle'],
  [/عايِر المسار/,'يرجى معايرة المسار','idle'],[/تغيير مسار/,'تغيير مسار','warn'],[/متوقف/,'تحليل المسارات متوقف','idle']];
let flashP=null,_paint='',_raw=['جاهز',false];
function paint(){const now=performance.now();let txt,cls;
  if(flashP&&now<flashP.until){txt=flashP.text;cls=flashP.level==='danger'?'alert':flashP.level==='warn'?'warn':'ok'}
  else{flashP=null;const[t,a]=_raw,m=FORMAL.find(x=>x[0].test(t));txt=m?m[1]:t;cls=m?m[2]:(a?'alert':'ok');if(m&&m[1]==='قراءة واضحة'&&clarity<.55){txt='قراءة غير واضحة';cls='idle'}}
  if((cls==='alert'||cls==='warn')&&window.UI)UI.touch();const k=txt+'|'+cls;if(k===_paint)return;_paint=k;$('status').textContent=txt;$('pill').className='pill '+cls}
window.setStatus=(t,a)=>{_raw=[t,a];paint()};
window.Radar=Radar;


// ============ YOLO (ONNX Runtime Web) — يُحمَّل من ملف .onnx تصدّره بنفسك ============
const ORT_BASE='https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/';
const COCO=['person','bicycle','car','motorcycle','airplane','bus','train','truck','boat','traffic light','fire hydrant','stop sign','parking meter','bench','bird','cat','dog','horse','sheep','cow','elephant','bear','zebra','giraffe','backpack','umbrella','handbag','tie','suitcase','frisbee','skis','snowboard','sports ball','kite','baseball bat','baseball glove','skateboard','surfboard','tennis racket','bottle','wine glass','cup','fork','knife','spoon','bowl','banana','apple','sandwich','orange','broccoli','carrot','hot dog','pizza','donut','cake','chair','couch','potted plant','bed','dining table','toilet','tv','laptop','mouse','remote','keyboard','cell phone','microwave','oven','toaster','sink','refrigerator','book','clock','vase','scissors','teddy bear','hair drier','toothbrush'];
const Yolo={sess:null,busy:false,ms:0,layout:'',nc:0,err:'',fails:0,lastOcr:0,_i:0,
  names(nc0){const n0=nc0||this.nc,t=(ST.yoloNames||'').trim();if(!t)return COCO;const a=t.split(/[,\n،]+/).map(s=>s.trim()).filter(Boolean);
    if(a.length>200||a.some(s=>s.length>40||/\b(pip|yolo|install|export|model=)\b/i.test(s)))return COCO;      // نص غير صالح (مثل أمر الطرفية) نتجاهله
    if(n0&&a.length!==n0)return n0===80?COCO:Array.from({length:n0},(_,i)=>a[i]||'cls'+i);return a},
  active(){return !!(this.sess&&ST.yolo&&ST.detect)},
  init(){if(this._i)return;this._i=1;idbGet('yolo').then(b=>b&&this.load(b)).catch(()=>{})},
  async load(buf){try{if(typeof ort==='undefined')await loadScript(ORT_BASE+'ort.min.js');ort.env.wasm.wasmPaths=ORT_BASE;ort.env.wasm.numThreads=1;
      this.sess=await createOrt(buf);this.fails=0;$('msg').textContent='موديل YOLO جاهز.';if(window.UI)UI.tick()}
    catch(e){this.sess=null;$('msg').textContent='تعذر تحميل YOLO: '+String(e.message||e).slice(0,80)}},
  async run(){if(this.busy||performance.now()<(this.next||0)||video.readyState<2||!video.videoWidth)return;this.busy=true;const t0=performance.now();
    try{const S=ST.yoloSize,c=this.cv||(this.cv=el('canvas'));c.width=c.height=S;const x=this.cx||(this.cx=c.getContext('2d',{willReadFrequently:true}));
      const vw=video.videoWidth,vh=video.videoHeight,r=Math.min(S/vw,S/vh),nw=Math.round(vw*r),nh=Math.round(vh*r),px=(S-nw)>>1,py=(S-nh)>>1;
      x.fillStyle='#727272';x.fillRect(0,0,S,S);x.drawImage(video,px,py,nw,nh);                 // letterbox بنفس طريقة Ultralytics
      const d=x.getImageData(0,0,S,S).data,n=S*S,f=new Float32Array(3*n);
      for(let i=0;i<n;i++){f[i]=d[i*4]/255;f[n+i]=d[i*4+1]/255;f[2*n+i]=d[i*4+2]/255}
      const out=await this.sess.run({[this.sess.inputNames[0]]:new ort.Tensor('float32',f,[1,3,S,S])}),t=out[this.sess.outputNames[0]];
      this.post(this.decode(t.data,t.dims,{r,px,py,vw}));this.ms=Math.round(performance.now()-t0);this.err='';this.fails=0}
    catch(e){this.err=String(e.message||e).slice(0,70);const L=[640,480,416,320];ST.yoloSize=L[(L.indexOf(ST.yoloSize)+1)%4];   // غالباً حجم المدخل غلط: نجرّب غيره
      if(++this.fails>=8){ST.yolo=0;saveST();$('msg').textContent='YOLO ما اشتغل ('+this.err+'). رجعت لـ COCO-SSD.';renderSettings();initModel()}}
    this.next=performance.now()+Math.max(100,2.5*(this.ms||80));this.busy=false},
  decode(d,dims,g){let nm=this.names();const cf=ST.yoloConf,out=[],k=PW/g.vw,box=(x1,y1,x2,y2)=>[(x1-g.px)/g.r*k,(y1-g.py)/g.r*k,(x2-x1)/g.r*k,(y2-y1)/g.r*k],n=dims.length,a=dims[n-2],b=dims[n-1];
    if(b===6&&a<=2000){this.layout='end2end';                      // مخرجات بدون NMS: [x1,y1,x2,y2,score,class]
      for(let i=0;i<a;i++){const o=i*6,sc=d[o+4];if(sc<cf)continue;const c=d[o+5]|0;out.push({class:nm[c]||'cls'+c,score:sc,bbox:box(d[o],d[o+1],d[o+2],d[o+3])})}return out}
    const feat=a<b,C=feat?a:b,A=feat?b:a,nc=C-4;this.layout=feat?'v8':'v8-T';this.nc=nc;nm=this.names(nc);        // [4+nc, anchors] (YOLOv8/11)
    const at=(c,i)=>feat?d[c*A+i]:d[i*C+c],cand=[];
    for(let i=0;i<A;i++){let best=0,bc=-1;for(let c=0;c<nc;c++){const s=at(4+c,i);if(s>best){best=s;bc=c}}
      if(best<cf)continue;const cx=at(0,i),cy=at(1,i),w=at(2,i),h=at(3,i);cand.push({bc,best,x1:cx-w/2,y1:cy-h/2,x2:cx+w/2,y2:cy+h/2})}
    cand.sort((p,q)=>q.best-p.best);const keep=[];
    for(const c of cand){if(keep.length>=60)break;let ok=true;
      for(const q of keep){if(q.bc!==c.bc)continue;const ix=Math.max(0,Math.min(q.x2,c.x2)-Math.max(q.x1,c.x1)),iy=Math.max(0,Math.min(q.y2,c.y2)-Math.max(q.y1,c.y1)),i=ix*iy,u=(q.x2-q.x1)*(q.y2-q.y1)+(c.x2-c.x1)*(c.y2-c.y1)-i;if(i/u>.5){ok=false;break}}
      if(ok)keep.push(c)}
    for(const c of keep)out.push({class:nm[c.bc]||'cls'+c.bc,score:c.best,bbox:box(c.x1,c.y1,c.x2,c.y2)});return out},
  post(r){r=r.filter(x=>!Assist.isOwn(x));r.forEach(x=>x.t=fn);Assist.onDet(r);
    dets=r.concat(dets.filter(o=>fn-o.t<10&&!r.some(n=>n.class==o.class&&iou(n.bbox,o.bbox)>.2)));
    if(ST.speedSign&&!ocrBusy&&performance.now()-this.lastOcr>800){const s=r.find(x=>/speed|limit|سرعة/i.test(x.class));   // لوحة سرعة مكتشفة → نقرأ رقمها
      if(s){this.lastOcr=performance.now();const[x,y,w,h]=s.bbox;ocr({x,y,w,h})}}}};
window.Yolo=Yolo;

// ============ مدة القيادة وتنبيه الاستراحة ============
const fmtDur=m=>{m=Math.round(m);const h=Math.floor(m/60),mm=m%60;return h?`${h}:${String(mm).padStart(2,'0')} س`:`${mm} د`};
const Trip={start:0,lastMove:0,notified:0,
  load(){try{const o=JSON.parse(localStorage.getItem('maun_trip')||'null');if(o&&Date.now()-o.lastMove<10*60000){this.start=o.start;this.lastMove=o.lastMove;this.notified=o.notified||0}}catch(e){}},
  save(){try{localStorage.setItem('maun_trip',JSON.stringify({start:this.start,lastMove:this.lastMove,notified:this.notified}))}catch(e){}},
  reset(){this.start=0;this.notified=0;this.save()},
  update(){if(!running||src!=='cam')return;const now=Date.now(),gps=spdOK();
    if(gps){if(spd>8){this.lastMove=now;if(!this.start)this.start=now}else if(this.start&&now-this.lastMove>10*60000)this.reset()}   // توقف 10 دقائق = استراحة
    else if(!this.start){this.start=now;this.lastMove=now}                                                                      // بدون GPS: نعدّ مدة الجلسة
    if(!this.start)return;const mins=(now-this.start)/60000;
    if(ST.breakOn&&mins>=ST.breakMin){const k=Math.floor(mins/ST.breakMin);
      if(k>this.notified){this.notified=k;Alert.fire('break','warn',`مدة القيادة ${fmtDur(mins)} — يُنصح بأخذ استراحة`,{cd:60000,say:'مدة القيادة طويلة، يُنصح بأخذ استراحة'})}}
    this.save()}};
window.Trip=Trip;
// وضع بدون تحليل المسارات: يبقى عداد السرعة واللوحات والسيارات
function stepLite(){fn++;if(ST.detect)runDet();
  if(ST.speedSign&&fn%6==0&&!ocrBusy){const b=findSign(pctx.getImageData(0,0,PW,PH).data);if(b)ocr(b)}
  const t=performance.now();if(limit&&t-limitT>120000)limit=null;
  const over=ST.overspeed&&limit&&spdOK()&&spd>limit+5;if(over)Alert.fire('speed','warn','السرعة أعلى من الحد المحدد');
  UI.speed(spdOK()?spd:null,limit,!!over);setStatus('تحليل المسارات متوقف',false);
  octx.clearRect(0,0,OW,OH);Assist.update();Assist.draw(octx,K)}

// ============ الواجهة ============
let lc=0;
const SPD={cur:0,tgt:null,raf:0,shown:'--'};
function spdTick(){const t=SPD.tgt;if(t==null){SPD.raf=0;return}
  const d=t-SPD.cur;SPD.cur=Math.abs(d)<.5?t:SPD.cur+d*.2;
  const s=String(Math.round(SPD.cur));if(s!==SPD.shown){SPD.shown=s;$('spd').textContent=s}
  $('ring-fg').style.strokeDashoffset=(339.3*(1-Math.min(1,SPD.cur/180))).toFixed(2);
  SPD.raf=SPD.cur!==t?requestAnimationFrame(spdTick):0}
const UI={_k:'',ar:16/9,
  src(s){$('ppfloat').hidden=s!=='file'},
  hideIntro(){const i=$('intro');if(i.dataset.out)return;i.dataset.out=1;i.classList.add('out');setTimeout(()=>{i.style.display='none'},520)},
  flash(text,level,ms){flashP={text,level,until:performance.now()+ms};paint();setTimeout(paint,ms+40)},

  speed(v,lim,over){
    const lt=lim||'؟';if(this._lt!==lt){this._lt=lt;$('limv').textContent=lt;$('limcap').textContent=lim?'الحد':'الحد غير معروف';const L=$('limit');L.classList.remove('pop');void L.offsetWidth;L.classList.add('pop')}
    $('limit').classList.toggle('unk',!lim);$('gaugeBox').classList.toggle('over',!!over);
    if(v==null){if(SPD.shown!=='--'){SPD.tgt=null;SPD.cur=0;SPD.shown='--';$('spd').textContent='--';$('ring-fg').style.strokeDashoffset='339.3'}return}
    if(SPD.tgt==null)SPD.cur=v;SPD.tgt=v;if(!SPD.raf)SPD.raf=requestAnimationFrame(spdTick)},
  _act:0,
  touch(){this._act=performance.now();const s=$('stage');if(s.classList.contains('calm'))s.classList.remove('calm')},
  trip(){const c=$('tripchip'),show=ST.showTrip&&Trip.start&&src==='cam';
    if(show){c.hidden=false;const t=IC('clock')+`<span>${fmtDur((Date.now()-Trip.start)/60000)}</span>`;if(c._h!==t){c._h=t;c.innerHTML=t}}else c.hidden=true;
    const p=$('pill'),calm=!!(LOOK.dim&&running&&performance.now()-this._act>8000&&!p.classList.contains('alert')&&!p.classList.contains('warn'));
    $('stage').classList.toggle('calm',calm)},
  tick(){this.trip();lc=lc*.7+.3*(((S[0].seen?1:0)+(S[1].seen?1:0))/2);const L=[];
    if(ST.showFps)L.push(`${fpsV} إطار/ث`+(ml.on&&ml.sess?` · ذكاء ${ml.ms}م.ث`:''));
    if(ST.showConf){if(ST.lanes)L.push(`ثقة المسار ${Math.round(lc*100)}%`);if(Assist.leadM)L.push('ثقة المسافة: '+Assist.leadM.conf)}
    Trip.update();const av=Assist.avail();if(av)L.push(av);if(ST.radar&&Radar.near)L.push(`أقرب رادار: ${Radar.near.d<1000?Math.round(Radar.near.d)+' م':(Radar.near.d/1000).toFixed(1)+' كم'}`);
    if(ST.showFps&&govFps)L.push('تخفيف الحمل: '+govFps+' إطار/ث');if(ST.showFps&&ST.detect)L.push(Yolo.active()?`YOLO ${Yolo.ms}م.ث · ${Yolo.layout}`:(detW&&detWReady?'COCO-SSD · خلفية':model?'COCO-SSD':'كاشف الأجسام غير جاهز'));
    $('hudinfo').innerHTML=L.map(esc).join('<br>');const ys=$('yolostat');if(ys)ys.textContent=Yolo.sess?`محمّل · ${Yolo.layout||'—'} · ${Yolo.nc||'?'} فئة · ${Yolo.ms}م.ث`+(Yolo.err?' · '+Yolo.err:''):'لا يوجد موديل YOLO محمّل.';const c=$('calstat');if(c)c.textContent=Hi?`معايرة سارية — ثقة المسار ${Math.round(lc*100)}%`:'غير معايَر'}};
window.UI=UI;

function applyST(){const s=$('stage');s.dataset.gauge=ST.gaugeStyle;s.dataset.size=ST.gaugeSize;$('gaugeBox').style.display=ST.showSpeed?'':'none';
  $('hudinfo').style.display='';
  if(!ST.detect){dets=[];Assist.tr=[];Assist.lead=Assist.leadM=null}else if(running)initModel();
  if(!ST.cars){Assist.tr=[];Assist.lead=Assist.leadM=null}
  if(!ST.lanes)S.forEach(x=>{x.c=null;x.seen=false});
  if(!ST.speedSign){limit=null;UI._k=''}
  if(!ST.radar)Radar.near=null;$('chips').style.display=ST.showTypes?'':'none';$('stage').dataset.fit=ST.fit;setAR(UI.ar||16/9)}
function changed(k){saveST();applyST();
  if(['camId','camH','camFps'].includes(k)&&running&&src==='cam')$('cam').click();
  if(['tInfo','tWarn','tDanger','vol'].includes(k)){const lv={tInfo:'info',tWarn:'warn',tDanger:'danger',vol:'warn'}[k];Snd.play(lv,'prev',lv==='info'?'السيارة الأمامية تحركت':'انتبه، يوجد خطر محتمل',true)}}

const T3=[['chime','نغمة راقية'],['soft','هادئ وناعم'],['electronic','إلكتروني خفيف'],['low','منخفض'],['human','صوت بشري']];
const seg=items=>{const w=el('div','seg');for(const it of items){const[t,f,ic]=it,b=el('button','',(ic?IC(ic):'')+`<span>${esc(t)}</span>`);b.onclick=f;w.append(b)}return w};
const lab=t=>el('div','note',esc(t));
const perfSeg=()=>{const modes=[['سلس',12,'speed'],['متوازن',20,'sliders'],['دقيق',30,'eye']];
  const btn=modes.map(([t,v,ic])=>{const b=el('button','',IC(ic)+`<span>${t}</span>`);b.onclick=()=>{ST.procFps=v;changed('procFps');sync()};return b});
  const sync=()=>btn.forEach((b,i)=>b.classList.toggle('on',ST.procFps===modes[i][1]));
  sync();const w=el('div','seg');w.append(...btn);return w};
const fillCard=c=>{const a=Cars.active();c.innerHTML=a?`<span class="th" style="${a.img?`background-image:url(${a.img})`:''}">${a.img?'':IC('car')}</span><span><b>${esc(a.name)}</b><small>${esc([a.make,a.model].filter(Boolean).join(' · ')||'—')}</small></span><button>${IC('pencil')}<span>تبديل / إدارة</span></button>`:`<span class="th">${IC('plus')}</span><span><b>لا يوجد ملف سيارة</b><small>أضف ملفاً لسيارتك</small></span><button>${IC('plus')}<span>إنشاء</span></button>`;
  c.querySelector('button').onclick=()=>{openSheet(false);a?openCars():openForm()}};
const goFullscreen=()=>{const d=document.documentElement,f=d.requestFullscreen||d.webkitRequestFullscreen;if(f)Promise.resolve(f.call(d)).catch(()=>{});else $('msg').textContent='على الآيفون: مشاركة ← إضافة إلى الشاشة الرئيسية، ثم افتحه منها لملء الشاشة'};
function lookControls(){const w=el('div');
  const themes=[['داكن','dark','moon'],['أسود AMOLED','amoled','circ'],['نهاري','light','sun']];
  const tb=themes.map(([t,v,ic])=>{const b=el('button','',IC(ic)+`<span>${t}</span>`);b.onclick=()=>{LOOK.theme=v;saveLook();applyLook();syncL()};return b});
  const accs=[['فضي','silver','#e6edf3'],['أخضر','green','#3ecf8e'],['أزرق','blue','#5aa9ff'],['ذهبي','gold','#e7b95a']];
  const ab=accs.map(([t,v,c])=>{const b=el('button','swa',IC('check'));b.style.setProperty('--c',c);b.title=t;b.setAttribute('aria-label','لون '+t);b.onclick=()=>{LOOK.accent=v;saveLook();applyLook();syncL()};return b});
  const sizes=[['عادي',1],['كبير',1.12],['أكبر',1.25]];
  const sb=sizes.map(([t,v])=>{const b=el('button','',`<span>${t}</span>`);b.onclick=()=>{LOOK.hs=v;saveLook();applyLook();syncL()};return b});
  const dim=el('div','srow'),dsw=el('button','sw');dsw.setAttribute('role','switch');dsw.setAttribute('aria-label','إخفاء تلقائي');dim.append(el('span','','إخفاء تلقائي للعناصر الثانوية'),dsw);
  dsw.onclick=()=>{LOOK.dim=LOOK.dim?0:1;saveLook();syncL();UI.touch()};
  const syncL=()=>{tb.forEach((b,i)=>b.classList.toggle('on',LOOK.theme===themes[i][1]));ab.forEach((b,i)=>b.classList.toggle('on',LOOK.accent===accs[i][1]));sb.forEach((b,i)=>b.classList.toggle('on',LOOK.hs===sizes[i][1]));dsw.classList.toggle('on',!!LOOK.dim)};
  const t1=el('div','seg'),t3=el('div','seg'),sw=el('div','swatches');t1.append(...tb);t3.append(...sb);sw.append(...ab);
  w.append(lab('السمة'),t1,lab('اللون المميّز'),sw,lab('حجم نص الشاشة الرئيسية'),t3,dim);syncL();return w}
const SCHEMA=[
 {t:'الحساب والملفات',ic:'user',open:1,extra:()=>{const w=el('div'),c=el('div','acard'),h=el('div','acc');c.id='acard';fillCard(c);w.append(c,h);renderAcct(h);return w}},
 {t:'مساعد السائق',ic:'radar',items:[['cars','toggle','اكتشاف السيارات الأمامية'],['approach','toggle','تنبيه الاقتراب من السيارات'],['cutin','toggle','تنبيه تغيير المسار'],['leadmove','toggle','تنبيه تحرك السيارة الأمامية'],['showSpeed','toggle','عرض السرعة الحالية'],['speedSign','toggle','قراءة حدود السرعة'],['overspeed','toggle','تنبيه تجاوز السرعة']],
   extra:()=>lab('تقدير المسافة من كاميرا واحدة تقريبي وتظهر معه درجة الثقة. تنبيه تحرك الأمامية يحتاج GPS (السرعة صفر). هذه مساعدة للسائق وليست نظام سلامة.')},
 {t:'مدة القيادة والاستراحة',ic:'coffee',items:[['breakOn','toggle','تنبيه الاستراحة'],['breakMin','select','بعد مدة قيادة',[[30,'30 دقيقة'],[60,'ساعة'],[90,'ساعة ونصف'],[120,'ساعتان'],[150,'ساعتان ونصف'],[180,'3 ساعات'],[240,'4 ساعات']]],['showTrip','toggle','عرض مدة القيادة']],
   extra:()=>{const w=el('div');w.append(lab('تُحسب المدة من حركة السيارة (GPS)، وتتوقف إذا وقفت أكثر من 10 دقائق.'),seg([['إعادة ضبط المدة',()=>{Trip.reset();$('msg').textContent='تمت إعادة ضبط مدة القيادة'},'refresh']]));return w}},
 {t:'الطريق',ic:'lanes',items:[['lanes','toggle','تحليل المسارات'],['showLanes','toggle','إظهار المسارات'],['curves','toggle','اكتشاف المنعطفات'],['showTypes','toggle','عرض نوع المسار']]},
 {t:'اللوحات والإشارات',ic:'shield',items:[['signs','toggle','إشارة الوقوف وإشارات المرور'],['showSigns','toggle','عرض اللوحات المكتشفة']]},
 {t:'الرادار',ic:'radar',items:[['radar','toggle','تنبيه الرادارات من قائمتي'],['radarDist','select','مسافة التنبيه',[[300,'300 م'],[500,'500 م'],[1000,'1 كم']]]],
   extra:()=>{const w=el('div','srow');w.style.flexDirection='column';w.style.alignItems='stretch';const ta=el('textarea');ta.placeholder='lat,lon,الاسم,الحد\n24.7136,46.6753,رادار الدائري,100';
     ta.value=Radar.list.map(r=>[r.lat,r.lon,r.name,r.limit||''].join(',')).join('\n');const b=el('button','',IC('check')+'<span>حفظ القائمة</span>'),n=el('div','note',`${Radar.list.length} رادار محفوظ. لا توجد قاعدة رادارات مدمجة؛ أضف مواقعك بنفسك.`);
     b.onclick=()=>{const a=Radar.parse(ta.value);if(a==null){n.textContent='صيغة غير صالحة';return}Radar.list=a;localStorage.setItem('maun_radars',JSON.stringify(a));n.textContent=`${a.length} رادار محفوظ.`};w.append(ta,b,n);return w}},
 {t:'الصوت والتنبيهات',ic:'sound',items:[['sound','toggle','التنبيهات الصوتية'],['visual','toggle','التنبيهات المرئية'],['vol','range','مستوى الصوت',[.1,1,.05]],['sens','select','حساسية التنبيهات',[['low','منخفضة'],['mid','متوسطة'],['high','عالية']]],['tInfo','select','صوت المعلومات',T3],['tWarn','select','صوت التحذير',T3],['tDanger','select','صوت الخطر',T3]]},
 {t:'المظهر',ic:'palette',pre:()=>lookControls(),items:[['gaugeStyle','select','شكل العداد',[['ring','حلقة'],['minimal','أرقام فقط']]],['gaugeSize','select','حجم العداد',[['s','صغير'],['m','وسط'],['l','كبير']]],['fit','select','عرض الكاميرا',[['cover','ملء الشاشة'],['contain','كامل الإطار']]]],
   extra:()=>seg([['ملء الشاشة (المتصفح)',goFullscreen,'fullscreen']])},
 {t:'الكاميرا والمعايرة',ic:'cam',items:[['camH','select','جودة الفيديو',[[480,'480p'],[720,'720p'],[1080,'1080p']]],['camFps','select','معدل إطارات الكاميرا',[[15,'15'],[24,'24'],[30,'30']]],['fov','select','زاوية عدسة الجوال',[[55,'55°'],[65,'65°'],[75,'75°'],[85,'85°']]],['camHeight','select','ارتفاع الكاميرا عن الأرض',[[1.1,'1.1 م'],[1.2,'1.2 م'],[1.3,'1.3 م'],[1.4,'1.4 م'],[1.5,'1.5 م']]]],
   extra:()=>{const w=el('div'),r=el('div','srow'),sel=el('select');sel.id='camsel';sel.add(new Option('الخلفية (افتراضي)',''));r.append(el('span','','الكاميرا'),sel);
     sel.onchange=()=>{ST.camId=sel.value;changed('camId')};
     navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices().then(a=>{a.filter(d=>d.kind==='videoinput').forEach((d,i)=>sel.add(new Option(d.label||'كاميرا '+(i+1),d.deviceId)));sel.value=ST.camId}).catch(()=>{});
     const st=el('div','note');st.id='calstat';
     w.append(lab('مصدر الصورة'),seg([['الكاميرا',()=>{$('cam').click();openSheet(false)},'cam'],['فحص فيديو',()=>{$('file').click();openSheet(false)},'film']]),r,lab('وضع الأداء: سلس يخفف الحمل على الجوال، ودقيق يحلل كل الإطارات'),perfSeg(),lab('المعايرة'),seg([['تلقائية',()=>{$('cal').click();openSheet(false)},'speed'],['يدوية',()=>{$('man').click();openSheet(false)},'pencil']]),st);return w}},
 {t:'نماذج الذكاء',ic:'ai',items:[['yolo','toggle','استخدام YOLO بدل COCO-SSD'],['yoloSize','select','حجم مدخل YOLO',[[320,'320'],[416,'416'],[480,'480'],[640,'640']]],['yoloConf','select','حد الثقة',[[.25,'0.25'],[.3,'0.30'],[.35,'0.35'],[.4,'0.40'],[.45,'0.45'],[.5,'0.50'],[.55,'0.55']]]],
   extra:()=>{const w=el('div'),f=el('input'),st=el('div','note'),ta=el('textarea'),dn=el('details','adv');f.type='file';f.accept='.onnx';f.hidden=true;st.id='yolostat';st.textContent='لا يوجد موديل YOLO محمّل.';
     const cmd='pip install ultralytics\nyolo export model=yolo11n.pt format=onnx imgsz=640 opset=12 simplify=True';
     ta.placeholder='car,truck,speed limit';ta.value=ST.yoloNames;ta.onchange=()=>{ST.yoloNames=ta.value;changed('yoloNames')};
     f.onchange=async()=>{const x=f.files[0];if(!x)return;$('msg').textContent='جاري قراءة الموديل…';const b=await x.arrayBuffer();try{await idbSet('yolo',b)}catch(e){}Yolo.load(b)};
     dn.append(el('summary','','أسماء الفئات (متقدم)'),lab('اتركه فاضياً للموديل الجاهز. لا تكتب فيه أوامر. اكتبه فقط لو درّبت موديلك: أسماء الفئات مفصولة بفاصلة بنفس ترتيب التدريب.'),ta,seg([['استعادة الافتراضي (COCO)',()=>{ta.value='';ST.yoloNames='';changed('yoloNames')},'refresh']]));
     w.append(lab('الخطوة 1: صدّر الموديل على الكمبيوتر'),seg([['نسخ أمر التصدير',()=>{navigator.clipboard?navigator.clipboard.writeText(cmd).then(()=>$('msg').textContent='تم نسخ الأمر. الصقه في الطرفية على الكمبيوتر.').catch(()=>$('msg').textContent=cmd):$('msg').textContent=cmd},'copy']]),
       lab('الخطوة 2: حمّل ملف yolo11n.onnx هنا'),seg([['من ملف',()=>f.click(),'upload'],['من رابط',async()=>{const u=prompt('رابط ملف ONNX (YOLOv8/11)');if(!u)return;try{$('msg').textContent='جاري التنزيل…';const b=await(await fetch(u)).arrayBuffer();try{await idbSet('yolo',b)}catch(e){}Yolo.load(b)}catch(e){$('msg').textContent='فشل التنزيل: '+e.message}},'link'],['حذف',()=>{Yolo.sess=null;try{idbSet('yolo',null)}catch(e){}$('msg').textContent='تم حذف موديل YOLO.';if(ST.detect)initModel()},'trash']]),f,st,dn,
       lab('موديل المسارات (UFLD v1)'),seg([['من ملف',()=>$('mlf').click(),'upload'],['من رابط',()=>$('mlu').click(),'link'],['تشغيل / إيقاف',()=>$('mlt').click(),'play']]));return w}},
 {t:'البيانات والتعلم',ic:'chart',extra:()=>{const w=el('div'),lg=el('div');lg.id='log';w.append(lab('سجّل ما تلاحظه ليتحسن النظام:'),seg([['فاتني تنبيه',()=>$('fn').click(),'bell'],['الخطوط غلط',()=>{$('bl').click();openSheet(false)},'lanes']]),seg([['سجل الأحداث',()=>$('logb').click(),'list'],['رفع الأحداث',()=>$('sync').click(),'cloudup']]),lg);return w}},
 {t:'متقدم',ic:'sliders',items:[['showFps','toggle','عرض FPS'],['showConf','toggle','عرض الدقة والثقة']],extra:()=>seg([['نافذة المنظور (فحص)',()=>$('dbg').click(),'eye']])}];
let curSec=null,lastTwo=null;
const twoPane=()=>window.matchMedia('(min-width:700px) and (orientation:landscape)').matches;
function secBody(sec){const out=[];if(sec.pre)out.push(sec.pre());
  for(const[k,type,label,opts]of(sec.items||[])){const row=el('div','srow');row.append(el('span','',esc(label)));
    if(type==='toggle'){const sw=el('button','sw'+(ST[k]?' on':''));sw.setAttribute('role','switch');sw.setAttribute('aria-label',label);sw.onclick=()=>{ST[k]=ST[k]?0:1;sw.classList.toggle('on',!!ST[k]);changed(k)};row.append(sw)}
    else if(type==='select'){const s=el('select');for(const[v,t]of opts)s.add(new Option(t,v));s.value=String(ST[k]);if(s.value===''&&ST[k]!==''){s.add(new Option(String(ST[k]),ST[k]));s.value=String(ST[k])}s.onchange=()=>{ST[k]=isNaN(+s.value)||s.value===''?s.value:+s.value;changed(k)};row.append(s)}
    else{const r=el('input');r.type='range';[r.min,r.max,r.step]=opts;r.value=ST[k];r.onchange=()=>{ST[k]=+r.value;changed(k)};row.append(r)}
    out.push(row)}
  if(sec.extra)out.push(sec.extra());return out}
function renderSettings(){const b=$('sheetbody'),rail=$('rail'),two=twoPane();lastTwo=two;
  if(two){if(!curSec||!SCHEMA.some(x=>x.t===curSec))curSec=SCHEMA[0].t;rail.innerHTML='';
    for(const sec of SCHEMA){const r=el('button','rbtn'+(sec.t===curSec?' on':''),`<span class="hic">${IC(sec.ic)}</span><span class="st">${esc(sec.t)}</span>`);r.dataset.t=sec.t;r.onclick=()=>{curSec=sec.t;renderSettings()};rail.append(r)}
    const sec=SCHEMA.find(x=>x.t===curSec),pane=el('div','pane');pane.append(el('h4','',esc(sec.t)));secBody(sec).forEach(n=>pane.append(n));
    b.innerHTML='';b.append(pane);b.scrollTop=0}
  else{const open=[...b.querySelectorAll('details[open]')].map(d=>d.dataset.t);rail.innerHTML='';b.innerHTML='';
    for(const sec of SCHEMA){const d=el('details','sec');d.dataset.t=sec.t;if(sec.open||open.includes(sec.t))d.open=true;
      d.append(el('summary','',(sec.ic?`<span class="hic">${IC(sec.ic)}</span>`:'')+`<span class="st">${esc(sec.t)}</span>`+IC('chev')));
      secBody(sec).forEach(n=>d.append(n));b.append(d)}}}
function refreshSheet(){const c=$('calstat');if(c)c.textContent=Hi?`معايرة سارية — ثقة المسار ${Math.round(lc*100)}%`:'غير معايَر';renderChip()}
const openSheet=o=>{$('sheet').classList.toggle('on',o);$('scrim').classList.toggle('on',o);if(o)refreshSheet()};

// ============ ملفات السيارات ============
const COLORS=[['أسود','#111'],['أبيض','#f4f4f4'],['فضي','#b9bec4'],['رمادي','#6b7077'],['أحمر','#c0392b'],['أزرق','#2f5fb3'],['أخضر','#2e7d5b'],['ذهبي','#b8964b'],['بني','#6b4a32'],['برتقالي','#d9782d']];
const MAKES=['Toyota','Hyundai','Kia','Nissan','Ford','Chevrolet','Honda','Mazda','Lexus','GMC','BMW','Mercedes-Benz','Audi','Tesla','Genesis','Mitsubishi','Suzuki','Land Rover','Jeep','Dodge'];
const Cars={list:[],act:'',
  load(){try{this.list=JSON.parse(localStorage.getItem('maun_cars')||'[]')}catch(e){this.list=[]}this.act=localStorage.getItem('maun_active')||(this.list[0]&&this.list[0].id)||'';if(!this.list.some(c=>c.id===this.act))this.act=(this.list[0]&&this.list[0].id)||''},
  save(){try{localStorage.setItem('maun_cars',JSON.stringify(this.list));localStorage.setItem('maun_active',this.act)}catch(e){$('msg').textContent='المساحة ممتلئة: استخدم صورة أصغر أو احذف ملفاً'}},
  activeId(){return this.act||'default'},active(){return this.list.find(c=>c.id===this.act)||null},
  setActive(id){if(this.act!==id){this.act=id;this.save();loadST(id);applyST();renderSettings();if(running&&src==='cam'){calKey='pts-cam-'+id;loadCal()}}renderChip();renderIntro();this.render()},
  upsert(c){const i=this.list.findIndex(x=>x.id===c.id);c.updated=new Date().toISOString();c.synced=false;if(i<0)this.list.push(c);else this.list[i]=c;if(!this.act)this.act=c.id;this.save();
    if(Cloud.authed())Cloud.syncCars().catch(e=>$('msg').textContent='تعذرت المزامنة: '+e.message)},
  remove(id){this.list=this.list.filter(c=>c.id!==id);if(this.act===id)this.act=(this.list[0]&&this.list[0].id)||'';this.save();localStorage.removeItem('maun_set_'+id);localStorage.removeItem('pts-cam-'+id);
    if(Cloud.authed()){Cloud.rest('cars?id=eq.'+id,{method:'DELETE'}).catch(()=>{});Cloud.removeImg(id)}else{const q=JSON.parse(localStorage.getItem('maun_del')||'[]');q.push(id);localStorage.setItem('maun_del',JSON.stringify(q))}
    loadST(this.act);applyST();renderSettings();renderChip();renderIntro();this.render()},
  render(){const g=$('carsgrid');g.innerHTML='';
    for(const c of this.list){const d=el('div','card'+(c.id===this.act?' act':''));const col=(COLORS.find(x=>x[0]===c.color)||[])[1];
      d.innerHTML=`<div class="im" style="${c.img?`background-image:url(${c.img})`:''}">${c.img?'':IC('car')}</div><div class="tx"><b>${esc(c.name)}</b><small>${col?`<i class="dot" style="background:${col}"></i>`:''}${esc([c.make,c.model].filter(Boolean).join(' · ')||'—')}</small></div>${c.id===this.act?'<span class="badge">نشطة</span>':''}<button class="ed" aria-label="تعديل">${IC('pencil')}</button>`;
      d.onclick=()=>{this.setActive(c.id);closeCars()};d.querySelector('.ed').onclick=e=>{e.stopPropagation();openForm(c)};g.append(d)}
    const a=el('div','card add',`<div><span class="plusc">${IC('plus')}</span>سيارة جديدة</div>`);a.onclick=()=>openForm();g.append(a)}};
function renderChip(){const c=$('acard');if(c)fillCard(c)}
const gpsPerm={state:'unknown'};
function renderReady(){const r=$('ready');if(!r)return;r.style.display=Cars.list.length?'':'none';
  const cal=!!localStorage.getItem('pts-cam-'+Cars.activeId()),gs=gpsPerm.state,det=!!(window.detOK&&window.detOK());
  const items=[[gs==='granted'?'ok':gs==='denied'?'warn':'',gs==='granted'?'الموقع: مسموح':gs==='denied'?'الموقع: مرفوض (السرعة غير متاحة)':'الموقع: يُطلب عند البدء'],
    [cal?'ok':'',cal?'المعايرة: محفوظة':'المعايرة: تلقائية عند البدء'],[det?'ok':'',det?'الكاشف: جاهز':'الكاشف: يُحمَّل عند البدء']];
  const h=items.map(([k,t])=>`<span class="rd ${k}"><i></i>${esc(t)}</span>`).join('');if(r._h!==h){r._h=h;r.innerHTML=h}}
try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(p=>{gpsPerm.state=p.state;renderReady();p.onchange=()=>{gpsPerm.state=p.state;renderReady()}}).catch(()=>{})}catch(e){}
function renderIntro(){renderReady();const c=Cars.active(),has=Cars.list.length,box=$('introcar');
  document.querySelector('#intro .row').style.display=has?'':'none';
  if(!has){box.innerHTML='<p style="color:var(--mu);margin:0 0 14px;font-size:14px">أهلاً بك. ابدأ بإنشاء ملف لسيارتك.</p><button class="primary" id="mk1">إنشاء ملف السيارة الأول</button>'+(Cloud.ready()?'<div style="margin-top:12px"><button class="btn" id="haveacct">لدي حساب في MAUN</button></div>':'');$('mk1').onclick=()=>openForm();if($('haveacct'))$('haveacct').onclick=openCars}
  else{box.innerHTML=`<div class="icar"><span class="th" style="${c.img?`background-image:url(${c.img})`:''}">${c.img?'':IC('car')}</span><span><b>${esc(c.name)}</b><small>${esc([c.make,c.model].filter(Boolean).join(' · '))}</small></span></div>`;box.firstChild.onclick=openCars}}
function openCars(){$('cars').hidden=false;Cars.render();renderAcct()}
function closeCars(){$('cars').hidden=true}
function openForm(c){const x=c||{id:uuid(),name:'',make:'',model:'',color:'',img:''},isNew=!c;let img=x.img||'';const f=$('carform');
  f.innerHTML=`<h3>${isNew?'سيارة جديدة':'تعديل الملف'}</h3>
  <label class="fld">اسم الملف<input name="name" maxlength="40" placeholder="سيارتي اليومية" value="${esc(x.name)}"></label>
  <label class="fld">الشركة المصنعة<input name="make" list="makes" maxlength="30" placeholder="Hyundai" value="${esc(x.make)}"></label><datalist id="makes">${MAKES.map(m=>`<option value="${m}">`).join('')}</datalist>
  <label class="fld">الموديل<input name="model" maxlength="40" placeholder="Sonata 2026" value="${esc(x.model)}"></label>
  <label class="fld">اللون<select name="color"><option value="">—</option>${COLORS.map(([n])=>`<option ${n===x.color?'selected':''}>${n}</option>`).join('')}</select></label>
  <div class="fld">صورة السيارة<div class="photo"><div class="pv" id="pv" style="${img?`background-image:url(${img})`:''}"></div><label class="btn">${img?'تغيير الصورة':'رفع صورة'}<input id="pf" type="file" accept="image/*" hidden></label></div></div>
  <div class="acts"><button class="primary" type="submit">${IC('check')}<span>حفظ</span></button><button type="button" id="cx">${IC('x')}<span>إلغاء</span></button>${isNew?'':`<button type="button" id="del" class="danger">${IC('trash')}<span>حذف</span></button>`}</div>`;
  $('modal').hidden=false;
  $('pf').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{img=await fileToDataURL(file);$('pv').style.backgroundImage=`url(${img})`}catch(er){$('msg').textContent=er.message}};
  $('cx').onclick=()=>{$('modal').hidden=true};
  if(!isNew)$('del').onclick=()=>{if(confirm(`حذف الملف «${x.name}»؟ لا يمكن التراجع.`)){$('modal').hidden=true;Cars.remove(x.id)}};
  f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);const o={id:x.id,name:(d.get('name')||'').trim()||'سيارتي',make:(d.get('make')||'').trim(),model:(d.get('model')||'').trim(),color:d.get('color')||'',img};
    $('modal').hidden=true;Cars.upsert(o);Cars.setActive(isNew?o.id:Cars.act||o.id);if(!$('cars').hidden)Cars.render()}}

// ============ الحساب والمزامنة (Supabase Auth + RLS + Storage) ============
const Cloud={url:(MC.SUPABASE_URL||'').replace(/\/$/,''),key:MC.SUPABASE_ANON_KEY||'',sess:null,
  init(){try{this.sess=JSON.parse(localStorage.getItem('maun_sess')||'null')}catch(e){}},
  ready(){return !!(this.url&&this.key)},authed(){return !!(this.sess&&this.sess.access_token)},uid(){return this.sess&&this.sess.user&&this.sess.user.id},
  hdr(j){const h={apikey:this.key,Authorization:'Bearer '+(this.authed()?this.sess.access_token:this.key)};if(j)h['Content-Type']='application/json';return h},
  setSess(r){this.sess={access_token:r.access_token,refresh_token:r.refresh_token,expires_at:Date.now()+(r.expires_in||3600)*1000-60000,user:r.user};localStorage.setItem('maun_sess',JSON.stringify(this.sess))},
  async auth(path,body){const r=await fetch(`${this.url}/auth/v1/${path}`,{method:'POST',headers:{apikey:this.key,'Content-Type':'application/json'},body:JSON.stringify(body)});
    const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.msg||j.error_description||j.message||('خطأ '+r.status));return j},
  async signIn(e,p){this.setSess(await this.auth('token?grant_type=password',{email:e,password:p}))},
  async signUp(e,p){const j=await this.auth('signup',{email:e,password:p});if(j.access_token)this.setSess(j);else throw new Error('تم إنشاء الحساب. أكّد بريدك ثم سجّل الدخول.')},
  signOut(){this.sess=null;localStorage.removeItem('maun_sess')},
  async fresh(){if(!this.authed())throw new Error('سجّل الدخول أولاً');if(Date.now()>this.sess.expires_at)this.setSess(await this.auth('token?grant_type=refresh_token',{refresh_token:this.sess.refresh_token}))},
  async rest(path,opt={}){await this.fresh();const r=await fetch(`${this.url}/rest/v1/${path}`,{...opt,headers:{...this.hdr(true),...(opt.headers||{})}});if(!r.ok)throw new Error('الخادم '+r.status);return r.status===204?null:r.json().catch(()=>null)},
  async put(bucket,path,blob){await this.fresh();const r=await fetch(`${this.url}/storage/v1/object/${bucket}/${path}`,{method:'POST',headers:{...this.hdr(),'Content-Type':blob.type||'image/jpeg','x-upsert':'true'},body:blob});if(!r.ok)throw new Error('رفع الصورة '+r.status)},
  async removeImg(id){try{await this.fresh();await fetch(`${this.url}/storage/v1/object/cars/${this.uid()}/${id}.jpg`,{method:'DELETE',headers:this.hdr()})}catch(e){}},
  async signed(bucket,path){await this.fresh();const r=await fetch(`${this.url}/storage/v1/object/sign/${bucket}/${path}`,{method:'POST',headers:this.hdr(true),body:JSON.stringify({expiresIn:3600})});if(!r.ok)return null;const j=await r.json();return this.url+'/storage/v1'+j.signedURL},
  async syncCars(){if(!this.authed())return;
    const del=JSON.parse(localStorage.getItem('maun_del')||'[]');for(const id of del){try{await this.rest('cars?id=eq.'+id,{method:'DELETE'});await this.removeImg(id)}catch(e){}}localStorage.setItem('maun_del','[]');
    const rows=(await this.rest('cars?select=*&order=updated_at.desc'))||[];
    for(const r of rows){if(del.includes(r.id))continue;const c=Cars.list.find(x=>x.id===r.id);
      if(!c||(c.synced&&new Date(r.updated_at)>new Date(c.updated||0))){const n={id:r.id,name:r.name,make:r.make||'',model:r.model||'',color:r.color||'',img:c?c.img:'',updated:r.updated_at,synced:true};
        if(r.image_path&&!n.img){const u=await this.signed('cars',r.image_path);if(u)try{const bl=await(await fetch(u)).blob();if(bl.type.startsWith('image/'))n.img=await blobToDataURL(bl)}catch(e){}}
        if(c)Object.assign(c,n);else Cars.list.push(n)}}
    for(const c of Cars.list.filter(x=>!x.synced)){let path=null;if(c.img){path=`${this.uid()}/${c.id}.jpg`;await this.put('cars',path,await(await fetch(c.img)).blob())}
      await this.rest('cars',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id:c.id,name:c.name,make:c.make,model:c.model,color:c.color,image_path:path,updated_at:c.updated})});c.synced=true}
    if(!Cars.act&&Cars.list[0])Cars.act=Cars.list[0].id;Cars.save();renderChip();renderIntro();if(!$('cars').hidden)Cars.render()},
  async syncEvents(){if(!this.authed()){$('msg').textContent='سجّل الدخول من «ملفاتي» أولاً';return}let n=0;
    try{for(const e of(await evdb.all()).filter(x=>!x.sent&&(x.label||x.kind!='alert'))){const paths=[];
        for(let i=0;i<e.imgs.length;i++){const p=`${this.uid()}/${e.t}_${i}.jpg`;await this.put('snapshots',p,await(await fetch(e.imgs[i])).blob());paths.push(p)}
        await this.rest('events',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({car_id:Cars.act||null,t:new Date(e.t).toISOString(),kind:e.kind,label:e.label,dev:e.dev==null?null:e.dev,off:e.off==null?null:e.off,params:{...e.params,ml:e.ml,src:e.src,spd:e.spd,limit:e.limit},paths})});
        e.sent=true;await evdb.put(e);n++}$('msg').textContent=`تم رفع ${n} حدث.`}catch(x){$('msg').textContent='فشل الرفع: '+x.message}}};
function renderAcct(host){const a=host||$('acct');a.innerHTML='';
  if(!Cloud.ready()){a.innerHTML='<span class="note" style="padding:0">الملفات محفوظة على هذا الجهاز فقط. لتفعيل الحساب والمزامنة أضف مفاتيح Supabase في config.js.</span>';return}
  if(Cloud.authed()){const s=el('span','','الحساب: '+esc(Cloud.sess.user&&Cloud.sess.user.email||'')),b=el('button','',IC('sync')+'<span>مزامنة</span>'),o=el('button','',IC('logout')+'<span>خروج</span>');
    b.onclick=()=>Cloud.syncCars().then(()=>$('msg').textContent='تمت المزامنة').catch(e=>$('msg').textContent='تعذرت المزامنة: '+e.message);o.onclick=()=>{Cloud.signOut();renderAcct(host)};a.append(s,b,o);return}
  const em=el('input'),pw=el('input'),i=el('button','',IC('login')+'<span>دخول</span>'),u=el('button','',IC('userplus')+'<span>إنشاء حساب</span>'),m=el('span','note');em.type='email';em.placeholder='البريد';pw.type='password';pw.placeholder='كلمة المرور';
  const go=fn=>async()=>{try{m.textContent='...';await fn(em.value.trim(),pw.value);await Cloud.syncCars();renderAcct(host)}catch(e){m.textContent=e.message}};
  i.onclick=go((e,p)=>Cloud.signIn(e,p));u.onclick=go((e,p)=>Cloud.signUp(e,p));a.append(em,pw,i,u,m)}

// ============ تشغيل ============
$('gear').onclick=()=>openSheet(true);
const ppIcon=()=>{$('ppfloat').innerHTML=video.paused?'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'};
$('ppfloat').onclick=()=>{video.paused?video.play():video.pause()};video.addEventListener('play',ppIcon);video.addEventListener('pause',ppIcon);ppIcon();$('sheetx').onclick=()=>openSheet(false);$('scrim').onclick=()=>openSheet(false);
$('carsx').onclick=closeCars;$('sync').onclick=()=>Cloud.syncEvents();
$('dbg').addEventListener('click',()=>{});
(()=>{const m=$('msg');let t;new MutationObserver(()=>{m.classList.add('show');clearTimeout(t);t=setTimeout(()=>m.classList.remove('show'),6500)}).observe(m,{childList:true,characterData:true,subtree:true})})();
applyLook();setAR(16/9);Trip.load();Cars.load();Cloud.init();Radar.load();loadST(Cars.act);applyST();renderChip();renderIntro();renderSettings();
if(Cloud.authed())Cloud.syncCars().catch(()=>{});
setInterval(()=>{if(!running&&UI.tick)UI.tick();renderReady()},2000);
if(!Cars.list.length)setTimeout(()=>{},0);
$('vidbtn').onclick=()=>$('file').click();

document.addEventListener('pointerdown',()=>UI.touch());
let _rz;window.addEventListener('resize',()=>{clearTimeout(_rz);_rz=setTimeout(()=>{if(twoPane()!==lastTwo)renderSettings()},200)});
