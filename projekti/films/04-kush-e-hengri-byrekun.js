// Short 3: Kush e hëngri byrekun? Gjurmët çojnë te zogu kuku, por në errësirë dikush tjetër po përtypet.
const add=o=>{scene.add(o);extra.push(o);return o};
const TOP=-.55; // sipërfaqja e tavolinës
/* tepsia dhe byreku */
const steel=new T.MeshStandardMaterial({color:0xb9bec8,metalness:.8,roughness:.35,envMapIntensity:3}),crust=clay(0xdc9238,{roughness:.55}),crustD=clay(0xb8691f),filo=clay(0xf3cf86);
const pan=add(new T.Group()),pie=new T.Group(),rest=new T.Group();{
 pan.add(mesh(new T.CylinderGeometry(1.12,1.02,.1,56),steel),mesh(new T.TorusGeometry(1.12,.075,12,64),steel,[0,.12,0]).rotateX(Math.PI/2));
 const sp=(a0,a1)=>{const p=[];for(let i=0;i<=120;i++){const a=a0+(a1-a0)*i/120,q=.08+a*.0385;p.push(V(Math.cos(a)*q,.2+.012*Math.sin(a*9),Math.sin(a)*q))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),260,.128,14)};
 pie.add(mesh(sp(.6,23),crust));for(let i=0;i<46;i++){const a=1.5+i*.47,q=.08+a*.0385;pie.add(ball(i%3?filo:crustD,[Math.cos(a)*q,.325,Math.sin(a)*q],[.035,.014,.022]))}
 rest.add(mesh(sp(20.6,21.7),crust));for(let i=0;i<26;i++){const a=R()*6.28,q=Math.sqrt(R())*.88;rest.add(ball([crust,filo,crustD][i%3],[Math.cos(a)*q,.09,Math.sin(a)*q],[.03+R()*.05,.03+R()*.02,.03+R()*.04]))}
 pan.add(pie,rest)}
const panAt=(x,z,tilt,full,s=1)=>{pan.position.set(x,TOP+.08+Math.sin(tilt)*1.08*s,z);pan.rotation.set(tilt,0,0);pan.scale.setScalar(s);pie.visible=full;rest.visible=!full};
/* gjurmët: tre gishta (zogu) dhe putra e rrumbullakët (hija) */
const ink=new T.MeshStandardMaterial({color:0x160d22,roughness:.45});
const birdPrint=()=>{const o=new T.Group();for(const a of[-.6,0,.6])o.add(cap(V(0,0,0),V(Math.cos(a)*.34,0,Math.sin(a)*.34),.05,ink));o.add(cap(V(0,0,0),V(-.16,0,0),.045,ink));o.scale.y=.35;return add(o)};
const prints=Array.from({length:7},birdPrint);
const paw=add(new T.Group());paw.add(ball(ink,[0,0,.06],[.24,.02,.2]));for(let i=0;i<4;i++)paw.add(ball(ink,[-.27+i*.18,0,-.2-(i%3?.09:0)],[.085,.02,.1]));
const front=add(mesh(new T.BoxGeometry(12,3.2,.1),M.woodD,[0,-2.5,3.0]));
/* llupa me syrin e madh */
const lens=new T.Group(),bigEye=eye(.5,M.iris,M.skin);{bigEye.scale.z=.55;const h=cap(V(.42,-.5,0),V(.95,-1.15,.05),.085,M.woodD);lens.add(ball(M.skin,[0,0,-.12],[.66,.66,.2]),bigEye,mesh(new T.TorusGeometry(.68,.085,14,56),M.gold,[0,0,.12]),h)}
lens.position.set(.42,.0,1.35);nora.head.add(lens);
/* shtëpia e zogut kuku */
const house=add(new T.Group()),door=new T.Group();{
 house.add(mesh(new RoundedBoxGeometry(1.7,2.5,1.0,4,.08),M.wood,[0,1.25,0]));
 for(const s of[-1,1]){const o=mesh(new RoundedBoxGeometry(1.5,.18,1.3,3,.05),M.stripe,[s*.55,2.72,.05]);o.rotation.z=-s*.62;house.add(o)}
 const ga=new T.Shape();ga.moveTo(-.85,0);ga.lineTo(.85,0);ga.lineTo(0,.62);house.add(mesh(new T.ExtrudeGeometry(ga,{depth:.8,bevelEnabled:false}),M.wood,[0,2.42,-.4]));
 const c=clock(.55,M.gold,0,.14);c.position.set(0,.78,.52);c.time(610);house.add(c);
 const hole=new T.Mesh(new T.CircleGeometry(.5,40),new T.MeshBasicMaterial({color:0x120a10}));hole.position.set(0,1.92,.515);house.add(hole,mesh(new T.TorusGeometry(.5,.07,12,44),M.woodD,[0,1.92,.52]));
 const d=mesh(new T.CylinderGeometry(.47,.47,.08,40),M.green,[.47,0,0]);d.rotation.x=Math.PI/2;door.add(d,ball(M.gold,[.8,0,.07],.06));door.position.set(-.47,1.92,.56);house.add(door)}
/* zogu i ngopur */
const fat=add(bird());{const c=fat.children;c[0].scale.set(.86,.76,.74);c[0].position.set(0,-.42,-.02);c[1].scale.setScalar(.42);c[1].position.y=.32;c[2].position.set(0,.22,.76);
 for(const[e,w,s]of[[3,4,-1],[5,6,1]]){c[e].position.set(s*.18,.42,.53);c[e].scale.setScalar(1.25);c[w].position.set(s*.84,-.3,.05);c[w].scale.set(.12,.34,.38)}
 fat.eyes=[c[3],c[5]];fat.beak=c[2];fat.add(ball(M.cream,[0,-.5,.2],[.62,.55,.58]));
 for(const s of[-1,1])for(const a of[-.6,0,.6])fat.add(cap(V(s*.34,-1.13,.35),V(s*.34+Math.sin(a)*.26,-1.13,.35+Math.cos(a)*.3),.05,M.orange));
 for(const[x,y,z,s]of[[-.17,.1,.6,.05],[.17,.09,.6,.045],[.2,-.12,.74,.06],[-.25,-.2,.74,.05],[.02,-.3,.79,.055]])fat.add(ball(crust,[x,y,z],s))}
/* sytë e panjohur */
const whoM=new T.MeshBasicMaterial({color:0x35d79a}),blk=new T.MeshBasicMaterial({color:0x020103});
const who=add(new T.Group());who.e=[-1,1].map(s=>{const e=eye(.42,whoM,blk,.0001);e.children[0].material=whoM;e.position.x=s*.62;const p=new T.Mesh(S,M.pupil);p.scale.set(.17,.2,.05);p.position.z=.41;e.add(p);e.p=p;who.add(e);return e});
const HL=[-.5,-.6,1],HR=[.5,-.6,1],NL=[-.84,-.3,1.3],NR=[.84,-.3,1.3];
const loc=(o,s,x,y,z)=>[(x-o.position.x)/s,(y-o.position.y)/s,(z-o.position.z)/s];
function two(a,b,y,s,k,o={}){txt(a,W/2,y,s,k,{c:'#ffd23f',...o});if(b)txt(b,W/2,y+s*.86,54,k,{w:600,rot:o.rot||0})}

const SC=[
/* 1 tepsia bosh */[3.2,(u,q)=>{show(nora,table,pan);bg(P.a,1.02+u*.012);const sh=q>.1&&q<.5?shake(q,.045):[0,0];camAt([sh[0],2.35+sh[1],12.9-u*.35],[0,1.45,0]);
 panAt(0,2.3,.82,false,.86);const up=K(q,[1.7,1],[2.05,0]);
 nora.pose({dy:K(q,[0,.12],[.3,0]),hx:K(q,[0,.05],[1.5,.05],[1.9,.2]),hy:K(q,[1.0,0],[1.2,-.3],[1.45,.3],[1.7,0]),open:1.08,ly:K(q,[0,-.42],[.8,-.42],[1,0],[1.7,0],[1.95,-.42]),lx:K(q,[1,0],[1.2,-.4],[1.45,.4],[1.7,0]),brow:1,ang:.35,mo:K(q,[0,.9],[1.6,.8],[2.1,.45],[3,.6]),mw:.21,
  L:[-1.22+.24*(1-up),.12+2.08*up,.55+1.65*(1-up)],R:[1.22-.24*(1-up),.12+2.08*up,.55+1.65*(1-up)]});
 return()=>{const k=.8+.2*pop(u,0,.4);txt('KUSH E HËNGRI',W/2,215,118,k,{rot:-.03});txt('BYREKUN?!',W/2,370,156,k,{c:'#ffd23f',rot:-.03});txt('Who ate the pie?!',W/2,490,52,k,{w:600,rot:-.03})}}],
/* 2 gjurmët dhe llupa */[3.0,(u,q)=>{show(nora,table,front,...prints);lens.visible=true;bg(P.a,1.05);const s=u/3;camAt([0,4.3,13.2],[0,1.2,.4]);
 prints.forEach((p,i)=>{const k=pop(q,.15+i*.3,.25);p.visible=k>.02&&i<6;p.position.set(-1.6+i*.6,TOP+.01,2.35+(i%2?.32:-.12));p.rotation.y=.12*(i%2?1:-1);p.scale.set(k*1.1,k*.35,k*1.1)});
 const x=K(q,[0,-.75],[2.4,-.1]);nora.scale.setScalar(.92);nora.position.set(x,.1+Math.abs(Math.sin(q*7))*.05,-.1);bigEye.set(q>1.1&&q<1.25?0:1.02,K(q,[0,-.25],[2.4,.3]),-.45);
 nora.pose({hx:.3,lean:.45,hz:Math.sin(q*3)*.06,open:.9,lx:K(q,[0,-.2],[2.4,.3]),ly:-.5,brow:K(q,[0,.5],[2,.9]),ang:-.1,mo:.18,mw:.12,L:[-.95,-.35,1.3],R:[1.3,.72,1.75]});
 return()=>two('GJURMË!','Footprints!',300,150,pop(u,.35,.35),{rot:.04})}],
/* 3 a ishe ti? */[3.2,(u,q)=>{show(nora,hija,table,front,...prints);bg(P.a,1.04);camAt([0,2.9,14.4-u*.15],[.05,1.5,.2]);
 prints.forEach((p,i)=>{p.visible=i<4;p.position.set(-1.35+i*.6,TOP+.01,2.55+(i%2?.24:-.1));p.rotation.y=.12*(i%2?1:-1);p.scale.set(1,.35,1)});
 nora.scale.setScalar(.84);nora.position.set(-.9,.02,-.2);const no=q>1.15,w=no?Math.sin((q-1.15)*12):0,pt=K(q,[.1,0],[.35,1]);
 nora.pose({hy:.42,hx:.05,lx:.38,ly:-.2,open:no?1:.72,brow:no?.6:.15,ang:no?.15:.5,mo:q>.3&&q<1.1?.5:0,mw:.16,smile:-.7,L:[-1.0,-.2,1.0],R:[.95+pt*.3,-.2+pt*.75,1.2+pt*.35]});
 hija.scale.setScalar(.86);hija.position.set(1.12,.46+(q>.3&&q<.6?Math.sin((q-.3)/.3*Math.PI)*.25:0),1.0);hija.rotation.y=-.2;
 hija.set({br:Math.sin(q*3),eye:[1.05,1.05],lx:no?0:-.8,hy:no?w*.38:-.3,ear:no?0:-.3,L:no?[-.95,.2+w*.16,.75]:HL,R:no?[.95,.2-w*.16,.75]:HR});
 return()=>{const a=cl((1.2-u)/.1);txt('TI?!',W/2,330,190,pop(u,.25,.3)*a,{c:'#ffd23f',rot:-.05});txt('Jo, jo, jo!',W/2,330,140,pop(u,1.35,.3),{c:'#cfd8ff',rot:.04})}}],
/* 4 krahasimi */[2.8,(u,q)=>{show(hija,table,prints[0],paw);bg(P.b,1.1);camAt([0,4.1,10.2-u*.12],[0,.85,1.2]);
 prints[0].visible=true;prints[0].position.set(-.72,TOP+.01,2.6);prints[0].rotation.y=1.57;prints[0].scale.set(1.75,.5,1.75);
 const dn=K(q,[.3,0],[.62,1],[.85,1],[1.2,0]);paw.visible=q>.6;paw.position.set(.72,TOP+.015,2.5);paw.scale.setScalar(1.25);
 hija.scale.setScalar(.95);hija.position.set(.05,.5,.2);const hd=loc(hija,.95,.72,TOP+.16,2.42),up=[.95,.15,.85];
 hija.set({br:Math.sin(q*3),eye:q>1.5&&q<1.62?[0,0]:[1,1],lx:q<1.2?.6:0,hx:q<1.2?.28:.05,hy:q<1.2?.15:0,hz:q>1.2?Math.sin(q*5)*.07:0,L:HL,R:up.map((a,i)=>a+(hd[i]-a)*dn)});
 return()=>two("S'ËSHTË AI!","It's not him!",300,136,pop(u,1.0,.35),{rot:-.03})}],
/* 5 shtëpia e zogut */[2.7,(u,q)=>{show(nora,hija,house,table,front,...prints);bg(P.c,1.04);const rb=q>1.1?Math.sin(q*55)*.03*cl((q-1.1)):0;camAt([0,3.0,16.2-u*.55],[0,1.6,.3]);
 house.position.set(rb,TOP,.9);house.rotation.z=rb*.6;house.scale.setScalar(.9);door.rotation.y=q>1.1?-Math.abs(Math.sin(q*18))*.14:0;
 prints.forEach((p,i)=>{p.visible=i<4;p.position.set((i%2?.2:-.2),TOP+.01,3.05-i*.42);p.rotation.y=1.57;p.scale.set(.85,.35,.85)});
 nora.scale.setScalar(.72);nora.position.set(-1.32,.06,-.1);nora.pose({hy:.5,hx:-.02,hz:-.08,lx:.42,ly:.1,open:q>1.1?1.08:.85,brow:q>1.1?1:.3,ang:.05,mo:q>1.1?.35:0,mw:.13,smile:-.2,L:[-.95,-.3,1.2],R:[.85,-.3,1.5]});
 hija.scale.setScalar(.74);hija.position.set(1.5,.36,1.0);hija.rotation.y=-.35;hija.set({br:Math.sin(q*3),eye:[1,1],lx:-.8,hy:-.35,hx:-.12,ear:q>1.1?-.25:0,L:HL,R:HR});
 return()=>two('KUSH JETON KËTU?','Who lives here?',300,100,pop(u,.25,.35),{rot:.02})}],
/* 6 zogu */[3.4,(u,q)=>{show(nora,hija,house,table,front,fat);bg(P.c,1.08);const sh=q>.08&&q<.45?shake(q,.06):[0,0];camAt([sh[0],2.9+sh[1],15.6-u*.25],[0,1.6,.3]);house.scale.setScalar(.9);house.position.set(0,TOP,.4);door.rotation.y=-2.3;
 const o=pop(q,.0,.5),hk=q>1.7&&q<2.0?Math.sin((q-1.7)/.3*Math.PI):0;fat.position.set(0,1.35+hk*.22,1.15+o*.75);fat.scale.set(1.0*o*(1-hk*.08),1.0*o*(1+hk*.14),1.0*o);fat.rotation.set(-.05,Math.sin(q*2.4)*.12,Math.sin(q*5)*.05);
 fat.eyes.forEach(e=>e.set(hk>.2?1.1:q<1.7?K(q,[.4,1],[1,.5]):K(q,[2,1],[2.5,.62]),q>2.3?-.35:0,q>2.3?-.2:0));fat.beak.scale.setScalar(1+hk*.5);
 nora.scale.setScalar(.72);nora.position.set(-1.34,-.02,-.1);nora.pose({hy:.42,lx:.35,ly:.05,open:1.1,brow:1.1,ang:.1,mo:q<2.3?.85:.3,mw:.19,L:[-1.0,.7,1.1],R:[.95,.55,1.2]});
 hija.scale.setScalar(.74);hija.position.set(1.42,.36,1.2);hija.rotation.y=-.3;hija.set({br:Math.sin(q*3),eye:[1.1,1.1],lx:-.8,hy:-.3,hx:-.12,ear:-.3,L:[-.7,.1,.8],R:[.8,.1,.8]});
 return()=>{txt('KU-KU!',W/2,320,170,pop(u,.05,.35)*cl((1.65-u)/.1),{c:'#ffd23f',rot:-.05});txt('…hëk!',W/2,320,170,pop(u,1.75,.3),{c:'#8fd6ff',rot:.05});flash(cl(1-u/.18)*.7)}}],
/* 7 byreku i ri */[2.6,(u,q)=>{group(q);bg(P.a,1.04);const l=q>.5&&q<1.3;panAt(0,2.4,.72,true,.8*K(q,[0,.05],[.25,1.12],[.4,1]));
 nora.pose({dy:.04*Math.sin(q*9),hx:.1,open:q>1.6&&q<1.75?0:1,ly:-.3,brow:.6,ang:-.1,smile:1.4,mw:.26,mo:q<.9?.5:0,L:[-1.0,.12,2.7],R:[1.0,.12,2.7]});
 hija.set({br:Math.sin(q*3),eye:[1.05,1.05],lx:.3,hx:.22,hy:.12,L:HL,R:HR});fat.eyes.forEach(e=>e.set(1.05,-.4,-.35));fat.position.y+=Math.abs(Math.sin(q*8))*.06;
 return()=>two('BYREK I RI!','A new pie!',300,140,pop(u,.15,.35),{rot:-.03})}],
/* 8 errësira */[4.8,(u,q)=>{group(q);who.visible=q>2.1;panAt(0,2.3,.85,false);bg(P.a,1.04);scene.backgroundIntensity=.006;scene.environmentIntensity=.012;key.intensity=0;fill.intensity=.05;rim.intensity=.28;rim2.intensity=.0;M.white.emissive.set(0xfffaf0);M.white.emissiveIntensity=.55;M.iris.emissive.set(0x7a4320);M.iris.emissiveIntensity=.5;
 pan.visible=false;const up=K(q,[2.5,0],[2.8,1]),bk=(a,b)=>q>a&&q<b;
 nora.pose({hx:-.2*up,open:bk(.35,.5)||bk(1.5,1.62)?0:1.08,lx:K(q,[.5,0],[.7,-.45],[1.2,-.45],[1.4,.45],[2.1,.45],[2.4,0]),ly:up*.45,brow:1,mo:.3,mw:.13,L:NL,R:NR});
 hija.set({br:0,eye:bk(.8,.95)?[0,0]:[1.05,1.05],lx:K(q,[.5,0],[.8,1],[2.3,1],[2.6,0]),hx:-.25*up,L:HL,R:HR});fat.eyes.forEach(e=>e.set(bk(1.1,1.25)?0:1.05,K(q,[.6,0],[.9,-.5],[2.3,-.5],[2.6,-.2]),up*.45));
 const op=K(q,[2.1,0],[2.5,.62],[3.3,.62],[3.5,1]),b2=bk(3.0,3.12);who.visible=op>.03&&!b2;who.position.set(.1,3.6,-1.4);who.e.forEach(e=>{e.set(b2?0:op,0,0);e.p.visible=!b2&&op>.3;e.p.position.x=K(q,[2.6,-.12],[2.9,.12],[3.4,0]);e.p.position.y=-.08});
 return()=>{CR.forEach((h,i)=>{const a=cl(1-(u-h-.32)/.2);if(u>=h&&a>0)txt('KRAK!',[360,740,520,700][i],[1500,1580,1660,1480][i],104,pop(u,h,.2),{a,rot:i%2?.1:-.1})});two('PO KY KUSH ËSHTË?!',"Who's that?!",300,100,pop(u,2.9,.35),{rot:-.02});g.fillStyle='#07050d';g.globalAlpha=cl(1-u/.06);g.fillRect(0,0,W,H);g.globalAlpha=1}}]];
const CR=[.55,.95,1.35,1.75];
function group(q){show(nora,hija,fat,table,pan,front);camAt([0,2.7,15.2],[0,1.75,0]);nora.scale.setScalar(.86);nora.position.set(0,.02,-.5);
 hija.scale.setScalar(.68);hija.position.set(-1.5,.3,1.0);hija.rotation.y=.2;fat.scale.setScalar(.72);fat.position.set(1.48,.3,1.2);fat.rotation.set(0,-.3,0)}
function flash(a){if(a<=0)return;g.fillStyle=`rgba(255,244,214,${a})`;g.fillRect(0,0,W,H)}
const DUR=SC.reduce((a,s)=>a+s[0],0);
function draw(t){const bt=Math.floor(t*12+1e-6),tq=bt/12;bump.offset.set((bt*.37)%1,(bt*.61)%1);
 for(const o of[nora,hija,house,fat,who]){o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1)}lens.visible=false;
 key.intensity=250;key.position.set(-4,7.5,7);rim.intensity=2.6;rim2.intensity=1.1;fill.intensity=.6;glow.intensity=0;scene.environmentIntensity=.22;scene.backgroundIntensity=1;M.white.emissiveIntensity=M.iris.emissiveIntensity=0;table.position.set(0,-.75,1.6);
 let a=0,i=0;while(i<SC.length-1&&t>=a+SC[i][0]-1e-6){a+=SC[i][0];i++}
 const after=SC[i][1](t-a,Math.max(0,tq-a));r.render(scene,cam);g.globalAlpha=1;g.drawImage(r.domElement,0,0);g.drawImage(vg,0,0);after()}
