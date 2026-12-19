import sys,os,re; sys.path.insert(0,'/home/claude/tests')
from common import *
EMO=re.compile('[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF]')
SHOTS='/home/claude/shots'; os.makedirs(SHOTS,exist_ok=True)
ROADBG="""()=>{const w=document.getElementById('camwrap');w.style.background="url(/__stubs/road.jpg) center/cover no-repeat";document.getElementById('video').style.opacity='0';return true}"""
with sync_playwright() as p:
    for (W,H,tag) in [(896,414,'phone'),(1280,720,'desk')]:
        b,pg,errs=open_page(p,width=W,height=H)
        pg.evaluate("lanesSetup()"); pg.evaluate("UI.hideIntro()")
        pg.evaluate("UI.speed(84,120,false);spd=84;gpsT=performance.now();gpsAcc=5;limit=120;limitT=performance.now()")
        pg.evaluate(ROADBG); pg.evaluate("for(let i=0;i<12;i++)step()"); pg.wait_for_timeout(900)
        pg.screenshot(path=f"{SHOTS}/main_{tag}.png")
        ov=pg.evaluate("""()=>{const r=e=>{const b=document.querySelector(e);if(!b)return null;const x=b.getBoundingClientRect();return[Math.round(x.left),Math.round(x.top),Math.round(x.width),Math.round(x.height)]};
          return{gear:r('#gear'),pill:r('#pill'),spdbox:r('#spdbox'),limit:r('#limit'),vw:innerWidth,vh:innerHeight,hScroll:document.documentElement.scrollWidth>innerWidth+1,chipN:document.querySelectorAll('#chips .tg').length}}""")
        ok(f"U1 [{tag}] لا تمرير أفقي", not ov['hScroll'], ov)
        ok(f"U2 [{tag}] العداد والحد والحالة داخل الشاشة", all(ov[k] and ov[k][1]>=0 and ov[k][0]>=0 and ov[k][0]+ov[k][2]<=ov['vw']+1 and ov[k][1]+ov[k][3]<=ov['vh']+1 for k in ('spdbox','limit','pill','gear')), ov)
        ok(f"U3 [{tag}] شرائح المسار صغيرة وتظهر", ov['chipN']>=2 and pg.evaluate("getComputedStyle(document.querySelector('#chips .tg')).fontSize")=='10px')
        pg.click("#gear"); pg.wait_for_timeout(700); pg.screenshot(path=f"{SHOTS}/settings_{tag}.png")
        ok(f"U4 [{tag}] الإعدادات تفتح وكل قسم فيه أيقونة", pg.evaluate("document.querySelectorAll('#rail .rbtn .hic svg, #sheetbody summary .hic svg').length")>=8 and pg.evaluate("document.getElementById('sheet').classList.contains('on')"))
        emo=pg.evaluate("document.body.innerText"); ok(f"U5 [{tag}] لا إيموجي (الإعدادات)", not EMO.search(emo), EMO.findall(emo)[:5])
        pg.click("#sheetx"); pg.wait_for_timeout(500); pg.evaluate("openCars()"); pg.wait_for_timeout(700); pg.screenshot(path=f"{SHOTS}/cars_{tag}.png")
        emo=pg.evaluate("document.getElementById('cars').innerText"); ok(f"U6 [{tag}] الملفات بلا إيموجي", not EMO.search(emo))
        pg.evaluate("closeCars()"); pg.evaluate("openForm()"); pg.wait_for_timeout(600)
        ok(f"U7 [{tag}] نموذج السيارة بأيقونات", pg.evaluate("document.querySelectorAll('#carform .acts svg').length")>=2)
        pg.evaluate("document.getElementById('modal').hidden=true")
        ok(f"U8 [{tag}] لا أخطاء", not errs, errs); b.close()
summary()
