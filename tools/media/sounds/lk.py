from kd import *
from PIL import Image,ImageDraw
def spec(a,h=120,n=512):
    a=np.pad(a,(0,n));f=np.stack([a[i:i+n]*np.hanning(n) for i in range(0,len(a)-n,h)]);S=20*np.log10(abs(np.fft.rfft(f))[:,:170]+1e-3);return np.clip((S+30)*4,0,255).astype("uint8").T[::-1]
def draw(rows,f):
    W=max(r[1].shape[1] for r in rows);H=180;im=Image.new("L",(W+10,len(rows)*H));d=ImageDraw.Draw(im)
    for k,(lab,S,marks) in enumerate(rows):
        im.paste(Image.fromarray(S),(0,k*H));d.text((2,k*H),lab,fill=255)
        for c,x in marks:d.line((x,k*H,x,k*H+170),fill=255);d.text((x+2,k*H+12),c,fill=255)
    im.save(f)
if __name__=="__main__":
    rows=[]
    for p,h in(("mˈæn.",{0:22,2:24,3:24}),("ʃˈɪp.",{0:20,2:20}),("kˈæt.",{2:24}),("ɹˈʌn.",{0:20,2:24,3:20})):
        a,e,d,u=say(p,h);rows.append((p,spec(a),[(c,x//120) for c,(x,y) in zip(p,e)]))
    draw(rows,"/tmp/sp.png")
