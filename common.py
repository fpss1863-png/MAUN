from playwright.sync_api import sync_playwright
BASE="http://localhost:8079/index.html"
RES=[]
def ok(name, cond, detail=""):
    RES.append((name, bool(cond)))
    print(("PASS " if cond else "FAIL ")+name+("" if detail=="" else "  -> "+str(detail)[:220]))
def summary():
    print("TOTAL", sum(1 for _,c in RES if c), "/", len(RES))
ROAD=r"""
window.mkRoad=(shift,o)=>{o=o||{};const PW=480,PH=270,D=new Uint8ClampedArray(PW*PH*4),noise=o.noise||0,contrast=(o.contrast!=null)?o.contrast:125,lines=o.lines!==false;let s=7;
 const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};
 for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){const i=(y*PW+x)*4;let v=y>120?110:190;
  if(lines&&y>130&&y<240){const t=(y-120)/115;for(const k of(o.only==='L'?[-1]:o.only==='R'?[1]:[-1,1])){if(Math.abs(x-(240+k*110*t+shift*t))<2+t*2)v=110+contrast}}
  if(noise)v+=(rnd()-.5)*noise;D[i]=D[i+1]=D[i+2]=Math.max(0,Math.min(255,v));D[i+3]=255}
 return D};
window.useRoad=(shift,o)=>{window.__cur=mkRoad(shift,o);pctx.getImageData=()=>({data:window.__cur});return true};
window.lanesSetup=()=>{ST.cars=0;ST.signs=0;ST.speedSign=0;ST.sound=0;ST.visual=0;ST.lanes=1;ST.showLanes=1;running=true;src='file';
 useRoad(0);setCalib([[209,152],[271,152],[336,220],[144,220]]);clarity=1;for(let i=0;i<70;i++)step();return true};
true;
"""
def open_page(p, width=896, height=414, seed_car=True):
    b=p.chromium.launch(args=["--no-sandbox","--autoplay-policy=no-user-gesture-required"])
    ctx=b.new_context(viewport={"width":width,"height":height},service_workers="block")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("dialog", lambda d: d.accept())
    pg.goto(BASE)
    if seed_car:
        pg.evaluate("""()=>{localStorage.setItem('maun_cars',JSON.stringify([{id:'a1',name:'سيارتي اليومية',make:'Hyundai',model:'Sonata 2026',color:'أسود',img:'',synced:false}]));localStorage.setItem('maun_active','a1')}""")
        pg.reload()
    pg.evaluate(ROAD); pg.wait_for_timeout(850)
    return b,pg,errs
def ensure_sheet(pg):
    if not pg.evaluate("document.getElementById('sheet').classList.contains('on')"):
        pg.click("#gear"); pg.wait_for_timeout(500)
def open_section(pg, title):
    ensure_sheet(pg)
    if pg.evaluate("getComputedStyle(document.getElementById('rail')).display!=='none'"):
        pg.click(f'#rail .rbtn[data-t="{title}"]'); pg.wait_for_timeout(350)
    else:
        is_open=pg.evaluate("(t)=>{const d=[...document.querySelectorAll('#sheetbody details')].find(x=>x.dataset.t===t);return !!(d&&d.open)}", title)
        if not is_open: pg.click(f'#sheetbody details[data-t="{title}"] > summary'); pg.wait_for_timeout(300)
