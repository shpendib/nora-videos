import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
sr=48000;D=103.4;N=int(D*sr);rng=np.random.default_rng(3)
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


# --- Episodi 2. Fillimet e skenave (sek.), njësoj si në films/03: shih STARTS ---
def gasp(t,g=.4,p=0):put(t,breath(.32,900,3800),g,p,.3)
def zap(t):
    d=.5;x=T(d);put(t,sum(np.sin(2*np.pi*f*x)*np.exp(-x*7) for f in(880,1318,1760))/3,.4,rv=.7);put(t,thud(58),.8,rv=.4)
def rewind(t,d):
    x=T(d);f=500+1600*(x/d)+260*np.sin(2*np.pi*17*x);put(t,(np.sin(2*np.pi*np.cumsum(f)/sr)*.35+bp(nz(d),800,5000)*.45)*np.sin(np.pi*x/d)**.5,.42)
    for i in range(int(d/.05)):put(t+i*.05,tick(2600)[::-1],.25)
MIN=[69,None,72,None,76,None,74,72,71,None,68,None,71,72,71,None]
MAJ=[72,None,76,None,79,None,77,76,74,None,71,None,74,76,72,None]
def groove(a,b,bl,roots,mel=MIN,shift=0,g=1,busy=1):
    i=0
    while a+i*bl<b:
        t=a+i*bl;root=roots[(i//16)%len(roots)]
        if i%4==0:put(t,pizz(root,.45),.42*g)
        if i%4==2:put(t,pizz(root+7,.3),.25*g)
        m=mel[i%16]
        if m:put(t,pizz(m+shift,.32),.22*g,.2)
        if busy and i%2==0:put(t,tick(2600),.05*g,-.3)
        i+=1
def tune(t,ms,bl,g=.16,rv=.7,d=1.8):
    for i,m in enumerate(ms):
        if m:put(t+i*bl,box(m,d),g,.1*(-1)**i,rv)
def tt(t,i=0,g=.45,p=0):put(t,tick(2300 if i%2 else 1700),g,p,.25)
def heart(t,g=.7):put(t,thud(52),g);put(t+.22,thud(46),g*.7)
def steps(a,b,p=0,f=170):
    t=a;k=0
    while t<b:put(t,thud(f),.2,p+.2*(-1)**k);t+=.185;k+=1
def riser(t,d,g=.35):
    x=T(d);put(t,sum(np.sin(2*np.pi*np.cumsum(f*(1+.9*(x/d)**2))/sr) for f in(220,277,330))/3*(x/d)**1.5,g,rv=.4)
def sob(t,p=.3):
    x=T(.28);f=620-260*x/.28;put(t,np.sin(2*np.pi*np.cumsum(f)/sr)*np.sin(np.pi*x/.28)**2,.1,p,.6);put(t+.32,breath(.2,900,3000),.13,p)
def purr(t,d,g=.45,p=.3):
    x=T(d);put(t,bp(nz(d),60,260)*(.5+.5*np.sin(2*np.pi*23*x))*np.sin(np.pi*x/d)*(.6+.4*np.sin(2*np.pi*.6*x)),g,p)
S=dict(chase=0,title=4.6,box=8.6,bag=16.8,nest=19.6,touch=25.4,two=30.4,chase2=37.8,stop=42.0,find=49.4,alone=56.4,tick=62.8,heart=68.4,nora=74.4,gift=78.4,all=88.0,door=94.0)
# 1 ndjekja
s=S['chase'];gasp(s+.02,.3,-.3);put(s,thud(70),.6);groove(s+.02,s+4.5,.125,[45,45,43,44]);steps(s+.1,s+4.4,.2);put(s+1.7,boing(500,820,.2),.14,.4);put(s+4.25,whoosh(.45),.5)
# 2 titulli
s=S['title'];put(s,pad([45,57,64],4.2),.12,rv=.6);tune(s+.15,[69,72,76,81,80,76,72,69],.36,.17);put(s+.45,thud(60),.6)
for i in range(8):tt(s+i*.45,i,.22,-.4)
put(s+1.9,boing(700,900,.12),.08,-.4)
# 3 kutia bosh
s=S['box'];put(s+.35,box(81,1),.15);gasp(s+.5,.5,-.2);put(s+.55,thud(65),.8)
for m in(57,60,63,66):put(s+.55,pizz(m,1),.22)
groove(s+1.1,s+2.9,.19,[45]);put(s+3.0,breath(.6,500,2000,False),.3,-.2);put(s+3.0,pad([45,52],5),.07)
for i,x in enumerate([4.0,4.45,4.9,5.35,5.8,6.25,6.7,7.15]):tt(s+x,i,.5,.5)
put(s+4.15,boing(400,620,.25),.14,-.2)
# 4 çanta
s=S['bag']
for i,m in enumerate([57,60,64,69,72]):put(s+.1+i*.11,pizz(m,.4),.2)
put(s+.6,whoosh(.4),.4);tune(s+1.0,[76,81,84,88],.09,.16);gasp(s+1.15,.4)
# 5 hija fle
s=S['nest'];tune(s+.05,[72,None,76,79,77,None,74,None],.27,.13);purr(s+.1,1.9,.6,0)
put(s+2.2,boing(320,620,.25),.18);put(s+2.95,boing(420,760,.2),.14);t=T(.8);put(s+3.45,bp(nz(.8),2500,7500)*np.sin(np.pi*t/.8)**.7,.22,.1,.3);tune(s+4.4,[81,80,76],.3,.12)
for i in range(12):tt(s+.1+i*.45,i,.16)
# 6 prekja
s=S['touch'];groove(s+.05,s+2.3,.19,[45])
for x in(.25,.5,.75,1.0,1.5,1.75):put(s+x,boing(520,430,.14),.09,.4)
for x in(2.45,2.75):tt(s+x,int(x*4),.5)
put(s+2.35,pizz(63,1),.15);zap(s+3.06);riser(s+3.3,.95,.25)
for i in range(18):put(s+3.2+i*.05,tick(3000)[::-1],.2)
rewind(s+4.3,.7)
# 7 dy Nora
s=S['two'];put(s,box(88,.8),.14,0,.5);put(s+.3,boing(180,620,.35),.3,.5);put(s+.62,thud(150),.3,.5)
for i in range(3):put(s+.75+i*.2,box([88,84][i%2],.5),.1,.5)
gasp(s+1.32,.5,-.4);gasp(s+1.38,.45,.4);put(s+1.34,thud(60),.8)
for m in(57,60,63,66,69):put(s+1.34,pizz(m,1.1),.2)
for i,x in enumerate((1.65,2.15,2.65,3.1)):put(s+x,boing(300+i*50,420+i*50,.18),.16,(-1)**(i+1)*.4)
groove(s+3.3,s+5.0,.19,[45],MIN,3);put(s+5.15,boing(260,900,.4),.35,.1);put(s+5.5,whoosh(.5),.5,.4);gasp(s+5.45,.45)
for m in(57,61,64):put(s+5.2,pizz(m,.8),.2)
groove(s+6.0,s+7.4,.125,[45])
# 8 ndjekja 2: muzika ngadalësohet në fund
s=S['chase2'];groove(s,s+4.1,.125,[47,47,45,46],MIN,2);steps(s+.05,s+4.1,-.2);steps(s+.12,s+4.1,.3,210);put(s+1.2,boing(500,820,.2),.14,-.4)
# 9 koha ndalet
s=S['stop'];put(s,thud(50),.8,rv=.6)
for i,x in enumerate((.15,.6,1.05)):tt(s+x,i,.55-.15*i)
x=T(1.0);put(s+.05,np.sin(2*np.pi*np.cumsum(420*np.exp(-x*2.3))/sr)*np.exp(-x*1.6),.3,rv=.5)
put(s+1.0,pad([45,51,57],6.2),.12,rv=.8);put(s+2.0,box(76,2),.16,0,.8);put(s+2.0,box(75,2),.1,0,.8)
put(s+4.2,box(93,1.5),.2,0,.8);put(s+4.25,boing(900,1100,.15),.1);gasp(s+5.4,.25,-.3)
# 10 e gjen
s=S['find'];put(s,pad([45,52,60],7),.12,rv=.7)
for x in(.5,1.6,2.9):sob(s+x)
tune(s+.6,[76,None,74,72,None,71,None,69],.42,.11);put(s+2.6,whoosh(.6),.15,-.5);put(s+3.6,boing(360,560,.2),.12,.4);tune(s+4.2,[72,71,69],.38,.14)
for i in range(6):tt(s+.4+i*1.0,i,.14,.3)
# 11 kujtimi: vetëm
s=S['alone'];tune(s,[88,84,81,76],.08,.12);x=T(6.4);put(s,bp(nz(6.4),250,700)*(.6+.4*np.sin(2*np.pi*.25*x))*np.sin(np.pi*x/6.4),.09,rv=.4)
tune(s+.7,[69,None,72,None,76,None,74,72,71,None,None,68,69],.4,.13,.9,2.4);put(s+4.3,breath(.9,400,1500,False),.22)
# 12 dëgjon tik-tak
s=S['tick'];put(s+.6,pad([48,55,64],5.4),.1,rv=.7)
for i,x in enumerate([.6,1.05,1.5,1.95,2.4,2.85,3.3,3.75,4.2,4.65,5.1]):tt(s+x,i,.5,.4)
put(s+.8,boing(400,700,.22),.15,-.4);tune(s+1.6,[72,76,79,84],.3,.13)
for i in range(3):put(s+2.95+i*.533,boing(300+i*50,520+i*50,.2),.16,-.3+i*.3);put(s+3.43+i*.533,thud(190),.2,-.2+i*.2)
# 13 si një zemër
s=S['heart'];put(s,pad([48,55,64,67],6),.15,rv=.7)
for x in(.4,1.3,2.2,3.1,4.0,4.9):heart(s+x)
for i in range(13):tt(s+.4+i*.45,i,.2)
tune(s+.4,[m for m in MAJ if m],.45,.15,.8,2.2);purr(s+1.6,4.2,.5,-.2)
# 14 Nora e kupton
s=S['nora'];put(s,pad([45,52,60],2.6),.1,rv=.7);tune(s+.3,[76,74,72],.55,.13)
put(s+2.35,box(84,1.5),.2,0,.6);put(s+2.45,box(88,1.5),.2,0,.6);gasp(s+2.35,.3);put(s+3.0,pizz(67,.4),.25);put(s+3.2,pizz(71,.4),.25)
# 15 dhurata
s=S['gift'];put(s+.45,whoosh(.4),.2,-.3);groove(s+.1,s+6.2,.23,[48,48,53,55],MAJ,0,.75);put(s+2.6,boing(380,720,.3),.16,.4);x=T(.8);put(s+4.0,bp(nz(.8),300,1200)*np.sin(np.pi*x/.8),.2);put(s+5.4,whoosh(.8),.2)
tune(s+6.4,[79,84,88,91],.1,.18);put(s+6.4,pad([48,55,64,67],3.2),.13,rv=.6);tune(s+7.0,[84,83,79,76,79],.32,.13);purr(s+6.8,2.6,.6,.4)
for i in range(6):put(s+6.6+i*.5,tick(3300 if i%2 else 2700),.22,.4)
# 16 ora çmendet
s=S['all'];groove(s+.05,s+2.7,.19,[48],MAJ,0,.8);put(s+1.2,thud(130),.45);put(s+1.2,box(84,1),.14)
t0=2.9;dt=.3;i=0
while t0<5.9:tt(s+t0,i,.4+.03*min(i,6));t0+=dt;dt=max(.055,dt*.9);i+=1
gasp(s+3.0,.45,-.4);gasp(s+3.08,.4,.4);riser(s+3.3,2.6,.35);put(s+3.0,pad([44,50,56],3),.14)
# 17 dera
s=S['door'];put(s,thud(45),.9,rv=.7)
for x in(0,.8,1.6):put(s+x,box(57,3),.22,0,.8);put(s+x,box(45,3),.25,0,.8)
x=T(2.2);f=95+40*np.sin(2*np.pi*.9*x)+18*np.sin(2*np.pi*7*x);put(s+2.4,bp(np.sign(np.sin(2*np.pi*np.cumsum(f)/sr))*(.5+.5*np.sin(2*np.pi*11*x)),300,1500)*np.sin(np.pi*x/2.2),.09,-.3,.6)
put(s+2.2,pad([48,55,62,64,71],7.2),.22,rv=.9)
for i in range(14):put(s+2.6+i*.16,box([72,76,79,83,86,88,91][i%7],1.4),.08,.6*np.sin(i),.9)
gasp(s+5.35,.35);tune(s+5.6,[69,72,76,80],.3,.18,.8,2.5);put(s+7.0,box(81,2.4),.18,0,.9)
for i in range(4):tt(s+7.2+i*.45,i,.35-.06*i)
zap(19.66)
ir=np.stack([nz(1.4)*np.exp(-T(1.4)*4.2) for _ in range(2)],1);ir=np.stack([bp(ir[:,i],250,6000) for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
mix=dry+.8*np.stack([fftconvolve(wet[:,i],ir[:,i])[:N] for i in(0,1)],1)
mix+=np.stack([bp(nz(D),120,600) for _ in(0,1)],1)*.004
mix/=np.abs(mix).max()/1.7;mix=np.tanh(mix)*.86
mix[-2400:]*=np.linspace(1,0,2400)[:,None]
wavfile.write('raw.wav',sr,(mix*32767).astype(np.int16))
