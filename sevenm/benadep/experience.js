/* Tái sử dụng mô hình và dữ liệu 7M hiện hành. */
(() => {
 const data=window.SevenMStandards,host=document.querySelector('[data-model-wheel]');
 if(!data||!host||!window.SevenMFramework)return;
 const detail=document.querySelector('.model-detail');
 const wheel=window.SevenMFramework.mount(host,data,{onGroup:showGroup});
 const groups=host.querySelector('.fw-groups');
 document.querySelector('.model-surface').append(groups);
 const code=document.querySelector('#model-detail-code'),title=document.querySelector('#model-detail-title'),count=document.querySelector('#model-detail-count'),summary=document.querySelector('#model-detail-summary'),ai=document.querySelector('#model-detail-ai'),link=document.querySelector('#model-detail-link');
 function showPillar(index){const p=data[index];wheel.setActive(index);code.textContent=p.id;title.textContent=p.title;count.textContent=p.standards.length+' tiêu chuẩn';summary.textContent=p.summary;ai.textContent=p.ai;link.href='../phuong-phap/#m'+(index+1);detail.dataset.pillar=p.id;}
 function showGroup(index){const g=wheel.groups[index];code.textContent=g.members.map(i=>data[i].id).join(' · ');title.textContent=g.title;count.textContent=g.members.reduce((sum,i)=>sum+data[i].standards.length,0)+' tiêu chuẩn';summary.textContent=g.text;ai.textContent=g.members.map(i=>data[i].ai).join(' ');link.href='../phuong-phap/#m'+(g.members[0]+1);detail.dataset.pillar='group';}
 wheel.buttons.forEach((b,i)=>{b.addEventListener('click',()=>showPillar(i));b.addEventListener('focus',()=>showPillar(i));b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&matchMedia('(hover:hover) and (pointer:fine)').matches)showPillar(i);});b.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(i+1)%7;if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(i+6)%7;if(next!==undefined){e.preventDefault();wheel.buttons[next].focus();}});});
 showPillar(0);
 const tools=document.querySelector('[data-tools-diagram]');
 if(tools&&window.SevenMDiagrams){tools.innerHTML=window.SevenMDiagrams.diagram(data[4],4);const graph=tools.querySelector('.sm-diagram');const redraw=()=>window.SevenMDiagrams.draw(graph,data[4],4);new ResizeObserver(redraw).observe(graph);document.fonts.ready.then(redraw);}
 const sections=[...document.querySelectorAll('main>section[id]')];
 const anchors=[...document.querySelectorAll('.desktop-nav>a')];
 const active=new IntersectionObserver(es=>{const entry=es.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(!entry)return;const id=entry.target.id;anchors.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+id||(a.classList.contains('nav-home')&&id==='mo-hinh')));},{rootMargin:'-15% 0px -55% 0px',threshold:0});sections.forEach(s=>active.observe(s));
})();
