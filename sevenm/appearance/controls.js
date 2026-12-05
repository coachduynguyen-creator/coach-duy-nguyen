/* Cùng lựa chọn hiển thị khi đi giữa các trang SevenM. */
(()=>{
 'use strict';
 const theme=window.SevenMAppearance;if(!theme)return;
 const selects=[...document.querySelectorAll('[data-theme-choice]')];
 function update(){
  selects.forEach(el=>{el.value=theme.preference;el.title='Giao diện '+(theme.mode==='light'?'sáng':'tối')+(theme.preference==='system'?', theo cài đặt thiết bị':'');});
  document.querySelectorAll('img[src="/sevenm/assets/logo.svg"],img[src="/sevenm/appearance/logo-light.svg"]').forEach(img=>{
   const src=theme.mode==='light'?'/sevenm/appearance/logo-light.svg':'/sevenm/assets/logo.svg';if(img.getAttribute('src')!==src)img.src=src;
  });
 }
 selects.forEach(el=>el.addEventListener('change',()=>theme.apply(el.value,true)));
 document.addEventListener('sevenm-theme-change',update);
 new MutationObserver(entries=>{if(entries.some(e=>e.addedNodes.length))update();}).observe(document.body,{childList:true,subtree:true});
 theme.apply(theme.preference);update();
})();
