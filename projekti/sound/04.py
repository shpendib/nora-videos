import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=25.7;N=int(D*sr);rng=np.random.default_rng(3)
dry=np.zeros((N,2));wet=np.zeros((N,2))
T=lambda d:np.arange(int(d*sr))/sr
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
def put(t,x,g=1,pan=0,rv=.2):
    i=int(t*sr);x=x[:max(0,N-i)];s=np.stack([x*np.sqrt((1-pan)/2),x*np.sqrt((1+pan)/2)],1)*g
    dry[i:i+len(x)]+=s;wet[i:i+len(x)]+=s*rv
nz=lambda d:rng.standard_normal(int(d*sr))
hz=lambda m:440*2**((m-69)/12)
def box(m,d=1.6):t=T(d);f=hz(m);return(np.sin(2*np.pi*f*t)*np.exp(-t*3)+.35*np.sin(2*np.pi*f*3.01*t)*np.exp(-t*7)+.12*np.sin(2*np.pi*f*5.9*t)*np.exp(-t*14))*np.minimum(1,t/.002)
def pizz(m,d=.4):t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)/k**1.4*np.exp(-t*(9+3*k)) for k in range(1,7))
def pad(ms,d):
    t=T(d);e=np.minimum(1,t/.9)*np.minimum(1,(d-t)/.9);return sum(np.sin(2*np.pi*hz(m)*t+.5*np.sin(5*t))+.3*np.sin(4*np.pi*hz(m)*t) for m in ms)*e/len(ms)
def tick(f):t=T(.09);return bp(nz(.09),f,f*2.2)*np.exp(-t*90)*2+np.sin(2*np.pi*f*t)*np.exp(-t*70)*.6
def whoosh(d=.35):t=T(d);x=nz(d);return(bp(x,400,1500)*(1-t/d)+bp(x,1200,5000)*(t/d))*np.sin(np.pi*t/d)**2
def thud(f=80):t=T(.35);return np.sin(2*np.pi*(f*t+f*.08*(1-np.exp(-t*30))*3))*np.exp(-t*14)+.3*bp(nz(.35),150,900)*np.exp(-t*40)
def boing(a,b,d=.4):t=T(d);f=a+(b-a)*(t/d)+30*np.sin(2*np.pi*14*t)*np.exp(-t*5);return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*6)
def breath(d,a,b,up=True):t=T(d);e=np.sin(np.pi*(t/d)**(1.6 if up else .7))**1.5;return bp(nz(d),a,b)*e

def gasp(t,g=.4):put(t,breath(.32,900,3800),g,rv=.3)

# skenat: 0 tepsia, 3.2 gjurmet, 6.2 hija, 9.4 krahasimi, 12.2 shtepia, 14.9 zogu, 18.3 byreku i ri, 20.9 erresira
def sneak(a,b,root,seq,bl=.25,g=1):
    i=0
    while a+i*bl<b:
        t=a+i*bl
        if i%4==0:put(t,pizz(root,.5),.42*g)
        if i%4==2:put(t,pizz(root+7,.4),.26*g)
        m=seq[i%len(seq)]
        if m:put(t,pizz(m,.35),.22*g,.2)
        put(t,tick(3800 if i%2 else 2600),.05*g,-.3);i+=1
def munch(t,g=.5,pan=0):
    for k in range(5):put(t+k*.028+rng.random()*.01,bp(nz(.05),700+rng.random()*900,5200)*np.exp(-T(.05)*70),g*(1-.13*k),pan,.12)
    put(t,thud(140),g*.35,pan,.1)
def cuckoo(t,g=.3):
    for d,f in((0,784),(.42,622)):
        x=T(.36);put(t+d,(np.sin(2*np.pi*f*x)+.25*np.sin(4*np.pi*f*x)+.12*bp(nz(.36),500,1600))*np.minimum(1,x/.03)*np.minimum(1,(.36-x)/.12),g,0,.35)
def hic(t):
    x=T(.2);f=330+900*(x/.2)**2;put(t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*x/.2)**.6,.32);put(t+.2,thud(170),.35);put(t+.02,breath(.14,600,2400),.3)
Q=[69,None,68,None,69,None,72,71,None,None,68,None,64,None,68,None]
# 1 tepsia bosh
put(0,thud(70),.8);gasp(.02,.45)
for m in(57,60,63,66):put(.03,pizz(m,1.0),.24)
put(.04,box(81,1.2),.14)
sneak(.75,3.1,45,Q)
put(2.0,thud(420),.16);put(2.02,box(91,.7),.08)
# 2 gjurmet: nje note per cdo gjurme
for i in range(6):put(3.35+i*.3,thud(200+i*12),.4,-.6+i*.24);put(3.35+i*.3,pizz([57,60,62,63,64,66][i],.5),.3,-.6+i*.24)
put(3.25,whoosh(.3),.25);put(3.55,box(76,1),.13);put(3.67,box(81,1),.13);put(4.35,boing(420,300,.18),.12)
sneak(3.25,6.1,45,[None],.25,.6)
# 3 ti?!
for m in(45,52,57,60):put(6.42,pizz(m,.9),.3)
put(6.42,thud(75),.6);put(6.5,boing(700,1100,.2),.13,.5)
for i in range(8):put(7.4+i*.26,boing([520,430][i%2],[430,360][i%2],.15),.15,.5)
sneak(7.35,9.3,45,Q,.25,.8)
# 4 putra ne tavoline
put(9.65,whoosh(.35),.2,.3);put(10.0,thud(90),.8,.3,.35);put(10.02,pizz(45,.8),.4)
for i,m in enumerate((69,72,76,81)):put(10.4+i*.1,box(m,1.1),.15)
sneak(10.9,12.15,45,Q,.25,.8)
# 5 shtepia dridhet
sneak(12.25,13.3,41,[65,None,64,None],.25,.8)
x=T(1.55);put(13.3,bp(nz(1.55),60,240)*(.5+.5*np.sin(2*np.pi*18*x))*(x/1.55)**1.2,1.1)
for i in range(13):put(13.32+i*.12,tick(900 if i%2 else 1250),.22+.025*i)
# 6 zogu
put(14.9,thud(62),.9);put(14.9,boing(200,760,.45),.32);cuckoo(15.05)
gasp(15.1,.3)
for i in range(3):put(15.95+i*.2,pizz([53,57,60][i],.4),.22)
hic(16.62);put(17.0,box(88,.9),.13);put(17.15,box(84,.9),.11)
sneak(17.1,18.2,41,[65,None,69,None,67,None],.2,.8)
# 7 byreku i ri
put(18.35,whoosh(.3),.25);put(18.6,thud(110),.5)
for i,m in enumerate((60,64,67,72,76,79,84)):put(18.45+i*.09,box(m,1.3),.15,-.3+i*.1)
i=0
while 19.1+i*.18<20.8:
    m=[72,76,79,76,74,77,81,77,79][i%9];put(19.1+i*.18,pizz(m,.3),.24,.2)
    if i%2==0:put(19.1+i*.18,pizz([48,55][i//2%2],.4),.38)
    i+=1
# 8 drita fiket
put(20.9,tick(1300),1.0);put(20.92,thud(50),.6)
for h in(.55,.95,1.35,1.75):munch(20.9+h,.75,.1);munch(20.9+h+.17,.4,.1)
put(21.1,pad([45,46],4.4),.10,rv=.8)
for i,m in enumerate((69,70,75)):put(23.0+i*.17,box(m,1.8),.15,0,.7)
put(23.82,boing(240,420,.3),.15)
gasp(23.45,.35)
for m in(45,51,57,63):put(23.8,pizz(m,1.3),.26,0,.5)
put(23.8,thud(48),.7,0,.4)
munch(24.75,.5);munch(24.95,.35)
ir=np.stack([nz(1.4)*np.exp(-T(1.4)*4.2) for _ in range(2)],1);ir=np.stack([bp(ir[:,i],250,6000) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
mix=dry+.8*np.stack([fftconvolve(wet[:,i],ir[:,i])[:N] for i in(0,1)],1)
mix+=np.stack([bp(nz(D),120,600) for _ in(0,1)],1)*.004
mix/=np.abs(mix).max()/1.7;mix=np.tanh(mix)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
wavfile.write('raw.wav',sr,(mix*32767).astype(np.int16))
