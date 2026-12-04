/* Cảnh riêng: tương tác giải thích kết nối và lộ trình, không đổi dữ liệu nguồn. */
(() => {
 'use strict';
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 const desktop = matchMedia('(min-width:901px)');
 const fine = matchMedia('(hover:hover) and (pointer:fine)');
 const model = document.querySelector('.lab-model');
 const host = document.querySelector('[data-lab-model-wheel]');
 const data = window.SevenMStandards;
 if (!host || !data || !window.SevenMFramework) return;
 const panels = model.querySelector('.lab-panels');
 const status = model.querySelector('#lab-selection-status');
 const NS = 'http://www.w3.org/2000/svg';
 const make = (tag, attrs) => {const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));return e;};
 const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const wheel = window.SevenMFramework.mount(host,data,{onGroup:showGroup});
 model.querySelector('.model-surface').append(host.querySelector('.fw-groups'));
 const svg = host.querySelector('.fw-art');
 const defs = svg.querySelector('defs');
 const id = svg.querySelector('linearGradient').id.split('-sector')[0];
 const gradients = [['group-0','#293e55','#12263a'],['group-1','#243b50','#112337'],['group-2','#304056','#152638'],['selected','#8c2935','#301e32'],['together','#622735','#241e31']];
 gradients.forEach(([name,a,b])=>{const g=defs.querySelector(`[id="${id}-${name}"]`);if(g){const stops=g.querySelectorAll('stop');stops[0].setAttribute('stop-color',a);stops[1].setAttribute('stop-color',b);}});
 const sheen=make('linearGradient',{id:'lab-sheen',x1:0,y1:0,x2:1,y2:1});
 [['0','#d5e5f2','.12'],['.5','#d5e5f2','.015'],['1','#050a16','.32']].forEach(([offset,color,opacity])=>sheen.append(make('stop',{offset,'stop-color':color,'stop-opacity':opacity})));
 defs.append(sheen);
 const redSheen=make('linearGradient',{id:'lab-red-sheen',x1:0,y1:0,x2:1,y2:1});
 [['0','#ff9b7e','.30'],['.45','#f53b48','.08'],['1','#080d1d','.6']].forEach(([offset,color,opacity])=>redSheen.append(make('stop',{offset,'stop-color':color,'stop-opacity':opacity})));
 defs.append(redSheen);
 const polar=(r,a)=>{const rad=(a-90)*Math.PI/180;return[320+r*Math.cos(rad),320+r*Math.sin(rad)];};
 const point=(r,a)=>polar(r,a).map(v=>v.toFixed(2)).join(' ');
 const facets=[],lights=[],flows=[];
 const sectors=[...svg.querySelectorAll('.fw-sector')];
 for(let i=0;i<7;i++){
  const a=i*360/7+1.05,b=(i+1)*360/7-1.05,mid=(a+b)/2;
  const facet=make('path',{d:`M${point(268,a)}A268 268 0 0 1 ${point(268,b)}L${point(127,a)}Z`,fill:'url(#lab-sheen)',class:'lab-facet'});
  svg.insertBefore(facet,svg.querySelector('.fw-group-arc'));facets.push(facet);
  const light=make('path',{d:`M${point(272,a)}A272 272 0 0 1 ${point(272,b)}`,class:'lab-sector-light'});svg.append(light);lights.push(light);
  const flow=make('g',{class:'lab-flow',transform:`rotate(${mid} 320 320)`});
  flow.append(make('line',{x1:320,y1:185,x2:320,y2:155}),make('circle',{cx:320,cy:190,r:2,class:'lab-packet'}));
  svg.append(flow);flows.push(flow);
 }
 svg.append(make('circle',{cx:320,cy:320,r:302,class:'lab-outer-orbit'}),make('circle',{cx:320,cy:320,r:109,class:'lab-hub-glass'}));
 const panelEls=[];
 let activePane=null;
 function fitPanel(){if(activePane)panels.style.height=activePane.offsetHeight+'px';}
 function addPanel(key,title,code,count,summary,ai,standards,url){
  const pane=document.createElement('div');pane.className='lab-info-panel';pane.dataset.panel=key;pane.setAttribute('aria-hidden','true');pane.inert=true;
  pane.innerHTML=`<div class="lab-panel-meta"><b>${escape(code)}</b><span>${count} tiêu chuẩn</span></div><h3>${escape(title)}</h3><p class="lab-panel-summary">${escape(summary)}</p><ul class="lab-standard-list">${standards.map(s=>`<li><span>${escape(s.code)}</span>${escape(s.title)}</li>`).join('')}</ul><div class="model-ai"><span>AI HỖ TRỢ</span><p>${escape(ai)}</p></div><a class="text-link" href="${url}">Xem các tiêu chuẩn <span aria-hidden="true">↗</span></a>`;
  panels.append(pane);panelEls.push(pane);
 }
 data.forEach((p,i)=>addPanel('p'+i,p.title,p.id,p.standards.length,p.summary,p.ai,p.standards.slice(0,3),'/sevenm/phuong-phap/#m'+(i+1)));
 wheel.groups.forEach((g,i)=>addPanel('g'+i,g.title,g.members.map(j=>data[j].id).join(' · '),g.members.reduce((n,j)=>n+data[j].standards.length,0),g.text,g.members.map(j=>data[j].ai).join(' '),g.members.map(j=>data[j].standards[0]),'/sevenm/phuong-phap/#m'+(g.members[0]+1)));
 function setPanel(key,label){panelEls.forEach(p=>{const active=p.dataset.panel===key;p.classList.toggle('is-active',active);p.setAttribute('aria-hidden',String(!active));p.inert=!active;if(active)activePane=p;});fitPanel();status.textContent=label;}
 function illuminate(members){facets.forEach((f,i)=>{const active=members.includes(i);f.classList.toggle('is-active',active);f.setAttribute('fill',active?'url(#lab-red-sheen)':'url(#lab-sheen)');lights[i].classList.toggle('is-active',active);flows[i].classList.toggle('is-active',active);});}
 function showPillar(i){wheel.setActive(i);illuminate([i]);setPanel('p'+i,data[i].id+' · '+data[i].title+', '+data[i].standards.length+' tiêu chuẩn');}
 function showGroup(i){const g=wheel.groups[i];illuminate(g.members);setPanel('g'+i,g.title);}
 model.addEventListener('keydown',()=>model.setAttribute('data-keyboard',''));
 model.addEventListener('pointerdown',()=>model.removeAttribute('data-keyboard'));
 wheel.buttons.forEach((b,i)=>{
  b.addEventListener('click',()=>showPillar(i));
  b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&fine.matches){model.removeAttribute('data-keyboard');showPillar(i);}});
  b.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight'||e.key==='ArrowDown')n=(i+1)%7;if(e.key==='ArrowLeft'||e.key==='ArrowUp')n=(i+6)%7;if(n!==undefined){e.preventDefault();wheel.buttons[n].focus();showPillar(n);}});
 });
 showPillar(0);
 new ResizeObserver(fitPanel).observe(panels);
 document.fonts.ready.then(fitPanel);
 // Chỉ cho chạy ánh sáng khi vùng mô hình đang có trên màn hình.
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('is-in-view',e.isIntersecting)),{rootMargin:'100px'});
 observer.observe(model);

 const story=document.querySelector('.lab-story');
 const chapters=[...story.querySelectorAll('.lab-chapter')];
 const scenes=[...story.querySelectorAll('.lab-stage-scene')];
 const counter=document.querySelector('#lab-stage-count');
 const progress=story.querySelector('.lab-stage-progress>span');
 const track=story.querySelector('.lab-story-track>span');
 let current=-1,scheduled=0,inView=false;
 function activate(index){if(index===current)return;current=index;chapters.forEach((c,i)=>c.classList.toggle('is-active',i===index));scenes.forEach((s,i)=>{s.classList.toggle('is-active',i===index);s.setAttribute('aria-hidden',String(i!==index));});counter.textContent=String(index+1).padStart(2,'0');}
 function measure(){
  scheduled=0;if(reduce.matches){activate(0);return;}
  const focus=innerHeight*.52;let index=0;
  chapters.forEach((c,i)=>{if(c.getBoundingClientRect().top<=focus)index=i;});activate(index);
  if(!desktop.matches)return;
  const first=chapters[0].getBoundingClientRect(),last=chapters.at(-1).getBoundingClientRect();
  const ratio=Math.max(0,Math.min(1,(focus-first.top)/(last.bottom-first.top)));
  progress.style.transform=`scaleX(${ratio.toFixed(4)})`;track.style.transform=`scaleY(${ratio.toFixed(4)})`;
 }
 function request(){if(!scheduled&&inView)scheduled=requestAnimationFrame(measure);}
 new IntersectionObserver(es=>{inView=es[0].isIntersecting;if(inView)request();},{rootMargin:'150px'}).observe(story);
 addEventListener('scroll',request,{passive:true});addEventListener('resize',request,{passive:true});
 desktop.addEventListener('change',()=>{if(inView)request();});reduce.addEventListener('change',()=>{if(inView)request();});
 activate(0);
 if(!reduce.matches){
  const mobileObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('is-pending');mobileObserver.unobserve(e.target);}}),{threshold:.12});
  story.querySelectorAll('.lab-mobile-visual').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)el.classList.add('is-pending');mobileObserver.observe(el);});
 }
 // Hiển thị ảnh thật ở vùng riêng trên mobile; không phủ chữ lên khuôn mặt.
})();
