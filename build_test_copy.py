"""نسخة اختبار مطابقة للمنتج، مع استبدال روابط CDN بملفات محلية مزيفة (لا إنترنت في بيئة الاختبار)."""
import shutil, os, re, sys
sys.path.insert(0,'/home/claude/tests')
from stubs import TF_STUB, COCO_STUB, ORT_STUB, TESS_STUB
SRC='/home/claude/maun'; DST='/home/claude/maun_test'
if os.path.exists(DST): shutil.rmtree(DST)
shutil.copytree(SRC, DST); os.makedirs(DST+'/__stubs')
for n,b in (('tf',TF_STUB),('coco',COCO_STUB),('ort',ORT_STUB),('tesseract',TESS_STUB)): open(f'{DST}/__stubs/{n}.js','w').write(b)
rules=[(r"'https://cdn\.jsdelivr\.net/npm/@tensorflow/tfjs@4\.22\.0/dist/tf\.min\.js'","'/__stubs/tf.js'"),
 (r"'https://cdn\.jsdelivr\.net/npm/@tensorflow-models/coco-ssd@2\.2\.3/dist/coco-ssd\.min\.js'","'/__stubs/coco.js'"),
 (r"'https://cdn\.jsdelivr\.net/npm/tesseract\.js@5\.1\.1/dist/tesseract\.min\.js'","'/__stubs/tesseract.js'"),
 (r"const ORT_BASE='https://cdn\.jsdelivr\.net/npm/onnxruntime-web@1\.18\.0/dist/';","const ORT_BASE='/__stubs/';"),
 (r"const TF_URL='https://cdn\.jsdelivr\.net/npm/@tensorflow/tfjs@4\.22\.0/dist/tf\.min\.js';","const TF_URL='/__stubs/tf.js';"),
 (r"const COCO_URL='https://cdn\.jsdelivr\.net/npm/@tensorflow-models/coco-ssd@2\.2\.3/dist/coco-ssd\.min\.js';","const COCO_URL='/__stubs/coco.js';")]
for f in ['engine.js','ui.js','detector.js']:
    p=f'{DST}/{f}'; s=open(p,encoding='utf-8').read()
    for a,b in rules: s=re.sub(a,b,s)
    open(p,'w',encoding='utf-8').write(s)
shutil.copy('/home/claude/tests/clean_road.png', DST+'/__stubs/road.jpg')
print("test copy built")
