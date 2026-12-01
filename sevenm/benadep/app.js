(() => {
 'use strict';
 document.documentElement.classList.add('js');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const header = document.querySelector('.site-header');
 const backTop = document.querySelector('.back-top');
 const items = [...document.querySelectorAll('.stack-item')];
 let scheduled = false;
 function scrollUpdate() {
  header.classList.toggle('scrolled', scrollY > 30);
  backTop.hidden = scrollY < 550;
  if (innerWidth >= 768 && !reduced.matches) {
   items.forEach((item, i) => {
    const next = items[i + 1];
    if (!next) return;
    const start = 100 + (i + 1) * 12.8;
    const progress = Math.min(1, Math.max(0, (innerHeight - next.getBoundingClientRect().top) / (innerHeight - start)));
    item.style.transform = `scale(${1 - progress * (4 - i) * .04})`;
   });
  } else items.forEach(item => item.style.removeProperty('transform'));
  scheduled = false;
 }
 addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(scrollUpdate); } }, {passive:true});
 addEventListener('resize', scrollUpdate, {passive:true}); scrollUpdate();
 backTop.addEventListener('click', () => scrollTo({top:0, behavior:reduced.matches ? 'instant' : 'smooth'}));
 const services = document.querySelector('#services-toggle'), mega = document.querySelector('#services-menu');
 function closeMega(){services.setAttribute('aria-expanded','false');mega.hidden=true;}
 services.addEventListener('click', () => {const open=services.getAttribute('aria-expanded')==='true';services.setAttribute('aria-expanded',String(!open));mega.hidden=open;});
 document.addEventListener('click', e => {if(!e.target.closest('.service-nav')) closeMega();});
 document.addEventListener('keydown', e => {if(e.key==='Escape'&&!mega.hidden){closeMega();services.focus();}});
 const menu = document.querySelector('#mobile-menu'), toggle = document.querySelector('.menu-toggle');
 toggle.addEventListener('click', () => {closeMega();menu.showModal();toggle.setAttribute('aria-expanded','true');});
 menu.querySelector('.menu-close').addEventListener('click',()=>menu.close());
 menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');toggle.focus();});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>menu.close()));
 addEventListener('resize',()=>{if(innerWidth>900&&menu.open)menu.close();},{passive:true});
 const pillars=[
  ['Thị trường','Làm rõ khách hàng mục tiêu, nhu cầu và lý do khách chọn doanh nghiệp.'],
  ['Quy trình','Thống nhất các bước bán hàng, chăm sóc và theo dõi khách hàng.'],
  ['Nhân sự','Làm rõ vai trò, yêu cầu năng lực và cách huấn luyện nhân viên.'],
  ['Ngân sách','Xác định chi phí, lập ngân sách và theo dõi việc thực hiện.'],
  ['Công cụ','Chọn và kết nối công nghệ để phục vụ cách làm của doanh nghiệp.'],
  ['Đo lường','Theo dõi chỉ số theo từng vai trò và kết quả công việc.'],
  ['Điều hành','Thống nhất nhịp quản lý, đánh giá và điều chỉnh cách vận hành.']
 ];
 const pillarMenu=document.querySelector('.pillar-menu');let selectedPillar=0;
 pillars.forEach(([title],i)=>{let b=document.createElement('button');b.type='button';b.setAttribute('aria-pressed',String(i===0));b.innerHTML=`<span>M${i+1}</span>${title}`;b.addEventListener('click',()=>selectPillar(i));pillarMenu.append(b);});
 function selectPillar(i){selectedPillar=i;[...pillarMenu.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));document.querySelector('#dash-pillar-title').textContent=`M${i+1} · ${pillars[i][0]}`;document.querySelector('#dash-pillar-text').textContent=pillars[i][1];}
 const heroObserver=new IntersectionObserver(es=>{es.forEach(e=>heroVisible=e.isIntersecting);});let heroVisible=true;heroObserver.observe(document.querySelector('.dashboard'));
 setInterval(()=>{if(heroVisible&&!document.hidden&&!reduced.matches&&!pillarMenu.contains(document.activeElement)&&!document.querySelector('.dashboard').matches(':hover'))selectPillar((selectedPillar+1)%7);},6000);
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
 const factObserver=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;factObserver.unobserve(e.target);const target=+e.target.dataset.count;if(reduced.matches)return;let start;function step(t){if(!start)start=t;let p=Math.min(1,(t-start)/1100);e.target.textContent=String(Math.round(target*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);}),{threshold:.5});document.querySelectorAll('[data-count]').forEach(e=>factObserver.observe(e));
 const slides=[...document.querySelectorAll('.outcome-slide')],dots=[...document.querySelectorAll('.carousel-dots button')];let slideIndex=0,lastManual=0,carouselVisible=false;
 function showSlide(i){slides.forEach((s,j)=>{s.hidden=j!==i;s.classList.toggle('is-current',j===i);});dots.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));slideIndex=i;}
 dots.forEach((b,i)=>b.addEventListener('click',()=>{lastManual=Date.now();showSlide(i);}));
 new IntersectionObserver(es=>{carouselVisible=es[0].isIntersecting;},{threshold:.25}).observe(document.querySelector('.outcomes'));
 setInterval(()=>{if(carouselVisible&&!document.hidden&&!reduced.matches&&Date.now()-lastManual>9000&&!document.querySelector('.outcomes').contains(document.activeElement))showSlide((slideIndex+1)%slides.length);},5000);
 const form=document.querySelector('.inquiry-form'),review=document.querySelector('.review-dialog'),output=document.querySelector('#review-content'),status=document.querySelector('.copy-status');
 form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);output.textContent=`Nội dung: ${d.get('topic')}\nHọ và tên: ${d.get('name')}\nDoanh nghiệp: ${d.get('company')||'Chưa ghi'}\nEmail: ${d.get('email')}\n\nVấn đề muốn trao đổi:\n${d.get('message')}`;status.textContent='';review.showModal();});
 review.querySelector('.review-close').addEventListener('click',()=>review.close());
 review.addEventListener('click',e=>{if(e.target===review){const r=review.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)review.close();}});
 document.querySelector('.copy-inquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.textContent);status.textContent='Đã sao chép nội dung.';}catch{status.textContent='Trình duyệt chưa cho sao chép. Anh, chị có thể chọn và chép phần nội dung phía trên.';}});
})();
