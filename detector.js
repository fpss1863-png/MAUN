/* MAUN — كاشف COCO-SSD في خيط خلفي (Web Worker): الكشف الثقيل لا يوقف الصورة */
'use strict';
const TF_URL='https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js';
const COCO_URL='https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js';
let model=null,busy=false;
function fail(e){postMessage({type:'error',msg:String((e&&e.message)||e).slice(0,160)})}
try{importScripts(TF_URL,COCO_URL)}catch(e){fail(e)}
self.onmessage=async e=>{const m=e.data||{};
  if(m.type==='init'){
    try{if(typeof cocoSsd==='undefined')throw new Error('coco-ssd غير متاح');
      model=await cocoSsd.load({base:'lite_mobilenet_v2'});postMessage({type:'ready'})}
    catch(err){fail(err)}
    return}
  if(m.type==='frame'){
    const bm=m.bitmap;
    if(!model||busy){if(bm&&bm.close)bm.close();return}
    busy=true;
    try{const r=await model.detect(bm,12,.45);
      postMessage({type:'dets',dets:r.map(x=>({class:x.class,score:x.score,bbox:x.bbox}))})}
    catch(err){fail(err)}
    finally{busy=false;if(bm&&bm.close)bm.close()}}};
