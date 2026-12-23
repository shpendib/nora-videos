export const DUR=25.5;
function draw(t){const q=Math.floor(t*12+1e-6)/12;const bt=Math.floor(t*12+1e-6);bump.offset.set((bt*.37)%1,(bt*.61)%1);
 nora.position.set(0,0,0);nora.rotation.set(0,0,0);nora.scale.setScalar(1);bag.rotation.set(0,0,0);bag.scale.setScalar(1);bag.flap.rotation.set(0,0,0);
 key.intensity=260;key.color.set(0xffc98a);key.position.set(-4,7.5,7);rim.intensity=2.6;fill.intensity=.55;glow.intensity=0;scene.backgroundIntensity=1;scene.environmentIntensity=.22;let cap2=()=>{};
 if(t<3.3){show(nora,table,box);const s=K(t,[0,0],[3.3,1]);bg(P.a,1+s*.06);const sh=shake(q,q>.15&&q<.6?.05:0);
  camAt([sh[0],2.6+sh[1],11.2-s*1.3],[0,1.72,0]);
  const j=pop(q,.12,.5),sc=q>1.55;
  nora.pose({dy:K(q,[0,0],[.16,-.08],[.35,.2],[.7,.08]),hx:K(q,[0,.22],[.35,-.02],[1.4,.02],[1.7,.1]),hy:K(q,[1.5,0],[1.75,-.5],[2.15,-.5],[2.4,.5],[2.8,.5],[3.05,0]),open:1.05,lx:K(q,[1.5,0],[1.65,-.45],[2.15,-.45],[2.35,.45],[2.8,.45],[3,0]),ly:K(q,[0,-.5],[.3,-.25],[.9,0]),brow:K(q,[0,.4],[.3,1]),ang:.38,mo:K(q,[0,.35],[.3,1.05],[1.5,.75],[3.2,.95]),mw:K(q,[0,.17],[.3,.23]),
   L:[K(q,[0,-.95],[1.0,-.95],[1.35,-1.22]),K(q,[0,-.2],[1.0,-.2],[1.35,2.2]),K(q,[0,1.6],[1.35,.55])],R:[K(q,[0,.95],[1.0,.95],[1.35,1.22]),K(q,[0,-.2],[1.0,-.2],[1.35,2.2]),K(q,[0,1.6],[1.35,.55])]});
  cap2=()=>{const k=.8+.2*pop(t,0,.4);txt('KU ËSHTË',W/2,235,128,k,{rot:-.03});txt('ORA E GJYSHIT?!',W/2,368,120,k,{c:'#ffd23f',rot:-.03});txt("Where is grandpa's watch?!",W/2,474,48,k,{w:600,rot:-.03})};
 }else if(t<5){const u=t-3.3,uq=q-3.3;show(nora,table);bg(P.b,1.03);table.position.set(0,4.15,1.2);camAt([0,1.2,11],[0,1.2,0]);nora.position.set(0,K(uq,[0,6.6],[.22,3.55],[.34,3.8],[.45,3.7],[1.45,3.7],[1.7,6.4]),.6);nora.rotation.z=Math.PI;
  nora.pose({hy:K(uq,[.4,0],[.6,.55],[.85,.55],[1.1,-.55],[1.4,-.55]),open:1,lx:K(uq,[.4,0],[.55,.45],[.85,.45],[1.05,-.45]),brow:.6,ang:.2,mo:.3,mw:.13,L:[-1.25,.95,.7],R:[1.25,.95,.7]});
  cap2=()=>txt('Këtu? 👀'.replace(' 👀',''),W/2,1330,120,pop(t,3.65),{rot:.05});
 }else if(t<6.7){const u=q-5;show(nora,frame,cuckoo,spring);bg(P.a,1.05);const sh=shake(q,u>.85&&u<1.2?.06:0);camAt([sh[0],1.7+sh[1],13.4],[0,1.7,0]);frame.p.rotation.z=Math.sin(u*3)*.05;
  nora.position.set(K(u,[0,2.6],[.28,0]),0,0);const hit=u>.85;
  nora.pose({hz:K(u,[0,-.25],[.3,0]),hy:K(u,[.3,0],[.5,.35],[.75,-.1]),open:hit?1.12:.8,lx:hit?0:K(u,[.3,0],[.5,.4],[.75,0]),ly:hit?-.12:.1,brow:hit?1.2:.1,ang:hit?.1:-.1,mo:hit?.9:0,mw:hit?.2:.13,smile:-.3,lean:hit?K(u,[.85,.35],[1,-.55]):.35,L:[-1.15,.5,1.35],R:[1.15,.5,1.35]});
  const o=pop(u,.85,.45);cuckoo.visible=spring.visible=hit;cuckoo.position.set(.45,.62,1.3+o*.8);cuckoo.rotation.set(-.1,.75,Math.sin(q*30)*.08*(1.7-u));cuckoo.scale.setScalar(.95*Math.max(.01,o));spring.clear();
  cap2=()=>txt('KU-KU!',W/2,470,160,pop(t,5.85),{c:'#ffd23f',rot:-.07});
 }else if(t<8.6){const u=q-6.7;show(nora,chest,...fly,hat);bg(P.a,1.02);camAt([0,1.75,11.6],[0,1.7,0]);const up=K(u,[1.15,0],[1.35,1.12],[1.5,1]);const dig=u<1.15;
  nora.position.set(0,-1.75+up*1.75+(dig?Math.sin(u*26)*.1:0),0);nora.pose({hx:dig?.75:K(u,[1.15,.5],[1.4,0]),hz:dig?Math.sin(u*15)*.16:.08,open:u>1.5&&u<1.62?0:.85,lx:0,ly:u>1.65?.45:0,brow:u>1.6?.7:-.1,ang:.25,mo:0,mw:.16,smile:-.9,L:[-1.0,dig?1.3+Math.sin(u*19)*.6:.55,1.0],R:[1.0,dig?1.3-Math.sin(u*19)*.6:.55,1.0]});
  fly.forEach((o,i)=>{const t0=i*.14,v=u-t0,d=i%2?1:-1;o.visible=v>0;const a=.35+((i*37)%10)/16;o.position.set(d*(.35+v*a*1.9),.4+v*7.2-v*v*7.6,1.0+((i*13)%5)*.2);o.rotation.set(v*5+i,v*4,v*6*d)});
  hat.visible=!dig;hat.position.set(.25,1.85+1.15+nora.position.y+(1-cl((u-1.2)/.2))*1.4,.35);hat.rotation.set(0,0,-.9);
 }else if(t<15){const u=t-8.6,uq=q-8.6;show(nora,table,bag);const s=K(t,[8.6,0],[15,1]);bg(P.c,1+s*.05);key.intensity=170;camAt([.45,2.1,14.4-s*1.1],[.45,1.2,0]);
  bag.position.set(1.62,.38,1.0);bag.rotation.y=-.28;bag.scale.setScalar(.95);let b=0;for(const h of TICK)if(q>=h&&q<h+.3)b=Math.sin((q-h)/.3*Math.PI)*Math.exp(-(q-h)*3);bag.scale.set(.95*(1+b*.07),.95*(1-b*.09),.95*(1+b*.07));bag.position.y-=b*.08;bag.rotation.z=b*.05;
  const h=uq>4.0,sob=h?0:Math.sin(uq*7)*.02;nora.position.x=-.42;
  nora.pose({hx:h?K(uq,[4,.26],[4.3,-.02]):.26,hy:K(uq,[4.7,-.05],[5.1,.72]),hz:h?K(uq,[4,.12],[4.3,0]):.12,dy:-.14+sob+(h?.12:0),open:h?K(uq,[4,.5],[4.2,1.08]):K(uq,[0,.62],[2,.55],[2.1,0],[2.25,.55]),lx:K(uq,[4.3,0],[4.55,.5]),ly:h?K(uq,[4,-.35],[4.2,-.05]):-.35,brow:h?K(uq,[4,.25],[4.2,.9]):.25,ang:h?K(uq,[4,.55],[4.3,.15]):.55,mo:uq>4.9?.3:0,mw:uq>4.9?.11:.18+(h?0:Math.sin(uq*22)*.012),smile:h?-.3:-1.25,tear:uq<.5?-1:Math.min(1.0,(uq-.5)*.42)>.98?-1:(uq-.5)*.42,
   L:[-.84,-.3,1.3],R:[.84,-.3,1.3]});
  cap2=()=>{TICK.forEach((h,i)=>{const a=cl(1-(t-h-.38)/.25);if(t>=h&&a>0)txt(i%2?'tak':'tik',i%2?900:760,i%2?640:720,104,pop(t,h,.25),{a,c:'#ffd23f',rot:i%2?.12:-.1})})};
 }else if(t<17.9){const u=t-15,uq=q-15;show(nora,bag);const s=u/2.9;bg(P.c,1.05+s*.04);key.intensity=130;camAt([0,3.0,10.8-s*.9],[0,1.1,.4]);bag.position.set(0,-.45,2.0);bag.scale.setScalar(1.35);
  const op=K(uq,[.75,0],[1.15,1]);bag.flap.rotation.x=-op*2.7;glow.position.set(0,1.05,2.0);glow.intensity=op*17*(1+.08*Math.sin(q*9));for(const h of TICK)if(q>=h&&q<h+.25)bag.scale.multiplyScalar(1+.04*Math.sin((q-h)/.25*Math.PI));
  nora.position.set(0,.55,0);nora.pose({lean:.55,hx:.3,hz:K(uq,[0,-.12],[.7,.1],[1.3,0],[2.2,.14]),open:op>.4?1.08:.75,ly:-.42,brow:K(uq,[0,.1],[.9,.2],[1.3,1]),ang:op>.5?.1:-.12,mo:op>.5?K(uq,[1.1,0],[1.35,.75],[1.9,.6]):0,mw:op>.5?.17:.13,smile:-.2,L:[-1.0,K(uq,[0,.3],[.6,.75],[1.1,1.15]),1.5],R:[1.0,K(uq,[0,.3],[.6,.75],[1.1,1.15]),1.5]});
 }else{const u=t-17.9,uq=q-17.9;show(nest,hija,pw);scene.background=new T.Color(0x0c1a20);const s=K(u,[0,0],[3.2,1]);const off=K(u,[6.75,1],[6.95,0]);
  key.intensity=95*off;key.position.set(-3,6,9);rim.intensity=1.4*off;fill.intensity=.5*off+.02;scene.environmentIntensity=.22*off+.01;glow.position.set(.1,-.35,1.7);glow.intensity=(9+1.2*Math.sin(q*5))*off;
  camAt([0,.6,9.9-s*1.5-K(u,[3.2,0],[7,.5])],[0,-.05,0]);const br=Math.sin(uq*2.6)*(uq<3.1?1:.35);const wake=uq>3.1,shh=K(uq,[4.1,0],[4.45,1]);
  hija.position.set(0,.12,-.1);hija.set({br,hz:K(uq,[3.3,.26],[3.7,.04]),hx:K(uq,[3.3,.2],[3.7,0]),ear:uq>1.5&&uq<1.75?.35:wake?-.12:Math.sin(uq*2.6)*.03,eye:[K(uq,[5.1,0],[5.25,.92]),K(uq,[3.1,0],[3.3,.55],[3.8,.55],[4,.92])].map((e,i)=>uq>5.7&&uq<5.85?0:e),lx:K(uq,[3.3,-1],[3.6,-1],[3.75,1],[4,1],[4.15,0]),
   L:[-.42,-.62,1.12],R:[.5-shh*.42,-.62+shh*.45,1.12-shh*.12],shh:shh>.5});
  pw.position.set(-.02-shh*.1,-.8+br*.02,.88);pw.rotation.set(-.12,0,.12);pw.scale.setScalar(.86);pw.time(610-Math.pow(cl((uq-5.1)/1.9),1.6)*900+(uq<5.1?Math.floor(q*1)*0:0));
  cap2=()=>{if(u<3)for(let i=0;i<3;i++){const v=((u*.55+i/3)%1);txt('z',690+v*150+Math.sin(v*6)*18,760-v*300,60+v*70,1,{a:Math.sin(v*Math.PI),c:'#cfd8ff',rot:.15})}
   if(u>4.35&&u<6)txt('Shhh…',W/2,420,150,pop(t,17.9+4.35,.4)*cl((6-u)/.12),{c:'#ffd23f'});
   if(u>6)(k=>{txt('PSE E MORI?',W/2,400,150,k);txt('Why did he take it?',W/2,520,54,k,{w:600})})(pop(t,23.9,.35))}}
 if(!(t>=3.3&&t<5))table.position.set(0,-.75,1.6);
 r.render(scene,cam);g.globalAlpha=1;g.drawImage(r.domElement,0,0);g.drawImage(vg,0,0);cap2()}
export const TICK=[12.2,12.65,13.1,13.55,14.0,14.45,15.2,15.65];
