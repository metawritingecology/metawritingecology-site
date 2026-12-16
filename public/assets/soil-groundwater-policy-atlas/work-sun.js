(()=>{
const d3=window.d3;
// Annual partition renderer using illustrative projects.
function drawAnnualSun(panel,y,groups,chosen){
 const root=d3.hierarchy({children:groups.map((g,i)=>({g,i,children:g.projects.map((p,j)=>({g,i,j,p}))}))}).sum(a=>a.p?1:0);
 d3.partition().size([2*Math.PI,3])(root);
 const layers=root.descendants().slice(1);
 const wrap=panel.querySelector('.sun-chart'),scroller=panel.querySelector('.work-groups');
 const rows=Array.from(scroller.querySelectorAll('.work-row'));
 const svg=d3.select(wrap).append('svg').attr('viewBox','-232 -232 464 464').attr('role','group')
 .attr('aria-label','Work types and example projects in '+y);
 const arc=d3.arc().startAngle(d=>d.x0).endAngle(d=>d.x1).padAngle(d=>d.depth===1?.012:.009).padRadius(200)
 .innerRadius(d=>d.depth===1?84:161).outerRadius(d=>d.depth===1?157:226).cornerRadius(1.3);
 const at=a=>[Math.sin(a),-Math.cos(a)];
 const isGroup=d=>d.depth===1;
 const tone=d=>{
  const c=groupInk(d.data.g);
  if(isGroup(d))return c;
  const {j}=d.data;
  return d3.interpolateRgb(c,'#0f2128')([.24,.37,.28,.42][j%4]);
 };
 const trail=panel.querySelector('.sun-trail'),desc=panel.querySelector('.sun-desc');
 const prettyLabel=d=>d.data.g.label;
 const explanation=d=>isGroup(d)?d.data.g.label:'Example project '+(d.data.j+1)+' in '+d.data.g.label;
 const sectors=svg.append('g').selectAll('path').data(layers).join('path')
 .attr('class',d=>isGroup(d)?'sun-sector sun-category':'sun-sector sun-leaf')
 .attr('role','button').attr('tabindex',d=>isGroup(d)?0:-1)
 .attr('aria-label',explanation).attr('data-case',d=>d.data.p?.id||null)
 .attr('fill',tone).attr('d',arc).attr('stroke','#151f25').attr('stroke-width',.8);
 // Breaks between classes extend all the way through the ring of plans.
 const breaks=svg.append('g').attr('class','sun-ink').attr('aria-hidden','true');
 for(const d of root.children){
   const [x,y0]=at(d.x0);
   breaks.append('line').attr('x1',x*158).attr('x2',x*226).attr('y1',y0*158).attr('y2',y0*226).attr('stroke','#151f25').attr('stroke-width',3.5);
 }
 const defs=svg.append('defs');
 const textLayer=svg.append('g').attr('class','sun-ink').attr('aria-hidden','true');
 root.children.forEach((d,i)=>{
   const half=(d.x1+d.x0)/2,span=d.x1-d.x0;
   const lower=Math.cos(half)<0;
   const id='sun-type-'+y+'-'+i,r=lower?115:126;
   const path=d3.path();path.arc(0,0,r,(lower?d.x1:d.x0)-Math.PI/2,(lower?d.x0:d.x1)-Math.PI/2,lower);
   const l=prettyLabel(d),space=span*r-11;
   const size=Math.min(15.5,space/l.length);
   if(size<12)return;
   defs.append('path').attr('id',id).attr('d',path.toString());
   textLayer.append('text').attr('font-size',size).attr('font-weight',650).attr('fill','#0b1c22').append('textPath').attr('startOffset','50%').attr('href','#'+id).attr('text-anchor','middle').text(l);
 });
 const letters=textLayer.selectAll('text.case-no').data(root.leaves()).join('text').attr('class','case-no')
 .attr('x',d=>at((d.x0+d.x1)/2)[0]*193).attr('y',d=>at((d.x0+d.x1)/2)[1]*193+4.2)
 .attr('text-anchor','middle').attr('fill','#dfeeea').attr('font-size',12.8).attr('font-weight',650)
 .text(d=>String(d.data.j+1).padStart(2,'0'));
 const hub=svg.append('g').attr('class','sun-hub').attr('role','button').attr('tabindex',0).attr('aria-label','Reset chart selection');
 hub.append('circle').attr('r',80).attr('fill','#19272e');
 const hubLine=(x,size,weight,color)=>hub.append('text').attr('y',x).attr('text-anchor','middle').attr('fill',color).attr('font-size',size).attr('font-weight',weight);
 const first=hubLine(-30,15,400,'#b2c3c9'),number=hubLine(13,35,600,'#ebede6'),last=hubLine(42,14,400,'#b2c3c9');
 let pin=chosen.length===1?root.children.find(d=>d.data.g===chosen[0]):null;
 const selectedTag=(a)=>a?.data.i;
 function draw(d){
   const idx=selectedTag(d);
   sectors.attr('opacity',a=>!d?1:a.data.i!==idx?.25:a.depth===1||isGroup(d)||a===d?1:.5)
    .attr('stroke',a=>a===d?'#ffe3b9':'#151f25').attr('stroke-width',a=>a===d?2.2:.8)
    .attr('aria-pressed',a=>a===pin?'true':'false');
   textLayer.selectAll('text:not(.case-no)').attr('opacity',function(){const q=this.firstElementChild.getAttribute('href');return !d||q.endsWith('-'+idx)?1:.22});
   letters.attr('opacity',a=>d&&a.data.i===idx?(!isGroup(d)&&d!==a?.62:1):0);
   rows.forEach((row,i)=>{
    row.classList.toggle('sun-at',idx===i);
    row.querySelectorAll('.work-item').forEach(a=>a.classList.toggle('sun-item',a.dataset.pid===d?.data.p?.id));
   });
   const leaf=d&&!isGroup(d);
   first.text(!d||leaf?'Archive year':'Work type');
   number.attr('font-size',!d?36:leaf?26:32).text(!d?String(y):leaf?'Example '+String(d.data.j+1).padStart(2,'0'):d.data.g.short);
   last.text(!d?'Work by year':leaf?'Preview project':'Illustrative');
   if(!d){
    trail.innerHTML='<span>Inner ring · Work types</span><i>›</i><span>Outer ring · Projects</span>';
    desc.textContent='Select a work type to expand its list, or a project sector to highlight an example.';
   }else{
    const g=d.data.g;
    trail.innerHTML='<span>'+y+'</span><i>›</i><span style="color:'+groupInk(g)+'">'+esc(prettyLabel(d))+'</span>'+(isGroup(d)?'':'<i>›</i><span>Example '+String(d.data.j+1).padStart(2,'0')+'</span>');
    desc.textContent=isGroup(d)?g.example:workTitle(d.data.p);
   }
 }
 function placeRow(node){
  if(!node?.isConnected)return;
  const box=scroller.getBoundingClientRect(),r=node.getBoundingClientRect();
  if(scroller.scrollHeight>scroller.clientHeight){
   if(r.top<box.top||r.bottom>box.bottom-(node.matches('summary')?95:0))scroller.scrollTop+=r.top-box.top-(node.matches('summary')?0:Math.max(78,(box.height-r.height)*.42));
  }else{
   const h=dialog.getBoundingClientRect(),rr=node.closest('.work-row').getBoundingClientRect();
   if(r.bottom>h.bottom-75||r.top<h.top+30)dialog.scrollTop+=Math.max(rr.top,r.top-110)-h.top-25;
  }
 }
 function sync(d,scroll=true){
  pin=d;
  rows.forEach((row,i)=>{row.open=i===selectedTag(d);row.classList.remove('work-picked')});
  draw(d);
  if(!d){scroller.scrollTop=0;return}
  if(scroll){
   const row=rows[d.data.i];
   const dest=isGroup(d)?row.querySelector('summary'):row.querySelector('[data-pid="'+d.data.p.id+'"]');
   requestAnimationFrame(()=>placeRow(dest));
  }
 }
 function choose(d){
  if(pin===d){if(isGroup(d))sync(null);else sync(d);return}
  sync(d);
 }
 const keys=(e,d)=>{
  if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(d)}
  if(['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)){
    e.preventDefault();
    const a=e.key==='ArrowUp'?d.parent:e.key==='ArrowDown'?d.children?.[0]:d.parent.children[(d.parent.children.indexOf(d)+(e.key==='ArrowRight'?1:-1)+d.parent.children.length)%d.parent.children.length];
    if(a&&a.depth>0)sectors.filter(s=>s===a).node()?.focus({preventScroll:true});
  }
 };
 sectors.on('pointerenter',(e,d)=>{if(e.pointerType==='mouse')draw(d)}).on('pointerleave',()=>draw(pin))
 .on('focus',(e,d)=>draw(d)).on('blur',()=>draw(pin)).on('click',(e,d)=>choose(d)).on('keydown',keys);
 hub.on('click',()=>sync(null)).on('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sync(null)}});
 rows.forEach((row,i)=>{
  const d=root.children[i],summary=row.querySelector('summary');
  summary.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')draw(d)});
  summary.addEventListener('pointerleave',()=>draw(pin));
  summary.addEventListener('click',e=>{e.preventDefault();sync(row.open?null:d)});
  row.querySelectorAll('.work-item').forEach((item,j)=>{
   const a=d.children[j];
   item.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')draw(a)});
   item.addEventListener('pointerleave',()=>draw(pin));
   item.addEventListener('focus',()=>draw(a));
   item.addEventListener('blur',()=>draw(pin));
   item.addEventListener('click',()=>{pin=a;draw(a)});
  });
 });
 draw(pin);
 if(pin)requestAnimationFrame(()=>placeRow(rows[pin.data.i].querySelector('summary')));
}

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const workTitle=p=>p.label;
const groupInk=g=>g.ink;
const dialog={getBoundingClientRect:()=>({top:0,bottom:window.innerHeight}),get scrollTop(){return 0},set scrollTop(v){}};
const names=[
 ['Rules and reporting','Rules','#b3c9b8','Reporting requirements and administrative procedures.'],
 ['Pollution prevention','Prevention','#57bea6','Prevention and early identification of potential pollution.'],
 ['Site risk and land use','Site risk','#cfbd98','Site investigation, risk assessment and land use.'],
 ['Remediation and resilience','Remediation','#a1b4d1','Remediation methods and technical trials.'],
 ['Funding and cost recovery','Funding','#c1afca','Funding and responsibility for remediation costs.'],
 ['Regional capacity and outreach','Outreach','#c0c69d','Training, collaboration and outreach.']
];
const host=document.querySelector('#sun-preview');
const previewYears=[2009,2014,2018,2021,2025];
function render(y,focus){
 const groups=names.map(([label,short,ink,example],i)=>({label,short,ink,example,projects:Array.from({length:[4,3,3,2,2,2][(i+y-2001)%6]},(_,j)=>({id:'demo-'+i+'-'+j,label:label+' · Example '+(j+1)}))}));
 host.innerHTML='<div class="work-index"><div class="work-mast"><div class="work-year"><button type="button" data-step="-1" aria-label="Previous archive year">‹</button><h3>'+y+'</h3><button type="button" data-step="1" aria-label="Next archive year">›</button></div><label>Archive year <select>'+previewYears.map(option=>'<option'+(option===y?' selected':'')+'>'+option+'</option>').join('')+'</select></label></div><div class="sun-grid"><figure class="sun-figure"><div class="sun-chart"></div><figcaption><div class="sun-trail"></div><div class="sun-desc" aria-live="polite"></div></figcaption></figure><div class="sun-list"><div class="work-groups">'+groups.map(g=>'<details class="work-row" name="sun-cats" style="--ink:'+g.ink+'"><summary><span class="work-mark"></span><span class="work-type"><strong>'+esc(g.label)+'</strong><span>'+esc(g.example)+'</span></span></summary><div class="work-items">'+g.projects.map((p,j)=>'<button type="button" class="work-item" data-pid="'+p.id+'"><span class="work-no">'+String(j+1).padStart(2,'0')+'</span><span>'+esc(p.label)+'</span></button>').join('')+'</div></details>').join('')+'</div></div></div></div>';
 const select=host.querySelector('select');
 select.onchange=()=>render(+select.value,'select');
 host.querySelectorAll('[data-step]').forEach(b=>{const step=+b.dataset.step;const next=previewYears[previewYears.indexOf(y)+step];b.disabled=next===undefined;b.onclick=()=>render(next,'[data-step="'+step+'"]:not(:disabled)');});
 drawAnnualSun(host,y,groups,[]);
 if(focus)(host.querySelector(focus)||select).focus({preventScroll:true});
}
render(2025);
})();
