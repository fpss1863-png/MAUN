import sys; sys.path.insert(0,'/home/claude/tests')
from common import *
JS_SETUP="""()=>{window.__t=1000;performance.now=()=>window.__t;
 setCalib([[218,152],[262,152],[328,220],[152,220]]);S[0].c=[0,0,60];S[1].c=[0,0,120];S[0].miss=S[1].miss=0;wasLost=false;laneW=60;
 ST.cars=1;ST.approach=1;ST.cutin=1;ST.leadmove=1;ST.sound=0;ST.visual=0;Assist.tr=[];Alert.last={};Alert.log=[];Assist.checkDark=()=>{Assist.dark=false};clarity=1;
 window.car=(bx,by,w)=>{const[x,y]=apply(Hi,bx,by),h=w*.8;return{class:'car',score:.9,bbox:[x-w/2,y-h,w,h]}};
 window.run=(f,ms,st)=>{for(let t=0;t<=ms;t+=st){window.__t+=st;Assist.onDet([f(t)]);Assist.update()}};
 return true}"""
with sync_playwright() as p:
    b,pg,errs=open_page(p)
    pg.evaluate(JS_SETUP)
    pg.evaluate("run(t=>car(90,100,30*Math.exp(.5*t/1000)),2400,150)")
    lg=pg.evaluate("Alert.log.map(a=>a.key+':'+a.level)"); ok("A اقتراب سريع داخل مساري → تنبيه خطر",'appr:danger' in lg,lg)
    pg.evaluate("Assist.tr=[];Alert.last={};Alert.log=[];run(t=>car(90,100,50),3000,150)"); ok("B متابعة ثابتة → بلا تنبيه",pg.evaluate("Alert.log.length")==0)
    pg.evaluate("Assist.tr=[];Alert.last={};Alert.log=[];run(t=>car(30+36*t/2400,70,45),2400,150)")
    lg=pg.evaluate("Alert.log.map(a=>a.key)"); ok("C سيارة تدخل مساري من اليسار → تنبيه",any(k.startswith('cutL') for k in lg),lg)
    pg.evaluate("Assist.tr=[];Alert.last={};Alert.log=[];run(t=>car(20,70,45),3000,150)"); ok("D مسار مجاور ثابت → بلا تنبيه",pg.evaluate("Alert.log.length")==0)
    pg.evaluate("Assist.tr=[];Alert.last={};Alert.log=[];run(t=>car(22+5*Math.sin(t/300),70,45),3000,150)"); ok("D2 تمايل جانبي عادي → بلا تنبيه",pg.evaluate("Alert.log.length")==0)
    pg.evaluate("""Assist.tr=[];Alert.last={};Alert.log=[];spd=0;gpsAcc=5;Assist.stopSince=0;Assist.armed=false;
      window.run2=(f,ms,st)=>{for(let t=0;t<=ms;t+=st){window.__t+=st;gpsT=window.__t;Assist.onDet([f(t)]);Assist.update()}};
      run2(t=>car(90,110,60),4500,150);run2(t=>car(90,110-t/1000*16,60*(1-.12*t/900)),1200,150)""")
    lg=pg.evaluate("Alert.log.map(a=>a.key+':'+a.level)"); ok("E الأمامية تحركت أثناء توقفي → تنبيه",any(k.startswith('lead:info') for k in lg),lg)
    pg.evaluate("""Assist.tr=[];Alert.last={};Alert.log=[];spd=null;Assist.stopSince=0;Assist.armed=false;
      run(t=>car(90,110,60),4500,150);run(t=>car(90,110-t/1000*16,60*(1-.12*t/900)),1200,150)""")
    ok("E2 بدون GPS لا تنبيه «تحركت»",pg.evaluate("Alert.log.length")==0)
    r=pg.evaluate("""()=>{ST.sound=0;Alert.last={};Alert.log=[];const a=Alert.fire('t1','warn','x'),b=Alert.fire('t1','warn','x');window.__t+=7000;const c=Alert.fire('t1','warn','x');
      const i1=Alert.fire('t2','info','y');window.__t+=8000;const i2=Alert.fire('t2','info','y');return[a,b,c,i1,i2]}""")
    ok("F منع التكرار",r==[True,False,True,True,False],r)
    r=pg.evaluate("""()=>{ST.sound=1;const o={};for(const t of['soft','electronic','chime','low','human']){ST.tWarn=t;o[t]=Snd.play('warn','g'+t,'تجربة',true)}return o}""")
    ok("G الأصوات الخمسة تعمل",all(v is True for v in r.values()),r)
    r=pg.evaluate("""()=>{window.__d=0;model={detect:()=>{window.__d++;return Promise.resolve([])}};detW=null;detWReady=false;detBusy=false;nextDet=0;
      ST.cars=0;ST.signs=0;runDet();const off=window.__d;ST.cars=1;nextDet=0;runDet();const on=window.__d;model=null;return{off,on}}""")
    ok("H1 الميزات مغلقة → لا يشغّل الكشف",r['off']==0 and r['on']==1,r)
    r=pg.evaluate("""()=>{let mk=0;const om=window.makeMask;window.makeMask=(...a)=>{mk++;return om(...a)};ST.lanes=0;fn=0;step();const off=mk;ST.lanes=1;step();window.makeMask=om;return{off,on:mk-off}}""")
    ok("H2 تحليل المسارات مغلق → لا معالجة",r['off']==0 and r['on']>0,r)
    pg.evaluate("ST.lanes=1;ST.sound=0;UI._k=''"); pg.evaluate("UI.speed(95,120,false)"); pg.wait_for_timeout(700)
    ok("I1 العداد 95 والحد 120",pg.inner_text("#spd")=="95" and pg.inner_text("#limv")=="120")
    ok("I4 GPS قديم غير موثوق",pg.evaluate("spd=100;gpsT=performance.now()-5000;gpsAcc=5;spdOK()")==False)
    pg.evaluate("ST.radar=1;ST.sound=0;ST.radarDist=500;Alert.last={};Alert.log=[];Radar.list=Radar.parse('24.7136,46.6753,رادار الدائري,100')")
    pg.evaluate("Radar.pos({latitude:24.7160,longitude:46.6753,heading:180,speed:20})"); ok("J1 رادار أمامي → تنبيه",pg.evaluate("Alert.log.some(a=>a.key=='radar0')"))
    pg.evaluate("Alert.last={};Alert.log=[];Radar.pos({latitude:24.7160,longitude:46.6753,heading:0,speed:20})"); ok("J2 رادار خلفي → بلا تنبيه",pg.evaluate("Alert.log.length")==0)
    pg.evaluate("localStorage.clear()"); pg.reload(); pg.wait_for_timeout(300)
    pg.evaluate("ST.tWarn='electronic';ST.vol=.4;saveST()"); pg.reload(); pg.wait_for_timeout(300)
    ok("K الإعدادات تُحفظ وتُسترجع",pg.evaluate("ST.tWarn=='electronic'&&ST.vol==.4"))
    pg.evaluate("""()=>{Cars.upsert({id:'c1',name:'أ',make:'',model:'',color:'',img:''});Cars.upsert({id:'c2',name:'ب',make:'',model:'',color:'',img:''});
      Cars.setActive('c1');ST.vol=.2;saveST();Cars.setActive('c2');ST.vol=.9;saveST();Cars.setActive('c1')}""")
    ok("L إعدادات مستقلة لكل سيارة",pg.evaluate("ST.vol")==.2)
    ok("M لا أخطاء",not errs,errs)
    b.close()
summary()
