/* Chọn chế độ trước lần vẽ đầu để tránh chớp sai màu. */
(()=>{
 'use strict';
 const root=document.documentElement,key='sevenm-appearance';
 const system=matchMedia('(prefers-color-scheme: light)');
 let preference='system';
 try{const saved=localStorage.getItem(key);if(['light','dark'].includes(saved))preference=saved;}catch{}
 function apply(value,save=false){
  preference=['light','dark'].includes(value)?value:'system';
  const mode=preference==='system'?(system.matches?'light':'dark'):preference;
  root.dataset.sevenmTheme=mode;root.dataset.sevenmPreference=preference;
  root.classList.toggle('theme-light',mode==='light');root.classList.toggle('theme-dark',mode==='dark');
  root.style.colorScheme=mode;
  if(save)try{if(preference==='system')localStorage.removeItem(key);else localStorage.setItem(key,preference);}catch{}
  const color=document.querySelector('meta[name="theme-color"]');if(color)color.content=mode==='light'?'#f3f6f8':'#080f1b';
  document.querySelectorAll('meta[name="color-scheme"]').forEach(el=>el.content=mode);
  document.dispatchEvent(new CustomEvent('sevenm-theme-change',{detail:{mode,preference}}));
 }
 window.SevenMAppearance={apply,get preference(){return preference;},get mode(){return root.dataset.sevenmTheme;}};
 system.addEventListener('change',()=>{if(preference==='system')apply('system');});
 addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(e.newValue);});
 apply(preference);
})();
