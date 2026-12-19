import sys; sys.path.insert(0,'/home/claude/tests')
from common import *
import json, re
SUPA='http://localhost:8079/supa'; UID='11111111-1111-4111-8111-111111111111'
DB={"users":{"a@b.co":{"id":UID,"pw":"secret12"}},"cars":[],"files":{},"events":[],"bad":[]}
def make_handler():
    def handler(route):
        req=route.request; u=req.url; m=req.method; h=req.headers
        def js(o,s=200): route.fulfill(status=s,content_type="application/json",headers={"access-control-allow-origin":"*"},body=json.dumps(o))
        def ok2(): route.fulfill(status=201 if m=='POST' else 204,headers={"access-control-allow-origin":"*"},body='')
        if m=="OPTIONS": route.fulfill(status=204,headers={"access-control-allow-origin":"*","access-control-allow-headers":"*","access-control-allow-methods":"*"}); return
        if "/auth/v1/token" in u:
            b=json.loads(req.post_data); usr=DB["users"].get(b.get("email"))
            if not usr or usr["pw"]!=b.get("password"): return js({"msg":"Invalid login credentials"},400)
            return js({"access_token":"tok-"+usr["id"],"refresh_token":"r","expires_in":3600,"user":{"id":usr["id"],"email":b["email"]}})
        if "/storage/v1/object/signed/" in u:
            return route.fulfill(status=200,content_type="image/jpeg",headers={"access-control-allow-origin":"*"},body=DB["files"].get(u.split("/signed/")[1].split("?")[0],b""))
        if h.get("authorization","")!="Bearer tok-"+UID: DB["bad"].append(u); return js({"message":"unauthorized"},401)
        if "/storage/v1/object/sign/" in u: return js({"signedURL":"/object/signed/"+u.split("/sign/")[1]})
        if "/storage/v1/object/" in u:
            pth=u.split("/storage/v1/object/")[1]
            if m=="POST": DB["files"][pth]=req.post_data_buffer or b""; return js({"Key":pth})
            if m=="DELETE": DB["files"].pop(pth,None); return js({})
        if "/rest/v1/cars" in u:
            if m=="GET": return js(DB["cars"])
            if m=="POST": b=json.loads(req.post_data); b["user_id"]=UID; DB["cars"]=[c for c in DB["cars"] if c["id"]!=b["id"]]+[b]; return ok2()
            if m=="DELETE": i=re.search(r"id=eq\.([\w-]+)",u).group(1); DB["cars"]=[c for c in DB["cars"] if c["id"]!=i]; return ok2()
        if "/rest/v1/events" in u and m=="POST": DB["events"].append(json.loads(req.post_data)); return ok2()
        js({},404)
    return handler
CFG='window.MAUN_CONFIG={SUPABASE_URL:"%s",SUPABASE_ANON_KEY:"anon-key"};'%SUPA
with sync_playwright() as p:
    b=p.chromium.launch(args=["--no-sandbox"]); errs=[]
    def newpage():
        ctx=b.new_context(viewport={"width":1280,"height":720},service_workers="block"); pg=ctx.new_page(); pg.on("dialog",lambda d:d.accept())
        pg.route("**/config.js", lambda r: r.fulfill(body=CFG,content_type="text/javascript")); pg.route("**/supa/**", make_handler()); return pg
    pg=newpage(); pg.on("pageerror",lambda e:errs.append(str(e))); pg.goto(BASE); pg.wait_for_timeout(300)
    pg.evaluate("""()=>{localStorage.setItem('maun_cars',JSON.stringify([{id:'a1',name:'سيارتي اليومية',make:'Hyundai',model:'Sonata 2026',color:'أسود',img:'',synced:false}]));localStorage.setItem('maun_active','a1')}""")
    pg.reload(); pg.wait_for_timeout(1200); pg.click("#gear"); pg.wait_for_timeout(500)
    pg.fill(".acc input[type=email]","a@b.co"); pg.fill(".acc input[type=password]","wrongpass"); pg.click(".acc button:has-text('دخول')"); pg.wait_for_timeout(900)
    ok("C1 كلمة مرور خاطئة تُرفض برسالة", "Invalid" in pg.inner_text(".acc"))
    pg.fill(".acc input[type=password]","secret12"); pg.click(".acc button:has-text('دخول')"); pg.wait_for_timeout(1500)
    ok("C2 تسجيل الدخول ينجح", pg.evaluate("Cloud.authed()"))
    ok("C3 الملف يُرفع بمعرف المستخدم", len(DB["cars"])==1 and DB["cars"][0].get("user_id")==UID)
    ok("C5 كل الطلبات بتوكن المستخدم", not DB["bad"], DB["bad"][:2])
    pg2=newpage(); pg2.goto(BASE); pg2.wait_for_timeout(1200); pg2.click("#gear"); pg2.wait_for_timeout(500)
    pg2.fill(".acc input[type=email]","a@b.co"); pg2.fill(".acc input[type=password]","secret12"); pg2.click(".acc button:has-text('دخول')"); pg2.wait_for_timeout(1800)
    ok("C6 جهاز جديد يسحب الملف", pg2.evaluate("Cars.list.length")>=1 and pg2.evaluate("Cars.list[0].name")=='سيارتي اليومية')
    pg2.evaluate("Cars.remove(Cars.list[0].id)"); pg2.wait_for_timeout(900); ok("C7 الحذف من الخادم", len(DB["cars"])==0)
    pg.evaluate("Cars.act='a1';saveEv('missed')"); pg.wait_for_timeout(300); pg.evaluate("Cloud.syncEvents()"); pg.wait_for_timeout(900)
    ok("C8 رفع أحداث التعلم", len(DB["events"])==1 and DB["events"][0]["kind"]=="missed")
    ok("C9 لا أخطاء", not errs, errs); b.close()
summary()
