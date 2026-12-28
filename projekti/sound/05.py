import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=23.2;N=int(D*sr);rng=np.random.default_rng(3)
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

# skenat: 0 tavani, 2.8 bie lart, 6.5 apo je ti, 10.0 ora permbys, 13.3 bien poshte, 16.9 uf, 19.4 kush mbeti lart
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
# 1 tavani
put(0,thud(70),.8);gasp(.02,.45);put(.02,boing(260,820,.45),.26)
for m in(57,60,63,66):put(.03,pizz(m,1.0),.24)
put(.05,box(84,1.2),.13)
sneak(.75,2.75,45,Q)
for i in range(3):put(.9+i*.6,boing(500,620,.14),.07,-.3)
# 2 cdo gje bie lart: rreshqitje lart, pastaj goditja ne tavan
for d,h,p in((.25,1050,.1),(.55,700,-.2),(.8,480,-.6),(1.0,850,.6),(1.15,760,-.4),(1.3,560,.3)):
    put(2.8+d,slide(260,900,.5),.09,p);n=2.8+d+.52;put(n,thud(130),.38,p);put(n,box(int(69+12*np.log2(h/440))+12,.8),.13,p)
sneak(2.85,5.0,41,[None],.25,.7)
put(5.05,slide(300,1300,.5),.17,.3);put(5.02,whoosh(.45),.35,.3);meow(5.15);put(5.55,thud(85),.95,.3,.35)
# 3 bota rrotullohet
sneak(6.55,7.5,45,Q,.25,.8)
put(7.5,whoosh(.7),.4);put(7.5,slide(700,220,.65),.13)
for i,m in enumerate((64,67,71,76)):put(8.2+i*.08,box(m,1.3),.16)
for i,m in enumerate((72,None,76,None,74,71,67,None)):
    if m:put(8.55+i*.17,pizz(m,.35),.24,.2)
    if i%2==0:put(8.55+i*.17,pizz([48,43][i//2%2],.4),.38)
# 4 ora
put(10.0,pad([45,51,57],3.0),.12,rv=.8)
for i in range(9):put(10.05+i*.25,tick(2600 if i%2 else 1900),.32,.4,.4)
put(10.3,box(81,1.4),.15,.4,.6);put(10.42,box(75,1.4),.13,.4,.6)
put(11.25,slide(240,430,.45),.12);put(11.7,slide(400,460,.4),.07)
put(12.35,tick(1100),1.0,.3);put(12.35,whoosh(.35),.4,.3)
for i,m in enumerate((69,72,76,81,84,88)):put(12.5+i*.07,box(m,1.6),.17,.2,.5)
# 5 bien poshte
put(13.95,pizz(69,.5),.24);put(14.2,pizz(68,.5),.24)
put(14.55,slide(1200,190,.42),.24);put(14.55,whoosh(.4),.4);gasp(14.55,.35);meow(14.55,.12)
put(14.97,thud(55),1.2,0,.35);put(14.99,thud(95),.8,.4)
for d,h,p in((.25,96,.1),(.55,88,-.2),(1.0,91,.6),(1.15,84,-.5),(1.3,79,.3)):
    n=13.3+1.55+d*.45+.4;put(n,thud(170),.4,p);put(n,box(h,.7),.12,p)
put(15.85,thud(260),.4,-.2);put(15.87,boing(420,250,.3),.22,-.2)
# 6 uf, tok tok
put(17.15,breath(.75,500,2400,False),.25);put(17.0,pizz(48,.6),.3);put(17.05,box(72,1.2),.1)
knock(18.2);knock(18.5)
# 7 kush mbeti lart
put(19.4,thud(48),1.0,0,.4);gasp(19.45,.45)
for m in(45,51,57,63):put(19.45,pizz(m,1.3),.28,0,.5)
put(19.5,pad([45,46],3.6),.10,rv=.8)
for i,m in enumerate((69,70,75)):put(20.15+i*.16,box(m,1.8),.16,0,.7)
for i in range(6):put(20.7+i*.24,boing([600,720][i%2],[720,600][i%2],.13),.07,.4)
sneak(21.3,22.7,45,Q,.25,.8)
put(22.75,boing(260,820,.4),.22);put(22.75,thud(70),.5)
ir=np.stack([nz(1.4)*np.exp(-T(1.4)*4.2) for _ in range(2)],1);ir=np.stack([bp(ir[:,i],250,6000) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
mix=dry+.8*np.stack([fftconvolve(wet[:,i],ir[:,i])[:N] for i in(0,1)],1)
mix+=np.stack([bp(nz(D),120,600) for _ in(0,1)],1)*.004
mix/=np.abs(mix).max()/1.7;mix=np.tanh(mix)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
wavfile.write('raw.wav',sr,(mix*32767).astype(np.int16))
