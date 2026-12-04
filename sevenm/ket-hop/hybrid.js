(() => {
 'use strict';
 const body=document.querySelector('.hybrid-body');
 const logo=document.querySelector('.site-header .brand img');
 const footerLogo=document.querySelector('.u-footer-brand img');
 const darkLogo='/sevenm/assets/logo.svg',lightLogo='/sevenm/sang/logo.svg';
 if(footerLogo)footerLogo.src=lightLogo;
 let pending=false;
 function header(){pending=false;const light=body.getBoundingClientRect().top<110;document.body.classList.toggle('hybrid-light',light);const target=light?lightLogo:darkLogo;if(logo.getAttribute('src')!==target)logo.src=target;}
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(header);}},{passive:true});header();
 const steps=[...document.querySelectorAll('.stack-item')];
 const links=[...document.querySelectorAll('.journey-rail a')];
 const seen=new Map();
 if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(e=>seen.set(e.target,e.intersectionRatio));
   const current=steps.reduce((a,b)=>(seen.get(b)||0)>(seen.get(a)||0)?b:a,steps[0]);
   steps.forEach((step,i)=>{step.classList.toggle('is-reading',step===current);if(step===current)links[i].setAttribute('aria-current','step');else links[i].removeAttribute('aria-current');});
  },{rootMargin:'-15% 0px -20% 0px',threshold:[0,.15,.35,.6,.9]});
  steps.forEach(step=>observer.observe(step));
 }
})();
