onerror=(m,s,l)=>{let d=document.getElementById('err')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'err'}));d.style.cssText='position:fixed;bottom:60px;left:8px;right:8px;background:#900;color:#fff;padding:6px;z-index:99;font-size:12px';d.textContent='Error: '+m+' (line '+l+')'};
const $=id=>document.getElementById(id),box=$('box'),ui=$('ui'),hud=$('hud');
const S={mode:'reg',sub:'1',map:'fnaf',color:'#44aaff',hat:'none',coins:300,owned:['none'],code:''};
const MAPS={reg:['fnaf','mines'],mon:['backrooms','pool','school','factory']};
const SUBS=[['1','1 Monster'],['2','2 Monsters'],['inf','Infection'],['shape','Shapeshifter']];
const HATS=[['none',0],['horns',80],['crown',150],['halo',200],['spikes',120]];
let phase='menu',t=0,monsters=[],humans=[],ents=[],gems=[],parts=[],keys={},msg='';
const R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);R.xr.enabled=true;document.body.appendChild(R.domElement);
try{document.body.appendChild(VRButton.createButton(R))}catch(e){console.warn('VR button unavailable',e)}
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,100),rig=new THREE.Group();
rig.add(cam);sc.add(rig);const world=new THREE.Group();sc.add(world);
sc.add(new THREE.HemisphereLight(0xffffff,0x222222,.6));
const lamp=new THREE.PointLight(0xffffff,1,30);rig.add(lamp);lamp.position.y=2;
const M=(c,e)=>new THREE.MeshStandardMaterial({color:c,emissive:e||0,roughness:.8});
function bx(w,h,d,c,x,y,z,p){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);(p||world).add(m);return m}
function clear(){while(world.children.length)world.remove(world.children[0]);ents=[];monsters=[];humans=[];gems=[];parts=[]}
const ARENA=18;
function build(map){clear();
 const th={backrooms:[0xc9b84a,0xd8c860,.06],pool:[0x2a8fb0,0xbfe8f0,.04],school:[0x6b6b5a,0x9a9a80,.05],factory:[0x444a50,0x30363a,.07],fnaf:[0x1a1030,0x2b1c44,.09],mines:[0x4a3322,0x2e1f14,.1],home:[0x553322,0x886655,.02]}[map];
 sc.background=new THREE.Color(th[1]);sc.fog=new THREE.FogExp2(th[1],th[2]);
 bx(ARENA*2,.2,ARENA*2,th[0],0,-.1,0);bx(ARENA*2,.2,ARENA*2,th[1],0,3.5,0);
 [[0,-ARENA,ARENA*2,.2],[0,ARENA,ARENA*2,.2],[-ARENA,0,.2,ARENA*2],[ARENA,0,.2,ARENA*2]].forEach(w=>bx(w[2]||.4,3.5,w[3]>.3?w[3]:.4,th[1],w[0],1.75,w[1]));
 // fix walls: simple 4 slabs
 const props=map=='home'?0:22;
 for(let i=0;i<props;i++){const x=(Math.random()-.5)*ARENA*1.8,z=(Math.random()-.5)*ARENA*1.8;if(Math.hypot(x,z)<4)continue;
  if(map=='backrooms')bx(.8,3.5,2+Math.random()*4,0xb8a640,x,1.75,z);
  else if(map=='pool'){bx(3,.05,3,0x1a6f9a,x,.02,z);bx(.3,1.2,.3,0xdddddd,x,.6,z)}
  else if(map=='school'){bx(1.6,.9,.7,0x8a5a2b,x,.45,z);bx(.5,2,.5,0x3a5a7a,x+2,1,z)}
  else if(map=='factory'){bx(.6,3.5,.6,0x777777,x,1.75,z);bx(2.5,1.2,1.5,0x8a3a1a,x+1,.6,z)}
  else if(map=='fnaf'){bx(1.2,2.2,1.2,0x442266,x,1.1,z);const e=bx(.15,.15,.1,0xff2222,x,2.4,z+.62);e.material.emissive.set(0xff0000)}
  else if(map=='mines'){bx(2,3.5,2,0x3b2a1c,x,1.75,z);for(let k=0;k<1;k++)gem(x+2,z+2)}}
 if(map=='mines')for(let i=0;i<14;i++)gem((Math.random()-.5)*30,(Math.random()-.5)*30);
 if(map=='home'){bx(3,2.2,.3,0x226,-6,1.1,-ARENA+1).material.emissive.set(0x112266);bx(1.6,2,.2,0xaaccee,0,1.2,-ARENA+1);bx(2,1,1,0x111111,6,.8,-ARENA+1).material.emissive.set(0x00ff66)}
}
function gem(x,z){const g=new THREE.Mesh(new THREE.OctahedronGeometry(.3),M(0x22ffaa,0x11aa77));g.position.set(x,.9,z);world.add(g);gems.push(g)}
function human(color){const g=new THREE.Group(),c=new THREE.Color(color),B=(w,h,d,x,y,z,p)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),M(c));m.position.set(x,y,z);(p||g).add(m);return m};
 [-.1,.1].forEach(x=>B(.11,.55,.11,x,.275,0));B(.34,.34,.22,0,.72,0);B(.34,.45,.2,0,1.115,0);
 [-1,1].forEach(s=>{const a=new THREE.Group();a.position.set(s*.22,1.31,0);a.rotation.z=s*.35;B(.1,.55,.1,0,-.275,0,a);g.add(a)});
 const h=new THREE.Mesh(new THREE.SphereGeometry(.21,16,16),M(c));h.position.y=1.55;g.add(h);
 const K=new THREE.MeshBasicMaterial({color:0x000000}),W=new THREE.MeshBasicMaterial({color:0xffffff});
 const P=(w,h2,mat,x,y,z,r)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h2),mat);m.position.set(x,y,z);m.rotation.z=r||0;g.add(m)};
 [-1,1].forEach(s=>{P(.08,.1,K,s*.075,1.58,.2);P(.05,.08,W,s*.075+s*.0,1.58,.205);P(.03,.07,K,s*.075-s*.012,1.58,.208);P(.1,.016,K,s*.075,1.64,.2,s*.25)});
 P(.09,.012,K,0,1.47,.196);return g}
function body(color,mon,idx){if(!mon)return human(color);const g=new THREE.Group();
 const c=mon?[0x220000,0x331122,0x112211][idx%3]:color;
 const b=new THREE.Mesh(new THREE.BoxGeometry(mon?.8:.5,mon?2.4:1.4,mon?.5:.3),M(c));b.position.y=mon?1.3:.9;g.add(b);
 const h=new THREE.Mesh(new THREE.SphereGeometry(mon?.35:.2,10,10),M(mon?0x110000:0xffccaa));h.position.y=mon?2.7:1.8;g.add(h);
 if(mon){[-.15,.15].forEach(x=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.07),M(0,0xff0000));e.position.set(x,2.75,.3);g.add(e)});
  [-.6,.6].forEach(x=>{const a=bx(.12,1.8,.12,0x330000,x,1.5,.1,g)});
  for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(.08,.5,5),M(0x888888));s.position.set(-.3+i*.15,2.9+(i%2)*.1,-.1);g.add(s)}}
 return g}
function spawn(mon,idx,isP){const e={mon,alive:true,hp:3,bot:!isP,idx,sp:mon?3.3:2.6,cd:0,disguised:false};
 if(!isP){e.m=body(new THREE.Color().setHSL(Math.random(),.6,.5),mon,idx);e.m.position.set((Math.random()-.5)*28,0,(Math.random()-.5)*28);world.add(e.m);if(mon)e.m.scale.setScalar(1.05)}
 ents.push(e);return e}
let P;
function start(){build(S.map);phase='play';t=300;msg='';ui.style.display='none';
 const isMon=S.mode=='mon',nMon=S.sub=='2'?2:1,nBots=isMon?5:6;
 P=spawn(isMon,0,true);rig.position.set(0,0,0);rig.rotation.set(0,0,0);P.m=null;
 for(let i=0;i<nBots;i++)spawn(false,0,false);
 // pick who is "it" -- a random person, not a beacon
 const pool=isMon?[]:ents.slice();
 let need=isMon?nMon-1:nMon;
 const cand=isMon?ents.filter(e=>e.bot):pool;
 while(need>0&&cand.length){const e=cand.splice(Math.floor(Math.random()*cand.length),1)[0];makeMon(e);need--}
 if(S.sub=='shape')ents.filter(e=>e.mon).forEach(e=>e.disguised=true);
 msg=P.mon?'YOU ARE THE MONSTER. Hunt them!':'Someone is IT. Survive!';
 if(P.mon===false&&S.mode=='reg'&&ents.filter(e=>e.mon).length==0)makeMon(P)}
function makeMon(e){e.mon=true;e.sp=3.3;if(e.m){const old=e.m.position.clone();world.remove(e.m);e.m=body(0,true,e.idx+Math.floor(Math.random()*3));e.m.position.copy(old);world.add(e.m)}if(S.sub=='shape')e.disguised=true}
function pos(e){return e===P?rig.position:e.m.position}
function blood(p,n){for(let i=0;i<n;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.05+Math.random()*.06,6,6),M(0x990000,0x330000));s.position.copy(p).add(new THREE.Vector3(0,1.2,0));
 s.userData={v:new THREE.Vector3((Math.random()-.5)*4,Math.random()*4,(Math.random()-.5)*4),life:2};world.add(s);parts.push(s)}
 const d=new THREE.Mesh(new THREE.CircleGeometry(.5+Math.random()*.6,12),new THREE.MeshBasicMaterial({color:0x6a0000}));d.rotation.x=-Math.PI/2;d.position.set(p.x,.02,p.z);world.add(d)}
function kill(e,by){if(!e.alive)return;blood(pos(e),e.mon?30:40);
 if(e.mon){e.alive=false;if(e.m)e.m.visible=false;return}
 if(S.sub=='inf'&&by&&by.mon){makeMon(e);e.hp=3;return}
 e.alive=false;if(e.m)e.m.visible=false;if(e===P)msg='You were slain... spectating'}
function nearest(e,mon){let b=null,bd=1e9;const p=pos(e);ents.forEach(o=>{if(o===e||!o.alive||o.mon!==mon)return;const d=p.distanceTo(pos(o));if(d<bd){bd=d;b=o}});return[b,bd]}
const dir=new THREE.Vector3();
function moveBot(e,target,away,dt){const p=pos(e);dir.copy(pos(target)).sub(p);dir.y=0;if(dir.lengthSq()<.01)return;dir.normalize();if(away)dir.negate();
 p.addScaledVector(dir,e.sp*dt);p.x=Math.max(-ARENA+1,Math.min(ARENA-1,p.x));p.z=Math.max(-ARENA+1,Math.min(ARENA-1,p.z));e.m.rotation.y=Math.atan2(dir.x,dir.z)}
let gun=false,wander=new THREE.Vector3();
function end(txt){phase='over';msg=txt;ui.style.display='flex';home(txt);if(R.xr.isPresenting)setTimeout(()=>{if(R.xr.isPresenting&&phase=='over')start()},6000)}
function update(dt){
 t-=dt;
 if(!gun&&t<=0){gun=true;t=60;msg='GUN TIME! Survivors: kill the monster!'}
 else if(gun&&t<=0){end('Time up - the monster wins!');return}
 // player move
 const sp=P.mon?4.2:3.4;let mx=(keys.d|0)-(keys.a|0)+Math.max(-1,Math.min(1,tj.dx||0)),mz=(keys.s|0)-(keys.w|0)+Math.max(-1,Math.min(1,tj.dy||0));
 const s=R.xr.getSession&&R.xr.getSession();if(s)s.inputSources.forEach(i=>{const a=i.gamepad&&i.gamepad.axes;if(!a)return;const x=a.length>=4?a[2]:a[0],y=a.length>=4?a[3]:a[1],dz=v=>Math.abs(v)>.15?v:0;if(i.handedness=='right')rig.rotation.y-=dz(x)*dt*2;else{mx=dz(x);mz=dz(y)}});
 if(P.alive&&(mx||mz)){(R.xr.isPresenting?R.xr.getCamera(cam):cam).getWorldDirection(dir);dir.y=0;dir.normalize();const side=new THREE.Vector3(-dir.z,0,dir.x);
  rig.position.addScaledVector(dir,-mz*sp*dt).addScaledVector(side,mx*sp*dt);rig.position.x=Math.max(-ARENA+1,Math.min(ARENA-1,rig.position.x));rig.position.z=Math.max(-ARENA+1,Math.min(ARENA-1,rig.position.z))}
 // bots
 ents.forEach(e=>{if(!e.bot||!e.alive)return;
  if(e.mon){const[h,d]=nearest(e,false);if(h)moveBot(e,h,false,dt);if(e.disguised&&h)e.m.scale.setScalar(d<7?1.05:.6)}
  else{const[m,d]=nearest(e,true);if(m&&d<9)moveBot(e,m,true,dt);else{if(Math.random()<.02)wander.set((Math.random()-.5)*30,0,(Math.random()-.5)*30);const p=e.m.position;dir.copy(wander).sub(p);dir.y=0;if(dir.length()>1){dir.normalize();p.addScaledVector(dir,e.sp*.6*dt);e.m.rotation.y=Math.atan2(dir.x,dir.z)}}
   if(gun&&m&&d<14){e.cd-=dt;if(e.cd<=0){e.cd=1.2;if(Math.random()<.45){m.hp--;blood(pos(m),6);if(m.hp<=0)kill(m,e)}}}}});
 // monster kills
 ents.forEach(m=>{if(!m.mon||!m.alive)return;ents.forEach(h=>{if(h.mon||!h.alive)return;if(pos(m).distanceTo(pos(h))<1.2)kill(h,m)})});
 // mining
 if(S.map=='mines'&&P.alive)gems=gems.filter(g=>{g.rotation.y+=dt*2;if(Math.hypot(g.position.x-rig.position.x,g.position.z-rig.position.z)<1.3){S.coins+=25;world.remove(g);msg='+25 gems mined!';return false}return true});
 // particles
 parts=parts.filter(p=>{const u=p.userData;u.v.y-=9*dt;p.position.addScaledVector(u.v,dt);if(p.position.y<.03){p.position.y=.03;u.v.set(0,0,0)}u.life-=dt;if(u.life<=0){world.remove(p);return false}return true});
 // win checks
 const mons=ents.filter(e=>e.mon&&e.alive),hums=ents.filter(e=>!e.mon&&e.alive);
 if(!mons.length)end(P.mon?'You were destroyed!':'Monster slain - survivors win!');
 else if(!hums.length)end(P.mon?'Everyone is dead - you win!':'The monster wins...');
}
function shoot(c){if(phase!='play'||!gun||P.mon||!P.alive)return;const rc=new THREE.Raycaster();const o=new THREE.Vector3(),d=new THREE.Vector3();cam.getWorldPosition(o);cam.getWorldDirection(d);if(c){c.getWorldPosition(o);d.set(0,0,-1).transformDirection(c.matrixWorld)}rc.set(o,d);
 const ms=ents.filter(e=>e.mon&&e.alive&&e.m).map(e=>e.m);const h=rc.intersectObjects(ms,true)[0];
 if(h){const e=ents.find(x=>x.m&&h.object.parent===x.m||x.m===h.object.parent);const t2=ents.find(x=>x.mon&&x.m&&x.m.children.includes(h.object))||e;if(t2){t2.hp--;blood(pos(t2),8);if(t2.hp<=0)kill(t2,P)}}}
R.domElement.addEventListener('click',()=>{if(phase=='play'){if(!document.pointerLockElement&&!R.xr.isPresenting)R.domElement.requestPointerLock&&R.domElement.requestPointerLock();shoot()}});
document.addEventListener('mousemove',e=>{if(document.pointerLockElement&&!R.xr.isPresenting){rig.rotation.y-=e.movementX*.002;cam.rotation.x=Math.max(-1.4,Math.min(1.4,cam.rotation.x-e.movementY*.002))}});
let tj={},tl={};const cv=R.domElement;cv.style.touchAction='none';
cv.addEventListener('pointerdown',e=>{if(e.pointerType!='touch')return;if(e.clientX<innerWidth/2)tj={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};else tl={id:e.pointerId,x:e.clientX,y:e.clientY}});
cv.addEventListener('pointermove',e=>{if(tj.id==e.pointerId){tj.dx=(e.clientX-tj.x)/60;tj.dy=(e.clientY-tj.y)/60}if(tl.id==e.pointerId){rig.rotation.y-=(e.clientX-tl.x)*.005;cam.rotation.x=Math.max(-1.4,Math.min(1.4,cam.rotation.x-(e.clientY-tl.y)*.005));tl.x=e.clientX;tl.y=e.clientY}});
cv.addEventListener('pointerup',e=>{if(tj.id==e.pointerId)tj={};if(tl.id==e.pointerId)tl={}});
addEventListener('keydown',e=>keys[e.key.toLowerCase()]=1);addEventListener('keyup',e=>keys[e.key.toLowerCase()]=0);
function bindVR(){[0,1].forEach(i=>{const c=R.xr.getController(i);c.addEventListener('selectstart',()=>{if(phase=='menu'||phase=='over')return;shoot(c)});c.add(new THREE.Mesh(new THREE.BoxGeometry(.04,.04,.18),M(0x333333)));rig.add(c)})}bindVR();
R.xr.addEventListener('sessionstart',()=>{if(phase!='play')start()});
R.xr.addEventListener('sessionend',()=>{rig.rotation.set(0,0,0);if(phase=='play')end('Left VR')});
async function enterVR(){const n=$('note'),say=m=>{if(n)n.textContent=m};
 try{if(!navigator.xr)return say('VR is not available here. Open this page in the Meta Quest Browser (or another WebXR browser) using the direct link, not inside another app or page.');
 if(!await navigator.xr.isSessionSupported('immersive-vr'))return say('This browser says VR is not supported. On Quest, open the direct link in the Meta Quest Browser. If you are inside a frame, open the link in its own tab.');
 const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor','hand-tracking']});await R.xr.setSession(s);ui.style.display='none'}
 catch(e){say('Could not enter VR: '+(e.message||e)+(self!==top?' (Page is inside a frame: open the direct link in its own tab.)':''))}}
// ------ Home UI ------
function btn(label,on,fn){return `<button class="${on?'on':''}" onclick="${fn}">${label}</button>`}
function home(title){phase=phase=='over'?'over':'menu';
 if(phase=='menu'||phase=='over'){build('home');rig.position.set(0,0,6);rig.rotation.set(0,0,0);const pv=human(S.color);pv.position.set(0,0,-ARENA+3);world.add(pv)}
 const maps=MAPS[S.mode];if(!maps.includes(S.map))S.map=maps[0];
 box.innerHTML=`<h1>🩸 BLOOD ROOMS VR</h1>${title?`<div><b>${title}</b></div>`:''}<div>💎 ${S.coins} gems</div>
 <h3>Mode</h3>${btn('Regular',S.mode=='reg',"S.mode='reg';home()")}${btn('Be the Monster',S.mode=='mon',"S.mode='mon';home()")}
 <h3>Map</h3>${maps.map(m=>btn(m,S.map==m,`S.map='${m}';home()`)).join('')}
 ${S.mode=='mon'?`<h3>Monster type</h3>${SUBS.map(s=>btn(s[1],S.sub==s[0],`S.sub='${s[0]}';home()`)).join('')}`:`<h3>Round type</h3>${SUBS.map(s=>btn(s[1],S.sub==s[0],`S.sub='${s[0]}';home()`)).join('')}`}
 <h3>🏠 Home</h3>
 <div><b>🛒 Shop</b> ${HATS.map(h=>S.owned.includes(h[0])?btn(h[0]+(S.hat==h[0]?' ✔':''),S.hat==h[0],`S.hat='${h[0]}';home()`):btn(h[0]+' 💎'+h[1],0,`buy('${h[0]}',${h[1]})`)).join('')}</div>
 <div><b>🪞 Mirror</b> <span style="display:inline-block;width:26px;height:26px;border-radius:50%;background:${S.color};vertical-align:middle"></span> hat: ${S.hat}</div>
 <div><b>💻 Computer</b><br>Color code <input id="cc" size="8" value="${S.color}"> ${btn('Set',0,"S.color=$('cc').value;home()")}<br>
 Join friend code <input id="jc" size="8" placeholder="ABCD"> ${btn('Join',0,"joinCode()")}
 <div>Your code: <b>${(S.code=S.code||Math.random().toString(36).slice(2,6).toUpperCase())}</b></div></div>
 <div id="note" style="font-size:12px;opacity:.8"></div>
 <p>${btn('🥽 ENTER VR',1,'enterVR()')} ${btn('▶ PLAY (flat screen)',0,'start()')}</p><small>Alone? AI players fill the room. Desktop: WASD + mouse, click to shoot. VR: left stick moves, trigger shoots.</small>`}
function buy(h,c){if(S.coins>=c){S.coins-=c;S.owned.push(h);S.hat=h}home()}
function joinCode(){home();$('note').textContent='Prototype: real online play needs a server. Code '+($('jc')?.value||'')+' saved; AI players fill the room for now.'}
const hc=document.createElement('canvas');hc.width=512;hc.height=128;const hx2=hc.getContext('2d'),ht=new THREE.CanvasTexture(hc),hp=new THREE.Mesh(new THREE.PlaneGeometry(.6,.15),new THREE.MeshBasicMaterial({map:ht,transparent:true,depthTest:false}));hp.position.set(0,.3,-1);hp.renderOrder=9;cam.add(hp);
function vrhud(){hp.visible=R.xr.isPresenting;hx2.clearRect(0,0,512,128);hx2.fillStyle='#fff';hx2.font='bold 30px sans-serif';(hud.textContent||msg).split('\n').forEach((l,i)=>hx2.fillText(l,10,40+i*40));ht.needsUpdate=true}
// HUD text + loop
let hx=0;R.setAnimationLoop(()=>{const dt=Math.min(.05,R.xr.isPresenting?.016:.016);
 if(phase=='play')update(1/60);
 hx+=1/60;if(hx>.2){hx=0;hud.textContent=phase=='play'?`${gun?'🔫 GUN ':'⏱ '}${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}   ${P.mon?'MONSTER':'SURVIVOR'}  💎${S.coins}\n${msg}`:''}
 if(hx==0)vrhud();R.render(sc,cam)});
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)});
build('home');rig.position.set(0,0,6);home();
