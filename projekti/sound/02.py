import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=20.5;N=int(D*sr);rng=np.random.default_rng(3)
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

def cuckooless():pass
def gasp(t,g=.4):put(t,breath(.32,900,3800),g,rv=.3)
def zap(t):
    d=.5;x=T(d);put(t,sum(np.sin(2*np.pi*f*x)*np.exp(-x*7) for f in(880,1318,1760))/3,.4,rv=.7);put(t,thud(58),.8,rv=.4)
def rewind(t,d):
    x=T(d);f=500+1600*(x/d)+260*np.sin(2*np.pi*17*x);put(t,(np.sin(2*np.pi*np.cumsum(f)/sr)*.35+bp(nz(d),800,5000)*.45)*np.sin(np.pi*x/d)**.5,.42)
    for i in range(int(d/.05)):put(t+i*.05,tick(2600)[::-1],.25)
bl=.19
def groove(a,b,root,shift=0):
    i=0
    while a+i*bl<b:
        t=a+i*bl
        if i%4==0:put(t,pizz(root,.4),.4)
        if i%4==2:put(t,pizz(root+7,.3),.24)
        m=[69,None,72,None,76,None,74,72,71,None,68,None,71,72,71,None][i%16]
        if m:put(t,pizz(m+shift,.3),.22,.2)
        put(t,tick(3800 if i%2 else 2600),.06,-.3);i+=1
groove(.05,2.95,45)
put(.05,box(81,1),.15)
for t in(.15,.4,.65,.9,1.6,1.85):put(t,boing(520,430,.14),.09,.5)   # "no no"
put(1.15,box(76,1),.14);put(1.27,box(81,1),.14)
put(2.15,boing(300,700,.6),.12)
# close-up: silence, one breath, then the touch
for i,m in enumerate([57,58,63]):put(3.0,pizz(m,1),.2)
put(3.05,tick(1700),.5);put(3.24,tick(2300),.5)
zap(3.42)
for i in range(12):put(3.5+i*.033,tick(3000)[::-1],.25)
for a,d in[(3.9,.6),(6.7,.5),(9.4,.5),(12.4,.5),(19.9,.6)]:rewind(a,d)
for t in(4.5,7.2,9.9,12.9):put(t,thud(120),.45);put(t,box(88,.8),.14,0,.5)
# sock
groove(4.6,6.55,45,2);put(4.62,thud(200),.3);put(5.05,boing(260,560,.28),.22);put(5.5,thud(300),.18,.5);zap(6.56)
# tiny Nora, huge Hija
for i in range(5):put(7.35+i*.38,pizz(33,.6),.55);put(7.35+i*.38,thud(48),.35)
gasp(7.65,.35);put(7.7,boing(900,1300,.3),.14,-.5)
t=T(1.3);put(7.9,bp(nz(1.3),70,260)*(.5+.5*np.sin(2*np.pi*24*t))*np.sin(np.pi*t/1.3),.7,.4)
for i in range(4):put(8.6+i*.17,boing(700,900,.1),.13,-.4)
zap(9.26)
# meow: voiced, formant sweep
def meow(d,f0):
    t=T(d);u=t/d;f=f0*(1+.35*np.sin(np.pi*u**.7))*(1-.18*u);ph=2*np.pi*np.cumsum(f)/sr;x=sum(np.sin(ph*k)/k for k in range(1,14))
    lo=bp(x,350,900);hi=bp(x,1500,3000);w=np.sin(np.pi*np.clip(u*1.1,0,1));return(lo*(.5+.5*w)+hi*w*.9)*np.sin(np.pi*u**.6)**.8
put(10.3,meow(.75,430),.4,-.3,.25);put(11.2,meow(.4,520),.26,-.3,.25)
groove(9.95,12.2,41,0);put(11.6,boing(300,700,.6),.12,.5);zap(12.26)
# relief
put(13.25,breath(.6,500,2200,False),.4,rv=.3)
for t,m in[(13.0,76),(13.35,72),(13.7,69)]:put(t,box(m,1.6),.17,0,.6)
for i in range(5):put(13.95+i*.38,tick(2300 if i%2 else 1700),.4,0,.3)
put(14.1,pad([57,58],2.6),.06,rv=.7)
# the second Nora
put(15.65,boing(180,620,.35),.3,.6);put(15.95,thud(150),.3,.6)
for i in range(4):put(16.05+i*.2,box([88,84][i%2],.5),.1,.6)
put(16.35,pizz(57,.6),.3);put(16.6,pizz(58,.6),.3)
gasp(16.85,.5);gasp(16.9,.4);put(16.87,thud(60),.8)
for m in(57,60,63,66,69):put(16.87,pizz(m,1.1),.22)
for i,t in enumerate((17.3,17.75,18.2)):put(t,boing(300+i*60,420+i*60,.18),.16,(-1)**i*.4)
groove(17.6,18.7,45,3)
t=T(1.0);put(18.75,sum(np.sin(2*np.pi*np.cumsum(f*(1+.8*t**2))/sr) for f in(220,277,330))/3*t**1.5,.35,rv=.4)
zap(19.66)
ir=np.stack([nz(1.4)*np.exp(-T(1.4)*4.2) for _ in range(2)],1);ir=np.stack([bp(ir[:,i],250,6000) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
mix=dry+.8*np.stack([fftconvolve(wet[:,i],ir[:,i])[:N] for i in(0,1)],1)
mix+=np.stack([bp(nz(D),120,600) for _ in(0,1)],1)*.004
mix/=np.abs(mix).max()/1.7;mix=np.tanh(mix)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
wavfile.write('raw.wav',sr,(mix*32767).astype(np.int16))
