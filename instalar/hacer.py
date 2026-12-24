import json,pathlib
from PIL import Image,ImageDraw,ImageFont
D=pathlib.Path(__file__).parent
N=1024
im=Image.new("RGB",(N,N)); d=ImageDraw.Draw(im)
for r in range(760,0,-4):
    t=r/760; d.ellipse([N/2-r,N*.42-r,N/2+r,N*.42+r],fill=tuple(int(a+(b-a)*t) for a,b in zip((82,52,150),(19,14,41))))
d.ellipse([152,152,872,872],outline=(216,180,106),width=16); d.ellipse([188,188,836,836],outline=(243,223,168),width=4)
f=ImageFont.truetype("/System/Library/Fonts/Supplemental/Georgia Bold.ttf",400)
d.text((N/2,N/2+8),"M",font=f,fill=(243,223,168),anchor="mm")
for s in (512,192,180): im.resize((s,s),Image.LANCZOS).save(D/f"icono-{s}.png")
for l,(c,n,corto) in {"es":("aula","Método Holístico Integral","Mi Escuela"),"ru":("kabinet","Интегральный холистический метод","Моя школа"),
    "en":("portal","Integral Holistic Method","My School"),"he":("kita","השיטה ההוליסטית","בית הספר")}.items():
    (D/f"{l}.webmanifest").write_text(json.dumps({"name":n,"short_name":corto,"id":f"../{c}/","start_url":f"../{c}/","scope":f"../{c}/",
      "display":"standalone","background_color":"#130e29","theme_color":"#130e29","lang":l,
      "icons":[{"src":f"icono-{s}.png","sizes":f"{s}x{s}","type":"image/png","purpose":p} for s in (192,512) for p in ("any","maskable")]},ensure_ascii=False,indent=1))
