# Swing-top (8 oz) product images: the owner's empty swing-top photo, filled with each sauce's
# color and wrapped in its real label. Rendered at 2x for sharpness. Writes art/bottles/<slug>-8oz.png;
# then run `npm run images`. Run from the repo root:
#   docker run --rm -v "$PWD":/w python:3.12-slim sh -c \
#     'pip -q install pillow numpy scipy && python -I /w/scripts/py/swing_top_bottles.py'
# The photo has a transparent background with black under it, so never flatten it to RGB.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
K=2
src=Image.open('/w/art/bottles/swing-top-empty.png').convert('RGBA')
# resize with premultiplied alpha so the hidden black background can't bleed into the edges
src=src.convert('RGBa').resize((src.width*K,src.height*K),Image.LANCZOS).convert('RGBA')
o=np.asarray(src).astype(float)/255
rgb,al=o[...,:3],o[...,3]
H,W=al.shape
yy,xx=np.mgrid[0:H,0:W].astype(float)
S=nd.binary_fill_holes(al>0.3); S=nd.binary_opening(S,iterations=K)
FILL=212*K
region=nd.binary_erosion(S&(yy>=FILL),iterations=K)
reg=nd.gaussian_filter(region.astype(float),0.8*K)
dist=nd.distance_transform_edt(S)
lum=rgb.mean(2)
wall=np.clip((4*K-dist)/(3*K),0,1)
wall=np.maximum(wall,np.clip((0.62-lum)/0.25,0,1))
wall=np.maximum(wall,np.clip((lum-0.93)/0.05,0,1)*0.5)
Lx=np.zeros(H); Rx=np.ones(H)
for y in np.where(region.any(1))[0]:
    r=np.nonzero(region[y])[0]; Lx[y],Rx[y]=r.min(),r.max()
def hexc(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)])/255
SAUCES={'tube-man':'#d7261e','vole':'#d9381e','toad':'#6a8f2a'}
ys,xs=np.nonzero(al>0.02); box=(xs.min()-2,ys.min()-2,xs.max()+3,ys.max()+3)
for slug,col in SAUCES.items():
    c=hexc(col)
    t=np.clip((xx-Lx[:,None])/np.maximum(Rx-Lx,1)[:,None],0,1)
    shade=0.68+0.38*np.sin(np.pi*t)**0.7
    liq=np.clip(c[None,None,:]*1.05*shade[...,None],0,1)
    ga=al*(1-reg*(1-wall))
    a_out=ga+reg*(1-ga)
    rgb_out=(rgb*ga[...,None]+liq*reg[...,None]*(1-ga[...,None]))/np.maximum(a_out,1e-6)[...,None]
    # wrap-around label
    full=Image.open(f'/w/public/sauce-assets/labels/{slug}.webp').convert('RGB')
    y0,lh=318*K,166*K
    bx0=int(min(Lx[y] for y in range(y0,y0+lh))); bx1=int(max(Rx[y] for y in range(y0,y0+lh)))+1
    bw=bx1-bx0
    labh=np.asarray(full.resize((full.width,lh),Image.LANCZOS)).astype(float)/255
    SS=6
    u=(np.arange(bw*SS)+0.5)/(bw*SS)
    th_ss=np.arcsin(np.clip((2*u-1)*0.985,-1,1))
    xi=np.clip((0.5+th_ss/np.pi*0.80)*full.width,0,full.width-1)
    x0i=np.floor(xi).astype(int); x1i=np.minimum(x0i+1,full.width-1); f=(xi-x0i)[None,:,None]
    band=(labh[:,x0i]*(1-f)+labh[:,x1i]*f).reshape(lh,bw,SS,3).mean(2)
    th=th_ss.reshape(bw,SS).mean(1)
    lab=band*(0.55+0.45*np.cos(th)**0.6)[None,:,None]
    lm=np.clip(dist[y0:y0+lh,bx0:bx1]-0.5*K,0,1)
    rgb_out[y0:y0+lh,bx0:bx1]=lab*lm[...,None]+rgb_out[y0:y0+lh,bx0:bx1]*(1-lm[...,None])
    a_out[y0:y0+lh,bx0:bx1]=np.maximum(a_out[y0:y0+lh,bx0:bx1],lm)
    im=Image.fromarray((np.dstack([np.clip(rgb_out,0,1),a_out])*255+0.5).astype('uint8'),'RGBA').crop(box)
    im.save(f'/w/art/bottles/{slug}-8oz.png')
    print(slug,im.size)
