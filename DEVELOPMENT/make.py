from content import pages
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.pagesizes import landscape, A5
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from xml.sax.saxutils import escape
from PIL import Image
import json, html
ROOT=Path('patch42/integration-0.8.0.2r')
ART=ROOT/'player-guide-art'
OUT=Path('/mnt/data/Echoes_of_the_Deep_Official_Player_Handbook_A5.pdf')
W,H=landscape(A5)
for n,p in [('Head','cormorant-garamond/CormorantGaramond_700Bold.ttf'),('Text','lora/Lora_400Regular.ttf'),('Bold','lora/Lora_700Bold.ttf'),('Italic','lora/Lora_400Regular_Italic.ttf')]:
 pdfmetrics.registerFont(TTFont(n,'/usr/share/fonts/truetype/artifacts/'+p))
c=canvas.Canvas(str(OUT),pagesize=(W,H),pageCompression=1)
c.setTitle('Echoes of the Deep — The Hollow Crown | Official Player Handbook')
c.setAuthor('Echoes of the Deep')
gold='#b68d4d'; bright='#f2dca5'; ink='#28201c'; cream='#f4ead3'; muted='#6c4b34'; dark='#211b25'; line='#d2b484'
def fill(col): c.setFillColor(HexColor(col))
def stroke(col): c.setStrokeColor(HexColor(col))
def rect(x,y,w,h,col): fill(col); c.rect(x,y,w,h,fill=1,stroke=0)
def txt(x,y,s,font,size,col,center=False):
 fill(col);c.setFont(font,size);(c.drawCentredString if center else c.drawString)(x,y,s)
def para(s,x,top,width,size=11.1,leading=15,font='Text',col=ink,maxh=None):
 st=ParagraphStyle('p',fontName=font,fontSize=size,leading=leading,textColor=HexColor(col),spaceAfter=0)
 p=Paragraph(escape(s),st);_,hh=p.wrap(width,1000)
 if maxh and hh>maxh: raise ValueError(f'overflow {s[:60]} {hh}>{maxh}')
 p.drawOn(c,x,top-hh); return hh
def img(path,x,y,w,h):
 path=ART/path
 im=Image.open(path); a,b=im.size; sc=max(w/a,h/b)
 c.saveState();p=c.beginPath();p.rect(x,y,w,h);c.clipPath(p,stroke=0,fill=0);c.drawImage(str(path),x+(w-a*sc)/2,y+(h-b*sc)/2,a*sc,b*sc,mask='auto');c.restoreState()
def border(x,y,w,h,color=gold):
 stroke(color); c.setLineWidth(0.7); c.rect(x,y,w,h,fill=0,stroke=1)
 for a,b,dx,dy in [(x,y,1,1),(x+w,y,-1,1),(x,y+h,1,-1),(x+w,y+h,-1,-1)]:
  c.setLineWidth(1.8);c.line(a,b,a+dx*12,b);c.line(a,b,a,b+dy*12)
def diamond(x,y,size=3,col=gold):
 fill(col); p=c.beginPath(); p.moveTo(x,y+size);p.lineTo(x+size,y);p.lineTo(x,y-size);p.lineTo(x-size,y);p.close();c.drawPath(p,fill=1,stroke=0)
def base(p,n):
 rect(0,0,W,H,cream);rect(0,H-96,W,96,dark);rect(0,0,W,26,dark)
 border(11,10,W-22,H-20,gold)
 txt(25,H-29,p['sub'].upper(),'Bold',9,bright)
 txt(25,H-65,p['title'],'Head',34,'#fff0d0')
 stroke(gold);c.setLineWidth(0.7);c.line(25,H-78,W-25,H-78);diamond(W-30,H-29,4,bright)
 txt(25,13,'ECHOES OF THE DEEP  ·  THE HOLLOW CROWN','Bold',7,bright)
 txt(W-61,13,f'{n:02d} / {len(pages)}','Bold',7,bright)
 if n>2:
  c.linkRect('', 'contents',(23,4,300,22),relative=0,thickness=0)
def note(s):
 rect(24,37,W-48,43,'#e4d3ae');border(24,37,W-48,43,line)
 diamond(37,58,4,muted);para(s,47,69,W-87,10.5,13,'Italic',ink,maxh=30)
for n,p in enumerate(pages,1):
 c.bookmarkPage(p['id']);c.addOutlineEntry(p['title'],p['id'],0)
 if p['id'] in ('cover','back'):
  img(p['art'],0,0,W,H);c.saveState();c.setFillAlpha(.77);rect(0,0,W,151 if n==1 else 122,'#17121a');c.restoreState()
  border(13,13,W-26,H-26,bright);diamond(W/2,H-20,5,bright)
  if n==1:
   txt(W/2,121,p['kicker'],'Bold',10,bright,True);txt(W/2,77,p['title'],'Head',47,'#fff0d5',True)
   txt(W/2,51,p['sub'],'Head',25,bright,True);txt(W/2,27,p['intro'],'Italic',11,'#fff4de',True)
  else:
   txt(W/2,78,p['title'],'Head',40,'#fff0d5',True);txt(W/2,47,p['intro'],'Italic',15,bright,True);txt(W/2,24,p['sub'],'Bold',8,bright,True)
 elif p['id']=='contents':
  base(p,n);para(p['intro'],25,H-108,W-50,11,14,maxh=31)
  items=pages[2:19];cw=(W-60)/2
  for i,q in enumerate(items):
   col=i//9; row=i%9;x=25+col*(cw+10);y=H-157-row*25
   diamond(x+3,y+3,2.4,muted);txt(x+13,y,q['title'],'Head',17,ink);txt(x+cw-19,y,str(i+3).zfill(2),'Bold',10,muted)
   stroke(line);c.setLineWidth(.4);c.line(x,y-6,x+cw,y-6);c.linkRect('',q['id'],(x,y-6,x+cw,y+17),relative=0,thickness=0)
 elif 'heroes' in p:
  base(p,n);para(p['intro'],25,H-108,W-50,11,14,maxh=29)
  for i,(im,name,role,desc,ability) in enumerate(p['heroes']):
   y=H-229-i*105
   img(im,25,y,112,104);border(25,y,112,104)
   txt(150,y+81,name,'Head',26,ink);txt(150,y+63,role,'Bold',10,muted)
   hh=para(desc,150,y+51,W-176,10.5,13,maxh=39)
   para(ability,150,y+51-hh-4,W-176,9.8,12,'Italic',muted,maxh=36)
  if p.get('note'): note(p['note'])
 elif 'enemy' in p:
  base(p,n);para(p['intro'],25,H-108,W-50,10.6,13.4,maxh=27)
  offset=0 if p['id']=='enemies1' else 6
  cw=(W-50-14)/3
  for i,(name,desc) in enumerate(p['enemy']):
   col=i%3; row=i//3;x=25+col*(cw+7);y=H-229-row*105
   img('enemy'+str(i+offset)+'.jpg',x,y,74,98);border(x,y,74,98)
   para(name,x+80,y+95,cw-82,14,14,'Head',ink,maxh=28)
   para(desc,x+80,y+64,cw-82,9.3,12,'Text',ink,maxh=62)
  note(p['note'])
 else:
  base(p,n);para(p['intro'],25,H-108,W-50,11,14,maxh=31)
  sections=p['sections']
  if p.get('art'):
   img(p['art'],25,86,174,197);border(25,86,174,197)
   x=211;top=H-140
   for heading,body in sections:
    txt(x,top-15,heading,'Head',18,ink);hh=para(body,x,top-21,W-x-25,10.1,13,maxh=55);top-=hh+30
  else:
   cw=(W-61)/2; ch=96
   for i,(heading,body) in enumerate(sections):
    col=i%2;row=i//2;x=25+col*(cw+11);top=H-143-row*ch
    stroke(line);c.setLineWidth(.6);c.line(x,top+1,x+cw,top+1);diamond(x+4,top-15,3,muted)
    txt(x+13,top-19,heading,'Head',19,ink)
    para(body,x,top-27,cw-2,10.7,14,maxh=73)
  if p.get('note'): note(p['note'])
 c.showPage()
c.save()
print('PDF',OUT,OUT.stat().st_size)
# Machine-readable manuscript for searchable accessible in-game page.
(ROOT/'player-guide-content.json').write_text(json.dumps(pages,ensure_ascii=False,indent=2),encoding='utf8')
