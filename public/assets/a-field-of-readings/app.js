'use strict';
const $=id=>document.getElementById(id);
const dom={map:$('map'),base:$('base'),pins:$('pins'),chart:$('chart'),date:$('date'),timeline:$('timeline'),stations:$('stations'),play:$('play'),status:$('status')};
const MOBILE=window.matchMedia('(max-width: 760px)');
const W=850,H=650,maxConcentration=62, svgNS='http://www.w3.org/2000/svg';
const palette=['#807cac','#a0a1de','#d8a2bb','#edb088','#ffd388'], cut=[0,15,30,45,62];
const scene={day:0,station:'54',angle:42,lastAngle:42,cloud:true,timer:null};
let air,geo;
const names={'48':'Qiaotou','49':'Renwu','50':'Fengshan','51':'Daliao','52':'Linyuan','53':'Nanzi','54':'Zuoying','56':'Qianjin','57':'Qianzhen','58':'Xiaogang','71':'Fuxing'};
const FIELD_M=4000, DOTS_PER_STATION=320, camera={k:1,x:0,y:0};
const pointers=new Map();
let dragged=false, ignoreClick=false;
function node(tag,attrs={},label){
 const e=document.createElementNS(svgNS,tag);
 for(const [k,v] of Object.entries(attrs))e.setAttribute(k,String(v));
 if(label!==undefined)e.textContent=label;
 return e;
}
function ink(v){
 if(v===null)return '#8c9999';
 const x=Math.max(0,Math.min(maxConcentration,v));
 const i=Math.min(3,cut.findIndex((n,j)=>j>0&&x<=n)-1);
 const rgb=h=>[1,3,5].map(k=>parseInt(h.slice(k,k+2),16));
 const f=(x-cut[i])/(cut[i+1]-cut[i]), a=rgb(palette[i]), b=rgb(palette[i+1]);
 return 'rgb('+a.map((n,k)=>Math.round(n+f*(b[k]-n))).join(',')+')';
}
function liftFactor(){return Math.sin(scene.angle*Math.PI/180)/Math.sin(42*Math.PI/180);}
function project(){
 const [l,b,r,t]=geo.bounds, theta=.20*liftFactor(), c=Math.cos(theta), s=Math.sin(theta);
 const squeeze=Math.cos(scene.angle*Math.PI/180), lift=liftFactor();
 function transform([lon,lat]){
  const x=(lon-(l+r)/2)*.922,y=(b+t)/2-lat;
  return [x*c-y*s,(x*s+y*c)*squeeze];
 }
 const corners=[[l,b],[l,t],[r,b],[r,t]].map(transform);
 const width=Math.max(...corners.map(q=>Math.abs(q[0])))*2, height=Math.max(...corners.map(q=>Math.abs(q[1])))*2;
 const scale=Math.min((W-48)/width,(H-(70+82*lift))/height);
 return q=>{const [x,y]=transform(q);return [W/2+x*scale,H/2+(30*lift)+y*scale];};
}
function path(lines,p,close=false){
 return lines.map(l=>l.map((q,i)=>{let [x,y]=p(q);return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);}).join('')+(close?'Z':'')).join('');
}
function baseMap(){
 const p=project();
 dom.base.replaceChildren();
 const land=node('g',{'fill-rule':'evenodd'});
 for(const [,rings] of geo.districts){
  const d=path(rings,p,true);
  if(scene.angle)land.append(node('path',{d,fill:'#211a2b',stroke:'#170f20','stroke-width':1,transform:'translate(0 '+(8*liftFactor()).toFixed(2)+')'}));
 }
 for(const [,rings] of geo.districts)land.append(node('path',{d:path(rings,p,true),fill:'#2b2535',stroke:'#514461','stroke-width':.85}));
 dom.base.append(land,node('path',{d:path(geo.roads,p),fill:'none',stroke:'#6c5b72','stroke-width':.58,opacity:.61}),
 node('path',{d:path(geo.water,p),fill:'none',stroke:'#8789ad','stroke-width':.9,opacity:.68}));
 rebuildClouds();
}
function rng(seed){
 return ()=>{let z=seed+=0x6d2b79f5;z=Math.imul(z^z>>>15,z|1);z^=z+Math.imul(z^z>>>7,z|61);return ((z^z>>>14)>>>0)/4294967296;};
}
function rebuildClouds(){
 const g=$('clouds'),p=project();
 g.replaceChildren();
 for(const station of air.stations){
  const [lon,lat]=station.coords, dx=FIELD_M/(111320*Math.cos(lat*Math.PI/180)),dy=FIELD_M/110574;
  const rand=rng(Math.round(lon*10000)+Math.round(lat*10000));
  const buckets=Array.from({length:6},()=>[]);
  for(let i=0;i<DOTS_PER_STATION;i++){
   const angle=rand()*Math.PI*2,r=Math.pow(rand(),.65),size=.56+1.65*(1-r)*(.55+.45*rand());
   rand(); // Keep the original sequence: the next draw controls the extrusion height.
   const lift=3+42*(1-r)*(.4+.6*rand());
   const [x,y]=p([lon+Math.cos(angle)*r*dx,lat+Math.sin(angle)*r*dy]);
   const a=Math.min(5,Math.floor((1-r)*6)),u=y-(lift*.48*liftFactor());
   if(scene.angle){
    buckets[a].push('M'+(x-size).toFixed(1)+' '+u.toFixed(1)+'l'+size.toFixed(1)+' '+(-size*.6).toFixed(1)+'l'+size.toFixed(1)+' '+(size*.6).toFixed(1)+'v'+Math.max(1.1,(y-u)*.34).toFixed(1)+'l'+(-size).toFixed(1)+' '+(size*.55).toFixed(1)+'l'+(-size).toFixed(1)+' '+(-size*.55).toFixed(1)+'z');
   }else{
    const d=size.toFixed(1),diam=(size*2).toFixed(1);
    buckets[a].push('M'+(x-size).toFixed(1)+' '+u.toFixed(1)+'a'+d+' '+d+' 0 1 0 '+diam+' 0a'+d+' '+d+' 0 1 0 -'+diam+' 0z');
   }
  }
  const f=node('g',{'data-cloud':station.id});
  buckets.forEach((b,i)=>f.append(node('path',{d:b.join(''),opacity:(.14+.50*Math.pow((i+.5)/6,1.4)).toFixed(3)})));
  const ring=Array.from({length:65},(_,i)=>[lon+Math.cos(i*Math.PI/32)*dx,lat+Math.sin(i*Math.PI/32)*dy]);
  f.append(node('path',{class:'field-ring',d:path([ring],p,true),fill:'none',stroke:'#c4aed6','stroke-width':.64,'stroke-dasharray':'3 5',opacity:.45}));
  g.append(f);
 }
 paintClouds();
}
function paintClouds(){
 const g=$('clouds');g.style.display=scene.cloud?'':'none';
 for(const st of air.stations){
  const f=g.querySelector('[data-cloud="'+st.id+'"]');
  if(!f)continue;
  const v=st.daily[scene.day];f.style.display=v===null?'none':'';
  f.setAttribute('fill',ink(v));
  f.querySelector('.field-ring').style.display=st.id===scene.station?'':'none';
 }
}
function screenPoint(e){
 const p=dom.map.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
 return p.matrixTransform(dom.map.getScreenCTM().inverse());
}
function applyCamera(){
 const maxX=W*(camera.k+.18),maxY=H*(camera.k+.18);
 camera.x=Math.max(-maxX,Math.min(maxX,camera.x));camera.y=Math.max(-maxY,Math.min(maxY,camera.y));
 $('camera').setAttribute('transform','translate('+camera.x+' '+camera.y+') scale('+camera.k+')');
 $('zoom-in').disabled=camera.k>=5;
 $('zoom-out').disabled=camera.k<=.75;
}
function zoomAt(f,x=W/2,y=H/2){
 const k=Math.max(.75,Math.min(5,camera.k*f)),q=k/camera.k;
 camera.x=x+(camera.x-x)*q;camera.y=y+(camera.y-y)*q;camera.k=k;applyCamera();
}
function resetCamera(){Object.assign(camera,{k:1,x:0,y:0});applyCamera();}
function wireCamera(){
 $('zoom-in').onclick=()=>zoomAt(1.3);
 $('zoom-out').onclick=()=>zoomAt(1/1.3);
 $('reset-map').onclick=resetCamera;
 $('cloud-toggle').onclick=()=>{scene.cloud=!scene.cloud;$('cloud-toggle').setAttribute('aria-pressed',String(scene.cloud));paintClouds();};
 dom.map.addEventListener('wheel',e=>{
  e.preventDefault();const p=screenPoint(e),d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?240:1);
  zoomAt(Math.exp(Math.max(-2,Math.min(2,-d*.002))),p.x,p.y);
 },{passive:false});
 dom.map.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  const p=screenPoint(e); if(!pointers.size){ignoreClick=false;dragged=false;}
  pointers.set(e.pointerId,{start:p,last:p});
 });
 dom.map.addEventListener('pointermove',e=>{
  const previous=pointers.get(e.pointerId);if(!previous)return;
  const current=screenPoint(e),other=[...pointers.values()].find(x=>x!==previous);
  if(other){
   const before=Math.hypot(previous.last.x-other.last.x,previous.last.y-other.last.y);
   const after=Math.hypot(current.x-other.last.x,current.y-other.last.y);
   if(before>0){zoomAt(after/before,(previous.last.x+other.last.x)/2,(previous.last.y+other.last.y)/2);}
   camera.x+=(current.x-previous.last.x)/2;camera.y+=(current.y-previous.last.y)/2;
   dragged=true;applyCamera();
  }else if(dragged||Math.hypot(current.x-previous.start.x,current.y-previous.start.y)>5){
   const from=dragged?previous.last:previous.start;
   camera.x+=current.x-from.x;camera.y+=current.y-from.y;dragged=true;applyCamera();
  }
  previous.last=current;
  if(dragged){ignoreClick=true;dom.map.classList.add('dragging');if(!dom.map.hasPointerCapture(e.pointerId))dom.map.setPointerCapture(e.pointerId);}
 });
 function release(e){pointers.delete(e.pointerId);if(!pointers.size){dragged=false;dom.map.classList.remove('dragging');}}
 dom.map.addEventListener('pointerup',release);
 dom.map.addEventListener('pointercancel',release);
 dom.map.addEventListener('lostpointercapture',release);
 dom.map.addEventListener('pointerleave',e=>{if(!dom.map.hasPointerCapture(e.pointerId))release(e);});
 dom.map.addEventListener('click',e=>{if(ignoreClick&&e.detail>0){ignoreClick=false;e.stopPropagation();e.preventDefault();}},true);
 dom.map.addEventListener('keydown',e=>{
  if(e.target!==dom.map)return;
  const offsets={ArrowLeft:[40,0],ArrowRight:[-40,0],ArrowUp:[0,40],ArrowDown:[0,-40]};
  if(offsets[e.key]){e.preventDefault();camera.x+=offsets[e.key][0];camera.y+=offsets[e.key][1];applyCamera();}
  if(['+','=','-'].includes(e.key)){e.preventDefault();zoomAt(e.key==='-'?1/1.3:1.3);}
 });
 applyCamera();
}
function select(id,keepFocus=false){
 scene.station=id; dom.stations.value=id;
 draw();
 if(keepFocus)dom.pins.querySelector('[data-k="'+id+'"]')?.focus({preventScroll:true});
}
function drawPins(){
 const p=project(),list=[...air.stations].sort((a,b)=>Number(a.id===scene.station)-Number(b.id===scene.station));
 dom.pins.replaceChildren();
 for(const s of list){
  const [x,y]=p(s.coords),v=s.daily[scene.day],fixed=Number(s.id===scene.station), rise=scene.angle&&v!==null ? v/maxConcentration*85*liftFactor() : 0;
  const g=node('g',{class:'station',role:'button',tabindex:0,'aria-label':s.name+', '+(v===null?'insufficient data':v.toFixed(1)+' micrograms per cubic metre'),'aria-pressed':Boolean(fixed),'data-k':s.id});
  const c=ink(v),yy=y-rise,r=fixed ? 4.3 : 2.8;
  const touch=MOBILE.matches?19:13;
  if(rise>0){
   g.append(node('circle',{cx:x,cy:y,r:1.9,fill:'#73afa8',opacity:.53}));
   g.append(node('line',{x1:x,y1:y,x2:x,y2:yy,stroke:c,'stroke-width':fixed?2.25:1.2,opacity:fixed ? .95 : .65}));
  }
  g.append(node('circle',{cx:x,cy:yy,r:fixed?11:6.4,fill:c,opacity:v===null ? .05 : fixed ? .17 : .11}),
   node('circle',{cx:x,cy:yy,r:r+2.8,fill:'none',stroke:fixed?'#e1eee3':c,opacity:fixed ? .85 : .22,'stroke-width':fixed?1.35:1}),
   node('circle',{cx:x,cy:yy,r,class:'head',fill:v===null?'#1c282d':c,stroke:v===null?c:'#17252b','stroke-width':1.3}),
   node('circle',{cx:x,cy:yy,r:touch,fill:'transparent',stroke:'#f8d89c','stroke-width':1.4,class:'focus-ring'}),
   node('circle',{cx:x,cy:yy,r:touch,fill:'transparent'}),
   node('title',{},s.name+(v===null?' · No value':' · '+v.toFixed(1)+' µg/m³')));
  if(fixed)g.append(node('text',{x:x+12,y:yy-10,class:'glyph-title','text-anchor':x>W-130?'end':'start'},s.name));
  g.addEventListener('click',()=>select(s.id));
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(s.id,true);}});
  dom.pins.append(g);
 }
}
function drawChart(s){
 const svg=dom.chart,l=30,r=329,top=10,bottom=142,f=i=>l+i/364*(r-l),v=a=>bottom-a/maxConcentration*(bottom-top);
 svg.replaceChildren();
 for(const n of [0,15,30,45,60]){
  const y=v(n);
  svg.append(node('line',{x1:l,y1:y,x2:r,y2:y,stroke:'#30434a','stroke-width':.7}),node('text',{x:2,y:y+3,fill:'#a6bbbb','font-size':10},n));
 }
 for(const [i,m] of [[0,'Jan'],[90,'Apr'],[181,'Jul'],[273,'Oct']])svg.append(node('text',{x:f(i),y:161,fill:'#a6bbbb','font-size':10},m));
 let d='',run=false;
 s.daily.forEach((n,i)=>{if(n===null){run=false;return;}d+=(run?'L':'M')+f(i).toFixed(2)+' '+v(n).toFixed(2);run=true;});
 svg.append(node('path',{d,fill:'none',stroke:'#98c4be','stroke-width':1.34,'stroke-linejoin':'round'}));
 const x=f(scene.day),current=s.daily[scene.day];
 svg.append(node('line',{x1:x,y1:top,x2:x,y2:bottom,stroke:'#e9bc86','stroke-dasharray':'2 2','stroke-width':1}));
 if(current!==null)svg.append(node('circle',{cx:x,cy:v(current),r:3.1,fill:'#f1c693'}));
}
function draw(){
 dom.timeline.value=scene.day; dom.date.value=air.days[scene.day]; $('prev').disabled=scene.day===0;$('next').disabled=scene.day===364;
 const s=air.stations.find(st=>st.id===scene.station),v=s.daily[scene.day],hours=s.hours[scene.day];
 $('station-name').textContent=s.name; $('measure').textContent=v===null?'Insufficient data':v.toFixed(1)+' µg/m³';
 $('coverage').textContent=air.days[scene.day]+' · '+hours+' / 24 valid hours';
 const valid=s.daily.filter(x=>x!==null);
 $('annual').textContent=valid.length+' / 365 days shown · '+(365-valid.length)+' missing';
 const count=air.stations.filter(st=>st.daily[scene.day]!==null).length;
 dom.status.textContent=air.days[scene.day]+' · '+count+' / '+air.stations.length+' stations with daily means';
 drawPins();paintClouds();drawChart(s);
}
function go(i){scene.day=Math.max(0,Math.min(364,i));draw();}
function stop(){if(scene.timer!==null){clearInterval(scene.timer);scene.timer=null;}dom.play.textContent='Play';dom.play.setAttribute('aria-pressed','false');}
function boot(){
 for(const s of air.stations){const op=document.createElement('option');op.value=s.id;op.textContent=s.name;dom.stations.append(op);}
 dom.stations.value=scene.station;
 dom.stations.onchange=()=>select(dom.stations.value);
 dom.timeline.oninput=()=>{stop();go(+dom.timeline.value);};
 dom.date.onchange=()=>{stop();const i=air.days.indexOf(dom.date.value);if(i>=0)go(i);else dom.date.value=air.days[scene.day];};
 $('prev').onclick=()=>{stop();go(scene.day-1);};
 $('next').onclick=()=>{stop();go(scene.day+1);};
 function setAngle(value){
  scene.angle=Math.max(0,Math.min(55,value));
  if(scene.angle)scene.lastAngle=scene.angle;
  $('view').setAttribute('aria-pressed',String(Boolean(scene.angle)));
  $('tilt').value=scene.angle;
  $('tilt').setAttribute('aria-valuetext',scene.angle+' degrees');
  $('tilt-value').textContent=scene.angle+'°';
  baseMap();drawPins();
 }
 $('view').onclick=()=>setAngle(scene.angle?0:scene.lastAngle);
 let tiltFrame;
 $('tilt').oninput=()=>{cancelAnimationFrame(tiltFrame);tiltFrame=requestAnimationFrame(()=>setAngle(+$('tilt').value));};
 dom.play.onclick=()=>{if(scene.timer!==null){stop();return;}if(scene.day===364)go(0);dom.play.textContent='Pause';dom.play.setAttribute('aria-pressed','true');scene.timer=setInterval(()=>{if(scene.day>=364){stop();return;}go(scene.day+1);},300);};
 dom.chart.addEventListener('click',e=>{const p=dom.chart.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const m=dom.chart.getScreenCTM();if(!m)return;const x=p.matrixTransform(m.inverse()).x;if(x>=30&&x<=329){stop();go(Math.round((x-30)/299*364));}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 MOBILE.addEventListener('change',drawPins);
 wireCamera();baseMap();draw();
}
Promise.all(['/assets/a-field-of-readings/pm25.json','/assets/a-field-of-readings/basemap.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw new Error('Fetch failed: '+f);return r.json();}))).then(([a,g])=>{air=a;geo=g;for(const s of air.stations)s.name=names[s.id]??s.name;boot();}).catch(()=>{dom.status.textContent='Unable to load observations. Please refresh.';$('measure').textContent='Not loaded';});
