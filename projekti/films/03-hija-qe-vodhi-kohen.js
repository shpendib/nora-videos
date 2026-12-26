// FORMAT 1920x1080
// Episodi 2: Hija që vodhi kohën. Pse e mori hija orën e gjyshit?
const nora2=Nora();scene.add(nora2);extra.push(nora2);
const hatB=sock();hatB.scale.setScalar(1.2);hatB.position.set(.3,1.18,.25);hatB.rotation.z=-.9;nora2.head.add(hatB);
const add=o=>{scene.add(o);extra.push(o);return o};
const stand=add(mesh(new RoundedBoxGeometry(.75,.14,.4,3,.05),M.woodD));
const gift=add(clock(.42,M.green,1,.18));gift.add(ball(M.green,[-.22,-.42,0],.1),ball(M.green,[.22,-.42,0],.1),ball(M.gold,[0,.47,0],.1));
const run=[0,1,2,3].map(i=>add(clock([.42,.34,.5,.38][i],[M.green,M.stripe,M.cream,M.bag][i],i,.2)));
const tearsH=[-1,1].map(s=>{const o=ball(M.tear,[0,0,0],.05);o.castShadow=false;hija.h.add(o);return o});
const moH=hija.h.children.find(o=>o.geometry&&o.geometry.type==='TorusGeometry'&&o.material===M.pupil);
/* the big clock that is a door */
const door=add(new T.Group());const leaf=new T.Group();{const c=clock(2.5,M.gold,0,.35);c.position.x=2.5;c.time(720);leaf.add(c);leaf.c=c;leaf.position.set(-2.5,0,.1);
 const k=document.createElement('canvas');k.width=k.height=512;const q=k.getContext('2d'),a=q.createRadialGradient(256,256,10,256,256,256);a.addColorStop(0,'#fffbe0');a.addColorStop(.28,'#ffd76a');a.addColorStop(.6,'#7a5bd6');a.addColorStop(1,'#1c1650');q.fillStyle=a;q.fillRect(0,0,512,512);for(let i=0;i<90;i++){q.fillStyle='rgba(255,255,255,'+(.4+R()*.6)+')';q.beginPath();q.arc(R()*512,R()*512,1+R()*2.6,0,7);q.fill()}
 const tx=new T.CanvasTexture(k);tx.colorSpace=T.SRGBColorSpace;const d=new T.Mesh(new T.CircleGeometry(2.45,60),new T.MeshBasicMaterial({map:tx}));door.sky=d;door.add(d,mesh(new T.TorusGeometry(2.6,.24,14,64),M.woodD),leaf)}
const eL=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const REST={L:[-.84,-.3,1.3],R:[.84,-.3,1.3]},HUG={L:[-.42,-.62,1.12],R:[.5,-.62,1.12]},PAW={L:[-.5,-.6,1],R:[.5,-.6,1]};
const mood=(m,tear=-1)=>{moH.rotation.z=m<0?0:Math.PI;moH.position.y=m<0?-.25:-.17;moH.scale.setScalar(m>1?1.5:1);tearsH.forEach((o,i)=>{const u=i?tear-.4:tear;o.visible=u>=0&&u<1;const s=i?1:-1;o.position.set(s*(.33+.05*u),-.06-u*.3,.6-.1*u*u);o.scale.set(.05,.07,.045)})};
const hold=(o,sc=.86,y=-.92)=>{hija.updateMatrixWorld(true);o.position.copy(hija.localToWorld(V(-.02,y,1.07)));o.quaternion.copy(hija.getWorldQuaternion(new T.Quaternion()));o.scale.setScalar(sc*hija.scale.x)};
const sit=(x,z,s,ry=0)=>{hija.scale.setScalar(s);hija.position.set(x,-.55+1.25*s,z);hija.rotation.set(0,ry,0)};
const ease=(q,a,b)=>K(q,[a,0],[b,1]);
/* 2D */
function two(a,b,x,y,s,k,o={}){txt(a,x,y,s,k,{c:'#ffd23f',...o});if(b)txt(b,x,y+s*.88,Math.max(44,s*.4),k,{w:600,rot:o.rot||0,a:o.a})}
function heart(x,y,s,a){g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(0,.9);g.bezierCurveTo(-1.5,-.1,-.8,-1.1,0,-.4);g.bezierCurveTo(.8,-1.1,1.5,-.1,0,.9);g.lineWidth=.32;g.lineJoin='round';g.strokeStyle='#1b1024';g.stroke();g.fillStyle='#ff6b7d';g.fill();g.restore()}
const hearts=(u,x,y,n=4)=>{for(let i=0;i<n;i++){const v=(u*.4+i/n)%1;if(u*.4+i/n>=1||i===0)heart(x+Math.sin(i*2.4)*120+Math.sin(v*6+i)*18,y-v*260,20+12*Math.sin(v*3.1),Math.sin(v*Math.PI))}};
function flash(a){if(a<=0)return;g.fillStyle=`rgba(255,240,200,${cl(a)})`;g.fillRect(0,0,W,H)}
function dark(a){if(a<=0)return;g.fillStyle=`rgba(8,5,16,${cl(a)})`;g.fillRect(0,0,W,H)}
function lines(t){g.save();g.strokeStyle='rgba(255,240,210,.16)';g.lineCap='round';const k=Math.floor(t*12);for(let i=0;i<12;i++){const y=(i*173+k*97)%H,x=(i*631+k*389)%W,l=180+(i*71)%260;if(y>300&&y<760)continue;g.lineWidth=4+i%3*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}g.restore()}
const cpy=Object.assign(document.createElement('canvas'),{width:W,height:H});
function rewindFX(t){cpy.getContext('2d').drawImage(out,0,0);const k=Math.floor(t*24);for(let i=0;i<9;i++){const y=(i*151+k*197)%H,h=22+((i*53+k*31)%60),dx=(((i*37+k*61)%120)-60)*2;g.drawImage(cpy,0,y,W,h,dx,y,W,h);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(0,y,W,h*.25)}
 g.fillStyle='rgba(60,120,255,.16)';g.fillRect(0,0,W,H);g.save();g.translate(W/2-370,150);g.lineJoin='round';g.lineWidth=24;g.strokeStyle='#1b1024';g.fillStyle='#ffd23f';g.beginPath();for(const x of[0,80]){g.moveTo(x,0);g.lineTo(x+80,-58);g.lineTo(x+80,58);g.closePath()}g.stroke();g.fill();g.restore();txt('10 sekonda',W/2+110,150,110)}
/* blue night light for the memory and for the stopped clocks */
const night=(k=1)=>{key.color.set(0x8fb0ff);key.intensity=110*k;fill.intensity=.35*k;rim.intensity=2.2*k;rim2.intensity=.3};

/* ---------- scenes: u smooth seconds, q seconds on twos, d length; each returns the 2D layer ---------- */
function chase(u,q,o){const run1=o.dir||1;show(hija,pw,table,nora,...(o.two?[nora2]:[]),...run);table.scale.x=3;
 const p=o.two?P.d:P.a;bg(p,1.5);p.offset.x=run1*(u*.42);
 camAt([0,2.3+Math.sin(u*9)*.03,11.6],[0,1.25,0]);
 const hop=Math.abs(Math.sin(q*8.5)),hx=run1*K(u,[0,o.h0??1.1],[o.d,o.h1??2.9]);
 hija.scale.setScalar(.85);hija.position.set(hx,.55+hop*.75,1.5);const back=o.look(q);hija.rotation.set(0,run1*(back?.35:.95),-run1*(.18-hop*.3));
 mood(1);hija.set({br:hop*2,eye:[1.05,1.05],lx:back?-run1*1:run1*.5,hy:back?-run1*.55:0,ear:-.35,...HUG});hold(pw,.8);
 const n=(m,x,ph)=>{m.position.set(run1*x,Math.abs(Math.sin(q*7+ph))*.28-.15,.1);m.rotation.set(0,run1*.62,-run1*.08);const w=Math.sin(q*7+ph)*.18;m.pose({lean:.25,open:1.05,lx:run1*.2,ly:-.15,brow:.6,ang:.45,mo:.7+.2*Math.sin(q*15+ph),mw:.2,hz:Math.sin(q*7+ph)*.07,L:[-.7,.75+w,1.55],R:[.7,.75-w,1.55]})};
 n(nora,K(u,[0,o.n0??-2.6],[o.d,o.n1??-1.1]),0);if(o.two)n(nora2,K(u,[0,o.m0],[o.d,o.m1]),1.7);
 run.forEach((c,i)=>{let x=((i*4.2-u*9.5*1)%16.8+16.8)%16.8-8.4;c.visible=true;c.position.set(run1*x,-.1+c.scale.x*0+[.0,-.08,.08,-.04][i],2.95);c.rotation.set(0,0,Math.sin(q*20+i*2)*.12)})}
function deal(q,o){show(nora,hija,table,pw,stand);bg(P.a,1.04);pw.position.set(.35,.0,2.3);pw.rotation.set(-.08,0,0);pw.scale.setScalar(.75);stand.position.set(.35,-.5,2.3);glow.position.set(.35,.1,3);glow.intensity=3+Math.sin(q*6)*.6}

const S1=[
/* 1 hook */[4.6,(u,q,d)=>{chase(u,q,{d,look:x=>x>1.7&&x<3.1});return()=>{lines(u);const k=.8+.2*pop(u,0,.4);if(u<3.2)two('NDALO!','Stop!',1330,130,160,k,{rot:-.05});dark((u-d+.2)/.2)}}],
/* 2 title */[4.0,(u,q,d)=>{show(hija,pw);scene.background=new T.Color(0x100b22);key.intensity=60;key.position.set(-3,5,8);rim.intensity=2.4;fill.intensity=.25;scene.environmentIntensity=.1;hija.scale.setScalar(1.05);hija.position.set(-2.55,.15,0);mood(1);const bl=q>1.9&&q<2.05;hija.set({br:Math.sin(q*3),eye:bl?[0,0]:[1,1],lx:K(q,[.5,0],[.8,.9],[2.4,.9],[2.7,0]),hz:-.06,...HUG});hold(pw,.95);pw.time(610-u*u*60);glow.position.set(-2.5,-.4,2.2);glow.intensity=10+Math.sin(q*5);camAt([0,.3,10.2-u*.12],[0,0,0]);
 return()=>{const k=pop(u,.15,.45),k2=pop(u,.45,.45);txt('HIJA QË VODHI',1255,350,128,k,{rot:-.02});txt('KOHËN',1255,520,190,k2,{c:'#ffd23f',rot:-.02});txt('The shadow that stole time',1255,665,54,pop(u,.8,.4),{w:600});txt('Episodi 2',1255,765,54,pop(u,1.1,.4),{w:600,c:'#cfd8ff'});dark(1-u/.2);dark((u-d+.2)/.2)}}],
/* 3 empty box, ticking bag */[8.2,(u,q,d)=>{show(nora,table,box,bag);bg(P.a,1.02+u*.004);box.position.set(-.9,-.55,2.0);const s=u/d;camAt([.5,2.35,10.6-s*.7],[.5,1.42,0]);const h=q>4.1;
 nora.position.x=-.9;bag.position.set(3.25,.4,.9);bag.rotation.y=-.35;let b=0;for(const x of TB)if(q>=x&&q<x+.3)b=Math.sin((q-x)/.3*Math.PI);bag.scale.set(.95*(1+b*.07),.95*(1-b*.09),.95*(1+b*.07));bag.position.y-=b*.08;bag.rotation.z=b*.06;
 const up=K(q,[.5,0],[.85,1],[2.6,1],[3.1,0]);
 nora.pose({dy:K(q,[.3,-.06],[.6,.16],[.9,0]),hx:h?0:K(q,[.3,.3],[.6,-.02],[2.6,0],[3.1,.2]),hy:K(q,[1.1,0],[1.3,-.5],[1.7,-.5],[1.95,.4],[2.4,.4],[2.7,0],[4.1,0],[4.5,.62]),open:h?1.08:q>2.9?.6:1.05,lx:h?.5:0,ly:q<.4?-.45:q>2.9&&!h?-.3:0,brow:h?.9:K(q,[.3,.3],[.6,1],[2.8,1],[3.1,.3]),ang:h?.12:.42,mo:h?(q>5.2?.28:0):K(q,[.4,.1],[.6,1],[2.5,.8],[2.9,0]),mw:h?.12:.2,smile:h?-.2:-1.1,L:eL([-.95,-.2,1.5],[-1.22,2.2,.55],up),R:eL([.95,-.2,1.5],[1.22,2.2,.55],up)});
 return()=>{const k=.8+.2*pop(u,.5,.4);if(u<.9)txt('Pak më herët…',W/2,120,76,1,{a:cl((.9-u)/.2)});if(u>.9&&u<3.3)two('KU ËSHTË ORA?!',"Where's the watch?!",1370,190,116,.8+.2*pop(u,.9,.4),{rot:-.03});TB.forEach((x,i)=>{const a=cl(1-(u-x-.4)/.25);if(u>=x&&a>0)txt(i%2?'tak':'tik',i%2?1680:1500,i%2?330:400,104,pop(u,x,.25),{a,c:'#ffd23f',rot:i%2?.12:-.1})});dark(1-u/.25)}}],
/* 4 opens the bag */[2.8,(u,q,d)=>{show(nora,bag);bg(P.c,1.05+u*.012);key.intensity=140;camAt([0,2.55,8.9-u*.3],[0,1.35,.4]);bag.position.set(0,-.65,2.0);bag.scale.setScalar(1.35);const op=K(q,[.6,0],[1.0,1]);bag.flap.rotation.x=-op*2.7;glow.position.set(0,.95,2);glow.intensity=op*17*(1+.08*Math.sin(q*9));nora.position.set(0,.4,0);
 nora.pose({lean:.55,hx:.28,hz:K(q,[0,-.1],[.7,.08],[1.3,0]),open:op>.4?1.08:.75,ly:-.42,brow:K(q,[0,.1],[1.2,1]),ang:op>.5?.1:-.12,mo:op>.5?K(q,[1,0],[1.2,.75]):0,mw:op>.5?.17:.13,smile:-.2,L:[-1.0,K(q,[0,.3],[1,1.15]),1.5],R:[1.0,K(q,[0,.3],[1,1.15]),1.5]});return()=>{}}],
/* 5 the shadow in the bag */[5.8,(u,q,d)=>{show(nest,hija,pw);nest.scale.set(1.95,1,1);scene.background=new T.Color(0x0c1a20);key.intensity=95;key.position.set(-3,6,9);rim.intensity=1.4;fill.intensity=.5;glow.position.set(.1,-.35,1.7);glow.intensity=9+1.2*Math.sin(q*5);camAt([0,.45,8.3-u*.12],[0,-.12,0]);
 const wake=q>2.2,sh=ease(q,3.2,3.5);mood(1);hija.position.set(0,.12,-.1);hija.set({br:Math.sin(q*2.6)*(wake?.35:1),hz:K(q,[2.3,.26],[2.7,.04]),hx:K(q,[2.3,.2],[2.7,0]),ear:wake?-.12:0,eye:[K(q,[2.9,0],[3.1,.92]),K(q,[2.2,0],[2.4,.55],[2.8,.55],[3,.92])].map(e=>q>4.6&&q<4.75?0:e),lx:K(q,[2.4,-1],[2.8,-1],[2.95,0]),L:HUG.L,R:[.5-sh*.42,-.62+sh*.45,1.12-sh*.12],shh:sh>.5});
 pw.position.set(-.02-sh*.1,-.8,.88);pw.rotation.set(-.12,0,.12);pw.scale.setScalar(.86);
 return()=>{if(u<2.1)for(let i=0;i<3;i++){const v=(u*.55+i/3)%1;txt('z',1180+v*170+Math.sin(v*6)*18,360-v*230,56+v*60,1,{a:Math.sin(v*Math.PI),c:'#cfd8ff',rot:.15})}if(u>3.3)txt('Shhh…',1430,300,150,pop(u,3.3,.4),{c:'#ffd23f',rot:.05});flash(.6-u*4)}}],
/* 6 the touch */[5.0,(u,q,d)=>{const R0=d-.7;const rev=u>R0?Math.max(.3,3.6-(u-R0)*4.6):null;if(rev!==null)q=Math.floor(rev*12)/12;deal(q);camAt([.35,1.95,10.2-q*.1],[.35,1.3,0]);nora.position.x=-1.0;sit(2.0,1.0,.78,-.3);mood(-1);const no=Math.sin(q*13),rc=ease(q,2.2,3.0);
 hija.set({br:Math.sin(q*3),hy:no*.35,lx:-.6,eye:[1.05,1.05],L:[-.95,.25+no*.18,.75],R:[.95,.25-no*.18,.75]});const hit=q>3.05;pw.time(hit?610-Math.pow((q-3.05)*6,2)*28:610);if(hit){glow.intensity=20;pw.rotation.z=Math.sin(q*70)*.03}
 nora.pose({hy:K(q,[1.0,.3],[1.3,.45],[2,.45],[2.3,.3]),hx:.16,lx:.3,ly:-.3,brow:.4,ang:-.12,smile:1.3,mw:.24,lean:rc*.25,L:REST.L,R:eL(REST.R,[1.12,.1,2.25],rc)});
 return()=>{if(u<2.9)two('MOS E PREK!',"Don't touch it!",1430,190,112,.8+.2*pop(u,.25,.4),{rot:-.03});if(rev===null){flash((u-R0+.3)/.3*.9)}else{rewindFX(u);flash(1-(u-R0)*4)}}}],
/* 7 two Noras, and the snatch */[7.4,(u,q,d)=>{show(nora,nora2,hija,table,pw,stand);bg(P.a,1.05);const sn=5.2,go=q>sn;const s=q>1.3&&q<1.6?shake(q,.05):[0,0];camAt([s[0],2.0+s[1],10.4-u*.06],[0,1.35,0]);pw.position.set(0,-.09,2.3);pw.scale.setScalar(.56);stand.position.set(0,-.5,2.3);glow.position.set(0,.1,3);glow.intensity=3;
 nora.position.set(-2.15,0,0);nora2.position.set(2.15,K(q,[.25,-3.6],[.6,.3],[.8,0]),0);nora2.visible=q>.24;const w=q>1.3,turn=K(q,[.9,0],[1.25,1],[3.3,1],[3.6,.55]),sc=K(q,[1.3,0],[1.45,1],[2.7,.8],[3.1,0]),rc=K(q,[3.9,0],[5.0,1],[5.25,1],[5.5,0]);
 const f=(m,o={})=>({hy:m*turn*.62,lx:m*turn*.42,open:w?1.1:.95,brow:w?(sc>.3||go?1.05:.4):.1,ang:go?.35:sc>.3?.25:-.05,mo:go?K(q,[sn,0],[sn+.2,.9]):sc*.95,mw:sc>.1||go?.2:.18,smile:1.1,hx:rc*.12,ly:-rc*.3,lean:rc*.25,L:[-.84,-.3+sc*1.1,1.3],R:[.84,-.3+sc*1.1,1.3],...o});
 const a=f(1),b=f(-1);if(!w&&q>.7)b.R=[1.15,1.5+Math.sin(q*13)*.18,.9];a.R=eL(a.R,[1.75,.05,2.15],rc);b.L=eL(b.L,[-1.75,.05,2.15],rc);if(go){const e=K(q,[sn+.15,0],[sn+.6,1]);a.hy=.62+e*.1;a.lx=.45;b.hy=K(q,[sn+.2,-.6],[sn+.6,.62]);b.lx=K(q,[sn+.2,-.4],[sn+.6,.45]);a.ang=b.ang=.3}
 nora.pose(a);nora2.pose(b);
 mood(-1);const jx=K(q,[sn+.35,0],[sn+1.0,6.6]),jy=K(q,[sn-.35,0],[sn-.1,.35],[sn+.1,.1],[sn+.55,1.7],[sn+1,.5]);sit(jx,go?1.55:.7,.84,go?.7:0);hija.position.y+=jy;const lk=q<1.4?0:q<1.9?-1:q<2.4?1:q<2.9?-1:q<3.4?1:0;hija.set({br:Math.sin(q*3),eye:q<.6?[0,0]:[1.1,1.1],lx:lk,hy:lk*.4,ear:w?-.2:0,...(go?HUG:w?{L:[-.55,.12,.6],R:[.55,.12,.6]}:PAW)});if(go)hold(pw,.84);
 return()=>{if(u>1.4&&u<3.6)two('DY NORA?!','Two Noras?!',W/2,130,130,pop(u,1.4,.35)*cl((3.6-u)/.12));if(u>sn+.2)txt('HOP!',W/2+K(u,[sn+.2,0],[sn+1,300]),100,150,pop(u,sn+.2,.3),{c:'#ffd23f',rot:.08});flash(1-u/.25)}}],
/* 8 second chase and bump */[4.2,(u,q,d)=>{chase(u,q,{d,dir:-1,two:1,look:x=>x>1.2&&x<2.4,h0:1.7,h1:4.4,n0:-1.0,n1:-.2,m0:-4.6,m1:-3.0});return()=>{lines(u);dark((u-d+.12)/.12)}}],
/* 9 time stops */[7.4,(u,q,d)=>{show(nora,nora2,table,cuckoo,...run);bg(P.b,1.04+u*.004);night(1);camAt([0,2.1,10.8-u*.1],[0,1.4,0]);const f=q<.9;const fr=Math.min(q,.9);
 run.forEach((c,i)=>{c.position.set([-4.5,-.95,1.15,4.5][i],[1.5,.55,.5,1.3][i]+Math.sin(fr*3+i)*.1,[.6,.2,.2,.7][i]);c.rotation.set(.2*i,.3-i*.2,fr*2+i);c.time(610)});
 cuckoo.position.set(0,1.95,1.7);cuckoo.scale.setScalar(.95);cuckoo.rotation.set(.1,-.4,.25);const poke=K(q,[3.6,0],[4.2,1],[4.7,1],[5.1,0]);cuckoo.rotation.z+=q>4.2&&q<4.35?.06:0;
 nora.position.set(-2.45,-.05,0);nora2.position.set(2.45,-.05,0);const lk=K(q,[1.0,0],[1.3,1],[1.9,1],[2.2,-1],[2.8,-1],[3.1,.8]);
 nora.pose({hy:lk*.5,lx:lk*.4,ly:.2,hx:-.06,open:1.06,brow:.9,ang:.25,mo:q>5.4?.55:.25,mw:.13,L:REST.L,R:eL(REST.R,[1.85,1.2,1.5],poke)});
 nora2.pose({hy:q<3.2?-lk*.45:-.5,lx:q<3.2?-lk*.4:-.4,ly:.25,hx:-.08,open:1.06,brow:.9,ang:.25,mo:.2,mw:.12,...REST});
 return()=>{if(u<1.5)['tik','tak','ti…'].forEach((s,i)=>{const x=.15+i*.45;if(u>x)txt(s,700+i*260,120,100-i*14,pop(u,x,.2),{a:cl((1.7-u)/.2)*(1-i*.2),c:'#cfd8ff'})});if(u>2.0&&u<6.6)two('KOHA U NDAL!','Time has stopped!',W/2,905,130,pop(u,2.0,.35)*cl((6.6-u)/.12));dark(1-u/.12);dark((u-d+.4)/.4)}}],
/* 10 finds him */[7.0,(u,q,d)=>{show(hija,pw,nora,table);bg(P.b,1.35);night(.55);table.scale.x=3;camAt([0,1.6,8.9-u*.1],[0,.95,0]);sit(1.35,1.2,.95,-.12);const see=q>3.6;mood(-1,q<3.4?(q*.55)%1.4:-1);
 hija.set({br:Math.sin(q*6)*.8,hz:see?0:.14,hx:see?-.02:.24,hy:see?-.4:0,lx:see?-.9:0,ear:see?-.1:.55,eye:see?[1.05,1.05]:q<.7?[0,0]:[.5,.5],...HUG});hold(pw,.86);glow.position.set(1.3,-.1,2.8);glow.intensity=7+Math.sin(q*4);
 nora.position.set(K(q,[2.3,-6],[3.3,-2.2]),-.42,-.1);nora.pose({hy:.5,hz:-.1,lx:.4,ly:-.15,open:1,brow:K(q,[3.6,.9],[4.6,.6]),ang:K(q,[3.6,.2],[4.6,.5]),mo:q>4.3&&q<5.4?.35:0,mw:.13,smile:-.4,L:[-.84,.1,1.3],R:[.84,.1,1.3]});
 return()=>{if(u<2.2)txt('snif…',1500,250,92,pop(u,.5,.3)*cl((2.2-u)/.12),{c:'#cfd8ff',rot:.06});if(u>4.2)two('PSE E MORE?','Why did you take it?',1370,105,100,pop(u,4.2,.35));dark(1-u/.4);flash((u-d+.4)/.4)}}],
/* 11 memory: alone */[6.4,(u,q,d)=>{show(hija,table);bg(P.d,1.02+u*.005);night(.9);table.scale.x=3;camAt([0,2.0,12.6-u*.22],[0,1.2,0]);sit(0,1.0,.55);mood(-1);const l=K(q,[.8,0],[1.2,-1],[2.1,-1],[2.6,1],[3.5,1],[3.9,0]);const s=ease(q,4.1,4.7);
 hija.set({br:q>4?Math.sin((q-4)*3)*2:Math.sin(q*2),hy:l*.55,lx:l*.9,hx:s*.32,ear:.25+s*.4,eye:q>4.5?[.4,.4]:[.95,.95],...PAW});return()=>{memo();if(u>.7)two('Dikur isha vetëm…','Once, I was all alone…',W/2,130,104,1,{a:cl((u-.7)/.5)*cl((d-u)/.3),c:'#cfd8ff'});flash(1-u/.5)}}],
/* 12 memory: the ticking */[5.6,(u,q,d)=>{show(hija,table,pw,stand);bg(P.d,1.1);night(.8);table.scale.x=3;camAt([.3,1.6,9.0-u*.15],[.3,.85,0]);const go=ease(q,2.9,4.5),hop=q>2.9&&q<4.5?Math.abs(Math.sin((q-2.9)*Math.PI/.533)):0;
 let b=0;for(const x of TM)if(q>=x&&q<x+.3)b=Math.sin((q-x)/.3*Math.PI);pw.position.set(2.35,.02,1.7);pw.scale.setScalar(.75*(1+b*.06));pw.rotation.z=b*.05;pw.time(610+Math.floor(q*2)*.4);stand.position.set(2.35,-.5,1.7);glow.position.set(2.3,.2,2.6);glow.intensity=9+b*9;
 sit(-1.7+go*2.45,1.2,.72,go>0?.5:0);hija.position.y+=hop*.45;mood(q>2.2?1:-1);const h=q>.75;hija.set({br:Math.sin(q*3),hx:h?0:.3,hy:h?.45*ease(q,.75,1.1):0,lx:h?.9:0,ear:h?-.2:.6,eye:h?[1.08,1.08]:[.4,.4],...PAW,...(q>4.5?{R:eL(PAW.R,[.75,-.1,1.2],ease(q,4.5,4.9))}:{})});
 return()=>{memo();TM.forEach((x,i)=>{const a=cl(1-(u-x-.4)/.25);if(u>=x&&a>0)txt(i%2?'tak':'tik',i%2?1600:1420,i%2?270:340,104,pop(u,x,.25),{a,c:'#ffd23f',rot:i%2?.12:-.1})})}}],
/* 13 memory: like a heart */[6.0,(u,q,d)=>{show(hija,pw,table);bg(P.d,1.2);night(.6);table.scale.x=3;const w=ease(q,.2,2);key.color.lerp(new T.Color(0xffc98a),w);key.intensity=70+w*90;camAt([0,1.3,7.9-u*.13],[0,.72,0]);sit(-1.35,1.2,.95);mood(2);let b=0;for(const x of TH)if(q>=x&&q<x+.3)b=Math.sin((q-x)/.3*Math.PI);
 const c=q>1.6;hija.set({br:Math.sin(q*2.4),hz:c?.2*ease(q,1.6,2.2):0,hx:.1,ear:Math.sin(q*2.4)*.03,eye:c?[0,0]:[.9,.9],...HUG});hold(pw,.86*(1+b*.04));glow.position.set(-1.35,-.1,2.8);glow.intensity=8+b*7;
 return()=>{memo();if(u>.5){const a=cl((u-.5)/.4)*cl((d-.3-u)/.3);txt('Tik-tak…',1400,270,120,1,{a,c:'#ffd23f'});two('si një zemër.','Like a heartbeat.',1400,415,120,1,{a:cl((u-1.3)/.4)*cl((d-.3-u)/.3)})}hearts(u,1400,840,4);flash((u-d+.4)/.4)}}],
/* 14 Nora understands */[4.0,(u,q,d)=>{show(nora);bg(P.c,1.15+u*.01);key.intensity=190;camAt([0,1.95,7.6-u*.18],[0,1.78,0]);const id=q>2.3;nora.pose({hz:K(q,[0,.12],[2.2,.12],[2.5,-.05]),hy:.18,lx:.25,ly:K(q,[2.2,-.15],[2.5,.35]),open:id?1.08:q>1.2&&q<1.35?0:.8,brow:id?1:.35,ang:id?-.1:.5,mo:id?.45:0,mw:id?.19:.17,smile:.9,tear:q<.3||q>2.1?-1:(q-.3)*.55,L:null,R:id?[.95,K(q,[2.3,.4],[2.6,1.35]),1.15]:null});
 return()=>{if(u>2.4){const k=pop(u,2.4,.3);txt('!',1430,250,240,k,{c:'#ffd23f',rot:.1})}flash(1-u/.4)}}],
/* 15 the gift */[9.6,(u,q,d)=>{show(nora,hija,table,pw,gift);bg(P.a,1.05);camAt([0,1.95,9.9-u*.08],[0,1.22,0]);nora.position.x=-1.9;sit(1.95,1.1,.85,-.2);const show1=ease(q,.4,1.0),giv=ease(q,5.4,6.3),ret=ease(q,3.9,4.9),got=q>6.35;
 const g0=[-.15,K(q,[.4,-1.6],[1.0,.75]),2.0];mood(q>2.6?2:-1);const bl=q>2.0&&q<2.15;
 hija.set({br:Math.sin(q*3)*(got?1.4:1),hy:got?0:-.4,lx:got?0:-.85,hz:got?.16*Math.sin(q*3):0,ear:-.1,eye:bl?[0,0]:got&&q>7?[0,0]:[1.08,1.08],L:got?HUG.L:q>3.8&&q<5.0?[-.75,-.55,1.25]:HUG.L,R:q>2.5&&q<3.7?[.12,-.3,1.0]:HUG.R});
 hold(pw,.86);if(ret>0){pw.position.lerp(V(-1.05,.0,2.45),ret);pw.quaternion.slerp(new T.Quaternion(),ret);pw.scale.setScalar(.73)}
 hold(gift,1.0,-.75);const end=gift.position.clone(),gs=gift.scale.x;gift.position.copy(V(...g0)).lerp(end,giv);gift.position.y+=Math.sin(giv*Math.PI)*.35;gift.scale.setScalar(1+(gs-1)*giv);gift.rotation.set(0,(1-giv)*.25,got?0:Math.sin(q*5)*.05);gift.time(610+Math.floor(q*2));
 const rl=ease(q,6.3,6.8);nora.pose({hy:.36,lx:.3,ly:-.05,hz:got?.1*Math.sin(q*3):-.04,brow:.5,ang:-.15,open:.98,mo:(q>1.1&&q<1.9)||(got&&q>7&&q<8.4)?.45:0,mw:.21,smile:1.4,L:REST.L,R:eL([Math.min(1.75+giv*.8,2.4),Math.max(-.12,gift.position.y-.62),1.7],REST.R,rl)});if(got){glow.position.set(1.9,.3,2.8);glow.intensity=6}
 return()=>{if(u>1.1&&u<2.6)two('PËR TY!','For you!',1200,130,130,pop(u,1.1,.35)*cl((2.6-u)/.1));if(u>2.7&&u<4.0)txt('Për mua?',1440,190,104,pop(u,2.7,.3)*cl((4-u)/.1),{rot:.05});if(got){hearts(u-6.35,1740,640,4);if(u>6.9)two('Faleminderit!','Thank you!',1330,130,116,pop(u,6.9,.35))}}}],
/* 16 all together, the watch goes mad */[6.0,(u,q,d)=>{show(nora,nora2,hija,table,box,pw,gift);bg(P.a,1.04);box.scale.setScalar(.8);const mad=q>2.9,s=mad?shake(q,.025):[0,0];camAt([s[0],2.15+s[1],10.6-u*.12],[0,1.3,0]);
 nora.position.x=-2.8;nora2.position.x=2.8;box.position.set(0,-.55,2.35);sit(0,.35,.8);hija.position.y+=.35;mood(mad?-1:2);const put=ease(q,.3,1.2);pw.position.set(-.9*(1-put),.75-put*.75+Math.sin(put*3.14)*.4,2.5-put*.1);pw.rotation.set(-.45*put-.05,0,mad?Math.sin(q*60)*.05:0);pw.scale.setScalar(.66);pw.time(mad?610+Math.pow((q-2.9)*7,2)*6:610);if(mad)pw.position.y+=Math.min(.35,(q-2.9)*.5);
 glow.position.set(0,.4,3.2);glow.intensity=mad?14+Math.sin(q*30)*4:4;const back=q>4.6;
 const f=m=>({hy:m*(mad?.45:.3),lx:m*.35,ly:mad?-.2:-.1,open:mad?1.1:.95,brow:mad?1:.4,ang:mad?.2:-.1,mo:mad?.6:0,mw:.18,smile:1.4,L:mad?[-.9,.8,1.2]:REST.L,R:mad?[.9,.8,1.2]:REST.R});const a=f(1),b=f(-1);if(!mad)a.R=eL([1.75,.35,2.0],REST.R,ease(q,1.2,1.8));if(back){a.hy=.1;b.hy=-.1;a.ly=b.ly=.4;a.lx=b.lx=0;a.hx=b.hx=-.2}
 nora.pose(a);nora2.pose(b);hija.set({br:Math.sin(q*3),eye:mad?[1.1,1.1]:[0,0],lx:0,ear:mad?-.3:0,hx:mad?.2:0,...HUG});hold(gift,.95,-.72);if(mad)gift.visible=true;
 return()=>{if(u>.5&&u<2.7)two('Në vendin e vet!','Back where it belongs!',W/2,105,90,pop(u,.5,.35)*cl((2.7-u)/.1));if(mad&&u<4.6)txt('TIK-TAK-TIK-TAK!',W/2,130,120,pop(u,2.9,.3)+.02*Math.sin(u*40),{c:'#ffd23f',rot:.01*Math.sin(u*50)});flash((u-d+.25)/.25*.8)}}],
/* 17 the door behind the clock */[9.4,(u,q,d)=>{show(door,nora,nora2,hija);bg(P.d,1.02);night(.7);const z=ease(u,1.5,6.5);camAt([0,1.55+z*.15,12.8-z*2.4],[0,1.75,0]);door.position.set(0,2.35,-2.6);const op=K(q,[1.4,0],[1.9,.1],[2.4,.1],[4.6,1]);leaf.rotation.y=-op*1.95;leaf.c.time(720-(1-cl(q/1.3))*140);door.sky.rotation.z=q*.12;
 glow.position.set(0,2.2,-1.2);glow.distance=14;glow.intensity=op*90;glow.color.set(0xffd070);
 for(const[m,x,s]of[[nora,-3.0,1],[nora2,3.0,-1]]){m.position.set(x,-.75,1.7);m.scale.setScalar(.9);m.rotation.y=Math.PI-s*.22;const w=q>5.4?ease(q,5.4,5.8):0;m.pose({hy:-s*(.1+w*.0),hz:s*.05*Math.sin(q*2),hx:-.12,L:[-.9,-.3+op*1.3,1.1],R:[.9,-.3+op*1.3,1.1]})}
 hija.scale.setScalar(.72);hija.position.set(0,.02,2.1);hija.rotation.y=Math.PI-K(q,[5.0,0],[5.5,2.7],[7.2,2.7]);mood(-1);hija.set({br:Math.sin(q*3),hx:q<5?-.2:0,eye:[1.1,1.1],lx:0,ear:-.2,...PAW});
 return()=>{const r=ease(u,2.2,4.8);if(r>0){g.save();g.globalCompositeOperation='screen';g.translate(W/2,H*.4);for(let i=0;i<10;i++){const a=i/10*6.283+u*.1;g.fillStyle=`rgba(255,215,120,${.07*r})`;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a-.12)*1500,Math.sin(a-.12)*1500);g.lineTo(Math.cos(a+.12)*1500,Math.sin(a+.12)*1500);g.fill()}g.restore()}
  if(u>5.6)two('ÇKA KA ATY?',"What's in there?",W/2,110,136,pop(u,5.6,.35));if(u>7.0)txt('Vazhdon…',W/2+560,H-110,84,pop(u,7.0,.35),{rot:-.03});flash(.8-u*3);dark((u-d+.6)/.6)}}],
];
function memo(){g.fillStyle='rgba(70,90,190,.10)';g.fillRect(0,0,W,H);const q=g.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.0);q.addColorStop(0,'rgba(190,205,255,0)');q.addColorStop(1,'rgba(190,205,255,.38)');g.fillStyle=q;g.fillRect(0,0,W,H)}
const TB=[4.0,4.45,4.9,5.35,5.8,6.25,6.7,7.15],TM=[.6,1.05,1.5,1.95,2.4,2.85,3.3,3.75,4.2,4.65],TH=[.4,1.3,2.2,3.1,4.0,4.9];
let acc=0;const ST=S1.map(([d,f])=>{const s=acc;acc+=d;return[s,d,f]});const DUR=acc;window.DUR=DUR;window.STARTS=ST.map(s=>+s[0].toFixed(3));
const init0=window.init;window.init=async()=>{await init0();P.d=plate(0,2,10,.5,11);for(const k in P)P[k].wrapS=T.MirroredRepeatWrapping};
function draw(t){const bt=Math.floor(t*12+1e-6);bump.offset.set((bt*.37)%1,(bt*.61)%1);
 for(const n of[nora,nora2]){n.position.set(0,0,0);n.rotation.set(0,0,0);n.scale.setScalar(1)}hija.position.set(0,0,0);hija.rotation.set(0,0,0);hija.scale.setScalar(1);pw.rotation.set(0,0,0);pw.time(610);nest.scale.set(1,1,1);box.scale.setScalar(1);box.position.set(0,-.55,2.1);bag.rotation.set(0,0,0);bag.scale.setScalar(1);bag.flap.rotation.set(0,0,0);cuckoo.rotation.set(0,0,0);
 table.position.set(0,-.75,1.6);table.scale.set(2.4,1,1);run.forEach(c=>c.rotation.set(0,0,0));
 key.color.set(0xffc98a);key.intensity=260;key.position.set(-4,7.5,7);rim.intensity=2.6;rim2.intensity=1.1;fill.intensity=.55;glow.intensity=0;glow.distance=8;glow.color.set(0xffb84a);scene.environmentIntensity=.22;scene.backgroundIntensity=1;
 const s=ST.findLast(x=>t>=x[0]-1e-6)||ST[0],u=Math.min(t-s[0],s[1]),q=Math.floor(u*12+1e-6)/12;const after=s[2](u,q,s[1]);
 r.render(scene,cam);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(r.domElement,0,0);g.drawImage(vg,0,0);after&&after()}
