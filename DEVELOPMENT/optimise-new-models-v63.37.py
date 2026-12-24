import bpy, sys, os, math
from mathutils import Vector
root='/workspace/scratch/5fdc17631559'
out=root+'/base/integration-0.8.0.2r/quest4-lab/assets/furnishings'
for src,n,lim,tex in [('Stone_fireplace','secret-fireplace',20000,1024),('Large_throne','grand-throne',18000,1024),('Smaller_throne','small-throne',6000,512),('Large_stone_statues','large-stone-statues',32000,768),('Dining_table','dining-table',18000,512)]:
 try:
  bpy.ops.wm.read_factory_settings(use_empty=True)
  bpy.ops.import_scene.gltf(filepath=root+'/upload/'+src+'.glb')
  meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
  print('MODEL',src,[(o.name,len(o.data.polygons),tuple(round(a,2) for a in o.dimensions)) for o in meshes],flush=True)
  total=sum(len(o.data.polygons) for o in meshes)
  if total>lim:
   for o in meshes:
    if len(o.data.polygons)<150:continue
    bpy.context.view_layer.objects.active=o
    m=o.modifiers.new('mobile geometry','DECIMATE');m.ratio=max(.10,lim/total);bpy.ops.object.modifier_apply(modifier=m.name)
  for im in bpy.data.images:
   w,h=im.size
   if max(w,h)>tex:
    im.scale(max(1,round(w*tex/max(w,h))),max(1,round(h*tex/max(w,h))))
   if im.source=='FILE' or im.packed_file:
    try: im.pack()
    except: pass
  bpy.ops.export_scene.gltf(filepath=out+'/'+n+'.glb',export_format='GLB',export_image_format='AUTO',export_animations=False,export_cameras=False,export_lights=False)
  print('DONE',n,os.path.getsize(out+'/'+n+'.glb'),flush=True)
 except Exception as e: print('ERROR',src,str(e),flush=True)
