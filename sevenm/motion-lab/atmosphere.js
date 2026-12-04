/* Chỉ làm ánh sáng cho thân bản thử; hero dùng nguyên mã hiện hành. */
(() => {
 'use strict';
 const model=document.querySelector('.lab-model');
 if(!model)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const canvas=document.createElement('canvas');canvas.className='body-light-field';canvas.setAttribute('aria-hidden','true');model.prepend(canvas);
 const ctx=canvas.getContext('2d',{alpha:true});
 const svg=model.querySelector('.fw-art');
 const NS='http://www.w3.org/2000/svg';
 const make=(tag,attrs)=>{const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e;};
 if(svg){
  const defs=svg.querySelector('defs');
  const hub=make('radialGradient',{id:'body-hub-light',cx:'.35',cy:'.2',r:'.85'});hub.append(make('stop',{'stop-color':'#3d607a'}),make('stop',{offset:'.5','stop-color':'#24415a'}),make('stop',{offset:'1','stop-color':'#10263d'}));defs.append(hub);
  const orbit=make('linearGradient',{id:'body-orbit-light',gradientUnits:'userSpaceOnUse',x1:320,y1:18,x2:566,y2:147});
  orbit.append(make('stop',{'stop-color':'#ff4a4f','stop-opacity':'0'}),make('stop',{offset:'.65','stop-color':'#ff7960','stop-opacity':'.8'}),make('stop',{offset:'1','stop-color':'#ffe3cd'}));defs.append(orbit);
  const g=make('g',{class:'body-orbit'});g.append(make('path',{d:'M320 18 A302 302 0 0 1 567.39 146.77'}),make('circle',{cx:567.39,cy:146.77,r:3}));svg.append(g);
  const colors=[['group-0','#3c5d75','#203b54'],['group-1','#34566e','#1e3850'],['group-2','#46647a','#283e56']];
  const prefix=svg.querySelector('linearGradient').id.split('-sector')[0];
  colors.forEach(([key,a,b])=>{const gradient=defs.querySelector(`[id="${prefix}-${key}"]`);if(gradient){const stops=gradient.querySelectorAll('stop');stops[0].setAttribute('stop-color',a);stops[1].setAttribute('stop-color',b);}});
 }
 const journey=document.querySelector('.lab-journey');
 if(journey){for(let i=0;i<3;i++){const light=document.createElement('div');light.className='body-story-light'+(i===0?' is-active':'');light.setAttribute('aria-hidden','true');light.dataset.lightScene=i;journey.prepend(light);}
  const observeScenes=()=>{const active=document.querySelector('.lab-chapter.is-active');const index=Number(active?.dataset.chapter||0);journey.querySelectorAll('.body-story-light').forEach(e=>e.classList.toggle('is-active',Number(e.dataset.lightScene)===index));};
  const mo=new MutationObserver(observeScenes);journey.querySelectorAll('.lab-chapter').forEach(el=>mo.observe(el,{attributes:true,attributeFilter:['class']}));observeScenes();
 }
 if(!ctx)return;
 let width=1,height=1,dpr=1,centerY=500,frame=0,last=0,time=0,visible=false;
 function draw(t){
  ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='screen';
  const mobile=width<650,count=mobile?22:38,steps=mobile?80:125;
  for(let j=0;j<count;j++){
   const v=j/(count-1)-.5;ctx.beginPath();
   for(let k=0;k<=steps;k++){
    const u=k/steps;
    const x=u*width*1.16-width*.08;
    const envelope=Math.sin(u*Math.PI);
    const fold=Math.sin(u*5.9+t*.30+v*.8)*height*(mobile?.055:.075)*envelope;
    const y=centerY+height*.14-Math.sin(u*Math.PI)*height*.22+fold+v*height*.15*(1-.6*envelope);
    if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   const alpha=(1-Math.abs(v)*1.45)*.48;
   const gradient=ctx.createLinearGradient(0,0,width,0);
   gradient.addColorStop(0,'rgba(240,56,73,0)');gradient.addColorStop(.15,`rgba(237,69,87,${alpha*.7})`);gradient.addColorStop(.37,`rgba(255,155,131,${alpha})`);gradient.addColorStop(.58,`rgba(218,231,242,${alpha*.7})`);gradient.addColorStop(.84,`rgba(124,165,192,${alpha*.45})`);gradient.addColorStop(1,'rgba(100,150,180,0)');
   ctx.strokeStyle=gradient;ctx.lineWidth=j%7===0?1.4:.7;ctx.stroke();
  }
  // Mặt phẳng sáng thứ hai, lệch nhịp nhẹ để có chiều sâu phía sau mô hình.
  for(let j=0;j<8;j++){
   ctx.beginPath();
   for(let k=0;k<=80;k++){const u=k/80,x=u*width,y=centerY-height*.32+Math.sin(u*3.5+t*.17)*height*.08+j*5;
    if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
   const g=ctx.createLinearGradient(0,0,width,0);g.addColorStop(0,'rgba(148,183,205,0)');g.addColorStop(.55,'rgba(198,220,234,.10)');g.addColorStop(1,'rgba(148,183,205,0)');ctx.strokeStyle=g;ctx.lineWidth=.6;ctx.stroke();
  }
  ctx.globalCompositeOperation='source-over';
 }
 function resize(){const r=model.getBoundingClientRect(),wheel=model.querySelector('.fw-wheel')?.getBoundingClientRect();width=r.width;height=r.height;centerY=wheel?wheel.top-r.top+wheel.height*.5:height*.55;dpr=Math.min(devicePixelRatio||1,1.25);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw(time);}
 function tick(now){frame=0;if(!visible||document.hidden||reduce.matches)return;if(now-last>40){time+=Math.min((now-last)/1000,.05);last=now;draw(time);}frame=requestAnimationFrame(tick);}
 function start(){if(!frame&&visible&&!document.hidden&&!reduce.matches){last=performance.now();frame=requestAnimationFrame(tick);}}
 function stop(){if(frame)cancelAnimationFrame(frame);frame=0;}
 new ResizeObserver(resize).observe(model);resize();
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else stop();},{rootMargin:'100px'}).observe(model);
 document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('body-tab-hidden',document.hidden);if(document.hidden)stop();else start();});
 reduce.addEventListener('change',()=>{stop();draw(time);start();});
})();
