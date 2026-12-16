// Illustrative topic hubs, series diamonds, project dots, and highlighting.
(()=>{
 const d3=window.d3;
 const topics=[
   {id:'p',label:'Pollution prevention',x:152,y:113,kind:'topic',tx:141,ty:43},
   {id:'m',label:'Monitoring and data',x:410,y:111,kind:'topic',tx:419,ty:44},
   {id:'s',label:'Program series',x:286,y:224,kind:'series',tx:289,ty:278}
 ];
 const items=[
   {id:'a',label:'Example A',x:74,y:165,ink:'#57bea6'},
   {id:'b',label:'Example B',x:128,y:221,ink:'#57bea6'},
   {id:'c',label:'Example C',x:270,y:102,ink:'#c0c69d'},
   {id:'d',label:'Example D',x:354,y:168,ink:'#a1c4cc'},
   {id:'e',label:'Example E',x:491,y:175,ink:'#a1c4cc'},
   {id:'f',label:'Example F',x:428,y:224,ink:'#a1c4cc'}
 ];
 const nodes=[...topics,...items],index=new Map(nodes.map(n=>[n.id,n]));
 const edges=[['p','a'],['p','b'],['p','c'],['m','c'],['m','d'],['m','e'],['m','f'],['s','b'],['s','d'],['s','f']].map(([a,b])=>({g:index.get(a),p:index.get(b)}));
 const svg=d3.select('#net-preview').append('svg').attr('viewBox','0 0 560 296').attr('role','group').attr('aria-label','Illustrative relationship map');
 const world=svg.append('g');
 const line=world.append('g').attr('class','net-lines').selectAll('line').data(edges).join('line')
  .attr('x1',e=>e.g.x).attr('y1',e=>e.g.y).attr('x2',e=>e.p.x).attr('y2',e=>e.p.y)
  .attr('class',e=>e.g.kind==='series'?'series-line':'issue-line');
 const dots=world.append('g').selectAll('g').data(nodes).join('g').attr('class',n=>'net-dot '+(n.kind?'net-hub':'net-proj'))
  .attr('transform',n=>'translate('+n.x+','+n.y+')').attr('role','button').attr('tabindex',0).attr('aria-label',n=>n.label).attr('aria-pressed','false');
 dots.append('circle').attr('r',16).attr('fill','transparent');
 dots.filter(n=>n.kind!=='series').append('circle').attr('class','vis-node').attr('r',n=>n.kind?6:4.15)
  .attr('fill',n=>n.kind?'#101a20':n.ink).attr('stroke',n=>n.kind?'#d8e6e4':'#101a20').attr('stroke-width',n=>n.kind?1.55:.8);
 dots.filter(n=>n.kind==='series').append('path').attr('class','vis-node').attr('d','M0 -4.9L4.9 0 0 4.9 -4.9 0Z').attr('fill','#141f26').attr('stroke','#edbb88').attr('stroke-width',1.45);
 const labels=world.append('g').attr('class','net-annotations').selectAll('g').data(topics).join('g');
 labels.append('line').attr('x1',n=>n.x).attr('y1',n=>n.y).attr('x2',n=>n.tx).attr('y2',n=>n.ty+(n.kind==='series'?-13:10)).attr('stroke','#bfd6d2').attr('stroke-opacity',.72).attr('stroke-dasharray','2 3');
 labels.append('text').attr('x',n=>n.tx).attr('y',n=>n.ty).attr('text-anchor','middle').text(n=>n.label);
 const caption=document.querySelector('#net-caption'),defaultCaption=caption.textContent;
 let selected=null;
 function mark(n){
  const hit=edges.filter(e=>n&&(e.g===n||e.p===n));
  const show=new Set(n?[n,...hit.flatMap(e=>[e.g,e.p])]:[]);
  dots.attr('opacity',x=>!n||show.has(x)?1:.15).attr('aria-pressed',x=>x===n?'true':'false');
  line.attr('opacity',e=>!n||hit.includes(e)?1:.12);
  labels.attr('opacity',x=>!n||show.has(x)?1:.26);
  caption.textContent=n?n.label+' · illustrative connections.':defaultCaption;
 }
 function choose(n){selected=selected===n?null:n;mark(selected);}
 dots.on('click',(e,n)=>choose(n)).on('keydown',(e,n)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(n);}if(e.key==='Escape'){selected=null;mark(null);}});
 document.querySelector('#net-reset').onclick=()=>{selected=null;mark(null);};
})();
