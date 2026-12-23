import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=25.5;N=int(D*sr);rng=np.random.default_rng(3)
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
# 1 discovery
put(.05,breath(.38,900,3800),.5,rv=.3);put(.1,thud(60),.7)
for i,m in enumerate([57,60,63,66,69]):put(.14,pizz(m,.9),.22)
put(.14,pad([45,51,57],2.6),.13)
# chase music: pizzicato, 1.5s bar
bl=.1875
for i in range(int((8.35-1.5)/bl)):
    t=1.5+i*bl;bar=int(i//16)%2
    if i%4==0:put(t,pizz([45,41][bar],.4),.42)
    if i%4==2:put(t,pizz([52,48][bar],.3),.24)
    m=[69,None,72,71,69,None,64,None,68,69,71,None,72,None,76,None][i%16]
    if m and t>3.2:put(t,pizz(m,.3),.24,.25)
    if t>3.2:put(t,tick(3800 if i%2 else 2600),.05,-.3)
for t in(1.6,2.25,2.9):put(t,whoosh(.18),.12)
put(3.3,whoosh(),.4);put(3.5,boing(500,180),.22)
for t in(3.85,4.35):put(t,boing(300,420,.18),.12)
put(5.0,whoosh(.3),.35)
put(5.83,boing(200,900,.3),.25);put(5.85,thud(90),.5)
for i in range(2):
    for j,(f,d) in enumerate([(784,.17),(622,.24)]):t=T(d);put(5.9+i*.45+j*.19,(np.sin(2*np.pi*f*t)+.25*np.sin(4*np.pi*f*t))*np.sin(np.pi*t/d)**.5,.27,.2)
for i in range(8):put(6.72+i*.14,whoosh(.2),.28,(-1)**i*.6);put(7.35+i*.14,thud(100+i*22) if i%3 else box(84+i,.4),.22,(-1)**i*.6)
put(7.95,boing(260,520,.2),.2);put(8.1,thud(140),.35)
# 2 sad: music box lullaby (original), stops when ticking starts
for k,(t,m) in enumerate([(8.75,69),(9.1,72),(9.45,76),(10.15,74),(10.5,72),(10.85,71),(11.55,69)]):put(t,box(m,2),.2,.1,.6)
put(8.6,pad([45,52,60],2.0),.11,rv=.5);put(10.2,pad([41,48,57],2.0),.11,rv=.5)
put(9.4,breath(.28,1100,3500),.12);put(9.75,breath(.2,1100,3500),.09)
# ticking
TK=[12.2,12.65,13.1,13.55,14.0,14.45,15.2,15.65]
for i,t in enumerate(TK):put(t,tick(2300 if i%2 else 1700),.5+.05*i,.45 if t<15 else 0,.35)
put(13.0,pad([57,58],3.2),.05,rv=.7)
put(15.0,whoosh(.4),.2)
t=T(.42);z=bp(nz(.42),1500,6000)*(.4+.6*(np.sin(2*np.pi*np.cumsum(40+140*t/.42)/sr)>0))*np.sin(np.pi*t/.42)**.5;put(15.78,z,.22)
for i,m in enumerate([69,73,76,81,85,88]):put(16.05+i*.07,box(m,2.2),.13,-.4+i*.16,.8)
put(16.15,breath(.35,900,3600),.28)
# 3 asleep
put(17.6,pad([45,52,57,61],4.2),.14,rv=.6)
for t,m in[(18.0,76),(18.4,73),(18.8,69),(19.6,71),(20.0,73),(20.4,69)]:put(t,box(m,2),.15,0,.6)
for t0 in(18.1,20.3 ):
    t=T(.75);put(t0,bp(nz(.75),180,700)*(.5+.5*np.sin(2*np.pi*26*t))*np.sin(np.pi*t/.75),.5);t=T(.7);put(t0+.95,np.sin(2*np.pi*np.cumsum(900-250*t/.7)/sr)*np.sin(np.pi*t/.7)**2,.035)
for i in range(12):put(17.95+i*.45,tick(2300 if i%2 else 1700),.17,0,.3)
put(21.0,boing(380,620,.16),.16)            # one eye
put(21.55,pizz(57,.7),.3);put(21.75,pizz(58,.9),.3)
d=.75;put(22.2,breath(d,2600,8000,False),.5,rv=.35)   # shhh
# clock runs backwards, faster and faster
x=0;t=23.0
while t<24.7:put(t,tick(2600)[::-1],.28,0,.4);t+=max(.045,.26-.13*(t-23.0))
t=T(1.75);put(23.0,sum(np.sin(2*np.pi*np.cumsum(f*(1+.35*(t/1.75)**2))/sr) for f in(110,164.8,220.5))*(t/1.75)**2,.13,rv=.4)
put(23.9,thud(55),.8,rv=.5);put(24.72,thud(48),.9,rv=.6)
ir=np.stack([nz(1.4)*np.exp(-T(1.4)*4.2) for _ in range(2)],1);ir=np.stack([bp(ir[:,i],250,6000) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
mix=dry+.8*np.stack([fftconvolve(wet[:,i],ir[:,i])[:N] for i in(0,1)],1)
mix+=np.stack([bp(nz(D),120,600) for _ in(0,1)],1)*.004
mix/=np.abs(mix).max()/1.7;mix=np.tanh(mix)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
wavfile.write('raw.wav',sr,(mix*32767).astype(np.int16))
