(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const tabs = Array.from(document.querySelectorAll('.pillar-tab'));
  const panels = Array.from(document.querySelectorAll('.model-panel'));
  const tablist = document.querySelector('.pillar-tabs');
  const choose = (index, keyboard = false) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
      panels[i].classList.toggle('panel-enter', i === index);
    });
    if (keyboard) tabs[index].focus();
    else if (innerWidth <= 600) document.querySelector('.model-panels').scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
    document.dispatchEvent(new CustomEvent('sevenm:pillar', {detail:{index}}));
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => choose(index));
    const back = document.createElement('button');
    back.className = 'model-back'; back.type = 'button';
    back.innerHTML = 'Chọn trụ cột khác <span aria-hidden="true">↑</span>';
    back.addEventListener('click', () => {
      tablist.scrollIntoView({block:'start',behavior:reduce.matches?'auto':'smooth'});
      tab.focus({preventScroll:true});
    });
    panels[index].prepend(back);
  });
  const orientation = () => tablist.setAttribute('aria-orientation', document.body.dataset.theme === 'facet' && innerWidth > 600 ? 'vertical' : 'horizontal');
  orientation(); addEventListener('resize', orientation, {passive:true});
  tablist.addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    if (index < 0) return;
    let next;
    if (['ArrowRight','ArrowDown'].includes(event.key)) next = (index+1)%tabs.length;
    if (['ArrowLeft','ArrowUp'].includes(event.key)) next = (index-1+tabs.length)%tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length-1;
    if (next !== undefined) { event.preventDefault(); choose(next,true); }
  });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.remove('waiting'); observer.unobserve(entry.target);}
    }), {threshold:.06,rootMargin:'0px 0px 35px 0px'});
    if (!reduce.matches) {
      document.querySelectorAll('.section-head,.journey-card,.sales-sample,.coach-layout,.resource-grid').forEach(node => {
        node.classList.add('reveal','waiting'); observer.observe(node);
      });
      document.documentElement.classList.add('motion-ready');
    }
  }
  if (document.body.dataset.theme === 'liquid' && !reduce.matches && matchMedia('(pointer:fine)').matches) {
    const art = document.querySelector('.liquid-art');
    const pane = document.querySelector('.portrait-pane');
    let request = null, targetX = -5, targetY = 0;
    art.addEventListener('pointermove', event => {
      const rect = art.getBoundingClientRect();
      targetX = ((event.clientX-rect.left)/rect.width-.5)*8-5;
      targetY = -((event.clientY-rect.top)/rect.height-.5)*5;
      if (!request) request=requestAnimationFrame(() => {
        pane.style.transform=`rotateY(${targetX}deg) rotateX(${targetY}deg)`; request=null;
      });
    });
    art.addEventListener('pointerleave', () => {pane.style.transform='';});
  }
})();
