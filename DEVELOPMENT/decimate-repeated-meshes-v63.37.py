import bpy, pathlib
r=pathlib.Path('/workspace/scratch/5fdc17631559/base/integration-0.8.0.2r/quest4-lab/assets/furnishings')
for name,target in [('medieval-barrel',2600),('medieval-goblet',1800),('candle-holder',2200),('iron-lantern',2300),('dining-table',5000),('hanging-cage',7500),('alchemist-workbench',9500),('lion-statue',8000)]:
 try:
  bpy.ops.wm.read_factory_settings(use_empty=True);p=r/(name+'.glb');bpy.ops.import_scene.gltf(filepath=str(p));obs=[x for x in bpy.context.scene.objects if x.type=='MESH']
  total=sum(len(x.data.polygons) for x in obs)
  for o in obs:
   if len(o.data.polygons)<80:continue
   bpy.context.view_layer.objects.active=o;m=o.modifiers.new('mobile mesh','DECIMATE');m.ratio=min(1,target/total);bpy.ops.object.modifier_apply(modifier=m.name)
  bpy.ops.export_scene.gltf(filepath=str(p),export_format='GLB',export_image_format='AUTO',export_animations=False,export_cameras=False,export_lights=False)
  print('DONE',name,p.stat().st_size,flush=True)
 except Exception as exc:print('FAILED',name,exc,flush=True)
