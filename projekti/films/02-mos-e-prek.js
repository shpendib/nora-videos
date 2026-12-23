// Short 2: Mos e prek orën! Çdo prekje e kthen kohën 10 sekonda, por diçka ndryshon.
const nora2=Nora();scene.add(nora2);extra.push(nora2);
const stand=mesh(new RoundedBoxGeometry(.75,.14,.4,3,.05),M.woodD);scene.add(stand);extra.push(stand);
const hatA=sock(),hatB=sock();for(const[h,n]of[[hatA,nora],[hatB,nora2]]){h.scale.setScalar(1.2);h.position.set(.3,1.18,.25);h.rotation.z=-.9;n.head.add(h)}
const front=mesh(new T.BoxGeometry(12,3.2,.1),M.woodD,[0,-2.5,3.0]);scene.add(front);extra.push(front);
const cat=new T.Group();for(const s of[-1,1]){const e=grp(mesh(new T.ConeGeometry(.3,.85,24),M.shade,[0,.4,0],[1,1,.5]),mesh(new T.ConeGeometry(.17,.55,20),M.shadeL,[0,.33,.1],[1,1,.4]));e.position.set(s*.62,1.0,.25);e.rotation.z=-s*.35;cat.add(e)}nora.head.add(cat);
const spec=new T.Group();for(const s of[-1,1])spec.add(mesh(new T.TorusGeometry(.25,.035,12,40),M.green,[s*.3,.08,.68]));spec.add(cap(V(-.05,.1,.7),V(.05,.1,.7),.03,M.green));hija.h.add(spec);
const DUR=20.5;
const WX=.35,WY=.0,WZ=2.3;
function placeWatch(x,back=0,sc=.75){pw.position.set(x,WY,WZ);pw.rotation.set(-.08,0,0);pw.scale.setScalar(sc);pw.time(610-back);stand.position.set(x,-.5,WZ)}
// one pass of the loop. v = which version of the world, u = seconds inside it, d = when the watch is touched
function A(u,v,d){const q=Math.floor(u*12+1e-6)/12;show(nora,table,hija,pw,stand);hatA.visible=v===1;cat.visible=spec.visible=v===3;
 bg(P.a,1.03+u*.008);camAt([.3,2.0,13.5-u*.12],[.3,1.42,0]);placeWatch(WX);glow.position.set(WX,.1,3.0);glow.intensity=3+Math.sin(q*6)*.6;
 const rc=K(q,[d-.85,0],[d-.12,1]);nora.position.set(-.6,0,0);hija.position.set(1.32,.42,1.0);hija.scale.setScalar(.75);hija.rotation.y=-.25;
 const rest={L:[-.84,-.3,1.3],R:[.84,-.3,1.3]},br=Math.sin(q*3);const no=Math.sin(q*13);
 let n={...rest,open:.95,mo:0,mw:.17,smile:.6},h={br,eye:[.95,.95],lx:-.5,L:[-.5,-.6,1.0],R:[.5,-.6,1.0]};
 if(v===0){n={...n,hy:K(q,[.9,.32],[1.15,0],[1.75,0],[2.0,.32]),hx:K(q,[.9,.18],[1.15,0],[1.75,0],[2,.18]),lx:K(q,[.9,.3],[1.1,0],[1.8,0],[1.95,.3]),ly:K(q,[.9,-.35],[1.1,0],[1.8,0],[1.95,-.35]),brow:K(q,[.9,.3],[1.15,.9]),ang:-.12,smile:1.3,mw:.24};
  h={...h,hy:no*.35,L:[-.95,.25+no*.18,.75],R:[.95,.25-no*.18,.75],lx:-.6,eye:[1,1]}}
 if(v===1){const l=K(q,[.35,0],[.6,1],[1.15,1],[1.35,0]);n={...n,open:q<.15?0:1.02,ly:l*.6-.25*(1-l),lx:.2*(1-l),hx:-.12*l+.15*(1-l),hy:.25*(1-l),brow:.8,ang:.15,mo:l>.5?.3:0,mw:l>.5?.11:.16,smile:-.6,L:[-.84-.1*l,-.3+2.9*l,1.3-.75*l]};
  h={...h,hz:-.12,hx:.12,eye:[.0,.0],R:[.12,.12,.78],lx:0}}
 if(v===2){nora.scale.setScalar(.46);nora.position.set(K(q,[d-.85,-.75],[d-.1,-.28]),-.06+Math.abs(Math.sin(q*9))*.08*(q>d-.85?1:0),1.9);hija.scale.setScalar(1.45);hija.position.set(1.0,1.35,-.2);const up=K(q,[.2,0],[.5,1],[d-.9,1],[d-.6,0]);
  n={...n,hx:-.28*up,hy:.45,ly:.45*up,lx:.4,open:1.08,brow:1,ang:.3,mo:up>.5?.95:.2,mw:.2,L:[-1.1,.9,.6],R:[1.0,.6+rc*-.3,1.0]};
  h={...h,hx:.32,hy:-.35,lx:-.7,eye:[.75,.75],hz:Math.sin(q*4)*.05,R:[.95,.2+Math.sin(q*14)*.12,.7]}}
 if(v===3){const m=q>.45&&q<1.5;n={...n,hy:.2*Math.sin(q*3),hz:.1*Math.sin(q*5),ly:q<.45?.55:.1,open:1,brow:.8,ang:.1,mo:m?.45+.2*Math.sin(q*16):0,mw:.16,smile:1,L:[-.95,1.0,1.25],R:[.95,1.0+.15*Math.sin(q*9),1.25]};
  h={...h,eye:q>.5&&q<.62?[0,0]:[1,1],hy:q<1.2?.0:-.3,lx:q<1.2?0:-.8,R:[.5,q<1.1?.15:-.6,.9],L:[-.5+rc*-.57,-.6+rc*.1,1.0+rc*.7]};hija.rotation.y=-.25*(1-rc*.6)}
 if(v===4){const c=q>.95;n={...n,open:q>.35&&q<.95?0:.95,hx:K(q,[.3,-.05],[.6,.1],[1,0]),hy:c?.3:0,lx:c?.35:0,dy:K(q,[.3,.08],[.8,-.08]),brow:c?.5:-.1,ang:.05,mo:q>.35&&q<.95?.25:0,mw:.15,smile:1.2,L:[-.84,K(q,[1.2,-.3],[1.6,-.55]),K(q,[1.2,1.3],[1.7,.2])],R:[.84,K(q,[1.2,-.3],[1.6,-.55]),K(q,[1.2,1.3],[1.7,.2])]};
  h={...h,hy:c?-.45:0,lx:c?-.8:0,eye:q>.4&&q<.95?[0,0]:[.8,.8],hz:.05}}
 if(v<3&&rc>0){const s=v===2?.46:1,tx=(WX-.2-nora.position.x)/s,ty=(.12-nora.position.y)/s,tz=(WZ-nora.position.z-.05)/s;n.R=n.R.map((a,i)=>a+([tx,v===2?.5:ty,v===2?.8:tz][i]-a)*rc);if(v!==2)n.lean=rc*.28}
 nora.pose(n);hija.set(h)}
// close-up of the finger on the watch
function C(u){const q=Math.floor(u*12+1e-6)/12;show(nora,hija,table,pw,stand);hatA.visible=cat.visible=spec.visible=false;bg(P.b,1.1);camAt([.1,.55,6.6-u*.35],[.3,.18,2]);
 const hit=q>.42;placeWatch(.36,hit?Math.pow((q-.42)*6,2)*28:0,.95);pw.rotation.z=hit?Math.sin(q*70)*.03:0;nora.position.set(-1.25,-.1,.2);hija.position.set(1.6,.42,.6);hija.scale.setScalar(.75);
 nora.pose({hy:.45,hx:.15,lx:.35,ly:-.3,open:1,brow:.7,smile:1.2,mw:.2,L:null,R:[K(q,[0,.75],[.42,1.28]),K(q,[0,.0],[.42,.12]),K(q,[0,1.8],[.42,2.2])]});hija.set({br:0,eye:[1,1],lx:-.8,L:[-.35,.0,.8],R:[.35,.0,.8]});glow.position.set(.45,.2,3.3);glow.intensity=hit?16+Math.sin(q*50)*5:3}
// two Noras
function B(u){const q=Math.floor(u*12+1e-6)/12;show(nora,nora2,hija,table,pw,stand,front);hatA.visible=cat.visible=spec.visible=false;hatB.visible=true;bg(P.a,1.05);const s=K(u,[1.3,0],[1.6,1]);const sh=q>1.45&&q<1.75?shake(q,.05):[0,0];camAt([.05+sh[0],2.0+sh[1],14.2-s*.5],[.05,1.55,0]);
 placeWatch(.05,0,.52);pw.position.y=-.1;nora2.visible=q>=.25;glow.position.set(.05,.1,3);glow.intensity=3;const rc=K(q,[3.45,0],[4.2,1]);
 nora.scale.setScalar(.8);nora.position.set(-1.08,.05,0);nora2.scale.setScalar(.8);nora2.position.set(1.18,K(q,[.25,-3.4],[.55,.3],[.75,.05]),0);
 const w=q>1.45,turn=K(q,[.95,0],[1.35,1],[2.5,1],[2.75,.12],[3.3,.12],[3.45,.5]);const g=w&&q<3.3?K(q,[1.45,.2],[1.6,1],[3.2,.75]):0;
 const p=(m)=>({hy:m*turn*.62,lx:m*turn*.4,open:q<.7&&m>0?0:w?1.1:.95,brow:w?1.05:.1,ang:w?.25:-.05,mo:g,mw:g?.2:.18,smile:1.1,hx:rc*.15,ly:-rc*.3,L:[-.84,w?.75:-.3,1.25],R:[.84,w?.75:-.3,1.25],lean:rc*.25});
 const a=p(1),b=p(-1);b.open=w?1.1:.95;if(!w)b.R=[1.05,1.5+Math.sin(q*13)*.18,.9];
 if(rc>0){a.R=a.R.map((x,i)=>x+([1.22,.05,2.65][i]-x)*rc);b.L=b.L.map((x,i)=>x+([-1.22,.05,2.65][i]-x)*rc)}
 nora.pose(a);nora2.pose(b);
 hija.scale.setScalar(.58);hija.rotation.y=0;hija.position.set(.05,.62,.75);const look=q<1.45?0:q<1.9?-1:q<2.35?1:q<2.8?-1:0;hija.set({br:Math.sin(q*3),eye:q<.7?[0,0]:[1.05,1.05],lx:look,hy:look*.4,ear:w?-.2:0,L:w?[-.55,.12,.6]:[-.45,-.6,1],R:w?[.55,.12,.6]:[.45,-.6,1]})}
function flash(a){if(a<=0)return;const q=g.createRadialGradient(W/2,H*.62,0,W/2,H*.62,H*.75);q.addColorStop(0,`rgba(255,252,235,${a})`);q.addColorStop(.5,`rgba(255,214,110,${a*.8})`);q.addColorStop(1,`rgba(255,170,60,${a*.35})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
function rewindFX(u,seed){const c=rewindFX.c||(rewindFX.c=Object.assign(document.createElement('canvas'),{width:W,height:H}));c.getContext('2d').drawImage(out,0,0);const k=Math.floor(u*24);
 for(let i=0;i<9;i++){const y=((i*271+k*197+seed*83)%H),h=30+((i*53+k*31)%90),dx=(((i*37+k*61)%120)-60)*1.4;g.drawImage(c,0,y,W,h,dx,y,W,h);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(0,y,W,h*.25)}
 g.fillStyle='rgba(60,120,255,.16)';g.fillRect(0,0,W,H);
 g.save();g.translate(W/2-330,340);g.lineJoin='round';g.lineWidth=26;g.strokeStyle='#1b1024';g.fillStyle='#ffd23f';g.beginPath();for(const x of[0,86]){g.moveTo(x,0);g.lineTo(x+86,-62);g.lineTo(x+86,62);g.closePath()}g.stroke();g.fill();g.restore();
 txt('10 sekonda',W/2+110,340,104,1,{c:'#fff'})}
const D=[[0,3.0,0],[4.5,6.7,1],[7.2,9.4,2],[9.9,12.4,3],[12.9,15.4,4]];
const REW=[[3.9,4.5,0],[6.7,7.2,1],[9.4,9.9,2],[12.4,12.9,3],[19.9,20.5,0]];
function draw(t){const bt=Math.floor(t*12+1e-6);bump.offset.set((bt*.37)%1,(bt*.61)%1);
 for(const n of[nora,nora2]){n.position.set(0,0,0);n.rotation.set(0,0,0);n.scale.setScalar(1)}hija.rotation.set(0,0,0);hatB.visible=true;
 key.intensity=250;key.position.set(-4,7.5,7);rim.intensity=2.6;fill.intensity=.6;scene.environmentIntensity=.22;scene.backgroundIntensity=1;let after=()=>{};
 const a=D.find(x=>t>=x[0]&&t<x[1]),w=REW.find(x=>t>=x[0]&&t<x[1]);
 if(a){const u=t-a[0],d=a[1]-a[0];A(u,a[2],d);after=()=>{
   if(a[2]===0){const k=.8+.2*pop(t,0,.4);txt('MOS E PREK',W/2,225,132,k,{rot:-.03});txt('ORËN!',W/2,408,160,k,{c:'#ffd23f',rot:-.03});txt("Don't touch the watch!",W/2,526,50,k,{w:600,rot:-.03})}
   if(a[2]===1)txt('Çorapi?!',W/2,330,140,pop(u,.55,.3)*cl((2.1-u)/.1),{rot:.05});
   if(a[2]===2)txt('E vogël?!',W/2-120,330,132,pop(u,.45,.3)*cl((2.1-u)/.1),{rot:-.05});
   if(a[2]===3)txt('Mjau?!',W/2,330,160,pop(u,.45,.3)*cl((2.3-u)/.1),{c:'#ffd23f',rot:.05});
   if(a[2]===4)txt('Uf…',W/2,340,150,pop(u,.4,.3)*cl((1.5-u)/.15));
   flash(cl(1-u/.22)*(a[2]?.8:0));if(a[2]&&a[2]<4)flash(cl((u-d+.14)/.14))}}
 else if(w){const x=D[w[2]],u=(t-w[0])/(w[1]-w[0]),d=x[1]-x[0];A(d*(1-u)*.98,w[2],d);after=()=>{rewindFX(t,w[2]);flash(cl(1-u*5))}}
 else if(t<3.9){C(t-3.0);after=()=>flash(cl((t-3.68)/.22))}
 else{const u=t-15.4;B(u);after=()=>{if(u>1.6&&u<4.2)(k=>{txt('PSE JANË DY?!',W/2,300,140,k,{c:'#ffd23f',rot:-.03});txt('Why are there two?!',W/2,420,56,k,{w:600,rot:-.03})})(pop(u,1.6,.35));flash(cl((u-4.25)/.25))}}
 table.position.set(0,-.75,1.6);r.render(scene,cam);g.globalAlpha=1;g.drawImage(r.domElement,0,0);g.drawImage(vg,0,0);after()}
