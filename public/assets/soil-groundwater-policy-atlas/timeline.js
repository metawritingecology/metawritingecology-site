const $=id=>document.getElementById(id);
const themes=['Rules and reporting','Pollution prevention','Site risk and land use','Remediation and resilience','Funding and cost recovery','Regional capacity and outreach'];
const colors=['#b3c9b8','#a1c4cc','#cfbd98','#a1b4d1','#c1afca','#c0c69d'];
const starts=[2001,2006,2011,2016,2021],select=$('demo-period'),scroll=$('demo-flow-scroll'),svg=$('demo-flow');
let period=3,year=2016;
$('demo-labels').innerHTML=themes.map((t,i)=>'<span class="demo-lane" style="color:'+colors[i]+'">'+t+'</span>').join('');
select.innerHTML=starts.map((y,i)=>'<option value="'+i+'">'+y+'–'+(y+4)+'</option>').join('');
function redraw(){
 const start=starts[period],years=Array.from({length:5},(_,i)=>start+i);
 const step=Math.max(29,scroll.clientWidth/5||42),w=step*5;
 const center=t=>(t-start+.5)*step,x=center(year);
 svg.setAttribute('width',String(w));svg.dataset.yearStep=String(step);
 const marks=years.map(t=>{const u=center(t),left=u-step/2;return '<g data-preview-year="'+t+'"><rect x="'+left+'" y="0" width="'+step+'" height="31" fill="'+(t===year?'#54472c':'transparent')+'"/><path d="M'+left+' 32v269" stroke="#83969a" opacity=".2"/><text x="'+u+'" y="20" text-anchor="middle" fill="'+(t===year?'#fff0bc':'#c3cdd0')+'" font-size="12">'+t+'</text></g>';}).join('');
 const bands=colors.map((c,i)=>{
  const mid=53+i*45;
  const points=years.map(t=>[center(t),mid+4*Math.sin(t*.84+i*.92)]);
  const d='M0 '+points[0][1]+points.map(([u,v],n)=>{const a=points[Math.max(n-1,0)];return 'C'+((a[0]+u)/2)+' '+a[1]+' '+((a[0]+u)/2)+' '+v+' '+u+' '+v;}).join('')+'L'+w+' '+points.at(-1)[1];
  return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+(11+i%3*2)+'" class="flow-band"/>';
 }).join('');
 svg.innerHTML='<rect width="'+w+'" height="301" fill="#151e1a"/>'+marks+bands+'<path d="M'+x+' 32v269" stroke="#e2c88e" stroke-width="2"/><circle cx="'+x+'" cy="32" r="4" fill="#e2c88e"/>';
 $('flow-year').textContent='Selected year: '+year;
 select.value=String(period);
 $('prev-year').disabled=period===0;$('next-year').disabled=period===starts.length-1;
}
function showPeriod(i){period=Math.max(0,Math.min(starts.length-1,i));year=starts[period];redraw();scroll.scrollLeft=0;}
select.addEventListener('change',()=>showPeriod(+select.value));
$('prev-year').onclick=()=>showPeriod(period-1);
$('next-year').onclick=()=>showPeriod(period+1);
svg.addEventListener('click',e=>{const tick=e.target.closest('[data-preview-year]');if(tick){year=+tick.dataset.previewYear;redraw();}});
redraw();
new ResizeObserver(redraw).observe(scroll);
