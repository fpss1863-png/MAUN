import sys; sys.path.insert(0,'/home/claude/tests')
from common import *
with sync_playwright() as p:
    b,pg,errs=open_page(p)
    pg.evaluate("lanesSetup()"); pg.evaluate("UI.hideIntro()")
    pg.evaluate("ST.approach=0;ST.cutin=0;ST.leadmove=0;ST.cars=0;ST.visual=0;ST.sound=0")
    ok("G0 المعايرة الأساسية تكتمل", pg.evaluate("base!=null && Hi!=null"))
    r=pg.evaluate("""()=>{const drift=(i,n)=>useRoad(-60*i/n,{only:'L'});
      lanesSetup();calApprox=true;alertOn=false;bad=0;approxOk=0;let a=false;for(let i=1;i<=60;i++){drift(i,60);step();a=a||alertOn}
      lanesSetup();calApprox=false;alertOn=false;bad=0;let c=false;for(let i=1;i<=60;i++){drift(i,60);step();c=c||alertOn}
      return[a,c]}""")
    ok("G1 معايرة تقريبية (خط واحد مرئي): الانحراف لا يُصدر تنبيهاً", r[0]==False, r)
    ok("G2 معايرة مؤكدة: الانحراف يُصدر تنبيهاً", r[1]==True, r)
    r=pg.evaluate("""()=>{lanesSetup();calApprox=true;approxOk=0;useRoad(0);for(let i=0;i<60;i++)step();return[calApprox,approxOk]}""")
    ok("G3 رؤية الخطين معاً ترفع التقريبية بعد عدة إطارات", r[0]==False, r)
    ok("G4 لا أخطاء", not errs, errs)
    b.close()
summary()
