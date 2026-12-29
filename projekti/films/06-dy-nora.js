// Short 5: Dy Nora? Hija bën tri prova për ta gjetur Norën e vërtetë. Në fund janë dy hije.
const add=o=>{scene.add(o);extra.push(o);return o};
const TOP=-.55;
const nora2=add(Nora()),hija2=add(Hija());
const front=add(mesh(new T.BoxGeometry(14,3.4,.1),M.woodD,[0,-2.6,3.25]));
const stand=add(mesh(new RoundedBoxGeometry(.75,.12,.4,3,.05),M.woodD));
/* bishti i Norës së rreme */
const tail=new T.Group();tail.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,0,0),V(.45,.05,0),V(.72,.5,0),V(.55,1.0,0),V(.8,1.45,0)]),50,.13,12),M.shade),ball(M.shadeL,[.82,1.5,0],[.17,.21,.16]));nora2.add(tail);
/* peshku */
const fish=add(new T.Group());{const m=clay(0x5fa9c9,{roughness:.4});fish.add(ball(m,[0,0,0],[.5,.27,.17]),ball(M.cream,[.03,-.07,.03],[.4,.2,.155]));
 for(const s of[-1,1]){const c=cap(V(-.42,0,0),V(-.72,s*.2,0),.09,m);fish.add(c)}fish.add(ball(m,[0,.26,0],[.2,.12,.06]),ball(M.white,[.27,.06,.13],.075),ball(M.pupil,[.29,.06,.185],.04),mesh(new T.TorusGeometry(.13,.018,8,20,2),M.bagD,[.08,-.02,.165]).rotateZ(-1))}
/* susta e zogut */
const coil=add(new T.Group());{const p=[];for(let i=0;i<=160;i++){const a=i/160*6.283*14;p.push(V(Math.cos(a)*.17,i/160*5,Math.sin(a)*.17))}coil.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p),420,.035,8),M.gold))}
const puffM=new T.MeshStandardMaterial({color:0xcfc3ee,transparent:true,opacity:.92,roughness:1});
const puffs=Array.from({length:26},()=>{const p=ball(puffM,[0,0,0],.1);p.castShadow=false;return add(p)});
const puff=(x,y,z,u,d=.75)=>puffs.forEach((p,i)=>{const a=i*2.4,k=cl(u/d),e=1-(1-k)**3,q=.35+.65*((i*7)%13)/13;p.visible=u>0&&u<d;p.position.set(x+Math.cos(a)*q*1.25*e,y+Math.sin(a)*q*1.5*e,z+.3+.4*((i%5)/5));p.scale.setScalar(.62*(1-k*k)*(1+.35*Math.sin(i*3))+.001)});
const NX=1.16,NS=.8;
const pN=(o,x,z,s)=>{o.scale.setScalar(s);o.position.set(x,TOP+.55*s,z)};
const pH=(o,x,z,s)=>{o.scale.setScalar(s);o.position.set(x,TOP+1.3*s,z)};
const putWatch=(x,z,s)=>{pw.scale.setScalar(s);pw.rotation.set(-.06,0,0);pw.position.set(x,TOP+.12+s*.62,z);pw.time(610);stand.position.set(x,TOP+.06,z);stand.scale.setScalar(s*1.3);glow.position.set(x,.4,z+.9);glow.intensity=2.5};
/* m=1 Nora majtas, m=-1 Nora djathtas. I = dora nga mesi, O = dora nga jashtë; hy/lx/hz pozitive = nga mesi */
const duo=(n,m,p)=>{const I=p.I||[.84,-.3,1.3],O=p.O||[.84,-.3,1.3];n.pose({...p,hy:m*(p.hy||0),lx:m*(p.lx||0),hz:-m*(p.hz||0),R:m>0?I:O,L:m>0?[-O[0],O[1],O[2]]:[-I[0],I[1],I[2]]})};
const both=(p)=>{duo(nora,1,p);duo(nora2,-1,p)};
const stage=(d=0,sh=[0,0])=>{bg(P.a,1.05);camAt([sh[0],2.0+sh[1],15.6-d],[0,1.75,0]);pN(nora,-NX,0,NS);pN(nora2,NX,0,NS);pH(hija,0,1.75,.62)};
const HL=[-.5,-.6,1],HR=[.5,-.6,1];
const mix=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k);
const blink=(q,...ts)=>ts.some(t=>q>t&&q<t+.13);
function two(a,b,en,k,o={}){const s=o.s||140;txt(a,W/2,205,s*.86,k,{rot:-.02});txt(b,W/2,350,s,k,{c:'#ffd23f',rot:-.02});if(en)txt(en,W/2,468,52,k,{w:600,rot:-.02})}
const prova=(n,u,d=1.5)=>txt('PROVA '+n,W/2,300,150,pop(u,.05,.3)*cl((d-u)/.1),{rot:-.03});
const SC=[
/* 1 cila eshte e verteta? */[2.8,(u,q)=>{show(nora,nora2,hija,table,front);stage(u*.3);tail.visible=true;tail.position.set(.35,-.55,-.7);tail.rotation.z=-.12+Math.sin(q*4)*.1;
 const j=Math.sin(q*12)*.09,a=Math.floor(q/.7)%2;
 const p=(s)=>({hy:.38,lx:.5,open:1.08,brow:s?.8:.3,ang:-.38,mo:s?.55+.25*Math.sin(q*19):.12,mw:s?.19:.12,hx:s?-.05:.05,lean:s?.12:0,I:[1.0+(s?j:0),.95,1.35],O:s?[.34,.3+Math.abs(j),1.02]:[1.02,.1,.95]});
 duo(nora,1,p(a===0));duo(nora2,-1,p(a===1));
 hija.set({br:Math.sin(q*3),eye:[1.05,1.05],lx:a?.9:-.9,hy:a?.35:-.35,L:HL,R:HR});
 return()=>two('CILA ËSHTË','E VËRTETA?!','Which Nora is real?!',.8+.2*pop(u,0,.4),{s:146})}],
/* 2 prova 1: kopjo levizjen */[3.5,(u,q)=>{show(nora,nora2,hija,table,front);stage(.8);
 const f=t=>({r:K(t,[.5,0],[.68,1],[1.15,1],[1.3,0]),l:K(t,[1.2,0],[1.38,1],[1.85,1],[2.0,0]),z:K(t,[1.95,0],[2.12,1],[2.6,1],[2.75,0])});
 const h=f(q),n=f(q-.17),w=Math.sin(q*14)*.08,up=[1.18,1.2,.85],dn=[.84,-.3,1.3],sd=q>2.8;
 for(const o of[nora,nora2]){const R=mix(dn,up,Math.max(n.r,n.z)),L=mix(dn,up,Math.max(n.l,n.z));R[1]+=w*n.r;L[1]+=w*n.l;
  o.pose({hz:-.1*n.r+.1*n.l+.3*n.z,open:blink(q,.3,2.9)?0:1,ly:-.1,lx:(o===nora?1:-1)*.2*(1-n.z),brow:.4,smile:1.4,mw:.23,mo:n.z>.5?.45:0,R,L:[-L[0],L[1],L[2]]})}
 const hu=[.95,.55,.6],hd=[.5,-.6,1],hr=mix(hd,hu,Math.max(h.r,h.z)),hl=mix(hd,hu,Math.max(h.l,h.z));
 hija.set({br:Math.sin(q*3),eye:sd?[.45,.45]:[1.05,1.05],lx:sd?0:q<1.2?-.7:q<2?.7:0,hz:h.z*.35,hx:sd?.12:0,ear:sd?-.5:0,R:hr,L:[-hl[0],hl[1],hl[2]]});
 return()=>{prova(1,u,1.9);txt('NJËSOJ!',W/2,300,150,pop(u,2.2,.3),{c:'#ffd23f',rot:.03})}}],
/* 3 prova 2: trembja */[3.2,(u,q)=>{const hit=.95;show(nora,nora2,hija,table,front,cuckoo,coil);const sh=q>hit&&q<hit+.35?shake(q,.06):[0,0];stage(.8,sh);
 const v=q-hit+.12,y=v<0?7:2.95+Math.exp(-v*3.2)*Math.cos(v*13)*1.6*cl(v/.1)+(v<.1?(.1-v)*30:0),out=K(q,[2.45,0],[2.8,1]);cuckoo.scale.setScalar(.92);cuckoo.position.set(0,y+out*5,1.0);cuckoo.rotation.z=Math.sin(q*9)*.12*cl(v);cuckoo.rotation.x=.15;coil.position.set(0,y+out*5+.5,1.0);coil.rotation.y=q*2;
 const s=q>hit,jmp=s?Math.max(0,Math.sin((q-hit)*9))*.4*cl(1-(q-hit)/.7):0;nora.position.y+=jmp;nora2.position.y+=jmp;const cal=K(q,[2.5,0],[2.8,1]);
 both(s?{hy:.12,lx:.35*(1-cal),ly:.4*(1-cal),hx:-.2*(1-cal),open:1.13-.13*cal,brow:1.2-.8*cal,ang:.3*(1-cal),mo:.95*(1-cal),mw:.2,smile:.8,I:mix([1.02,.95,.95],[.84,-.3,1.3],cal),O:mix([1.02,1.0,.95],[.84,-.3,1.3],cal)}:{hy:.3,lx:.4,ly:-.35,open:blink(q,.45)?0:.95,brow:.2,smile:.8,mw:.18});
 hija.position.y+=jmp*1.2;hija.set({br:0,eye:s?[1.15,1.15]:[.85,.85],lx:s?0:Math.sin(q*6)>0?.8:-.8,hx:s?-.3*(1-cal):0,ear:s?-.3:0,L:s?[-.85,.3,.7]:HL,R:s?[.85,.3,.7]:HR});
 return()=>{prova(2,u,.85);txt('KU-KU!',W/2,300,180,pop(u,hit,.25)*cl((2.15-u)/.1),{c:'#ffd23f',rot:.05});txt('PRAPË NJËSOJ!',W/2,300,124,pop(u,2.3,.3),{rot:-.02})}}],
/* 4 prova 3: peshku */[4.0,(u,q)=>{const up=K(q,[.5,0],[.8,1]),re=K(q,[1.15,0],[1.5,1]);show(nora,nora2,hija,table,front,fish);stage(.8);tail.visible=true;tail.position.set(.35,-.55+.35*K(q,[2.4,0],[3.0,1]),-.7);tail.rotation.z=-.12+Math.sin(q*9)*.13;
 fish.visible=up>.02;fish.scale.setScalar(.64*up+.001);fish.position.set(-.12,hija.position.y+.8+Math.sin(q*7)*.04,2.2);fish.rotation.z=Math.sin(q*7)*.12;
 const sn=Math.sin(q*16)*.03*re;
 duo(nora,1,{hy:.3-.62*re,hx:.05-.1*re,hz:-.16*re,lx:.45-.05*re,ly:-.25,open:1-.52*re,brow:.5-.3*re,ang:-.3*re,mw:.17,smile:1-2.6*re,I:mix([.84,-.3,1.3],[.95,.35,1.35],re),O:[.84,-.3,1.3]});
 const ch=q>1.6?Math.abs(Math.sin(q*9)):0;
 duo(nora2,-1,{hy:.3+.12*re,hx:.05+.12*re,hz:.12*re,lx:.45,ly:-.25-.15*re,open:1+.13*re,brow:.4+.8*re,ang:.05,mo:re>.4?.45+.35*ch:0,mw:.22,smile:1.3,lean:.3*re+sn,I:mix([.84,-.3,1.3],[.72,.42,1.45],re),O:mix([.84,-.3,1.3],[.6,.35,1.4],re)});
 const dn=q>2.5;hija.set({br:Math.sin(q*3),eye:blink(q,2.3)?[0,0]:dn?[1.15,.8]:[1,1],lx:q<1.2?0:q<2.1?-.9:.9,hy:q<1.2?0:q<2.1?-.3:.35,L:mix(HL,[-.55,.85,.7],up),R:mix(HR,[.55,.85,.7],up)});
 return()=>{prova(3,u,1.15);txt('PËH!',290,330,130,pop(u,1.35,.3),{c:'#cfe8c8',rot:-.08});txt('MMM!',780,330,150,pop(u,1.9,.3),{c:'#ffd23f',rot:.07})}}],
/* 5 bisht?! */[3.0,(u,q)=>{show(nora,nora2,hija,table,front,fish);stage(0);bg(P.a,1.15);camAt([1.22-u*.03,1.75,10.6-u*.25],[1.3-u*.03,1.42,0]);nora.visible=false;hija.visible=false;
 tail.visible=true;const rise=K(q,[.35,0],[.8,1]);tail.position.set(.42,-.75+rise*.75,-.55);tail.rotation.z=-.1+Math.sin(q*8)*.14;tail.scale.setScalar(.75+.3*rise);
 const see=q>1.25,ner=q>1.9;fish.scale.setScalar(.7);fish.position.set(NX-.02,.36,1.62);fish.rotation.z=.08+Math.sin(q*10)*.04*(see?0:1);
 nora2.pose({hy:see&&!ner?.42:0,hx:see?0:.12,lx:see&&!ner?.6:0,ly:see?0:-.45,open:!see?(Math.sin(q*9)>.2?.78:.95):blink(q,2.35)?0:1.12,brow:see?1.1:.5,ang:see?.35:-.1,mo:!see?.2+.2*Math.abs(Math.sin(q*12)):ner?0:.3,mw:ner?.3:see?.11:.2,smile:ner?1.7:1,L:[-.62,.52,1.6],R:[.6,.52,1.6]});
 return()=>two('ÇKA?!','BISHT?!','',pop(u,.75,.3),{s:170})}],
/* 6 puf */[2.5,(u,q)=>{const b=.5;show(nora,nora2,hija,hija2,table,front,fish,...puffs);const sh=q>b&&q<b+.35?shake(q,.07):[0,0];stage(.4,sh);const a=q>=b+.12;nora2.visible=!a;hija2.visible=a;tail.visible=true;tail.position.set(.42,0,-.55);tail.rotation.z=Math.sin(q*30)*.12;
 nora2.position.x+=Math.sin(q*55)*.04;nora2.scale.y*=1+.06*Math.sin(q*40);nora2.pose({open:1.12,brow:1.1,ang:.35,smile:1.7,mw:.3,L:[-.62,.52,1.5],R:[.6,.52,1.5]});
 puff(NX,.8,1.2,q-b,.8);
 pH(hija2,NX,1.4,.68);const l=cl((q-b-.12)/.3);hija2.position.y+=.5*(1-l*l);hija2.set({br:Math.sin(q*3),eye:blink(q,1.5)?[0,0]:[1.05,1.05],lx:q>1.7?-.7:0,hy:q>1.7?-.25:0,L:[-.42,-.5,1.05],R:[.42,-.5,1.05]});
 fish.scale.setScalar(a?.55:.62);fish.position.set(NX,a?hija2.position.y-.33:.33,a?2.2:1.5);fish.rotation.z=.08;
 const g1=q>b;duo(nora,1,{hy:.4,lx:.45,ly:g1?-.1:0,open:g1?1.13:1,brow:g1?1.2:.3,ang:g1?.3:-.2,mo:g1?.9:.1,mw:.2,I:g1?[1.05,.7,1.0]:undefined,O:g1?[1.05,.7,1.0]:undefined});
 hija.set({br:0,eye:[1.15,1.15],lx:.9,hy:.45,ear:g1?-.35:0,L:g1?[-.8,.3,.7]:HL,R:g1?[.8,.3,.7]:HR});
 return()=>{flash(cl(1-Math.abs(u-b-.04)/.12)*.6);txt('PUF!',W/2,310,210,pop(u,b,.3)*cl((1.7-u)/.1),{c:'#cfc3ff',rot:-.05})}}],
/* 7 dy hije: cila eshte e verteta? */[3.8,(u,q)=>{show(nora,hija,hija2,table,front,fish);bg(P.a,1.05);const z=K(u,[0,0],[3.8,1])*.7;camAt([0,2.0,15.4-z],[0,1.75,0]);
 pN(nora,0,-.2,.9);nora.position.y+=.36;pH(hija,-1.2,1.5,.7);pH(hija2,1.2,1.5,.7);fish.scale.setScalar(.6);fish.position.set(0,TOP+.17,2.6);fish.rotation.z=0;
 const s=Math.floor(q/.7)%2,a=s?1:-1,end=q>2.9;nora.pose({hy:end?0:a*.42,lx:end?0:a*.5,ly:end?0:-.4,hx:end?0:.12,open:1.12,brow:1.15,ang:.32,mo:end?.95:.45,mw:end?.22:.15,L:[-.92,.98,1.0],R:[.92,.98,1.0]});
 const j=Math.sin(q*12)*.08;
 [[hija,1,s],[hija2,-1,1-s]].forEach(([h,m,t])=>{const I=[m*(1.02+(t?j:0)),.12,.95],O=[-m*.55,-.5,.95];h.set({br:Math.sin(q*3),eye:m<0&&end&&q<3.35?[1.05,0]:[1.05,1.05],lx:end?0:m*.8,hy:end?0:m*.38,ear:t?-.2:0,L:m>0?O:I,R:m>0?I:O})});
 return()=>{two('CILA ËSHTË','E VËRTETA?!','Which shadow is real?!',pop(u,.35,.35),{s:146});flash(cl((u-3.66)/.14)*.8)}}]];
function flash(a){if(a<=0)return;g.fillStyle=`rgba(255,244,214,${a})`;g.fillRect(0,0,W,H)}
const DUR=SC.reduce((a,s)=>a+s[0],0);
function draw(t){const bt=Math.floor(t*12+1e-6),tq=bt/12;bump.offset.set((bt*.37)%1,(bt*.61)%1);
 for(const o of[nora,nora2,hija,hija2,cuckoo]){o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1)}tail.visible=false;tail.scale.setScalar(1);
 key.intensity=260;key.position.set(-4,6.5,8);key.target.position.set(0,.8,0);rim.intensity=2.6;rim2.intensity=1.1;fill.intensity=.65;glow.intensity=0;scene.environmentIntensity=.23;scene.backgroundIntensity=1;table.position.set(0,-.75,1.6);
 let a=0,i=0;while(i<SC.length-1&&t>=a+SC[i][0]-1e-6){a+=SC[i][0];i++}
 const after=SC[i][1](t-a,Math.max(0,tq-a));r.render(scene,cam);g.globalAlpha=1;g.drawImage(r.domElement,0,0);g.drawImage(vg,0,0);after()}
