/* Bản thử riêng: luồng sáng, tương tác và chuyển động. Không thay dữ liệu nguồn. */
(() => {
 'use strict';
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 const header = document.querySelector('.site-header');
 const menu = document.querySelector('#mobile-menu');
 const toggle = document.querySelector('.menu-toggle');
 toggle.addEventListener('click', () => { menu.showModal(); toggle.setAttribute('aria-expanded','true'); });
 menu.querySelector('.menu-close').addEventListener('click', () => menu.close());
 menu.addEventListener('close', () => { toggle.setAttribute('aria-expanded','false'); toggle.focus(); });
 menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.close()));
 menu.addEventListener('click', e => { if(e.target === menu){ const r=menu.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close(); } });
 addEventListener('resize', () => { if(innerWidth>1050 && menu.open)menu.close(); }, {passive:true});
 const scrollHeader = () => header.classList.toggle('scrolled',scrollY>40);
 addEventListener('scroll',scrollHeader,{passive:true});scrollHeader();
 const services=document.querySelector('#services-toggle'),mega=document.querySelector('#services-menu');
 if(services&&mega){
  const close=()=>{mega.hidden=true;services.setAttribute('aria-expanded','false');};
  services.addEventListener('click',()=>{const open=services.getAttribute('aria-expanded')==='true';mega.hidden=open;services.setAttribute('aria-expanded',String(!open));});
  document.addEventListener('click',e=>{if(!e.target.closest('.service-nav'))close();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mega.hidden){close();services.focus();}});
  toggle.addEventListener('click',close);
 }
 // Biểu mẫu trao đổi: gửi vào Pancake qua trạm /api/dang-ky (tram-pancake/worker.js). Trạm bỏ ghi chú dài quá 2.000 ký tự nên ô vấn đề giới hạn 1.400.
 const form=document.querySelector('.inquiry-form');
 if(form){
  const status=form.querySelector('.form-status'),button=form.querySelector('button[type=submit]'),phone=form.elements.phone;
  phone.addEventListener('input',()=>phone.setCustomValidity(''));
  form.addEventListener('submit',async e=>{
   e.preventDefault();
   const v=k=>String(form.elements[k].value).trim(),so=v('phone').replace(/[^\d+]/g,'');
   if(!/^(0\d{9}|\+?84\d{9})$/.test(so)){phone.setCustomValidity('Số Zalo chưa đúng. Anh, chị kiểm tra lại giúp SevenM.');phone.reportValidity();return;}
   if(button.disabled)return;
   button.disabled=true;status.textContent='Đang gửi...';
   const q=new URLSearchParams(location.search);
   const data={Name:v('name'),Phone:so,url_page:location.href.slice(0,500),Note:['Biểu mẫu trang SevenM','Cần trao đổi: '+v('topic'),'Doanh nghiệp: '+(v('company')||'không ghi'),'Email: '+v('email'),'Vấn đề: '+v('message')].join('\n')};
   for(const k of ['utm_source','utm_medium','utm_campaign','utm_content'])if(q.get(k))data[k]=q.get(k).slice(0,200);
   try{
    if(!v('website')){
     const r=await fetch('/api/dang-ky',{method:'POST',headers:{'Content-Type':'application/json'},keepalive:true,body:JSON.stringify({data})});
     const j=await r.json();
     if(!j.success)throw new Error('Pancake '+r.status);
    }
    form.reset();
    button.hidden=true;
    status.textContent='SevenM đã nhận thông tin. Đội ngũ sẽ liên hệ với anh, chị qua số Zalo '+so+'.';
   }catch{
    button.disabled=false;
    status.textContent='Chưa gửi được. Anh, chị bấm gửi lại, hoặc nhắn Zalo 0348 264 003.';
   }
  });
 }

 if(!reduce.matches && 'IntersectionObserver' in window){
  const items=[...document.querySelectorAll('.reveal,.moment')];
  const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.04,rootMargin:'0px 0px 30px'});
  items.forEach(el=>{el.classList.add('reveal');observer.observe(el);});
  document.documentElement.classList.add('motion-ready');
 }

 const data=window.SevenMStandards,host=document.querySelector('[data-model-wheel]');
 if(data&&host&&window.SevenMFramework){
  const detail=document.querySelector('.model-detail');
  const code=document.querySelector('#model-detail-code'),title=document.querySelector('#model-detail-title'),count=document.querySelector('#model-detail-count'),summary=document.querySelector('#model-detail-summary'),ai=document.querySelector('#model-detail-ai'),link=document.querySelector('#model-detail-link');
  const wheel=window.SevenMFramework.mount(host,data,{onGroup:showGroup});
  document.querySelector('.model-surface').append(host.querySelector('.fw-groups'));
  function fill(c,t,n,s,a,url){
   const update=()=>{code.textContent=c;title.textContent=t;count.textContent=n+' tiêu chuẩn';summary.textContent=s;ai.textContent=a;link.href=url;};
   if(!reduce.matches&&detail.animate)detail.animate([{opacity:.7,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.16,1,.3,1)'});
   update();
  }
  function showPillar(i){const p=data[i];wheel.setActive(i);fill(p.id,p.title,p.standards.length,p.summary,p.ai,'/sevenm/phuong-phap/#m'+(i+1));}
  function showGroup(i){const g=wheel.groups[i];fill(g.members.map(j=>data[j].id).join(' · '),g.title,g.members.reduce((a,j)=>a+data[j].standards.length,0),g.text,g.members.map(j=>data[j].id+' · '+data[j].title+'\n'+data[j].ai).join('\n\n'),'/sevenm/phuong-phap/#m'+(g.members[0]+1));}
  wheel.buttons.forEach((b,i)=>{
   b.addEventListener('click',()=>showPillar(i));
   b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover:hover)').matches)showPillar(i);});
   b.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%7;if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i+6)%7;if(next!==undefined){e.preventDefault();wheel.buttons[next].focus();showPillar(next);}});
  });showPillar(0);
 }

 // 1 cảnh chuyển động chủ đạo. Dựng bằng Canvas 2D để không phụ thuộc WebGL.
 const canvas=document.querySelector('#flow-field'),ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx)return;
 let w=1,h=1,dpr=1,frame=0,last=0,visible=true,time=0;
 let pointerX=0,pointerY=0,smoothX=0,smoothY=0;
 const hero=document.querySelector('.hero');
 function resize(){const r=hero.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);if(reduce.matches)draw(0);}
 function draw(t){
  const light=document.documentElement.dataset.sevenmTheme==='light';
  ctx.clearRect(0,0,w,h);
  smoothX+=(pointerX-smoothX)*.035;smoothY+=(pointerY-smoothY)*.035;
  const narrow=w<650,base=h*(narrow?.82:.78),cx=w*.5+smoothX*18;
  // Courbes d'une surface pliée, perspective resserrée au centre.
  const bundles=narrow?40:64,steps=narrow?90:150;
  const atmos=ctx.createRadialGradient(cx,base,0,cx,base,w*.55);
  atmos.addColorStop(0,'rgba(190,35,58,.20)');atmos.addColorStop(.4,'rgba(128,25,52,.085)');atmos.addColorStop(1,'rgba(8,15,27,0)');ctx.fillStyle=atmos;ctx.fillRect(0,0,w,h);
  ctx.globalCompositeOperation=light?'multiply':'screen';
  for(let j=0;j<bundles;j++){
   const v=j/(bundles-1),spread=(v-.5);
   ctx.beginPath();
   for(let k=0;k<=steps;k++){
    const u=k/steps,x=u*w,phase=u*Math.PI*2.1+t*.12;
    const rise=Math.sin(u*Math.PI)*h*(narrow?.08:.12);
    const fold=Math.sin(phase+spread*1.8)*Math.sin(u*Math.PI)*h*.07;
    const depth=spread*(h*.22)*(1-.75*Math.sin(u*Math.PI));
    const y=base-rise+fold+depth+Math.sin(u*8+t*.18)*8+smoothY*5;
    if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   }
   const brightness=Math.pow(1-Math.abs(spread)*1.7,2),alpha=.08+brightness*.28;
   const gradient=ctx.createLinearGradient(0,0,w,0);
   gradient.addColorStop(0,'rgba(135,31,55,0)');gradient.addColorStop(.14,`rgba(200,41,67,${alpha*.6})`);gradient.addColorStop(.42,light?`rgba(201,32,52,${alpha})`:`rgba(255,91,92,${alpha})`);gradient.addColorStop(.65,light?`rgba(190,35,58,${alpha})`:`rgba(235,43,67,${alpha})`);gradient.addColorStop(.88,`rgba(155,42,64,${alpha*.6})`);gradient.addColorStop(1,'rgba(135,31,55,0)');
   ctx.strokeStyle=gradient;ctx.lineWidth=j%9===0?1.5:.65;ctx.stroke();
  }
  // Particules discrètes, placées de façon déterministe sans nuage aléatoire.
  const n=narrow?26:55;
  for(let i=0;i<n;i++){
   const u=((i*.6180339+t*.003)%1),v=((i*.381966)%1),x=u*w;
   const y=base-h*.1+Math.sin(u*6.28+t*.12)*h*.08+(v-.5)*h*.22;
   const a=Math.sin(u*Math.PI)*(.12+v*.18);ctx.fillStyle=light?`rgba(169,${45+Math.floor(v*45)},${60+Math.floor(v*45)},${a})`:`rgba(255,${130+Math.floor(v*80)},${140+Math.floor(v*60)},${a})`;
   ctx.beginPath();ctx.arc(x,y,v>.8?1.3:.7,0,Math.PI*2);ctx.fill();
  }
  ctx.globalCompositeOperation='source-over';
 }
 function tick(now){frame=0;if(!visible||document.hidden||reduce.matches)return;if(now-last>32){time+=Math.min((now-last)/1000,.05);last=now;draw(time);}frame=requestAnimationFrame(tick);}
 function start(){if(!frame&&!reduce.matches&&visible&&!document.hidden){last=performance.now();frame=requestAnimationFrame(tick);}}
 function stop(){cancelAnimationFrame(frame);frame=0;}
 resize();draw(0);start();
 new ResizeObserver(resize).observe(hero);
 new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)start();else stop();},{rootMargin:'150px'}).observe(hero);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});
 document.addEventListener('sevenm-theme-change',()=>draw(time));
 reduce.addEventListener('change',()=>{stop();draw(time);start();});
 if(matchMedia('(hover:hover) and (pointer:fine)').matches){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();pointerX=(e.clientX/r.width-.5)*2;pointerY=((e.clientY-r.top)/r.height-.5)*2;},{passive:true});hero.addEventListener('pointerleave',()=>{pointerX=pointerY=0;});}
})();
