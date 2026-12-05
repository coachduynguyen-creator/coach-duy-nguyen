/* Cùng lựa chọn hiển thị khi đi giữa các trang SevenM. */
(()=>{
 'use strict';
 const theme=window.SevenMAppearance;if(!theme)return;
 const buttons=[...document.querySelectorAll('[data-theme-toggle]')];
 const order=['system','dark','light'],names={system:'Tự động',dark:'Tối',light:'Sáng'};
 const next=()=>order[(order.indexOf(theme.preference)+1)%order.length];
 function update(){
  buttons.forEach(el=>{
   el.setAttribute('aria-label','Giao diện: '+names[theme.preference]+'. Chuyển sang '+names[next()]+'.');
   el.title=names[theme.preference]+(theme.preference==='system'?' (theo thiết bị)':'')+' · Chuyển sang '+names[next()];
  });
  document.querySelectorAll('img[src="/sevenm/assets/logo.svg"],img[src="/sevenm/appearance/logo-light.svg"]').forEach(img=>{
   const src=theme.mode==='light'?'/sevenm/appearance/logo-light.svg':'/sevenm/assets/logo.svg';if(img.getAttribute('src')!==src)img.src=src;
  });
 }
 buttons.forEach(el=>el.addEventListener('click',()=>theme.apply(next(),true)));
 document.addEventListener('sevenm-theme-change',update);
 new MutationObserver(entries=>{if(entries.some(e=>e.addedNodes.length))update();}).observe(document.body,{childList:true,subtree:true});
 theme.apply(theme.preference);update();
})();
