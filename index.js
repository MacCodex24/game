/* ============================================================
   NEXUS FC — Single-file demo build
   ============================================================ */

/* ---------- Loading sequence ---------- */
(function(){
  const bar=document.getElementById('loadbar'),txt=document.getElementById('loadtxt');
  const steps=['Booting WebGL core…','Compiling shaders…','Loading stadium meshes…','Streaming textures…','Warming AI models…','Connecting to servers…','Ready!'];
  let p=0,i=0;
  const t=setInterval(()=>{
    p+=Math.random()*16+6; if(p>100)p=100;
    bar.style.width=p+'%';
    if(p> (i+1)*(100/steps.length) && i<steps.length-1){i++;txt.textContent=steps[i];}
    if(p>=100){clearInterval(t);txt.textContent=steps[steps.length-1];
      setTimeout(()=>document.getElementById('loader').classList.add('hide'),450);}
  },220);
})();

/* ---------- Navigation ---------- */
function go(page){
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.page===page));
  document.querySelectorAll('.page').forEach(pg=>pg.classList.remove('show'));
  const el=document.getElementById('page-'+page); if(el)el.classList.add('show');
  document.querySelector('main').scrollTop=0;
  document.getElementById('nav').classList.remove('open');
}
document.querySelectorAll('.nav-item').forEach(n=>n.addEventListener('click',()=>go(n.dataset.page)));

/* ---------- Modal ---------- */
function openModal(t,b){document.getElementById('modalTitle').textContent=t;document.getElementById('modalBody').textContent=b;document.getElementById('modal').classList.add('show');}
function closeModal(){document.getElementById('modal').classList.remove('show');}

/* ---------- Economy ---------- */
let coins=24850, gems=312;
const fmt=n=>n.toLocaleString();
function updWallet(){document.getElementById('coins').textContent=fmt(coins);document.getElementById('gems').textContent=fmt(gems);}
function buy(name,amt,cur){if(cur==='◈')coins+=amt;else gems+=amt;updWallet();openModal('Purchase Complete','You received '+fmt(amt)+' '+cur+' ('+name+' pack). In production this routes through secure payment verification.');}
function enterTourney(name,fee){
  if(fee>0){ if(coins<fee){openModal('Insufficient Coins','You need '+fmt(fee)+' ◈ to enter '+name+'.');return;} coins-=fee; updWallet();}
  openModal('Entered: '+name,'Entry confirmed'+(fee?' (‑'+fmt(fee)+' ◈)':' (Free)')+'. Matchmaking with players of similar skill… Your first fixture starts shortly.');
}

/* ---------- Squad data ---------- */
const positions=['GK','RB','CB','CB','LB','CM','CM','CAM','RW','ST','LW'];
const names=['V. Kaine','R. Storm','A. Voss','M. Reyes','J. Frost','L. Nova','D. Okafor','S. Vale','T. Blaze','K. Rios','E. Solis','P. Marsh','N. Cruz'];
function buildSquad(){
  const box=document.getElementById('squadList'); box.innerHTML='';
  positions.forEach((pos,i)=>{
    const rat=91-i*2+ (i%2?1:0);
    const row=document.createElement('div');row.className='prow';
    row.innerHTML=`<div class="pnum">${i+1}</div><div class="pname">${names[i]}<small>${pos} · NEXUS United</small></div><div class="prat">${rat}</div>`;
    box.appendChild(row);
  });
}
buildSquad();

/* ---------- Leaderboard ---------- */
function buildLB(){
  const box=document.getElementById('lbList'); box.innerHTML='';
  const players=['ShadowStrikerX','NeonPhantom','QuantumKeeper','ByteBaller','V. Kaine (You)','FrostByte','TurboToe','GlitchGoal','ApexAce','ZeroGravity'];
  players.forEach((p,i)=>{
    const pts=9820-i*230-Math.floor(Math.random()*60);
    const me=p.includes('You');
    const row=document.createElement('div');row.className='prow';
    if(me)row.style.borderColor='rgba(0,229,255,.6)';
    const medal=i===0?'🥇':i===1?'🥈':i===2?'🥉':(i+1);
    row.innerHTML=`<div class="pnum" style="background:${me?'linear-gradient(135deg,#00e5ff,#39ff88)':'linear-gradient(135deg,#2b6bff,#a855f7)'}">${medal}</div><div class="pname">${p}<small>Elite Division</small></div><div class="prat" style="color:${me?'#00e5ff':'#39ff88'}">${fmt(pts)}</div>`;
    box.appendChild(row);
  });
}
buildLB();

/* ---------- Friends & chat (simulated) ---------- */
function buildFriends(){
  const box=document.getElementById('friendsList');box.innerHTML='';
  const f=[['NeonPhantom','In a match',true],['FrostByte','Online',true],['ApexAce','In lobby',true],['ByteBaller','Offline',false]];
  f.forEach(([n,s,on])=>{
    const row=document.createElement('div');row.className='prow';
    row.innerHTML=`<div class="pnum" style="position:relative">${n[0]}<span style="position:absolute;bottom:-2px;right:-2px;width:11px;height:11px;border-radius:50%;background:${on?'#39ff88':'#556'};border:2px solid #0a0e1f"></span></div><div class="pname">${n}<small>${s}</small></div>${on?'<button class="btn ghost" style="padding:8px 14px;font-size:12px" onclick="openModal(\'Invite Sent\',\'Match invite sent to '+n+'.\')">Invite</button>':''}`;
    box.appendChild(row);
  });
}
buildFriends();
const chatSeed=[['NeonPhantom','gg that was insane 🔥','#00e5ff'],['ApexAce','anyone up for a 1v1?','#a855f7'],['FrostByte','just hit Elite Division 💎','#39ff88'],['TurboToe','that free kick tho ⚽','#ff3d81']];
function addChat(user,msg,col){
  const box=document.getElementById('chatBox');
  const d=document.createElement('div');
  d.innerHTML=`<b style="color:${col||'#00e5ff'}">${user}:</b> <span style="color:#cdd8f0">${msg.replace(/</g,'&lt;')}</span>`;
  box.appendChild(d);box.scrollTop=box.scrollHeight;
}
chatSeed.forEach(c=>addChat(...c));
setInterval(()=>{if(Math.random()>0.5){const c=chatSeed[Math.floor(Math.random()*chatSeed.length)];addChat(c[0],c[1],c[2]);}},6000);
function sendChat(){const i=document.getElementById('chatInput');if(i.value.trim()){addChat('You',i.value.trim(),'#39ff88');i.value='';}}

/* ============================================================
   Background particle field
   ============================================================ */
(function(){
  const c=document.getElementById('bgfx'),x=c.getContext('2d');let W,H,parts=[];
  function resize(){W=c.width=innerWidth;H=c.height=innerHeight;}
  resize();addEventListener('resize',resize);
  for(let i=0;i<70;i++)parts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,c:['#00e5ff','#a855f7','#39ff88'][i%3]});
  function loop(){
    x.clearRect(0,0,W,H);
    parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fillStyle=p.c;x.globalAlpha=.6;x.fill();});
    x.globalAlpha=.12;
    for(let i=0;i<parts.length;i++)for(let j=i+1;j<parts.length;j++){
      const a=parts[i],b=parts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<120){x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.strokeStyle='#00e5ff';x.stroke();}
    }
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ============================================================
   THREE.JS 3D FREE-KICK / PENALTY MINI-GAME
   ============================================================ */
let renderer,scene,camera,ball,keeper,goal,anim,gameState;
let aimAngle=0, power=0, charging=false, ballMoving=false;
let ballVel=new THREE.Vector3(), spin=0;
let scoreYou=0, scoreCpu=0, shotsTaken=0;
let keeperTargetX=0, keeperReacting=false;

function initThree(){
  const canvas=document.getElementById('gl-canvas');
  renderer=new THREE.WebGLRenderer({canvas,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;

  scene=new THREE.Scene();
  scene.fog=new THREE.Fog(0x0a1030,40,120);
  scene.background=new THREE.Color(0x060a1a);

  camera=new THREE.PerspectiveCamera(55,1,0.1,300);

  // Lights
  const amb=new THREE.AmbientLight(0x4060a0,0.7); scene.add(amb);
  const moon=new THREE.DirectionalLight(0x9fc0ff,0.9);
  moon.position.set(-20,40,20);moon.castShadow=true;
  moon.shadow.mapSize.set(1024,1024);
  moon.shadow.camera.left=-40;moon.shadow.camera.right=40;moon.shadow.camera.top=40;moon.shadow.camera.bottom=-40;
  scene.add(moon);
  // Neon floodlights
  const p1=new THREE.PointLight(0x00e5ff,1.2,120);p1.position.set(-25,25,-10);scene.add(p1);
  const p2=new THREE.PointLight(0xa855f7,1.2,120);p2.position.set(25,25,-10);scene.add(p2);
  const p3=new THREE.PointLight(0x39ff88,0.8,120);p3.position.set(0,20,25);scene.add(p3);

  // Pitch
  const pitchGeo=new THREE.PlaneGeometry(70,110);
  const pitchMat=new THREE.MeshStandardMaterial({color:0x0d5a2a,roughness:.9});
  const pitch=new THREE.Mesh(pitchGeo,pitchMat);
  pitch.rotation.x=-Math.PI/2;pitch.receiveShadow=true;scene.add(pitch);

  // Stripes
  for(let i=-5;i<=5;i++){
    const stripe=new THREE.Mesh(new THREE.PlaneGeometry(70,10),new THREE.MeshStandardMaterial({color:i%2?0x0f6832:0x0b4d24,roughness:.9}));
    stripe.rotation.x=-Math.PI/2;stripe.position.z=i*10;stripe.position.y=0.01;stripe.receiveShadow=true;scene.add(stripe);
  }
  // Field lines
  const lineMat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.7});
  function addLine(pts){const g=new THREE.BufferGeometry().setFromPoints(pts.map(p=>new THREE.Vector3(p[0],0.02,p[1])));scene.add(new THREE.Line(g,lineMat));}
  addLine([[-16,-30],[16,-30],[16,-18],[-16,-18],[-16,-30]]); // box
  addLine([[-8,-30],[8,-30],[8,-24],[-8,-24],[-8,-30]]); // 6yd
  // penalty spot
  const spot=new THREE.Mesh(new THREE.CircleGeometry(0.4,16),new THREE.MeshBasicMaterial({color:0xffffff}));
  spot.rotation.x=-Math.PI/2;spot.position.set(0,0.03,0);scene.add(spot);

  // Goal
  goal=new THREE.Group();
  const postMat=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0x113355,metalness:.3,roughness:.4});
  const postGeo=new THREE.CylinderGeometry(0.25,0.25,5,12);
  const lp=new THREE.Mesh(postGeo,postMat);lp.position.set(-7.3,2.5,0);lp.castShadow=true;goal.add(lp);
  const rp=new THREE.Mesh(postGeo,postMat);rp.position.set(7.3,2.5,0);rp.castShadow=true;goal.add(rp);
  const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.25,15,12),postMat);bar.rotation.z=Math.PI/2;bar.position.set(0,5,0);bar.castShadow=true;goal.add(bar);
  // net
  const netMat=new THREE.MeshBasicMaterial({color:0x88aaff,wireframe:true,transparent:true,opacity:.25});
  const net=new THREE.Mesh(new THREE.BoxGeometry(15,5,3),netMat);net.position.set(0,2.5,-1.5);goal.add(net);
  goal.position.z=-30;scene.add(goal);

  // Keeper
  keeper=new THREE.Group();
  const kMat=new THREE.MeshStandardMaterial({color:0xff3d81,emissive:0x330011,roughness:.5});
  const body=new THREE.Mesh(new THREE.CapsuleGeometry(0.7,1.6,4,8),kMat);body.position.y=1.6;body.castShadow=true;keeper.add(body);
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.5,16,16),new THREE.MeshStandardMaterial({color:0xffd9b3}));head.position.y=2.9;head.castShadow=true;keeper.add(head);
  keeper.position.set(0,0,-29);scene.add(keeper);

  // Ball
  const ballMat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.35,metalness:.05,emissive:0x0a1830});
  ball=new THREE.Mesh(new THREE.SphereGeometry(0.45,24,24),ballMat);
  ball.castShadow=true;scene.add(ball);

  // Crowd glow rings behind goal
  for(let i=0;i<40;i++){
    const s=new THREE.Mesh(new THREE.SphereGeometry(0.3,6,6),new THREE.MeshBasicMaterial({color:[0x00e5ff,0xa855f7,0x39ff88,0xff3d81][i%4]}));
    s.position.set(-18+Math.random()*36,4+Math.random()*8,-38-Math.random()*6);scene.add(s);
  }

  resetBall();
  window.addEventListener('resize',resizeGame);
}

function resizeGame(){
  if(!renderer)return;
  const w=innerWidth,h=innerHeight;
  renderer.setSize(w,h,false);
  camera.aspect=w/h;camera.updateProjectionMatrix();
}

function resetBall(){
  ball.position.set(0,0.45,0);
  ballVel.set(0,0,0);ballMoving=false;power=0;charging=false;aimAngle=0;spin=0;
  keeper.position.x=0;keeperTargetX=0;keeperReacting=false;
  document.getElementById('powerFill').style.width='0%';
  // camera behind ball
  camera.position.set(0,4,12);
  camera.lookAt(0,2,-30);
}

let camShakeT=0;
function animate(){
  anim=requestAnimationFrame(animate);
  const dt=1/60;

  // charging power
  if(charging && !ballMoving){
    power+=1.6; if(power>100){power=100;}
    document.getElementById('powerFill').style.width=power+'%';
  }

  // aim visual: rotate ball slightly & show camera pan
  if(!ballMoving){
    camera.position.x=aimAngle*3;
    camera.lookAt(aimAngle*6,2,-30);
    // keeper idle sway
    keeper.position.x=Math.sin(Date.now()*0.002)*1.5;
  }

  // ball flight
  if(ballMoving){
    ballVel.y-=18*dt; // gravity
    ballVel.x+=spin*dt; // curve
    ball.position.addScaledVector(ballVel,dt);
    ball.rotation.x-=ballVel.z*0.05;
    ball.rotation.z-=ballVel.x*0.05;

    // ground bounce
    if(ball.position.y<0.45){ball.position.y=0.45;ballVel.y*=-0.5;ballVel.multiplyScalar(0.8);}

    // keeper dive
    if(keeperReacting){
      keeper.position.x+=(keeperTargetX-keeper.position.x)*0.12;
      keeper.rotation.z=(keeperTargetX-keeper.position.x)*0.3;
    }

    // camera follow ball
    camera.position.x+=(ball.position.x*0.5-camera.position.x)*0.05;
    camera.lookAt(ball.position.x*0.5,2,-30);

    // reached goal line
    if(ball.position.z<=-29 && !ball._scored){
      ball._scored=true;
      const missWide=Math.abs(ball.position.x)>7 || ball.position.y>5.2 || ball.position.y<0;
      const saved=Math.abs(ball.position.x-keeper.position.x)<1.6 && ball.position.y<3.5;
      if(!missWide && !saved){
        // GOAL
        scoreYou++;document.getElementById('scoreYou').textContent=scoreYou;
        showMsg('GOAL!','#39ff88');
        camShakeT=20;
      } else if(saved){
        showMsg('SAVED!','#00e5ff');
      } else {
        showMsg('MISS!','#ff3d81');
      }
      // opponent turn simulation
      setTimeout(()=>{
        if(Math.random()>0.55){scoreCpu++;document.getElementById('scoreCpu').textContent=scoreCpu;}
        ball._scored=false;resetBall();
      },1600);
    }
    // out of bounds fallback
    if(ball.position.z<-45){ball._scored=false;resetBall();}
  }

  // camera shake on goal
  if(camShakeT>0){camShakeT--;camera.position.x+=(Math.random()-.5)*0.3;camera.position.y+=(Math.random()-.5)*0.3;}

  renderer.render(scene,camera);
}

function showMsg(t,col){
  const m=document.getElementById('gameMsg');
  m.textContent=t;m.style.background=`linear-gradient(90deg,${col},#fff)`;
  m.style.webkitBackgroundClip='text';m.style.backgroundClip='text';
  m.classList.add('show');
  setTimeout(()=>m.classList.remove('show'),1300);
}

/* Shooting */
function shoot(){
  if(ballMoving||charging===false&&power===0)return;
  charging=false;ballMoving=true;ball._scored=false;
  const p=Math.max(power,20)/100;
  ballVel.set(aimAngle*14, 6+p*4, -(28+p*22));
  spin=aimAngle*-6; // curve back toward goal
  // keeper reacts based on aim (imperfect AI)
  keeperReacting=true;
  const guess=aimAngle*6 + (Math.random()-0.5)*4;
  keeperTargetX=Math.max(-6.5,Math.min(6.5,guess));
  document.getElementById('gameHint').style.opacity=0;
}

/* Input bindings */
function bindGameControls(){
  const shootBtn=document.getElementById('shootBtn');
  const startCharge=()=>{if(!ballMoving){charging=true;}};
  const release=()=>{if(charging){shoot();}};
  shootBtn.addEventListener('mousedown',startCharge);
  shootBtn.addEventListener('mouseup',release);
  shootBtn.addEventListener('touchstart',e=>{e.preventDefault();startCharge();},{passive:false});
  shootBtn.addEventListener('touchend',e=>{e.preventDefault();release();},{passive:false});

  const aimStep=0.06;
  let aimIntL,aimIntR;
  const L=document.getElementById('aimL'),R=document.getElementById('aimR');
  const holdL=()=>{aimIntL=setInterval(()=>{if(!ballMoving)aimAngle=Math.max(-1,aimAngle-aimStep);},30);};
  const holdR=()=>{aimIntR=setInterval(()=>{if(!ballMoving)aimAngle=Math.min(1,aimAngle+aimStep);},30);};
  L.addEventListener('mousedown',holdL);R.addEventListener('mousedown',holdR);
  L.addEventListener('touchstart',e=>{e.preventDefault();holdL();},{passive:false});
  R.addEventListener('touchstart',e=>{e.preventDefault();holdR();},{passive:false});
  ['mouseup','mouseleave','touchend'].forEach(ev=>{L.addEventListener(ev,()=>clearInterval(aimIntL));R.addEventListener(ev,()=>clearInterval(aimIntR));});
}

/* Keyboard */
addEventListener('keydown',e=>{
  if(document.getElementById('game').classList.contains('show')===false)return;
  if(e.repeat)return;
  if((e.key==='ArrowLeft'||e.key==='a')&&!ballMoving)aimAngle=Math.max(-1,aimAngle-0.12);
  if((e.key==='ArrowRight'||e.key==='d')&&!ballMoving)aimAngle=Math.min(1,aimAngle+0.12);
  if(e.code==='Space'&&!ballMoving){charging=true;e.preventDefault();}
  if(e.key==='Escape')exitGame();
});
addEventListener('keyup',e=>{
  if(e.code==='Space'&&charging){shoot();}
});

/* Start / exit game */
function startGame(mode){
  document.getElementById('gameMode').textContent=(mode||'MATCH').split(' ')[0].toUpperCase();
  document.getElementById('game').classList.add('show');
  document.getElementById('gameHint').style.opacity=1;
  scoreYou=0;scoreCpu=0;
  document.getElementById('scoreYou').textContent=0;
  document.getElementById('scoreCpu').textContent=0;
  if(!renderer){initThree();bindGameControls();}
  resizeGame();resetBall();
  if(!anim)animate();
}
function exitGame(){
  document.getElementById('game').classList.remove('show');
  if(anim){cancelAnimationFrame(anim);anim=null;}
  // reward
  if(scoreYou>0){coins+=scoreYou*150;updWallet();}
}

updWallet();