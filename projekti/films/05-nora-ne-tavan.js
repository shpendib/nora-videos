// Short 4: Nora në tavan. Ora është përmbys, prandaj edhe graviteti. Në fund dikush mbetet lart.
const add=o=>{scene.add(o);extra.push(o);return o};
const TOP=-.55,C=4.3; // tavolina dhe tavani
const nora2=add(Nora());
const front=add(mesh(new T.BoxGeometry(14,3.4,.1),M.woodD,[0,-2.6,3.25]));
/* tavani */
const ceil=add(new T.Group());{ceil.add(mesh(new RoundedBoxGeometry(14,.4,3.4,4,.1),M.wood,[0,C+.2,1.6]),mesh(new T.BoxGeometry(14,6,.1),M.woodD,[0,C+3.35,3.2]));
 for(let i=-3;i<=3;i++)ceil.add(mesh(new RoundedBoxGeometry(.22,6,.12,3,.04),M.wood,[i*1.5,C+3.4,3.27]));ceil.traverse(o=>o.castShadow=false)}
/* llamba: varet normalisht, ose "bie" lart */
const lamp=add(new T.Group()),bulbM=new T.MeshBasicMaterial({color:0xffe7a8});{const sh=mesh(new T.CylinderGeometry(.16,.52,.42,40,1,true),clay(0x2f9d63,{side:T.DoubleSide}),[0,-1.0,0]);const b=new T.Mesh(S,bulbM);b.scale.setScalar(.17);b.position.set(0,-1.13,0);lamp.add(cap(V(0,0,0),V(0,-.85,0),.03,M.pupil),sh,b)}
/* filxhani */
const cup=add(new T.Group());{const pts=[[0,-.2],[.2,-.2],[.27,-.08],[.3,.2],[.26,.2],[.22,-.06],[0,-.1]].map(p=>new T.Vector2(...p));const m=mesh(new T.LatheGeometry(pts,40),clay(0xf3ead8,{side:T.DoubleSide,roughness:.35}));const h=mesh(new T.TorusGeometry(.13,.035,10,24),M.stripe,[.33,.02,0]);cup.add(m,h,mesh(new T.TorusGeometry(.28,.025,8,40),M.stripe,[0,.2,0]).rotateX(Math.PI/2))}
const stand=add(mesh(new RoundedBoxGeometry(.75,.12,.4,3,.05),M.woodD));
const hatA=sock();hatA.scale.setScalar(1.2);hatA.position.set(.3,1.18,.25);hatA.rotation.z=-.9;nora.head.add(hatA);
const puffM=new T.MeshStandardMaterial({color:0xe8d3b0,transparent:true,opacity:.8,roughness:1});
const puffs=Array.from({length:12},()=>{const p=ball(puffM,[0,0,0],.1);p.castShadow=false;return add(p)});
const puff=(x,y,z,u)=>puffs.forEach((p,i)=>{const a=i/12*6.28,k=cl(u/.5);p.visible=u>0&&u<.5;p.position.set(x+Math.cos(a)*(.7+k*1.3),y+.1+k*.25*(1+Math.sin(i*5)),z+Math.sin(a)*.5+.4);p.scale.setScalar(.26*(1-k)*(1+.4*Math.sin(i*3))+.001)});
/* vendos dikë në tavolinë (k=0) ose në tavan (k=1) */
const pN=(o,k,x,z,s)=>{o.scale.setScalar(s);o.rotation.z=Math.PI*k;o.position.set(x,(TOP+.55*s)*(1-k)+(C-.55*s)*k,z)};
const pH=(k,x,z,s)=>{hija.scale.setScalar(s);hija.rotation.z=Math.PI*k;hija.position.set(x,(TOP+1.3*s)*(1-k)+(C-1.3*s)*k,z)};
const putWatch=(x,z,s,k)=>{pw.scale.setScalar(s);pw.rotation.set(0,0,Math.PI*k);pw.position.set(x,TOP+.12+s*(.62+.5*k),z);pw.time(610);stand.position.set(x,TOP+.06,z);glow.position.set(x,.4,z+.9)};
const hang=k=>{lamp.position.set(k?1.2:2.15,C,-.9);lamp.rotation.z=k?Math.PI*.4:0};
const wide=(d=0,sh=[0,0])=>camAt([sh[0],2.3+sh[1],21-d],[0,2.3,0]);
const HL=[-.5,-.6,1],HR=[.5,-.6,1],NL=[-.84,-.3,1.3],NR=[.84,-.3,1.3];
/* sendet që bien: [objekti,x,z,vonesa,gjysma e lartësisë] */
const FL=[[cup,.35,2.3,.25,.22],[fly[0],-.55,2.0,.55,.42],[fly[1],-2.3,1.7,.8,.5],[fly[2],2.35,1.9,1.0,.42],[fly[6],-1.55,2.4,1.15,.38],[fly[4],1.0,2.6,1.3,.24]];
const things=f=>FL.forEach(([o,x,z,d,h],i)=>{const k=f(d,i);o.visible=true;o.position.set(x,(TOP+h)*(1-k)+(C-h)*k,z);o.rotation.set(0,0,Math.PI*k*(i%2?-1:1)+(i==1||i==4?k*2:0))});
const TH=FL.map(x=>x[0]);
function two(a,b,en,k,o={}){const s=o.s||140;txt(a,W/2,195,s*.8,k,{rot:-.02});txt(b,W/2,335,s,k,{c:'#ffd23f',rot:-.02});if(en)txt(en,W/2,450,52,k,{w:600,rot:-.02})}
let roll=0,zoom=1;
const SC=[
/* 1 Nora në tavan */[2.8,(u,q)=>{show(nora,hija,table,front,ceil,lamp,cup);hang(1);bg(P.a,1.02+u*.01);wide(u*.25,q<.35?shake(q,.05*(1-q/.35)):[0,0]);
 pN(nora,1,-.95,.3,.92);const w=Math.sin(q*11)*.22;nora.rotation.z+=Math.sin(q*5)*.05;
 nora.pose({hz:Math.sin(q*5)*.06,open:q>1.75&&q<1.87?0:1.1,ly:K(q,[0,0],[.8,0],[1.0,.45]),lx:K(q,[0,0],[.8,0],[1.0,-.35]),brow:1.1,ang:.3,mo:K(q,[0,.95],[1.5,.8],[2.4,.5]),mw:.2,L:[-1.25,.85+w,.9],R:[1.25,.85-w,.9]});
 pH(0,1.25,1.2,.8);hija.set({br:Math.sin(q*3),eye:q>1.2&&q<1.32?[0,0]:[1,1],lx:-.6,hx:-.42,hy:-.4,L:[-.55,-.45,1],R:[.5,-.6,1]});
 cup.visible=true;cup.position.set(.35,TOP+.22,2.3);
 return()=>two('NORA NË','TAVAN?!','Nora on the ceiling?!',.8+.2*pop(u,0,.4),{s:158})}],
/* 2 gjithçka bie lart, edhe hija */[3.7,(u,q)=>{show(nora,hija,table,front,ceil,lamp,...TH,...puffs);hang(1);bg(P.a,1.05);
 const land=2.75,sh=q>land&&q<land+.3?shake(q,.07):[0,0];wide(.7,sh);
 things(d=>{const v=cl((q-d)/.55);return v*v});
 pN(nora,1,-.95,.3,.92);const a=q>land;nora.pose({open:1.1,ly:a?.0:K(q,[.2,.45],[.8,.1],[1.2,.45]),lx:-.35,hy:-.25,brow:1,ang:a?.1:.25,mo:a?.7:.35,mw:.17,L:[-1.1,.3,1.1],R:[1.1,.3,1.1]});
 const f=cl((q-2.3)/.45),k=f*f;pH(k,1.25,1.2,.8);puff(1.25,C-.25,1.2,q-land);
 const st=q>1.6&&q<2.3;hija.position.y+=st?Math.abs(Math.sin(q*22))*.04:0;
 hija.set({br:q<1.6?Math.sin(q*3):0,eye:q>1.75&&q<1.87?[0,0]:f>0?[1.15,1.15]:[1,1],lx:q<1.5?-.5:0,hx:q<1.5?-.35:0,hy:q<1.5?-.3:0,ear:f>0&&f<1?-.35:0,L:f>0?[-.95,.3,.7]:HL,R:f>0?[.95,.3,.7]:HR});
 return()=>{const o=cl((2.25-u)/.1);if(o>0)two('GJITHÇKA','BIE LART!','Everything falls up!',pop(u,.35,.35)*o,{s:148});txt('MJAU!',W/2,310,180,pop(u,2.4,.3),{c:'#cfd8ff',rot:.05})}}],
/* 3 apo je ti përmbys? */[3.5,(u,q)=>{show(nora,hija,table,front,ceil,lamp,...TH);hang(1);bg(P.a,1.05);things(()=>1);fly[2].position.x=2.05;cup.position.x=.2;
 camAt([0,2.06,16.3],[0,2.06,0]);const v=K(u,[1.0,0],[1.65,1]);roll=v*Math.PI;zoom=1+Math.sin(v*Math.PI)*.85;
 pN(nora,1,-.8,.2,.86);pH(1,1.05,1.0,.78);const c=q>.45,e=q>1.95;
 nora.pose({hy:c?-.02:-.4,lx:c?0:-.4,hz:e?Math.sin((q-1.95)*4)*.12:0,open:q>2.5&&q<2.62?0:1,brow:e?.9:.4,ang:-.1,smile:1.2,mw:.24,mo:e&&q<2.5?.35:0,L:[-.95,-.2,1.2],R:e?[.75,.35,1.75]:[.95,-.2,1.2]});
 hija.set({br:Math.sin(q*3),eye:q>2.9&&q<3.02?[0,0]:[1,1],lx:c?0:.7,hy:c?0:.4,hz:e?-Math.sin((q-1.95)*4)*.14:0,L:HL,R:HR});
 return()=>two('APO JE TI','PËRMBYS?!','Or are YOU upside down?',pop(u,1.75,.35),{s:148})}],
/* 4 ora është përmbys */[3.3,(u,q)=>{show(nora,table,front,ceil,pw,stand);bg(P.b,1.1);camAt([0,1.72,13.6-u*.2],[0,1.72,1]);
 const hit=2.35,k=1-K(q,[hit,0],[hit+.35,1]);putWatch(.72,1.7,.82,k);if(q>hit&&q<hit+.35)pw.position.y+=.25*Math.sin((q-hit)/.35*Math.PI);glow.intensity=q>hit?16:4+Math.sin(q*7)*1.5;
 const s=.86;pN(nora,1,-.62,.4,s);const L=(x,y,z)=>[-(x-nora.position.x)/s,-(y-nora.position.y)/s,(z-nora.position.z)/s];
 const r0=[-1.15,.4,1.1],h=L(.98,pw.position.y+.42,2.05),m=K(q,[1.25,0],[1.7,.72],[1.95,.66],[2.3,1]);const tr=q>1.6&&q<2.2?Math.sin(q*40)*.03:0;
 nora.pose({hy:-.3,hx:-.1,lx:-.45,ly:.3,open:q>.9&&q<1.02?0:q>1.3&&q<2.35?.7:1.08,brow:q<1.3?1:.2,ang:q<1.3?.1:-.35,mo:q<1.2?.4:0,mw:q<1.2?.14:.2,smile:q>hit?1.3:.2,L:r0.map((a,i)=>a+(h[i]-a)*m+tr),R:[1.0,-.1,1.1]});
 return()=>{two('ORA ËSHTË','PËRMBYS!','The watch is upside down!',pop(u,.3,.35)*cl((2.2-u)/.1),{s:148});flash(cl((u-3.1)/.2))}}],
/* 5 bien poshtë */[3.6,(u,q)=>{show(nora,hija,table,front,ceil,lamp,pw,stand,...TH,...puffs);bg(P.a,1.05);
 const f=cl((q-1.25)/.42),k=1-f*f,land=1.67;const sh=q>land&&q<land+.4?shake(q,.1*(1-(q-land)/.4)):[0,0];wide(.7,sh);hang(q<1.25?1:0);if(q>1.25)lamp.rotation.z=Math.sin((q-1.25)*9)*.5*Math.exp(-(q-1.25)*1.1);
 putWatch(.25,2.5,.55,0);glow.intensity=3;
 things((d,i)=>{const v=cl((q-1.55-d*.45)/.4);return 1-v*v});cup.position.x=-.35;fly[0].position.x=-1.6;fly[6].position.x=-2.4;fly[4].position.x=.95;
 const sockOn=q>=2.55;hatA.visible=sockOn;fly[1].visible=!sockOn;if(!sockOn){const v=cl((q-2.15)/.4);fly[1].position.set(-.75,C-.5-(C-.5-2.75)*v*v,.7);fly[1].rotation.z=Math.PI*(1-v)}
 pN(nora,k,-.95,.3,.92);pH(k,1.4,1.2,.78);puff(-.95,TOP,1.6,q-land);
 const sq=q>land&&q<land+.3?Math.sin((q-land)/.3*Math.PI):0;nora.scale.y*=1-sq*.18;nora.scale.x*=1+sq*.1;hija.scale.y*=1-sq*.25;
 const air=f>0&&f<1,see=q>.65&&q<1.25;
 nora.pose({open:sockOn&&q<2.75?0:air||see?1.12:q>land&&q<2.1?.35:1,lx:q<.65?-.35:0,ly:q<.65?.4:sockOn?.4:0,brow:air||see?1.1:.2,ang:.2,mo:air?.95:see?.12:q>land&&q<2.1?.3:0,mw:see?.09:.2,smile:-.5,L:air?[-1.2,1.3,.7]:NL,R:air?[1.2,1.3,.7]:NR});
 hija.set({br:0,eye:q>land&&q<2.2?[.4,.4]:[1.1,1.1],lx:q<.65?.4:0,hx:q<.65?-.2:0,ear:air?-.35:0,L:air?[-.95,.35,.7]:HL,R:air?[.95,.35,.7]:HR});
 return()=>{flash(cl(1-u/.25));txt('Ëëë…',W/2,310,150,pop(u,.65,.25)*cl((1.28-u)/.06),{rot:.03});txt('BUM!',W/2,310,210,pop(u,1.68,.3)*cl((2.9-u)/.1),{c:'#ffd23f',rot:-.06})}}],
/* 6 uf, pastaj tok tok */[2.5,(u,q)=>{show(nora,hija,table,front,pw,stand,...puffs);hatA.visible=true;bg(P.a,1.03+u*.01);const nk=q>1.3&&q<1.42||q>1.6&&q<1.72;camAt([0,2.0+(nk?.05:0),14.4-u*.2],[0,1.7,0]);
 putWatch(.35,2.4,.6,0);glow.intensity=3;pN(nora,0,-.75,0,.9);pH(0,1.3,1.0,.76);const up=K(q,[1.45,0],[1.75,1]);
 nora.pose({open:q>.25&&q<1.0?0:1.08,dy:K(q,[.2,.08],[.9,-.08],[1.4,0]),hx:K(q,[.2,-.05],[.8,.1],[1.4,.05])-.32*up,hy:.2*up,ly:.5*up,lx:.25*up,brow:up,ang:.05,mo:q>.25&&q<.95?.25:up*.3,mw:.14,smile:1.2,L:NL,R:NR});
 hija.set({br:Math.sin(q*3),eye:q>.3&&q<1.0?[0,0]:[1.05,1.05],hx:-.4*up,hy:-.15*up,ear:q>1.3?-.3:0,L:HL,R:HR});
 puffs.forEach((p,i)=>{const d=1.32+(i%4)*.1,v=q-d;p.visible=v>0;p.position.set(-1.6+i*.33,5.4-v*(3.2+i%3),1.8);p.scale.setScalar(.04+.02*(i%3))});
 return()=>{txt('Uf…',W/2,330,150,pop(u,.25,.3)*cl((1.15-u)/.1));txt('TOK!',330,190,130,pop(u,1.3,.2),{c:'#cfd8ff',rot:-.08});txt('TOK!',740,250,130,pop(u,1.6,.2),{c:'#cfd8ff',rot:.08})}}],
/* 7 kush mbeti lart? */[3.8,(u,q)=>{show(nora,nora2,hija,table,front,ceil,pw,stand);hatA.visible=true;bg(P.a,1.05);const sh=q>.05&&q<.35?shake(q,.05):[0,0];wide(K(u,[0,0],[3.8,1.0]),sh);
 putWatch(-.05,2.5,.5,0);glow.intensity=3;pN(nora,0,-1.3,.1,.8);pH(0,1.35,1.2,.62);pN(nora2,1,1.2,.1,.8);
 const tw=q>1.9&&q<2.9,j=q<.3?0:1;nora.pose({hx:tw?0:-.3,hy:tw?0:.42,lx:tw?0:.4,ly:tw?0:.45,open:1.12,brow:1.1,ang:.25,mo:tw?.25:.85,mw:tw?.12:.18,L:[-1.0,.5,1.1],R:tw?[1.0,.5,1.1]:[1.25,1.25,.9]});
 nora2.pose({hz:Math.sin(q*5)*.08,hy:q<1.6?.3:0,lx:q<1.6?.3:0,ly:q<1.6?.35:0,open:q>2.4&&q<2.52?0:1,brow:.5,ang:-.15,smile:1.5,mw:.27,L:NL,R:[1.2,1.05+Math.sin(q*13)*.22,.9]});
 hija.set({br:0,eye:[1.12,1.12],hx:tw?0:-.45,hy:tw?-.35:0,lx:tw?-.7:0,ear:-.25,L:[-.7,.1,.8],R:[.7,.1,.8]});
 return()=>{flash(cl(1-u/.12)*.5);two('KUSH','MBETI LART?!','Who is still up there?!',pop(u,.75,.35),{s:138})}}]];
function flash(a){if(a<=0)return;g.fillStyle=`rgba(255,244,214,${a})`;g.fillRect(0,0,W,H)}
const DUR=SC.reduce((a,s)=>a+s[0],0);
function draw(t){const bt=Math.floor(t*12+1e-6),tq=bt/12;bump.offset.set((bt*.37)%1,(bt*.61)%1);roll=0;zoom=1;
 for(const o of[nora,nora2,hija]){o.position.set(0,0,0);o.rotation.set(0,0,0);o.scale.setScalar(1)}hatA.visible=false;
 key.intensity=270;key.position.set(-4.5,3.9,9);key.target.position.set(0,1.8,0);rim.intensity=2.6;rim2.intensity=1.1;fill.intensity=.75;glow.intensity=0;scene.environmentIntensity=.24;scene.backgroundIntensity=1;table.position.set(0,-.75,1.6);
 let a=0,i=0;while(i<SC.length-1&&t>=a+SC[i][0]-1e-6){a+=SC[i][0];i++}
 const after=SC[i][1](t-a,Math.max(0,tq-a));r.render(scene,cam);g.globalAlpha=1;g.save();g.translate(W/2,H/2);g.rotate(roll);g.scale(zoom,zoom);g.drawImage(r.domElement,-W/2,-H/2);g.restore();g.drawImage(vg,0,0);after()}
