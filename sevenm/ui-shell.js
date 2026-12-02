/* Điều hướng, trạng thái trang và chuyển động dùng chung cho SevenM. */
(() => {
 'use strict';
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const header=document.querySelector('.site-header');
 const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('#mobile-menu');
 const service=document.querySelector('#services-toggle'),mega=document.querySelector('#services-menu');
 if(!header||!toggle||!menu||!service||!mega)return;
 const path=location.pathname.replace(/\/$/,'')||'/';
 document.querySelectorAll('.site-header a,.mobile-menu a,.unified-footer a').forEach(a=>{
  const u=new URL(a.href,location.href);
  if(u.origin===location.origin&&!u.hash&&(u.pathname.replace(/\/$/,'')||'/')===path)a.setAttribute('aria-current','page');
 });
 service.classList.toggle('is-current',/\/sevenm\/(dich-vu|phuong-phap|cong-nghe-ai|coach-duy)/.test(path));
 function closeMega(){service.setAttribute('aria-expanded','false');mega.hidden=true;}
 service.addEventListener('click',()=>{const open=service.getAttribute('aria-expanded')==='true';service.setAttribute('aria-expanded',String(!open));mega.hidden=open;});
 document.addEventListener('click',e=>{if(!e.target.closest('.service-nav'))closeMega();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mega.hidden){closeMega();service.focus();}});
 toggle.addEventListener('click',()=>{closeMega();menu.showModal();toggle.setAttribute('aria-expanded','true');});
 menu.querySelector('.menu-close').addEventListener('click',()=>menu.close());
 menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus();});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
 addEventListener('resize',()=>{if(innerWidth>1000&&menu.open)menu.close();},{passive:true});
 let top=document.querySelector('.u-back-top');
 if(!top){top=document.createElement('button');top.className='u-back-top';top.type='button';top.setAttribute('aria-label','Về đầu trang');top.textContent='↑';document.body.append(top);}
 top.addEventListener('click',()=>scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'}));
 let pending=false;
 function scroll(){header.classList.toggle('scrolled',scrollY>25);top.hidden=scrollY<700;pending=false;}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(scroll);}},{passive:true});scroll();
 if(!document.body.classList.contains('subpage'))return;
 document.body.classList.add('u-subpage');
 const offers=[...document.querySelectorAll('.offer-list>.offer')];
 const photos=['/img/bl-viet-tay.webp','/sevenm/assets/horizon.png','/sevenm/assets/huan-luyen.webp'];
 offers.forEach((offer,i)=>{
  const img=document.createElement('img');img.className='u-offer-photo';img.src=photos[i%photos.length];img.alt='';img.width=1200;img.height=800;img.loading='lazy';img.decoding='async';offer.append(img);
 });
 const hero=document.querySelector('.page-hero');
 if(hero){
  const visual=hero.querySelector(':scope>.glass,:scope>.portrait-visual,:scope>.training-visual,:scope>.model-preview');
  visual?.classList.add('u-hero-visual');
  if(!hero.querySelector('.u-hero-visual,.vx-consult-photo')&&!hero.classList.contains('split-hero'))hero.classList.add('u-wide-hero');
 }
 // Cùng khoảng vào màn hình với trang chủ, chữ không dùng blur.
 if(!reduced.matches){
  const targets=document.querySelectorAll('.page-section>.section-intro,.page-cta,.offer,.vx-explorer,.vx-system,.library-story,.document-card,.podcast-console,.vx-experience');
  const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('u-visible');observer.unobserve(e.target);}}),{threshold:.04,rootMargin:'0px 0px 40px'});
  targets.forEach(e=>{e.classList.add('u-reveal');observer.observe(e);});
 }
 // Chỉ ánh sáng nền dịch chuyển; không nghiêng khối chữ hoặc ảnh chân dung.
 if(hero&&!reduced.matches&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  let frame=0,x=0,y=0;
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();x=(e.clientX-r.left)/r.width*2-1;y=(e.clientY-r.top)/r.height*2-1;if(!frame)frame=requestAnimationFrame(()=>{hero.style.setProperty('--hero-x',(x*12).toFixed(2)+'px');hero.style.setProperty('--hero-y',(y*8).toFixed(2)+'px');frame=0;});},{passive:true});
  hero.addEventListener('pointerleave',()=>{hero.style.setProperty('--hero-x','0px');hero.style.setProperty('--hero-y','0px');});
 }
})();
