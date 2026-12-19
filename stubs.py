TF_STUB="self.tf=self.tf||{};"
COCO_STUB="""self.cocoSsd={load:async function(){return{detect:async function(img){
  return [{class:'car',score:.9,bbox:[200,150,60,50]},{class:'person',score:.8,bbox:[10,10,20,40]}]}}}};"""
ORT_STUB="self.ort=self.ort||{env:{wasm:{}}};"
TESS_STUB="""self.Tesseract={createWorker:async function(){return{setParameters:async function(){},
  recognize:async function(){return{data:{text:'120'}}}}}};"""
