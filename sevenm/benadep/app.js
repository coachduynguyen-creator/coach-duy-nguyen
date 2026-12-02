(() => {
 'use strict';
 document.documentElement.classList.add('js');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const items = [...document.querySelectorAll('.stack-item')];
 let scheduled = false;
 function scrollUpdate() {
  if (innerWidth >= 768 && !reduced.matches) {
   items.forEach((item, i) => {
    const next = items[i + 1];
    if (!next) return;
    const start = 100 + (i + 1) * 12.8;
    const progress = Math.min(1, Math.max(0, (innerHeight - next.getBoundingClientRect().top) / (innerHeight - start)));
    item.style.transform = `scale(${1 - progress * (items.length - 1 - i) * .04})`;
   });
  } else items.forEach(item => item.style.removeProperty('transform'));
  scheduled = false;
 }
 addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(scrollUpdate); } }, {passive:true});
 addEventListener('resize', scrollUpdate, {passive:true}); scrollUpdate();
 const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));
 const form=document.querySelector('.inquiry-form'),review=document.querySelector('.review-dialog'),output=document.querySelector('#review-content'),status=document.querySelector('.copy-status');
 form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);output.textContent=`Nội dung: ${d.get('topic')}\nHọ và tên: ${d.get('name')}\nDoanh nghiệp: ${d.get('company')||'Chưa ghi'}\nEmail: ${d.get('email')}\n\nVấn đề muốn trao đổi:\n${d.get('message')}`;status.textContent='';review.showModal();});
 review.querySelector('.review-close').addEventListener('click',()=>review.close());
 review.addEventListener('click',e=>{if(e.target===review){const r=review.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)review.close();}});
 document.querySelector('.copy-inquiry').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.textContent);status.textContent='Đã sao chép nội dung.';}catch{status.textContent='Trình duyệt chưa cho sao chép. Anh, chị có thể chọn và chép phần nội dung phía trên.';}});
})();
