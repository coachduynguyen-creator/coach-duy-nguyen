/* Mỗi tình huống mở một số liệu có nguồn; không coi khảo sát là kết quả SevenM. */
(()=>{
 const section=document.querySelector('.pain-section');if(!section)return;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const mobile=matchMedia('(max-width:760px)');
 const panel=section.querySelector('.pain-evidence');
 const layout=section.querySelector('.pain-layout');
 const items=[...section.querySelectorAll('.pain-item')];
 const data=[
  {value:40,label:'THỜI GIAN TRONG TUẦN',title:'Thời gian dành cho hoạt động bán hàng',description:'Gặp khách và tìm khách tiềm năng.',context:'60% còn lại gồm báo giá, kế hoạch, nhập dữ liệu, đào tạo và việc khác. Có cả những việc cần thiết.',group:'Bán hàng',page:8},
  {value:47,label:'TIẾP CẬN KHÁCH MỚI',title:'Không thích việc tiếp cận khách mới',description:'Nhân viên bán hàng nói việc chủ động tiếp cận khách chưa quen là một trong những phần họ không thích nhất của công việc.',context:'Số liệu về tiếp cận khách mới, không đo trực tiếp việc gọi lại cho khách.',group:'Nhân viên bán hàng',page:11},
  {value:75,label:'HUẤN LUYỆN VÀ CỐ VẤN',title:'Đánh giá cao việc có người huấn luyện',description:'Nhân viên bán hàng cho rằng có người huấn luyện hoặc cố vấn giúp họ dễ đạt mục tiêu hơn.',context:'Số liệu phản ánh ý kiến của nhân viên về việc huấn luyện.',group:'Nhân viên bán hàng',page:25},
  {value:46,label:'CHẤT LƯỢNG DỮ LIỆU',title:'Dữ liệu kém ảnh hưởng đến bán hàng',description:'Trong nhóm dùng trợ lý AI (AI Agent), người làm bán hàng cho biết chất lượng dữ liệu ảnh hưởng xấu đến bán hàng.',context:'Chỉ số này thuộc nhóm đã dùng AI Agent.',group:'Người bán hàng có AI Agent',page:15}
 ];
 const source='https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/reports/sales/salesforce-state-of-sales-report-2026.pdf';
 const count=panel.querySelector('[data-selling-count]'),fill=panel.querySelector('.pain-chart-fill'),rest=panel.querySelector('.pain-chart-rest');
 const chart=panel.querySelector('.pain-chart'),labels=panel.querySelector('.pain-chart-labels');
 const title=panel.querySelector('#pain-stat-title'),description=panel.querySelector('.pain-number-card p'),context=panel.querySelector('.pain-context');
 const code=panel.querySelector('.pain-stat-top .code'),link=panel.querySelector('figcaption a');
 const announce=document.createElement('p');announce.className='pain-announcement';announce.setAttribute('role','status');announce.setAttribute('aria-live','polite');section.append(announce);
 panel.id='pain-stat-panel';panel.querySelector('.pain-number').removeAttribute('aria-hidden');
 let active=0;
 function place(){
  if(mobile.matches)items[active].insertBefore(panel,items[active].querySelector('.pain-answer'));
  else layout.insertBefore(panel,layout.firstElementChild);
 }
 function select(index,notify=true){
  active=index;const s=data[index];
  items.forEach((item,i)=>{item.open=i===index;item.classList.toggle('is-selected',i===index);item.querySelector('summary').setAttribute('aria-controls','pain-stat-panel');});
  count.textContent=s.value;code.textContent=s.label;title.textContent=s.title;description.textContent=s.description;context.textContent=s.context;
  link.href=source+'#page='+s.page;link.textContent='Salesforce · State of Sales 2026, trang '+s.page+' ↗';
  labels.replaceChildren();const left=document.createElement('span');const dot=document.createElement('i');const strong=document.createElement('b');strong.textContent=s.value+'%';left.append(dot,document.createTextNode(s.group+' '),strong);labels.append(left);
  if(index===0){const right=document.createElement('span');const mark=document.createElement('i');const b=document.createElement('b');b.textContent='60%';right.append(mark,document.createTextNode('Công việc khác '),b);labels.append(right);}
  chart.setAttribute('aria-label',s.value+'% · '+s.title+'. '+s.description);
  fill.style.width=s.value+'%';rest.style.width=(100-s.value)+'%';panel.dataset.stat=String(index+1);place();
  if(notify){if(mobile.matches)items[index].querySelector('summary').scrollIntoView({block:'start',behavior:motion.matches?'instant':'smooth'});announce.textContent='Vấn đề '+(index+1)+': '+s.value+'%. '+s.title+'.';if(!motion.matches){panel.animate([{opacity:.6,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'});fill.animate([{transform:'scaleX(.8)'},{transform:'scaleX(1)'}],{duration:480,easing:'cubic-bezier(.23,1,.32,1)'});}}
 }
 items.forEach((item,i)=>item.querySelector('summary').addEventListener('click',event=>{event.preventDefault();select(i);}));
 mobile.addEventListener('change',place);select(0,false);
})();
