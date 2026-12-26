import * as T from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
// Shorts: 1080x1920. Episodet: 1920x1080, kur filmi fillon me rreshtin "// FORMAT 1920x1080" (shih build.sh)
const [W,H]=globalThis.FMT||[1080,1920],WIDE=W>H;
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const V=(x,y,z)=>new T.Vector3(x,y,z);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// keyframes with eased interpolation
const K=(t,...k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i];let u=(t-a[0])/(b[0]-a[0]);u=u*u*(3-2*u);return a[1]+(b[1]-a[1])*u}return k[k.length-1][1]};
const pop=(t,t0,d=.35)=>{const u=cl((t-t0)/d);return u===0?0:1+Math.pow(1-u,2)*Math.sin(u*9)*.9-Math.pow(1-u,3)};

const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene();
scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.22;
const cam=new T.PerspectiveCamera(30,W/H,.1,100);
const key=new T.SpotLight(0xffc98a,260,40,.6,.6,2);key.position.set(-4,7.5,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=5;key.shadow.camera.near=2;key.shadow.camera.far=20;
const rim=new T.DirectionalLight(0x6f9dff,2.6);rim.position.set(5,4,-5);
const rim2=new T.DirectionalLight(0xffa860,1.1);rim2.position.set(-6,2,-3);
const fill=new T.HemisphereLight(0x8fa8e0,0x5a3520,.55);
const glow=new T.PointLight(0xffb84a,0,8,2);
scene.add(key,key.target,rim,rim2,fill,glow);

/* clay */
function noiseTex(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');g.fillStyle='#808080';g.fillRect(0,0,512,512);
 for(let i=0;i<900;i++){const x=R()*512,y=R()*512,s=6+R()*34,a=.05+R()*.08;for(const dx of[-512,0,512])for(const dy of[-512,0,512]){const q=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,s);const b=R()>.5?255:0;q.addColorStop(0,`rgba(${b},${b},${b},${a})`);q.addColorStop(1,`rgba(${b},${b},${b},0)`);g.fillStyle=q;if(x+dx>-40&&x+dx<552&&y+dy>-40&&y+dy<552)g.fillRect(x+dx-s,y+dy-s,2*s,2*s)}}
 g.lineWidth=1.3;for(let i=0;i<14;i++){const x=R()*512,y=R()*512,a=R()*6;g.strokeStyle='rgba(0,0,0,.13)';for(let k=3;k<26;k+=3.4){g.beginPath();g.ellipse(x,y,k,k*1.4,a,0,5);g.stroke()}}
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t}
const bump=noiseTex();
const clay=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.72,bumpMap:bump,bumpScale:2.2,...o});
const M={skin:clay(0xe9a983),hair:clay(0x2a1a17,{roughness:.5}),green:clay(0x2f9d63,{roughness:.35,bumpScale:.8}),white:new T.MeshStandardMaterial({color:0xfffaf0,roughness:.25}),iris:new T.MeshStandardMaterial({color:0x7a4320,roughness:.25}),pupil:new T.MeshStandardMaterial({color:0x0b0707,roughness:.15}),glint:new T.MeshBasicMaterial({color:0xffffff}),mouth:clay(0x5a1518),tongue:clay(0xd9606a),lip:clay(0x9b4038),cheek:clay(0xee8573),shirt:clay(0xd8e6e4),stripe:clay(0xc6473c),apron:clay(0xe0a02c),wood:clay(0x7a4826),woodD:clay(0x4a2a17),velvet:clay(0x8f1f2d,{roughness:1}),gold:new T.MeshStandardMaterial({color:0xe9b04a,metalness:.85,roughness:.28,bumpMap:bump,bumpScale:.6,envMapIntensity:3}),bag:clay(0x2f7f8c),bagD:clay(0x1f5a66),strap:clay(0xc6473c),shade:clay(0x2b2450,{roughness:.85}),shadeL:clay(0x443a78),yellow:new T.MeshStandardMaterial({color:0xffd34a,emissive:0xffb000,emissiveIntensity:.7,roughness:.3}),tear:new T.MeshPhysicalMaterial({color:0xbfe4ff,roughness:.05,metalness:0,transparent:true,opacity:.85,envMapIntensity:4}),scarf:clay(0xc6473c),cream:clay(0xf0dcb4),bird:clay(0x4aa3d8),orange:clay(0xef8a2f)};
const mesh=(g,m,p,s)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;if(p)o.position.set(...p);if(s)Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);return o};
const S=new T.SphereGeometry(1,40,28);
const ball=(m,p,s)=>mesh(S,m,p,s);
const cap=(a,b,rad,m)=>{const d=b.clone().sub(a),o=mesh(new T.CapsuleGeometry(rad,d.length(),6,14),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
const grp=(...k)=>{const g=new T.Group();g.add(...k);return g};

/* eyes shared by Nora and the creature */
function eye(rad,iris,lidMat,irisSize=.62){const g=new T.Group(),b=new T.Group();
 const c=(rr,a,m)=>{const o=new T.Mesh(new T.SphereGeometry(rr,36,16,0,7,0,a),m);o.rotation.x=Math.PI/2;return o};
 b.add(c(rad*1.012,irisSize,iris),c(rad*1.024,irisSize*.62,M.pupil));
 const lid=mesh(new T.SphereGeometry(rad*1.07,36,18,0,7,0,Math.PI/2),lidMat);lid.material.side=T.DoubleSide;
 const g1=new T.Mesh(S,M.glint);g1.scale.setScalar(rad*.15);g1.position.set(-rad*.27,rad*.34,rad*.94);
 const g2=new T.Mesh(S,M.glint);g2.scale.setScalar(rad*.07);g2.position.set(rad*.24,-rad*.22,rad*.99);
 g.add(ball(iris===M.yellow?M.yellow:M.white,null,rad),b,lid,g1,g2);
 g.set=(open,lx,ly)=>{b.rotation.set(-ly,lx,0);lid.rotation.x=T.MathUtils.lerp(1.6,-.45,open);g1.visible=open>.45;g2.visible=open>.3};return g}

/* Nora */
function Nora(){const n=new T.Group(),body=new T.Group(),head=new T.Group();n.add(body,head);n.head=head;
 body.add(ball(M.shirt,[0,0,0],[.82,1.05,.66]));
 for(const y of[-.1,.22,.54]){const w=Math.sqrt(1-(y/1.05)**2);const s=mesh(new T.TorusGeometry(1,.055,10,60),M.stripe,[0,y,0],[.82*w,.66*w,1]);s.rotation.x=Math.PI/2;body.add(s)}
 const ap=mesh(new T.SphereGeometry(1,40,28,Math.PI*.17,Math.PI*.66,Math.PI*.27,Math.PI*.6),M.apron,[0,0,0],[.89,1.1,.75]);ap.material.side=T.DoubleSide;body.add(ap);
 body.add(cap(V(-.42,.7,.46),V(-.36,1.0,.1),.07,M.apron),cap(V(.42,.7,.46),V(.36,1.0,.1),.07,M.apron));
 const pk=mesh(new RoundedBoxGeometry(.62,.4,.1,4,.05),M.apron,[0,-.12,.74]);body.add(pk,ball(M.gold,[0,.38,.72],.06));
 n.add(cap(V(0,.8,0),V(0,1.1,0),.24,M.skin));
 head.position.y=1.85;
 head.add(ball(M.skin,[0,0,0],[1.06,.98,.95]),ball(M.skin,[-1.04,-.08,0],[.17,.24,.14]),ball(M.skin,[1.04,-.08,0],[.17,.24,.14]));
 const eL=eye(.31,M.iris,M.skin),eR=eye(.31,M.iris,M.skin);eL.position.set(-.39,.03,.69);eR.position.set(.39,.03,.69);head.add(eL,eR);
 for(const s of[-1,1]){head.add(mesh(new T.TorusGeometry(.375,.045,14,48),M.green,[s*.41,.03,1.0]));head.add(cap(V(s*.79,.08,.97),V(s*1.05,.05,.1),.035,M.green))}
 head.add(cap(V(-.06,.08,1.03),V(.06,.08,1.03),.04,M.green));
 head.add(ball(M.skin,[0,-.2,1.0],[.115,.1,.11]),ball(M.cheek,[-.66,-.34,.6],[.2,.13,.12]),ball(M.cheek,[.66,-.34,.6],[.2,.13,.12]));
 const bw=[-1,1].map(s=>{const b=cap(V(-.17,0,0),V(.17,0,0),.055,M.hair);const g=grp(b);g.position.set(s*.42,.55,.9);head.add(g);return g});
 // curls
 const pts=[];for(let i=0;i<420;i++){const y=1-2*(i+.5)/420,a=i*2.39996,q=Math.sqrt(1-y*y),x=Math.cos(a)*q,z=Math.sin(a)*q;const line=z>.15?.62-.22*Math.abs(x)-(z<.45?.35:0):-.45;if(y>line)pts.push([x,y,z])}
 const cur=new T.InstancedMesh(new T.TorusGeometry(.13,.085,9,16),M.hair,pts.length),bal=new T.InstancedMesh(new T.SphereGeometry(.2,12,10),M.hair,pts.length);const o=new T.Object3D();
 pts.forEach((p,i)=>{const k=1.07+R()*.13;o.position.set(p[0]*1.1*k,p[1]*1.05*k,p[2]*k);o.rotation.set(R()*6,R()*6,R()*6);o.scale.setScalar(.85+R()*.55);o.updateMatrix();cur.setMatrixAt(i,o.matrix);o.position.multiplyScalar(.93);o.scale.setScalar(1);o.updateMatrix();bal.setMatrixAt(i,o.matrix)});
 for(const q of[cur,bal]){q.castShadow=q.receiveShadow=true;q.frustumCulled=false;head.add(q)}
 // mouth
 const open=ball(M.mouth,[0,-.52,.8],1),tg=ball(M.tongue,[0,0,0],1);head.add(open,tg);let line=null;
 const tears=[-1,1].map(s=>{const t=ball(M.tear,[0,0,0],.07);t.castShadow=false;head.add(t);return t});
 const arms=[-1,1].map(s=>{const g=new T.Group();n.add(g);const hand=grp(ball(M.skin,[0,0,0],[.19,.21,.15]));for(let i=0;i<3;i++)hand.add(cap(V(-.1+i*.1,.14,0),V(-.13+i*.13,.3,.02),.062,M.skin));hand.add(cap(V(-s*.13,.02,.03),V(-s*.25,.14,.06),.062,M.skin));g.add(hand);return{g,hand,s,tube:null}});
 n.pose=p=>{p={hx:0,hy:0,hz:0,dy:0,dx:0,open:1,lx:0,ly:0,brow:0,ang:0,mo:0,mw:.2,smile:0,tear:-1,lean:0,...p};
  head.rotation.set(p.hx,p.hy,p.hz);head.position.set(p.dx,1.85+p.dy,p.lean);body.rotation.x=p.lean*.2;
  eL.set(p.open,p.lx,p.ly);eR.set(p.open,p.lx,p.ly);
  bw.forEach((b,i)=>{const s=i?1:-1;b.position.y=.55+p.brow*.16;b.position.z=.92-p.brow*.05;b.rotation.z=-s*p.ang});
  open.visible=tg.visible=p.mo>.06;const mz=.955*Math.sqrt(1-.52*.52/.96)-.0;
  if(open.visible){open.position.set(0,-.55-p.mo*.04,mz-.02);open.scale.set(p.mw,p.mo*.3,.1);open.rotation.x=.45;tg.position.set(0,-.55-p.mo*.19,mz-.0);tg.scale.set(p.mw*.62,p.mo*.11,.1);tg.rotation.x=.45}
  if(line){head.remove(line);line.geometry.dispose();line=null}
  if(!open.visible){const w=p.mw,q=[];for(let i=-4;i<=4;i++){const x=i/4*w,y=-.54+p.smile*((i/4)**2-.4)*.16;q.push(V(x,y,.95*Math.sqrt(Math.max(.1,1-(x/1.06)**2-(y/.98)**2))+.005))}line=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(q),20,.036,8),M.lip);head.add(line)}
  tears.forEach((t,i)=>{const s=i?1:-1;t.visible=p.tear>=0&&(i==0||p.tear>.35);if(!t.visible)return;let u=i?p.tear-.35:p.tear;const y=-.3-u*.75,x=s*(.47+.12*Math.sin(cl(u*2)*2)),z=.95*Math.sqrt(Math.max(.02,1-(x/1.06)**2-(y/.98)**2));t.position.set(x,y,z+.03);const g=.09*cl(u*5+.2);t.scale.set(g,g*1.35,g*.8)});
  arms.forEach((a,i)=>{const h=i?p.R:p.L;a.g.visible=!!h;if(!h)return;const sh=V(a.s*.66,.62,.05),hd=V(...h),mid=sh.clone().add(hd).multiplyScalar(.5).add(V(a.s*.42,-.35,.12));
   const c=new T.QuadraticBezierCurve3(sh,mid,hd);if(a.tube){a.tube.traverse(x=>x.geometry&&x.geometry.dispose());a.g.remove(a.tube)}
   a.tube=grp(mesh(new T.TubeGeometry(c,18,.18,12),M.shirt),ball(M.shirt,sh.toArray(),.24));
   for(const u of[.35,.62,.9]){const q=mesh(new T.TorusGeometry(.18,.035,8,20),M.stripe,c.getPoint(u).toArray());q.quaternion.setFromUnitVectors(V(0,0,1),c.getTangent(u));a.tube.add(q)}
   a.g.add(a.tube);const d=c.getTangent(1);a.hand.position.copy(hd).addScaledVector(d,.12);a.hand.quaternion.setFromUnitVectors(V(0,1,0),p.up?V(...p.up).normalize():d)});
 };return n}

/* clocks */
function face(style=0){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle=['#f3e6c8','#e8d9b8','#d8e3dc'][style%3];g.fillRect(0,0,256,256);g.translate(128,128);g.strokeStyle='#2b1c14';for(let i=0;i<60;i++){g.lineWidth=i%5?2:8;g.beginPath();g.moveTo(0,-112);g.lineTo(0,i%5?-104:-88);g.stroke();g.rotate(Math.PI/30)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
function clock(rad,rimM,style=0,depth=.25){const g=new T.Group();const b=mesh(new T.CylinderGeometry(rad,rad,depth,48),rimM);b.rotation.x=Math.PI/2;
 g.add(b,mesh(new T.TorusGeometry(rad,rad*.11,14,56),rimM,[0,0,depth/2]));const f=mesh(new T.CircleGeometry(rad*.94,48),new T.MeshStandardMaterial({map:face(style),roughness:.5}),[0,0,depth/2+.01]);f.castShadow=false;g.add(f);
 const hand=(l,w)=>{const h=new T.Group();h.add(mesh(new RoundedBoxGeometry(w,l,.03,2,.012),M.pupil,[0,l*.42,0]));h.position.z=depth/2+.04;g.add(h);return h};
 const hh=hand(rad*.5,rad*.09),mh=hand(rad*.76,rad*.06);mh.position.z+=.03;g.add(ball(rimM,[0,0,depth/2+.08],rad*.07));
 g.time=m=>{mh.rotation.z=-m/60*2*Math.PI;hh.rotation.z=-m/720*2*Math.PI};g.time(600+10);return g}
function watch(){const g=clock(.62,M.gold,0,.2);g.add(cap(V(0,.66,0),V(0,.8,0),.09,M.gold),mesh(new T.TorusGeometry(.15,.035,10,24),M.gold,[0,.97,0]));return g}

/* background plate: the shop wall at night */
const wall=new T.Group();
{const back=mesh(new T.PlaneGeometry(30,24),clay(0x5b3a28));wall.add(back);for(let i=-9;i<=9;i++)wall.add(mesh(new T.BoxGeometry(.05,24,.06),M.woodD,[i*1.1,0,.02]));
 for(const y of[-1.3,1.5,4.3])wall.add(mesh(new RoundedBoxGeometry(24,.22,1.1,3,.05),M.wood,[0,y,.55]));
 const cs=[[-3.3,2.65,.85],[-1.2,2.45,.62],[1.0,2.75,.95],[-3.0,-.2,.8],[-.9,-.45,.6],[.8,-.15,.9],[-2.6,5.4,.8],[-.6,5.3,.75],[1.4,5.5,.85],[2.9,2.4,.6],[2.8,-.4,.6]];
 cs.forEach(([x,y,q],i)=>{const c=clock(q,[M.gold,M.wood,M.green,M.stripe,M.cream][i%5],i,.4);c.position.set(x,y,.5);c.time(610);wall.add(c)});
 const win=new T.Mesh(new T.PlaneGeometry(2.7,4),new T.MeshBasicMaterial({color:0x3f6fc4}));win.position.set(4.9,3.2,.1);wall.add(win);for(const[x,y,w,h]of[[4.9,3.2,.16,4],[4.9,3.2,2.7,.16],[3.5,3.2,.25,4.3],[6.3,3.2,.25,4.3],[4.9,5.3,3,.25],[4.9,1.1,3.2,.3]])wall.add(mesh(new T.BoxGeometry(w,h,.3),M.wood,[x,y,.2]));
 for(let i=0;i<60;i++){const f=new T.Mesh(S,M.glint);f.scale.setScalar(.03+R()*.05);f.position.set(3.7+R()*2.5,1.3+R()*3.9,.15);wall.add(f)}
 for(let i=0;i<26;i++){const x=-5+R()*9,y=[-1.1,1.7,4.5][i%3];wall.add(ball([M.gold,M.bag,M.stripe,M.apron][i%4],[x,y,1],.1+R()*.12))}}
/* wider wall for the horizontal episodes only */
if(WIDE){[[-8.3,2.55,.8],[-5.9,2.75,1.0],[-7.4,-.2,.85],[-5.2,-.4,.65],[-8.0,5.4,.8],[-5.0,5.4,.8],[7.6,2.6,.85],[5.0,-.25,.8],[7.2,-.3,.75]].forEach(([x,y,q],i)=>{const c=clock(q,[M.wood,M.green,M.gold,M.cream,M.stripe][i%5],i,.4);c.position.set(x,y,.5);c.time(610);wall.add(c)})}
wall.position.z=-6;
function plate(px,py,z,dark=1,blur=9){const vis=[];scene.children.forEach(o=>{if(!o.isLight&&o!==wall){vis.push([o,o.visible]);o.visible=false}});scene.add(wall);scene.background=null;
 const l=new T.PointLight(0xffa850,140*dark,16,1.6);l.position.set(-2.6,3.2,-2.2);scene.add(l);
 const c=new T.PerspectiveCamera(30,W/H,.1,100);c.position.set(px,py,z);c.lookAt(px,py,-6);const e=r.toneMappingExposure;r.toneMappingExposure=.8*dark;const ei=scene.environmentIntensity;scene.environmentIntensity=.12;r.render(scene,c);
 const k=document.createElement('canvas');k.width=W/2;k.height=H/2;const g=k.getContext('2d');g.filter=`blur(${blur}px)`;g.drawImage(r.domElement,-12,-12,W/2+24,H/2+24);
 const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.center.set(.5,.5);t.matrixAutoUpdate=true;
 scene.remove(wall,l);r.toneMappingExposure=e;scene.environmentIntensity=ei;vis.forEach(([o,v])=>o.visible=v);return t}

/* props */
const nora=Nora();scene.add(nora);
const table=mesh(new RoundedBoxGeometry(9,.4,3.4,4,.1),M.wood,[0,-.75,1.6]);scene.add(table);
const box=new T.Group();{const m=M.woodD;box.add(mesh(new RoundedBoxGeometry(2.1,.14,1.4,3,.05),m,[0,.07,0]),mesh(new RoundedBoxGeometry(2.1,.55,.14,3,.05),m,[0,.3,.68]),mesh(new RoundedBoxGeometry(2.1,.55,.14,3,.05),m,[0,.3,-.68]),mesh(new RoundedBoxGeometry(.14,.55,1.4,3,.05),m,[-1.0,.3,0]),mesh(new RoundedBoxGeometry(.14,.55,1.4,3,.05),m,[1.0,.3,0]),mesh(new RoundedBoxGeometry(1.9,.26,1.25,4,.1),M.velvet,[0,.24,0]));
 const rg=mesh(new T.TorusGeometry(.42,.06,12,44),clay(0x5c0f1a),[0,.37,0]);rg.rotation.x=Math.PI/2;box.add(rg);const d=mesh(new T.CylinderGeometry(.4,.4,.02,40),clay(0x4a0b15),[0,.372,0]);box.add(d,mesh(new RoundedBoxGeometry(.4,.16,.06,3,.02),M.gold,[0,.32,.77]))}
box.position.set(0,-.55,2.1);scene.add(box);
const pend=new T.Group();
function bird(){const g=new T.Group();g.add(ball(M.bird,[0,0,0],[.42,.4,.5]),ball(M.bird,[0,.34,.22],.32),mesh(new T.ConeGeometry(.11,.34,16),M.orange,[0,.3,.62]).rotateX(Math.PI/2));for(const s of[-1,1]){const e=eye(.12,M.iris,M.bird,.8);e.position.set(s*.16,.44,.42);e.set(1,0,0);g.add(e,ball(M.bag,[s*.4,.02,-.05],[.1,.24,.34]))}return g}
const cuckoo=bird();scene.add(cuckoo);const spring=new T.Group();scene.add(spring);
const frame=new T.Group();{const m=M.woodD;frame.add(mesh(new RoundedBoxGeometry(1.2,9,.6,4,.15),m,[-2.02,1.5,0]),mesh(new RoundedBoxGeometry(1.2,9,.6,4,.15),m,[2.02,1.5,0]),mesh(new RoundedBoxGeometry(6,1.6,.6,4,.15),m,[0,4.9,0]),mesh(new RoundedBoxGeometry(6,1.4,.6,4,.15),m,[0,-1.15,0]));const p=grp(cap(V(0,0,0),V(0,-1.9,0),.035,M.gold),ball(M.gold,[0,-2.05,0],[.34,.34,.1]));p.position.set(1.0,5.0,-.4);frame.add(p);frame.p=p}frame.position.z=2.2;scene.add(frame);
const chest=new T.Group();chest.add(mesh(new RoundedBoxGeometry(3,1.7,1.6,5,.12),M.wood,[0,0,0]));for(const x of[-1.1,1.1])chest.add(mesh(new RoundedBoxGeometry(.24,1.76,1.68,3,.05),M.gold,[x,0,0]));chest.add(mesh(new RoundedBoxGeometry(.5,.5,.12,3,.05),M.gold,[0,.45,.84]),mesh(new RoundedBoxGeometry(3.12,.22,1.72,4,.08),M.woodD,[0,.86,0]));chest.position.set(0,-.55,1.7);scene.add(chest);
function gear(q,m){const g=new T.Group();g.add(mesh(new T.TorusGeometry(q,q*.28,10,36),m));for(let i=0;i<10;i++){const a=i/10*6.283;g.add(mesh(new RoundedBoxGeometry(q*.34,q*.34,q*.4,2,.02),m,[Math.cos(a)*q*1.32,Math.sin(a)*q*1.32,0]))}g.add(cap(V(-q,0,0),V(q,0,0),q*.1,m),cap(V(0,-q,0),V(0,q,0),q*.1,m));return g}
function sock(){const g=new T.Group();g.add(cap(V(0,.45,0),V(0,-.15,0),.18,M.stripe),cap(V(0,-.2,0),V(.35,-.32,0),.18,M.cream));for(const y of[.15,.4])g.add(mesh(new T.TorusGeometry(.18,.045,8,24),M.cream,[0,y,0]).rotateX(1.57));return g}
const fly=[gear(.32,M.gold),sock(),clock(.36,M.green,1,.16),gear(.24,M.stripe),ball(M.apron,[0,0,0],.24),clock(.3,M.stripe,2,.16),gear(.28,M.bag),sock()];fly.forEach(o=>scene.add(o));
const hat=sock();hat.scale.setScalar(1.25);scene.add(hat);
const bag=new T.Group();{bag.add(mesh(new RoundedBoxGeometry(1.7,1.9,1.05,8,.38),M.bag),mesh(new RoundedBoxGeometry(1.2,.8,.3,6,.14),M.bagD,[0,-.35,.52]),ball(M.gold,[0,-.05,.7],.07));const h=mesh(new T.TorusGeometry(.26,.07,10,30,Math.PI),M.strap,[0,.93,-.1]);bag.add(h);
 const flap=new T.Group();flap.add(mesh(new RoundedBoxGeometry(1.76,.95,.2,6,.1),M.strap,[0,-.4,.0]),ball(M.gold,[0,-.76,.12],.08));flap.position.set(0,.83,.55);bag.add(flap);bag.flap=flap}scene.add(bag);
/* open bag seen close: two fabric lips and dark inside */
const nest=new T.Group();{const lip=mesh(new T.TorusGeometry(2.0,.34,20,70),M.bag);lip.scale.set(1,1.25,1);const zip=mesh(new T.TorusGeometry(1.72,.06,8,90),M.gold,[0,0,.16]);zip.scale.set(1,1.27,1);
 const bowl=mesh(new T.SphereGeometry(2.0,48,30,0,Math.PI*2,Math.PI/2,Math.PI/2),clay(0x173f48,{side:T.DoubleSide}),[0,0,0],[1,.8,1.25]);bowl.rotation.x=Math.PI/2;nest.add(lip,zip,bowl);
 for(let i=0;i<5;i++){const s=mesh(new T.TorusGeometry(1.15-i*.12,.26,14,50,Math.PI*1.25),i%2?M.cream:M.scarf,[0,-.62+i*.06,-1.05+i*.17]);s.rotation.set(-.35,0,Math.PI*.875);nest.add(s)}}scene.add(nest);
/* the shadow creature */
function Hija(){const g=new T.Group(),h=new T.Group(),b=ball(M.shade,[0,-.55,0],[.86,.72,.62]);g.h=h;g.add(b,h);h.add(ball(M.shade,[0,0,0],[.74,.62,.6]),ball(M.shadeL,[0,-.16,.38],[.36,.24,.26]),ball(M.pupil,[0,-.06,.66],[.09,.065,.06]));
 const ears=[-1,1].map(s=>{const e=grp(mesh(new T.ConeGeometry(.24,.95,24),M.shade,[0,.42,0],[1,1,.5]),mesh(new T.ConeGeometry(.13,.62,20),M.shadeL,[0,.36,.08],[1,1,.4]));e.position.set(s*.42,.4,0);e.rotation.z=-s*.42;h.add(e);return e});
 const es=[-1,1].map(s=>{const e=eye(.19,M.yellow,M.shade,.0001);e.position.set(s*.3,.08,.45);const p=new T.Mesh(S,M.pupil);p.scale.set(.05,.12,.03);p.position.z=.19;e.add(p);e.p=p;h.add(e);return e});
 // closed-eye lines
 const ln=[-1,1].map(s=>{const m=mesh(new T.TorusGeometry(.13,.022,8,24,Math.PI),M.shadeL,[s*.3,.1,.655]);m.rotation.z=Math.PI;m.rotation.x=-.1;h.add(m);return m});
 const mo=mesh(new T.TorusGeometry(.09,.02,8,20,Math.PI),M.pupil,[0,-.17,.655]);mo.rotation.z=Math.PI;h.add(mo);
 const tail=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(.6,-.9,-.1),V(1.15,-.85,.25),V(1.05,-1.12,.75),V(.3,-1.22,.95),V(-.5,-1.15,.95),V(-.85,-1.0,.8)]),50,.13,12),M.shade);g.add(tail,ball(M.shadeL,[-.92,-.97,.78],[.2,.17,.16]));
 const arm=[-1,1].map(s=>{const a=new T.Group();g.add(a);return a});
 g.set=(p)=>{h.position.set(p.x||0,.18+p.br*.03,.1);h.rotation.set(p.hx||0,p.hy||0,p.hz||0);b.scale.set(.86+p.br*.02,.72+p.br*.035,.62+p.br*.03);ears.forEach((e,i)=>e.rotation.z=(i?-1:1)*(.42+(p.ear||0)*(i?1:.3)));
  es.forEach((e,i)=>{const o=p.eye[i];e.visible=o>.04;ln[i].visible=!e.visible;e.set(o,0,0);e.p.position.x=(p.lx||0)*.07;e.p.visible=o>.3});
  arm.forEach((a,i)=>{const s=i?1:-1,to=i?p.R:p.L;a.traverse(x=>x.geometry&&x.geometry!==S&&x.geometry.dispose());a.clear();const c=new T.QuadraticBezierCurve3(V(s*.62,-.4,.25),V(s*1.0,-.62+(to[1]>-.3?.2:0),.72),V(...to));a.add(mesh(new T.TubeGeometry(c,16,.12,10),M.shade),ball(M.shadeL,to,[.16,.15,.13]));if(p.shh&&i)a.add(cap(V(to[0],to[1]+.05,to[2]),V(to[0],to[1]+.27,to[2]),.055,M.shadeL))})};return g}
const hija=Hija();scene.add(hija);const pw=watch();scene.add(pw);

/* 2D output with captions */
const out=document.createElement('canvas');out.width=W;out.height=H;const g=out.getContext('2d');document.body.append(out);
const vg=(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const q=c.getContext('2d');const a=WIDE?q.createRadialGradient(W/2,H*.48,H*.5,W/2,H*.48,H*1.12):q.createRadialGradient(W/2,H*.47,H*.27,W/2,H*.47,H*.66);a.addColorStop(0,'rgba(8,5,16,0)');a.addColorStop(1,'rgba(8,5,16,.72)');q.fillStyle=a;q.fillRect(0,0,W,H);if(WIDE)return c;const b=q.createLinearGradient(0,0,0,620);b.addColorStop(0,'rgba(8,5,16,.55)');b.addColorStop(1,'rgba(8,5,16,0)');q.fillStyle=b;q.fillRect(0,0,W,620);return c})();
function txt(s,x,y,size,k=1,o={}){if(k<=0)return;g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(k,k);g.globalAlpha=o.a??1;g.font=`${o.w||700} ${size}px Fredoka`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*.2;g.strokeStyle=o.st||'#1b1024';g.strokeText(s,0,0);g.fillStyle=o.c||'#fff';g.fillText(s,0,0);g.restore()}

let P;const extra=[];const all=()=>[...extra,nora,table,box,cuckoo,spring,frame,chest,...fly,hat,bag,nest,hija,pw];
const show=(...a)=>all().forEach(o=>o.visible=a.includes(o));
function camAt(p,l,f=30){cam.position.set(...p);cam.fov=f;cam.updateProjectionMatrix();cam.lookAt(...l)}
function bg(t,z=1){scene.background=t;t.repeat.set(1/z,1/z);t.offset.set(0,0)}
const shake=(t,a)=>[Math.sin(t*61)*a,Math.sin(t*47+1)*a];
window.init=async()=>{await Promise.all(['600 40px Fredoka','700 40px Fredoka'].map(f=>document.fonts.load(f,'Këtu z')));P={a:plate(-.8,2,9),b:plate(-1.4,-.4,8,.55,14),c:plate(1.9,2,9.5,.62)};};
window.shot=t=>{draw(t);return out.toDataURL('image/jpeg',.93)};
