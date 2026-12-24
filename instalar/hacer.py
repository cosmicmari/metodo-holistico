import json,pathlib
from PIL import Image
D=pathlib.Path(__file__).parent
E=Image.open(pathlib.Path.home()/"Desktop/logo-escuela/logo-escudo-transparente.png").convert("RGBA").crop((138,46,942,1094))
def icono(s,alto,nombre):
    N=2048; im=Image.new("RGB",(N,N),(243,238,228)); h=int(N*alto); e=E.resize((E.width*h//E.height,h),Image.LANCZOS)
    im.paste(e,((N-e.width)//2,(N-h)//2),e); im.resize((s,s),Image.LANCZOS).save(D/nombre)
for s in (512,192,180): icono(s,.88,f"icono-{s}.png")
for s in (512,192): icono(s,.70,f"recorte-{s}.png")   # Android recorta en circulo
for l,(c,n,corto) in {"es":("aula","Método Holístico Integral","Mi Escuela"),"ru":("kabinet","Интегральный холистический метод","Моя школа"),
    "en":("portal","Integral Holistic Method","My School"),"he":("kita","השיטה ההוליסטית","בית הספר")}.items():
    (D/f"{l}.webmanifest").write_text(json.dumps({"name":n,"short_name":corto,"id":f"../{c}/","start_url":f"../{c}/","scope":f"../{c}/",
      "display":"standalone","background_color":"#130e29","theme_color":"#130e29","lang":l,
      "icons":[{"src":f"{f}-{s}.png","sizes":f"{s}x{s}","type":"image/png","purpose":p} for s in (192,512) for p,f in (("any","icono"),("maskable","recorte"))]},ensure_ascii=False,indent=1))
