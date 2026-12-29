import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=22.8;N=int(D*sr);rng=np.random.default_rng(3)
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

# skenat: 0 cila eshte, 2.8 prova 1, 6.3 prova 2, 9.5 prova 3, 13.5 bisht, 16.5 puf, 19.0 dy hije
def sneak(a,b,root,seq,bl=.25,g=1):
    i=0
    while a+i*bl<b:
        t=a+i*bl
        if i%4==0:put(t,pizz(root,.5),.42*g)
        if i%4==2:put(t,pizz(root+7,.4),.26*g)
        m=seq[i%len(seq)]
        if m:put(t,pizz(m,.35),.22*g,.2)
        put(t,tick(3800 if i%2 else 2600),.05*g,-.3);i+=1

def slide(a,b,d):t=T(d);f=a*(b/a)**(t/d);return np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*7*t)))/sr)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)
def meow(t,g=.22):
    x=T(.5);f=520+330*np.sin(np.pi*(x/.5)**.6);y=sum(np.sin(2*np.pi*k*np.cumsum(f)/sr)/k for k in(1,2,3,4,5));put(t,bp(y,500,2600)*np.sin(np.pi*x/.5)**.7,g,.3,.3)
def knock(t,g=.9):put(t,thud(210),g,0,.6);put(t,bp(nz(.06),500,2200)*np.exp(-T(.06)*70),g*.6,0,.6)
Q=[69,None,72,None,68,None,71,None]
# 1 cila eshte e verteta: dy zera "bla-bla" qe grinden
put(0,thud(70),.8);gasp(.02,.35);put(.02,boing(300,760,.4),.24)
for m in(57,60,63,66):put(.03,pizz(m,1.0),.22)
put(.05,box(84,1.2),.12)
def bla(t,f0,pan,n=4):
    for i in range(n):
        d=.13;x=T(d);f=f0*(1+.16*np.sin(i*2.1))*(1+.12*np.sin(np.pi*x/d));y=sum(np.sin(2*np.pi*k*np.cumsum(f)/sr)/k for k in range(1,7));put(t+i*.15,bp(y,500,2300)*np.sin(np.pi*x/d)**.6,.15,pan,.2)
bla(.08,330,-.5);bla(.76,345,.5);bla(1.46,350,-.5);bla(2.16,365,.5)
sneak(.75,2.75,45,Q,.25,.7)
# 2 prova 1
put(2.8,whoosh(.25),.3);put(2.85,box(72,1.0),.16);put(2.97,box(79,1.2),.16)
sneak(3.05,5.6,45,Q,.25,.8)
for t0,m in((3.3,76),(4.0,79),(4.75,84)):put(t0,slide(400,700,.16),.10);put(t0+.17,slide(500,880,.16),.10,-.5);put(t0+.17,slide(500,880,.16),.10,.5);put(t0+.2,box(m,1.0),.14)
put(5.0,pizz(64,.5),.3);put(5.15,pizz(64,.5),.3)
put(5.65,slide(420,190,.5),.12)
# 3 prova 2: ku-ku
put(6.3,whoosh(.25),.3);put(6.35,box(72,1.0),.16);put(6.47,box(79,1.2),.16)
for i in range(4):put(6.6+i*.16,tick(3000 if i%2 else 2200),.18)
put(7.13,whoosh(.2),.5);put(7.25,thud(80),.9);put(7.25,boing(220,620,.6),.34)
def kuku(t,g=.3):
    for dt,f in((0,784),(.27,622)):
        x=T(.24);put(t+dt,(np.sin(2*np.pi*f*x)+.2*np.sin(4*np.pi*f*x)+.05*bp(nz(.24),600,2500))*np.sin(np.pi*x/.24)**.5,g,0,.4)
kuku(7.3);kuku(7.95,.22);gasp(7.27,.5);bla(7.32,560,-.5,1);bla(7.32,575,.5,1);meow(7.34,.12)
put(8.6,pizz(64,.5),.3);put(8.75,pizz(64,.5),.3);put(8.85,whoosh(.3),.3);put(8.95,slide(420,190,.4),.10)
# 4 prova 3: peshku
put(9.5,whoosh(.25),.3);put(9.55,box(72,1.0),.16);put(9.67,box(79,1.2),.16)
put(10.0,slide(300,900,.3),.16);put(10.3,box(88,1.4),.16)
for i in range(7):put(10.35+i*.13,thud(260+40*(i%2)),.14)
put(10.85,boing(300,140,.4),.24,-.5);bla(10.88,250,-.5,2)
x=T(.95);y=sum(np.sin(2*np.pi*k*np.cumsum(300+70*np.sin(np.pi*x/.95))/sr)/k**1.3 for k in range(1,6));put(11.4,bp(y,180,1100)*np.sin(np.pi*x/.95)**.6,.26,.5)
sneak(11.4,13.3,41,[69,None,70,None],.25,.9)
put(12.0,pad([45,51,57],1.7),.1,rv=.8);put(12.0,slide(300,620,.5),.07,.3)
# 5 bisht
for i in range(8):
    if i!=5:put(13.55+i*.13,bp(nz(.05),700,3200)*np.exp(-T(.05)*60),.4,.1)
put(13.85,slide(260,980,.42),.18,.3)
for m in(57,60,63,66):put(14.27,pizz(m,1.1),.26,0,.4)
put(14.27,box(87,1.5),.16);gasp(14.75,.4)
for i in range(4):put(14.8+i*.25,tick(2600 if i%2 else 1900),.24,.4,.4)
put(15.4,box(76,1.2),.15);put(15.52,box(88,1.4),.15)
# 6 puf
for i in range(8):put(16.5+i*.06,pizz(60+i,.2),.16,.4)
put(17.0,thud(60),1.1,0,.4);put(17.0,breath(.7,300,3500,False),.6,.3);put(16.98,whoosh(.3),.4,.3)
for i,m in enumerate((72,76,79,84,88)):put(17.08+i*.06,box(m,1.4),.14,.3,.5)
gasp(17.05,.4);put(17.42,thud(140),.5,.5);meow(17.75,.22)
put(18.2,pizz(69,.5),.26);put(18.45,pizz(68,.5),.26)
# 7 dy hije
put(19.0,thud(52),.9,0,.4)
for m in(45,51,57,63):put(19.02,pizz(m,1.3),.26,0,.5)
def mj(t,k,pan,g=.17):
    x=T(.34);f=k*(500+300*np.sin(np.pi*(x/.34)**.6));y=sum(np.sin(2*np.pi*n*np.cumsum(f)/sr)/n for n in(1,2,3,4,5));put(t,bp(y,500,2800)*np.sin(np.pi*x/.34)**.7,g,pan,.25)
mj(19.12,1.0,.6);mj(19.78,1.03,-.6);mj(20.48,1.06,.6);mj(21.18,1.1,-.6)
sneak(19.75,21.85,45,Q,.25,.8)
gasp(21.9,.4);put(21.9,pad([45,46],.9),.1,rv=.7);put(21.92,box(93,1.0),.2,.5,.5)
put(22.4,boing(260,820,.4),.22);put(22.42,thud(70),.4)
ir=np.stack([nz(1.4)*np.exp(-T(1.4)*4.2) for _ in range(2)],1);ir=np.stack([bp(ir[:,i],250,6000) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
mix=dry+.8*np.stack([fftconvolve(wet[:,i],ir[:,i])[:N] for i in(0,1)],1)
mix+=np.stack([bp(nz(D),120,600) for _ in(0,1)],1)*.004
mix/=np.abs(mix).max()/1.7;mix=np.tanh(mix)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
wavfile.write('raw.wav',sr,(mix*32767).astype(np.int16))
