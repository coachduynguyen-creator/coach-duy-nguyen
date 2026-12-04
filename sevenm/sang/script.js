(() => {
 'use strict';
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const menu=document.querySelector('.menu-toggle');
 const nav=document.querySelector('#main-nav');
 const closeMenu=()=>{menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Mở menu');delete nav.dataset.open;};
 menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Đóng menu':'Mở menu');nav.dataset.open=String(open);});
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
 document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
 const tabs=[...document.querySelectorAll('.pillar-tab')];
 const panels=[...document.querySelectorAll('.model-panel')];
 const list=document.querySelector('.pillar-tabs');
 const choose=(index,{keyboard=false,scroll=false}={})=>{
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;panels[i].hidden=i!==index;panels[i].classList.toggle('panel-enter',i===index);});
  if(keyboard)tabs[index].focus({preventScroll:true});
  if(innerWidth<=760){tabs[index].scrollIntoView({block:'nearest',inline:'center',behavior:reduce.matches?'auto':'smooth'});}
  if(scroll)panels[index].scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
 };
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>choose(index));
  const back=document.createElement('button');back.className='model-back';back.type='button';back.innerHTML='Chọn trụ cột khác <span aria-hidden="true">↑</span>';
  back.addEventListener('click',()=>{list.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});tab.focus({preventScroll:true});});
  panels[index].prepend(back);
 });
 document.querySelectorAll('[data-pillar]').forEach(card=>card.addEventListener('click',()=>choose(Number(card.dataset.pillar),{scroll:true})));
 list.addEventListener('keydown',e=>{
  const i=tabs.indexOf(e.target);if(i<0)return;let next;
  if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%tabs.length;
  if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i-1+tabs.length)%tabs.length;
  if(e.key==='Home')next=0;if(e.key==='End')next=tabs.length-1;
  if(next!==undefined){e.preventDefault();choose(next,{keyboard:true});}
 });
 const orient=()=>{list.setAttribute('aria-orientation',innerWidth<=760?'horizontal':'vertical');if(innerWidth>760)closeMenu();};orient();addEventListener('resize',orient,{passive:true});
 const details=[...document.querySelectorAll('.journey-step')];
 details.forEach(detail=>detail.addEventListener('toggle',()=>{if(detail.open)details.forEach(other=>{if(other!==detail)other.open=false;});}));
 if(!reduce.matches&&'IntersectionObserver'in window){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('waiting');io.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px 40px 0px'});
  document.querySelectorAll('.section-head,.journey-photo,.sales-frame,.coach-copy,.resource-card').forEach(el=>{el.classList.add('reveal','waiting');io.observe(el);});
  const chart=document.querySelector('.chart');const ob=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){chart.querySelectorAll('i').forEach(el=>el.style.transform='scaleY(1)');ob.disconnect();}},{threshold:.3});chart.querySelectorAll('i').forEach(el=>el.style.transform='scaleY(.03)');ob.observe(chart);
 }
})();
