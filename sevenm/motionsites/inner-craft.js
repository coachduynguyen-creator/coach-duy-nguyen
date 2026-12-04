/* Chỉ ánh sáng và phản hồi thị giác; giữ nội dung, không tạo số liệu. */
(() => {
 if(!document.body.classList.contains('subpage'))return;
 const hero=document.querySelector('.page-hero');
 if(!hero)return;
 const observer=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('is-onstage',e.isIntersecting)),{rootMargin:'80px'});
 observer.observe(hero);
 document.addEventListener('visibilitychange',()=>hero.classList.toggle('is-onstage',!document.hidden&&hero.getBoundingClientRect().bottom>0));
})();
