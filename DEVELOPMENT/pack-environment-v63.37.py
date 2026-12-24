from pathlib import Path
from PIL import Image
import json,struct,io
root=Path('/workspace/scratch/5fdc17631559')
out=root/'base/integration-0.8.0.2r/quest4-lab/assets/furnishings'
def read(p):
 b=p.read_bytes(); l=struct.unpack_from('<I',b,12)[0];return json.loads(b[20:20+l]),b[28+l:]
def write(p,j,b):
 s=json.dumps(j,separators=(',',':')).encode();s+=b' '*(-len(s)%4);b+=b'\0'*(-len(b)%4);p.write_bytes(struct.pack('<4sII',b'glTF',2,12+8+len(s)+8+len(b))+struct.pack('<I4s',len(s),b'JSON')+s+struct.pack('<I4s',len(b),b'BIN\0')+b)
def shrink(src,dst,maxsize=768,roots=None):
 j,b=read(src)
 if roots is not None:j['scenes'][j.get('scene',0)]['nodes']=roots
 ims={i['bufferView']:i for i in j.get('images',[]) if 'bufferView' in i}
 result=bytearray()
 for k,v in enumerate(j['bufferViews']):
  part=b[v.get('byteOffset',0):v.get('byteOffset',0)+v['byteLength']]
  if k in ims:
   im=Image.open(io.BytesIO(part));im.thumbnail((maxsize,maxsize),Image.Resampling.LANCZOS)
   hasalpha='A' in im.getbands() and im.getchannel('A').getextrema()[0]<255
   buf=io.BytesIO()
   if hasalpha:im.save(buf,'PNG',optimize=True);ims[k]['mimeType']='image/png'
   else:im.convert('RGB').save(buf,'JPEG',quality=88,subsampling=0,optimize=True);ims[k]['mimeType']='image/jpeg'
   part=buf.getvalue()
  v['byteOffset']=len(result);v['byteLength']=len(part);result.extend(part);result.extend(b'\0'*(-len(result)%4))
 j['buffers'][0]['byteLength']=len(result);write(dst,j,bytes(result));print(dst.name,src.stat().st_size,dst.stat().st_size,flush=True)
# Use original materials/mesh normals for throne, reduce only texture size. Use decimated fireplace.
shrink(out/'secret-fireplace.glb',out/'secret-fireplace.glb',768)
shrink(root/'upload/Large_throne.glb',out/'grand-throne.glb',768)
# Separate the three actual statues from the giant shared podium and vegetation.
for n,r in enumerate([11,13,15],1):shrink(out/'large-stone-statues.glb',out/f'large-statue-{n}.glb',512,[r])
(out/'large-stone-statues.glb').unlink()
for src,dst in [('lion_statue_-_optimized','lion-statue'),('rusty_hanging_cage','hanging-cage'),('alchemist-workbench','alchemist-workbench'),('cracked-mirror','cracked-mirror'),('dungeon-pillar-broken','broken-pillar'),('medieval-candle-holder','candle-holder'),('padlocked-chest','padlocked-chest'),('medieval-tavern-table','dining-table')]:
 shrink(root/'assets/newbatch/raw'/f'{src}.glb',out/f'{dst}.glb',512)
for n in ['iron-knocker','tall-fireplace','church-pew']:
 (out/(n+'.glb')).write_bytes((root/'assets/newbatch/extracted/models'/(n+'.glb')).read_bytes())
