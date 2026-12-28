import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import './styles.css';

const fragrances = [
  { name: 'Amber Santal', mood: 'Warm · intimate · timeless', description: 'A luminous amber accord meets soft sandalwood and a whisper of vanilla.', notes: ['Bergamot','Amber','Sandalwood'], color: '#bd7c36', tint: '#cf9453', accent: '#91643b', label: '#efe4d0' },
  { name: 'Wild Fig', mood: 'Green · earthy · serene', description: 'Fresh fig leaves unfold into a creamy heart of woods and green moss.', notes: ['Fig leaf','Cedar','Moss'], color: '#77965b', tint: '#93a76e', accent: '#526743', label: '#e7ead9' },
  { name: 'Rose Veil', mood: 'Soft · floral · radiant', description: 'Delicate rose petals, pink pepper and a clean, silky musk.', notes: ['Pink pepper','Rose','Musk'], color: '#ba747c', tint: '#d7a0a3', accent: '#974d63', label: '#f4e2e2' },
];
let selected = 0;
const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
<main id="top">
<section class="hero-stage hero" aria-label="VELORA fragrance experience">
  <header><a class="brand" href="#top" aria-label="Velora home">V E L O R A<span>PARFUMS</span></a><nav aria-label="Main navigation"><a href="#ritual">The ritual</a><a href="#collection">Collection</a></nav><a class="nav-cta" href="#collection">Find your scent <span>↗</span></a></header>
  <div class="scene-aura" aria-hidden="true"></div><div class="orb" aria-hidden="true"></div>
  <div class="scene-heading">
   <p class="scene-kicker">EAU DE PARFUM · 50 ML</p>
   <h1>A fragrance <i>like you.</i></h1>
   <p>An invisible signature. An unforgettable presence.</p>
  </div>
  <div id="viewer" class="view-slot" data-view="0" role="img" aria-label="Closed perfume bottle. Drag to rotate."><span class="loading">Preparing your fragrance…</span></div>
  <div class="scene-bottom"><a class="scroll-hint" href="#ritual"><span>↓</span> <span>Scroll to discover</span></a></div>
  <div class="stage-footer"><p><i></i> DRAG TO ROTATE</p><button class="reset-view" data-reset="0" aria-label="Reset hero bottle view">↻</button></div>
</section>
<section id="ritual" class="hero-stage ritual-stage" aria-label="The fragrance ritual">
  <div class="orb" aria-hidden="true"></div>
  <div class="scene-heading">
   <p class="scene-kicker">THE FRAGRANCE RITUAL</p>
   <h2>The invisible, <i>revealed.</i></h2>
   <p>Lift the crown. Discover the notes that make it unmistakable.</p>
  </div>
  <div class="view-slot" data-view="1" role="img" aria-label="Perfume bottle opening and releasing fragrance notes. Drag to rotate."></div>
  <div class="aroma-notes" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="scene-bottom"><a class="scroll-hint" href="#collection"><span>↓</span> <span>Explore the collection</span></a></div>
  <div class="stage-footer"><p><i></i> DRAG TO ROTATE</p><button class="reset-view" data-reset="1" aria-label="Reset ritual bottle view">↻</button></div>
</section>
<section id="collection" class="hero-stage collection-stage" aria-label="The fragrance collection">
  <div class="orb" aria-hidden="true"></div>
  <div class="scene-heading">
   <p class="scene-kicker">THE SIGNATURE COLLECTION</p>
   <h2>Make it <i>personal.</i></h2>
   <p>Three fragrances. One that feels entirely yours.</p>
  </div>
  <div class="view-slot" data-view="2" role="img" aria-label="Customize the perfume bottle. Drag to rotate."></div>
  <div class="scene-bottom">
   <div class="collection" aria-label="Select your fragrance">
    <div class="variants" role="group" aria-label="Select fragrance"></div>
    <article class="detail" id="notes" aria-live="polite"><h3 id="scent-name"></h3><p class="mood" id="scent-mood"></p><p id="scent-description"></p><div id="scent-notes"></div></article>
   </div>
  </div>
  <div class="stage-footer"><p><i></i> DRAG TO ROTATE</p><button class="reset-view" data-reset="2" aria-label="Reset collection bottle view">↻</button></div>
</section>
</main><footer><a class="brand" href="#top">V E L O R A<span>PARFUMS</span></a><p>Independent interactive fragrance concept.</p><p>Designed & developed by Fatma ElZahraa Ahmed.</p><a class="back-top" href="#top">Back to top ↑</a></footer>`;
const viewer = document.querySelector<HTMLDivElement>('#viewer')!;
const slots=Array.from(document.querySelectorAll<HTMLElement>('.view-slot'));
const variants = document.querySelector<HTMLDivElement>('.variants')!;
variants.innerHTML = fragrances.map((f,i)=>`<button class="variant" data-index="${i}" aria-pressed="${i===0}"><span class="swatch" style="--tone:${f.color}"></span><span><b>${f.name}</b><small>${f.mood}</small></span><span class="variant-arrow">↗</span></button>`).join('');

let renderer: THREE.WebGLRenderer;
try { renderer = new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'}); }
catch { viewer.innerHTML='<div class="fallback">Your browser does not support the 3D viewer.</div>'; throw new Error('WebGL is unavailable'); }
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
renderer.setClearColor(0x000000,0);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=.92;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
viewer.replaceChildren();
renderer.domElement.classList.add('shared-renderer');
renderer.domElement.setAttribute('aria-hidden','true');
document.body.appendChild(renderer.domElement);
renderer.autoClear=false;
const scene = new THREE.Scene();
const views=slots.map(slot=>{
 const camera = new THREE.PerspectiveCamera(34,1,.1,50);
 camera.position.set(4.4,2.7,7.5);
 const controls = new OrbitControls(camera,slot);
 controls.target.set(0,1.62,0);controls.enableDamping=true;controls.dampingFactor=.085;
 controls.enablePan=false;controls.enableZoom=false;controls.minPolarAngle=Math.PI*.30;controls.maxPolarAngle=Math.PI*.55;
 controls.rotateSpeed=.65;controls.update();controls.saveState();
 return {slot,camera,controls};
});
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();const env = pmrem.fromScene(room,.04);scene.environment=env.texture;room.dispose();pmrem.dispose();
scene.add(new THREE.AmbientLight(0xfff8eb,.55));
const key = new THREE.DirectionalLight(0xfff3d8,2.0);key.position.set(3,6,5);key.castShadow=true;
key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;key.shadow.normalBias=.025;key.shadow.bias=-.0002;scene.add(key);
const fill=new THREE.DirectionalLight(0xe8f1e8,.65);fill.position.set(-4,3,3);scene.add(fill);
const rim=new THREE.DirectionalLight(0xffe8bf,1.5);rim.position.set(-2,4,-4);scene.add(rim);
const bottle=new THREE.Group();scene.add(bottle);
function mesh(geometry:THREE.BufferGeometry, material:THREE.Material,x=0,y=0,z=0,parent:THREE.Object3D=bottle){
  const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
}
const glass=new THREE.MeshPhysicalMaterial({color:0xe9dec5,metalness:0,roughness:.08,transmission:0,thickness:.35,ior:1.48,transparent:true,opacity:.20,depthWrite:false,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.15});
const liquidMaterial=new THREE.MeshPhysicalMaterial({color:fragrances[0].tint,roughness:.18,metalness:0,transmission:0,thickness:.25,ior:1.33,clearcoat:.92,clearcoatRoughness:.12});
const shell=mesh(new RoundedBoxGeometry(1.74,2.35,.88,7,.14),glass,0,1.36);shell.castShadow=false;shell.receiveShadow=false;
const liquid=mesh(new RoundedBoxGeometry(1.48,1.82,.62,6,.09),liquidMaterial,0,1.27);
const base=new THREE.MeshPhysicalMaterial({color:0xf0e7d8,roughness:.12,transmission:.86,thickness:.2,ior:1.47,clearcoat:1});
const baseMesh=mesh(new RoundedBoxGeometry(1.7,.25,.84,5,.10),base,0,.32);
const gold=new THREE.MeshStandardMaterial({color:0xb69a62,metalness:.83,roughness:.26});
const darkCap=new THREE.MeshStandardMaterial({color:0x363b30,metalness:.30,roughness:.24});
mesh(new THREE.CylinderGeometry(.31,.31,.28,48),gold,0,2.64);
const cap=new THREE.Group();bottle.add(cap);
mesh(new THREE.CylinderGeometry(.47,.47,.60,64),darkCap,0,3.02,0,cap);
mesh(new THREE.CylinderGeometry(.486,.486,.045,64),gold,0,2.74,0,cap);
mesh(new THREE.CylinderGeometry(.46,.46,.025,64),gold,0,3.32,0,cap);
for(let i=0;i<64;i++){
 const a=i*Math.PI*2/64;
 const m=mesh(new THREE.BoxGeometry(.018,.52,.025),darkCap,Math.cos(a)*.466,3.02,Math.sin(a)*.466,cap);m.rotation.y=-a;
}
mesh(new THREE.CylinderGeometry(.13,.13,.15,32),gold,0,2.87);
const nozzle = new THREE.MeshStandardMaterial({color:0x302e27,roughness:.45});
mesh(new THREE.SphereGeometry(.035,12,8),nozzle,0,2.89,.132);
const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=640;
const labelCtx=labelCanvas.getContext('2d')!;
const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.colorSpace=THREE.SRGBColorSpace;labelTexture.anisotropy=8;
const labelMat=new THREE.MeshBasicMaterial({map:labelTexture,toneMapped:false});
const frontLabel=mesh(new THREE.PlaneGeometry(1.25,1.43),labelMat,0,1.38,.446);
const backLabelMat=new THREE.MeshStandardMaterial({color:0xe1d4bd,roughness:.75});
const rearLabel=mesh(new RoundedBoxGeometry(1.20,1.37,.012,3,.02),backLabelMat,0,1.38,-.44);
const pedestal = new THREE.MeshStandardMaterial({color:0x333c34,roughness:.38,metalness:.3});
mesh(new THREE.CylinderGeometry(1.27,1.36,.24,80),pedestal,0,.035,0,scene);
mesh(new THREE.CylinderGeometry(1.28,1.29,.032,80),gold,0,.16,0,scene);
const aroma=new THREE.Group();scene.add(aroma);
const ribbonMat=new THREE.MeshStandardMaterial({color:0xd8b577,emissive:0xa46d30,emissiveIntensity:.5,metalness:.7,roughness:.31,transparent:true,opacity:.8,depthWrite:false});
for(let ring=0;ring<3;ring++){
  const pts:THREE.Vector3[]=[];
  for(let i=0;i<=100;i++){
    const a=i/100*Math.PI*1.74+ring*2.1;
    const r=1.40+ring*.14+.11*Math.sin(a*2);
    pts.push(new THREE.Vector3(Math.cos(a)*r,1.5+.58*Math.sin(a+ring)+ring*.17,Math.sin(a)*r));
  }
  const curve=new THREE.CatmullRomCurve3(pts);
  const ribbon=new THREE.Mesh(new THREE.TubeGeometry(curve,80,.011+ring*.003,5,false),ribbonMat);aroma.add(ribbon);
}
const moteMat=new THREE.PointsMaterial({color:0xe0bc83,size:.04,transparent:true,opacity:.85,depthWrite:false,sizeAttenuation:true});
const positions=new Float32Array(135*3);
for(let i=0;i<135;i++){const a=i*2.39996,r=1.15+((i*31)%100)/100*.95;positions[i*3]=Math.cos(a)*r;positions[i*3+1]=.55+((i*43)%100)/100*3;positions[i*3+2]=Math.sin(a)*r;}
const moteGeo=new THREE.BufferGeometry();moteGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));const motes=new THREE.Points(moteGeo,moteMat);aroma.add(motes);
const botanical=new THREE.Group();scene.add(botanical);
const petalMat=new THREE.MeshStandardMaterial({color:0xcaa675,roughness:.42,metalness:.13,side:THREE.DoubleSide});
const petals:THREE.Mesh[]=[];
for(let i=0;i<12;i++){
 const petal=new THREE.Mesh(new THREE.SphereGeometry(.11,12,8),petalMat);petal.scale.set(.56,1.7,.25);botanical.add(petal);petals.push(petal);
}
const ground=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.ShadowMaterial({opacity:.22}));ground.rotation.x=-Math.PI/2;ground.position.y=-.09;ground.receiveShadow=true;scene.add(ground);

function paintLabel(index:number){
 const f=fragrances[index],c=labelCtx;
 c.fillStyle=f.label;c.fillRect(0,0,512,640);
 c.strokeStyle=f.accent;c.lineWidth=3;c.strokeRect(18,18,476,604);c.lineWidth=1;c.strokeRect(27,27,458,586);
 c.textAlign='center';c.fillStyle='#313a30';c.font='38px Georgia';c.fillText('V E L O R A',256,111);
 c.font='15px Arial';c.fillText('P A R F U M S',256,146);
 c.strokeStyle=f.accent;c.beginPath();c.moveTo(180,222);c.lineTo(332,222);c.stroke();
 c.fillStyle=f.accent;c.font='italic 39px Georgia';c.fillText(f.name,256,302);
 c.fillStyle='#313a30';c.font='16px Arial';c.fillText('EAU DE PARFUM',256,350);
 c.font='14px Arial';c.fillText('50 ML  ·  1.7 FL OZ',256,555);
 labelTexture.needsUpdate=true;
}
function select(index:number){
 selected=index;const f=fragrances[index];
 document.documentElement.style.setProperty('--scene-glow', ['#725333','#486548','#744557'][index]);
 document.querySelectorAll('.aroma-notes span').forEach((el,i)=>el.textContent=f.notes[i]);
 paintLabel(index);document.documentElement.style.setProperty('--accent',f.accent);
 document.querySelector('#scent-name')!.textContent=f.name;document.querySelector('#scent-mood')!.textContent=f.mood;
 document.querySelector('#scent-description')!.textContent=f.description;
 document.querySelector('#scent-notes')!.innerHTML=f.notes.map(note=>`<span>${note}</span>`).join('');
 variants.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
}
variants.addEventListener('click',e=>{const btn=(e.target as HTMLElement).closest<HTMLButtonElement>('button[data-index]');if(btn)select(Number(btn.dataset.index));});
document.querySelectorAll<HTMLButtonElement>('.reset-view').forEach(button=>button.addEventListener('click',()=>views[Number(button.dataset.reset)].controls.reset()));
select(0);
function resize(){renderer.setSize(innerWidth,innerHeight,false);}
addEventListener('resize',resize);resize();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const start=performance.now();let last=start,ritualLift=0;
const ritual=document.querySelector<HTMLElement>('#ritual')!;
const notesOverlay=document.querySelector<HTMLElement>('.aroma-notes')!;
const smooth=(a:number,b:number,x:number)=>THREE.MathUtils.smoothstep(x,a,b);
const targetColor=new THREE.Color();
const aromaColor=new THREE.Color();
renderer.setAnimationLoop(()=>{
 const now=performance.now(),dt=Math.min((now-last)/1000,.05);last=now;
 const t=reduced?1:Math.min((now-start)/850,1),ease=1-(1-t)**3;
 const rect=ritual.getBoundingClientRect();
 const targetLift=reduced?1:smooth(.10,.64,(innerHeight-rect.top)/Math.max(innerHeight,1));
 ritualLift=THREE.MathUtils.lerp(ritualLift,targetLift,1-Math.exp(-dt*8));
 notesOverlay.style.setProperty('--note-opacity',String(ritualLift));
 targetColor.set(fragrances[selected].tint);liquidMaterial.color.lerp(targetColor,1-Math.exp(-dt*5));
 aromaColor.set(fragrances[selected].tint);ribbonMat.color.lerp(aromaColor,1-Math.exp(-dt*4));petalMat.color.lerp(aromaColor,1-Math.exp(-dt*4));moteMat.color.lerp(aromaColor,1-Math.exp(-dt*4));
 renderer.setScissorTest(false);renderer.setViewport(0,0,innerWidth,innerHeight);renderer.clear();
 renderer.setScissorTest(true);
 views.forEach(({slot,camera,controls},i)=>{
  const r=slot.getBoundingClientRect();if(r.bottom<=0||r.top>=innerHeight||r.width<=0||r.height<=0)return;
  const lift=i===1?ritualLift:0;
  const bloom=i===1?ritualLift:0;
  const orbitMix=i===1?bloom*.78:i===0?.20*ease:0;
  bottle.rotation.y=i===0?-.45*(1-ease):i===1?lift*.45:0;
  bottle.rotation.z=0;bottle.position.y=i===0?.06*(1-ease):0;
  cap.position.y=lift*.74;cap.rotation.y=lift*.12;
  aroma.visible=orbitMix>.025;aroma.rotation.y=(reduced?0:(now-start)*.00019)+lift*2;
  ribbonMat.opacity=orbitMix*.8;moteMat.opacity=orbitMix*.9;
  botanical.visible=bloom>.02;
  petals.forEach((p,j)=>{const a=j*Math.PI*2/petals.length+(reduced?0:(now-start)*.00028);const radius=1.15+bloom*(.62+(j%3)*.15);p.position.set(Math.cos(a)*radius,1+(j%5)*.45+.12*Math.sin(a*2),Math.sin(a)*radius);p.rotation.set(a*.8,a,a*.4);p.scale.set(.56*bloom,1.7*bloom,.25*bloom);});
  camera.aspect=r.width/r.height;camera.fov=r.width/r.height<.85?44:34;camera.updateProjectionMatrix();controls.update();
  const x=r.left,y=innerHeight-r.bottom;
  const sx=Math.max(0,x),sy=Math.max(0,y),sw=Math.min(innerWidth,r.right)-sx,sh=Math.min(innerHeight,innerHeight-r.top)-sy;
  if(sw<=0||sh<=0)return;
  renderer.setViewport(x,y,r.width,r.height);renderer.setScissor(sx,sy,sw,sh);renderer.clearDepth();renderer.render(scene,camera);
 });
 renderer.setScissorTest(false);
});
