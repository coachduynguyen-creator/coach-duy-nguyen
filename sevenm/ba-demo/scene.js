import * as THREE from 'three';
import { RoomEnvironment } from './assets/vendor/RoomEnvironment.js';

const art = document.querySelector('.hero-art');
const canvas = art.querySelector('canvas');
const kind = document.body.dataset.theme;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = new THREE.Vector2(0,0);
let active = true, frame = 0, visible = true, renderer, disposeScene, pointerActive = false;

try {
  renderer = new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth<600?1.5:1.8));
  renderer.setClearColor(0x000000,0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34,1,.1,100);
  camera.position.set(0,0,17);
  const clock = new THREE.Clock();
  let tick;

  if (kind === 'facet') {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    scene.environment = pmrem.fromScene(room,.04).texture;
    scene.environmentIntensity = .9;
    room.dispose(); pmrem.dispose();
    scene.add(new THREE.AmbientLight(0x9e8fbd,.65));
    const key = new THREE.DirectionalLight(0xe8e5ff,3.8); key.position.set(-4,7,8); scene.add(key);
    const rim = new THREE.DirectionalLight(0x9b7deb,3.7); rim.position.set(5,-2,5); scene.add(rim);
    const mint = new THREE.PointLight(0xaad7ce,24,25); mint.position.set(-4,-2,4); scene.add(mint);
    const group = new THREE.Group(); scene.add(group);
    const material = new THREE.MeshPhysicalMaterial({color:0x24212f,metalness:.62,roughness:.23,clearcoat:1,clearcoatRoughness:.08,iridescence:1,iridescenceIOR:1.3,iridescenceThicknessRange:[220,650],transmission:.12,thickness:1,ior:1.48,envMapIntensity:1.2});
    const polygons = [
      [[-4.1,3],[-1.9,3],[-.95,-.95],[-1.5,-3],[-4.1,-3]],
      [[-1.72,3],[.45,3],[.1,-.2],[-.75,-.85]],
      [[.65,3],[3.1,3],[2.05,.25],[.3,-.05]],
      [[-.65,-1.1],[.25,-.4],[2.1,.03],[2.8,-3],[-1.28,-3]],
      [[3.3,3],[4.1,3],[4.1,-3],[3,-3],[2.3,.2]]
    ];
    const meshes = polygons.map((polygon,index) => {
      const center = polygon.reduce((a,p) => [a[0]+p[0]/polygon.length,a[1]+p[1]/polygon.length],[0,0]);
      const shape = new THREE.Shape(); polygon.forEach((p,i) => {if(i===0)shape.moveTo(p[0]-center[0],p[1]-center[1]); else shape.lineTo(p[0]-center[0],p[1]-center[1]);}); shape.closePath();
      const geometry = new THREE.ExtrudeGeometry(shape,{depth:.2,bevelEnabled:true,bevelSize:.065,bevelThickness:.055,bevelSegments:3,steps:1,curveSegments:6});
      const mesh = new THREE.Mesh(geometry,material.clone());
      mesh.position.set(center[0],center[1],index*.07); mesh.userData={center,index,lift:0};
      const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry,22),new THREE.LineBasicMaterial({color:0xd6c9f2,transparent:true,opacity:.22})); mesh.add(edges); group.add(mesh); return mesh;
    });
    group.rotation.set(-.13,.16,-.065);
    group.scale.setScalar(.94);
    const raycaster = new THREE.Raycaster();
    let burst = -100, elapsed = 0;
    document.querySelector('.facet-action').addEventListener('click', () => {
      if (!reduce.matches) burst=elapsed;
      setTimeout(() => document.querySelector('#mo-hinh').scrollIntoView({behavior:reduce.matches?'auto':'smooth'}),reduce.matches?0:300);
    });
    tick = (time,dt) => {
      elapsed=time;
      const smooth=1-Math.exp(-dt*5);
      group.rotation.y += (pointer.x*.14+.16-group.rotation.y)*smooth;
      group.rotation.x += (-pointer.y*.10-.13-group.rotation.x)*smooth;
      raycaster.setFromCamera(pointer,camera);
      const hit=raycaster.intersectObjects(meshes,false)[0]?.object;
      const age=time-burst;
      const fly=age>0&&age<1.6?Math.sin(Math.min(1,age/1.6)*Math.PI)*2.4:0;
      meshes.forEach(mesh=>{
        const d=mesh.userData; const hover=mesh===hit&&!reduce.matches?.9:0;
        d.lift += (hover-d.lift)*smooth;
        mesh.position.z=d.index*.07+d.lift+(reduce.matches?0:Math.sin(time*.5+d.index)*.045)+fly*(1+d.index*.12);
        mesh.position.x=d.center[0]+fly*(d.center[0]>.0?.2:-.2);
        mesh.rotation.x=-d.lift*.1+fly*.08;
        mesh.rotation.y=d.lift*.1;
        mesh.material.envMapIntensity=1.2+d.lift*.7;
      });
      rim.intensity=3.7+(reduce.matches?0:Math.sin(time*.6)*1.2);
    };
  } else {
    await document.fonts.ready;
    const bitmap = document.createElement('canvas'); bitmap.width=760;bitmap.height=400;
    const context=bitmap.getContext('2d');
    context.font='700 330px Archivo, Arial';context.textAlign='center';context.textBaseline='middle';context.fillStyle='#fff';
    context.fillText('7M',380,210);
    const image=context.getImageData(0,0,760,400).data;
    const positions=[],randoms=[];
    const spacing=innerWidth<600?3:2;
    for(let y=20;y<385;y+=spacing)for(let x=20;x<740;x+=spacing){
      if(image[(y*760+x)*4+3]>170){
        positions.push((x/760-.5)*12+(Math.random()-.5)*.028,(.5-y/400)*6.2,(Math.random()-.5)*1.35);
        randoms.push(Math.random(),Math.random(),Math.random());
      }
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    geometry.setAttribute('aRandom',new THREE.Float32BufferAttribute(randoms,3));
    const uniforms={uTime:{value:0},uPointer:{value:new THREE.Vector2(20,20)},uDpr:{value:renderer.getPixelRatio()},uAccent:{value:new THREE.Color(0xbfa5ff)}};
    const material=new THREE.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:`attribute vec3 aRandom; uniform float uTime; uniform float uDpr; uniform vec2 uPointer; varying vec3 vRandom; varying float vEnergy;
      void main(){vec3 p=position; float d=distance(p.xy,uPointer); float influence=exp(-d*d*.85); vec2 away=normalize(p.xy-uPointer+vec2(.01)); p.xy+=away*influence*.9; p.z+=sin(uTime*.6+p.x*.8+p.y)*.17; p.x+=sin(uTime*.3+aRandom.y*6.28)*.035; vEnergy=influence;vRandom=aRandom;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((33.+aRandom.x*23.)/(-mv.z)*uDpr,1.,6.);}`,
      fragmentShader:`uniform vec3 uAccent;uniform float uTime;varying vec3 vRandom;varying float vEnergy;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float a=smoothstep(.5,.05,d);vec3 c=mix(vec3(.88,.85,.98),uAccent,.35+vRandom.z*.65);c+=vEnergy*.18;float twinkle=1.0+sin(uTime*1.4+vRandom.y*30.)*.18;gl_FragColor=vec4(c,a*twinkle*.95);}`});
    const points=new THREE.Points(geometry,material);scene.add(points);
    points.rotation.set(.11,-.18,-.055);
    tick=(time,dt)=>{
      const smooth=1-Math.exp(-dt*4);
      points.rotation.y+=(pointer.x*.11-.18-points.rotation.y)*smooth;
      points.rotation.x+=(-pointer.y*.07+.11-points.rotation.x)*smooth;
      uniforms.uTime.value=reduce.matches?0:time;
      const desired=pointerActive?new THREE.Vector2(pointer.x*6.5,pointer.y*4):new THREE.Vector2(20,20);
      uniforms.uPointer.value.lerp(desired,smooth);
    };
    art.dataset.particles=String(positions.length/3);
  }

  const size=()=>{
    const rect=art.getBoundingClientRect();
    if(rect.width<1||rect.height<1)return;
    renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  };
  size();
  const ro=new ResizeObserver(size);ro.observe(art);
  art.addEventListener('pointermove',event=>{pointerActive=true;const r=art.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);},{passive:true});
  art.addEventListener('pointerleave',()=>{pointerActive=false;pointer.set(0,0);});
  art.addEventListener('pointerdown',event=>{pointerActive=true;const r=art.getBoundingClientRect();pointer.set((event.clientX-r.left)/r.width*2-1,-(event.clientY-r.top)/r.height*2+1);},{passive:true});
  art.addEventListener('pointerup',event=>{if(event.pointerType!=='mouse')pointerActive=false;},{passive:true});
  let last=0;
  const draw=()=>{
    frame=0;if(!active||!visible||document.hidden)return;
    const t=clock.getElapsedTime(); const dt=Math.min(.05,t-last||.016);last=t;
    tick(t,dt);renderer.render(scene,camera);
    if(!reduce.matches)frame=requestAnimationFrame(draw);
  };
  const start=()=>{active=true;if(!frame)frame=requestAnimationFrame(draw);};
  const stop=()=>{active=false;cancelAnimationFrame(frame);frame=0;};
  const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else stop();},{threshold:.01});io.observe(art);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  reduce.addEventListener('change',()=>{stop();start();});
  art.classList.add('scene-ready');art.dataset.scene='ready';
  start();
  disposeScene=()=>{stop();ro.disconnect();io.disconnect();renderer.dispose();};
  addEventListener('pagehide',disposeScene,{once:true});
} catch(error) {
  art.classList.add('scene-static');art.dataset.scene='fallback';
  if(renderer)renderer.dispose();
}
