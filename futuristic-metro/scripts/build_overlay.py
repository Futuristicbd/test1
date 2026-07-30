#!/usr/bin/env python3
"""Rebuild the Futuristic BD branding overlay + train-nose decal (720x1280)."""
from PIL import Image, ImageDraw, ImageFont
import numpy as np, os
HERE=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A=os.path.join(HERE,'assets')
SANSB="/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
DEJB="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
SERIF="/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf"
CREAM=(239,233,224); WHITE=(255,255,255); CYAN=(63,205,232); NAVY=(22,74,107)
W,H=720,1280
def spaced(d,xy,t,f,fill,ls=0,anchor="la"):
    x,y=xy; ws=[d.textlength(c,font=f) for c in t]; tot=sum(ws)+ls*(len(t)-1)
    if anchor[0]=="r":x-=tot
    if anchor[0]=="m":x-=tot/2
    for c,w in zip(t,ws): d.text((x,y),c,font=f,fill=fill,anchor="l"+anchor[1]); x+=w+ls
# ---- persistent overlay ----
ov=Image.new('RGBA',(W,H),(0,0,0,0)); arr=np.zeros((H,W,4),'f4')
for y in range(0,320): arr[y,:,3]=252 if y<205 else 252*max(0,(1-(y-205)/115))
for y in range(690,H):
    g=250*((y-690)/(H-690))**0.9; g=252 if y>=872 else g
    arr[y,:,3]=max(g,arr[y,0,3])
ov.alpha_composite(Image.fromarray(arr.astype('uint8'),'RGBA'))
d=ImageDraw.Draw(ov)
lock=Image.open(os.path.join(A,'logo_full_cream.png')); ov.alpha_composite(lock.resize((int(lock.width*.42),int(lock.height*.42))),(34,44))
flg=Image.open(os.path.join(A,'logo_flame_cream.png')); fh=44; fw=int(flg.width*fh/flg.height)
ov.alpha_composite(flg.resize((fw,fh)),(W-38-fw,44))
spaced(d,(W-38-fw-8,48),"FUTURISTIC",ImageFont.truetype(SANSB,19),CREAM,1,"ra")
spaced(d,(W-38-fw-8,70),"BD",ImageFont.truetype(SANSB,19),CYAN,1,"ra")
spaced(d,(44,928),"THE FUTURE OF TRANSIT",ImageFont.truetype(SANSB,21),CYAN,4)
big=ImageFont.truetype(DEJB,88); d.text((42,958),"FUTURISTIC",font=big,fill=CYAN); d.text((42,1048),"BD.",font=big,fill=WHITE)
d.text((44,1154),"Kochi Metro, reimagined by Futuristic BD",font=ImageFont.truetype(SANSB,25),fill=CREAM)
spaced(d,(W-38,1214),"@futuristicbd",ImageFont.truetype(SANSB,22),(215,215,215),1,"ra")
ov.save(os.path.join(A,'overlay_frame.png'))
# ---- nose decal ----
fl=Image.open(os.path.join(A,'logo_flame_cream.png')).resize((int(flg.width*66/flg.height),66))
badge=Image.new('RGBA',(200,100),(0,0,0,0)); badge.alpha_composite(fl,((200-fl.width)//2,0))
bd=ImageDraw.Draw(badge); spaced(bd,(100,72),"FUTURISTIC BD",ImageFont.truetype(SANSB,20),CREAM,1,"ma")
badge.save(os.path.join(A,'nose_badge.png'))
print("overlay + nose badge rebuilt")
