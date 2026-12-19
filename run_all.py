import subprocess, sys, time, re, glob, os
SUITES=sys.argv[1:] or ["t_lanes.py","t_logic.py","t_detect.py","t_cloud.py","t_ui.py","t_gate.py","t_look.py"]
subprocess.run([sys.executable,"/home/claude/tests/build_test_copy.py"],check=True,capture_output=True)
import urllib.request
def server_up():
    try: urllib.request.urlopen("http://localhost:8079/index.html",timeout=2); return True
    except Exception: return False
if not server_up():
    subprocess.Popen(["python3","-m","http.server","8079","--directory","/home/claude/maun_test"],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL,start_new_session=True)
    for _ in range(20):
        time.sleep(.3)
        if server_up(): break
grand=[0,0]
for s in SUITES:
    t=time.time(); r=subprocess.run([sys.executable,"/home/claude/tests/"+s],capture_output=True,text=True,timeout=900)
    out=(r.stdout+r.stderr).splitlines(); fails=[l for l in out if l.startswith("FAIL") or "Traceback" in l]
    tot=[l for l in out if l.startswith("TOTAL")]
    print(f"{s:14s} {tot[-1] if tot else 'NO TOTAL'}   ({time.time()-t:.0f}s)")
    for f in fails[:8]: print("   ",f[:220])
    if tot:
        m=re.search(r"TOTAL\s+(\d+)\s*/\s*(\d+)",tot[-1]); grand[0]+=int(m.group(1)); grand[1]+=int(m.group(2))
print("GRAND TOTAL",grand[0],"/",grand[1])
