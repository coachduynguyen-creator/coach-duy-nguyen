(() => {
  'use strict';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  const closeMenu = () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Mở menu');
    document.body.classList.remove('menu-open');
  };
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    navigation.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
    document.body.classList.toggle('menu-open', open);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menuButton.focus();
    }
  });
  window.matchMedia('(min-width: 801px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

  const create = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const tablist = document.querySelector('.pillar-navigation');
  const panels = document.querySelector('.pillar-panels');
  const groups = {0:'Bán đúng cách', 2:'Nguồn lực đúng', 5:'Quản lý đúng'};
  const selectPillar = (index, focus = false) => {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    [...panels.children].forEach((panel, i) => {
      panel.hidden = i !== index;
      panel.classList.toggle('panel-appear', i === index);
    });
    if (focus) tabs[index].focus();
  };
  fetch('./assets/standards.json').then(response => {
    if (!response.ok) throw new Error('Không tải được tiêu chuẩn.');
    return response.json();
  }).then(data => {
    data.forEach((pillar, index) => {
      if (groups[index]) {
        const group = create('div', 'pillar-group-title', groups[index]);
        group.setAttribute('role', 'presentation'); tablist.append(group);
      }
      const tab = create('button', 'pillar-tab');
      tab.type = 'button'; tab.id = 'tab-' + pillar.id;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'panel-' + pillar.id);
      tab.append(create('span', 'pillar-id', pillar.id), create('span', 'pillar-name', pillar.title));
      const arrow = create('span', 'tab-arrow', '→'); arrow.setAttribute('aria-hidden', 'true'); tab.append(arrow);
      tab.addEventListener('click', () => {
        selectPillar(index);
        if (window.innerWidth <= 600) panels.scrollIntoView({behavior: reduceMotion.matches ? 'auto' : 'smooth', block:'start'});
      });
      tablist.append(tab);
      const panel = create('section', 'pillar-panel');
      panel.id = 'panel-' + pillar.id; panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id); panel.tabIndex = 0;
      const header = create('div', 'panel-heading');
      header.append(create('span', '', pillar.id), create('span', 'panel-count', pillar.standards.length + ' TIÊU CHUẨN'));
      const back = create('button', 'panel-back', 'Chọn trụ cột khác');
      back.type = 'button'; back.append(create('span', '', '↑'));
      back.addEventListener('click', () => {tablist.scrollIntoView({behavior: reduceMotion.matches ? 'auto' : 'smooth', block:'start'}); tab.focus({preventScroll:true});});
      panel.append(back, header, create('h3', '', pillar.title), create('p', 'panel-summary', pillar.summary));
      const list = create('ol', 'standard-list');
      pillar.standards.forEach(standard => {
        const li = create('li'); li.append(create('span', '', standard.code), document.createTextNode(standard.title)); list.append(li);
      });
      const ai = create('div', 'panel-ai');
      ai.append(create('strong', '', 'AI HỖ TRỢ'), create('p', '', pillar.ai));
      panel.append(list, ai); panels.append(panel);
    });
    document.querySelector('.no-script-model').remove();
    selectPillar(0);
    tablist.addEventListener('keydown', event => {
      const tabs = [...tablist.querySelectorAll('[role="tab"]')];
      const current = tabs.indexOf(event.target);
      if (current < 0) return;
      let next;
      if (['ArrowDown','ArrowRight'].includes(event.key)) next = (current + 1) % tabs.length;
      if (['ArrowUp','ArrowLeft'].includes(event.key)) next = (current - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectPillar(next, true); }
    });
  }).catch(() => {
    // Liên kết HTML vẫn mở được nguồn tiêu chuẩn khi mạng hoặc JavaScript lỗi.
  });

  const statement = document.querySelector('.statement');
  const words = statement.textContent.trim().split(/\s+/);
  statement.textContent = '';
  words.forEach((word, index) => {
    if (index) statement.append(document.createTextNode(' '));
    statement.append(create('span', 'word', word));
  });
  const wordNodes = [...statement.querySelectorAll('.word')];
  const portrait = document.querySelector('.portrait');
  let frame = null;
  const updateScroll = () => {
    frame = null;
    const rect = statement.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight * .88 - rect.top) / (window.innerHeight * .65)));
    wordNodes.forEach((node, index) => node.classList.toggle('is-lit', reduceMotion.matches || index / words.length <= progress));
    const hero = portrait.closest('.hero').getBoundingClientRect();
    if (!reduceMotion.matches && hero.bottom > 0 && window.innerWidth > 600) {
      const offset = Math.min(24, Math.max(0, -hero.top * .035));
      portrait.style.transform = `translateY(${offset}px)`;
    } else portrait.style.transform = '';
  };
  const requestUpdate = () => { if (!frame) frame = requestAnimationFrame(updateScroll); };
  window.addEventListener('scroll', requestUpdate, {passive:true});
  window.addEventListener('resize', requestUpdate, {passive:true});
  reduceMotion.addEventListener('change', requestUpdate);
  updateScroll();

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.remove('waiting'); observer.unobserve(entry.target); }
      });
    }, {threshold:.1, rootMargin:'0px 0px 25px 0px'});
    document.querySelectorAll('.section-heading,.journey-step,.coach-grid,.library-list,.os-demo').forEach(node => {
      node.classList.add('reveal', 'waiting'); observer.observe(node);
    });
  }
  document.documentElement.classList.add('js-ready');
})();
