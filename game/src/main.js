// The Quiet Meridian: echo-map a silent sector, land, collect Helium-3.
import { PLANETS, SECTOR, seededStars } from './world.js';
import { drawNebula, drawStars, drawPlanet, drawShip, panel, bar } from './render.js';
const cv=document.getElementById('game'),ctx=cv.getContext('2d'),W=1280,H=800;
const stars=seededStars(700),keys={},shot=new URLSearchParams(location.search).get('shot');
const ship={x:300,y:760,vx:0,vy:0,angle:-.5,fuel:100,he3:12};
let cam={x:0,y:420},zoom=.62,selected=PLANETS[0],scan=0,msg='Hold SPACE to echo-scan. Click a planet to inspect it.';
const revealed=new Set(['thalassa']),charted=new Set(),log=['Entered the Quiet Meridian.','Thalassa echoes on the chart.'];
let won=false,lost=false,routeGlow=0;
function preset(){
  if(shot==='1'){ship.x=850;ship.y=820;ship.angle=-.45;cam={x:-180,y:60};zoom=.62;ship.he3=46;
    revealed.add('cinder');revealed.add('sylva');log.push('Thalassa: reef rings charted.','Cinder Veil fragment revealed.');msg='First contact: Thalassa, ocean world. E at Tideglass Landing to collect.';}
  if(shot==='2'){ship.x=1810;ship.y=760;ship.angle=-.8;cam={x:1330,y:330};zoom=.72;selected=PLANETS[2];scan=.78;ship.he3=74;
    ['thalassa','cinder','sylva','pale'].forEach(id=>revealed.add(id));charted.add('thalassa');
    log.push('Sylvaris: a ruin sleeps under the canopy.','Echo fragment fully revealed.');msg='Scanning Sylvaris... ruin signal rising.';}
  if(shot==='3'){ship.x=1050;ship.y=900;ship.angle=-.25;cam={x:520,y:520};zoom=.58;ship.he3=128;routeGlow=1;won=true;
    PLANETS.forEach(p=>revealed.add(p.id));['thalassa','cinder','sylva','pale'].forEach(id=>charted.add(id));
    log.push('Returned to orbit. Helium-3 secured.','Route home glows on the chart.');msg='Sector charted. The meridian is quiet no longer.';}
}
preset();
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key===' ')e.preventDefault();
  if(e.key.toLowerCase()==='e')collect(); if(e.key.toLowerCase()==='r'&&(won||lost))location.reload();});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
addEventListener('wheel',e=>{zoom=Math.max(.38,Math.min(1.15,zoom*(e.deltaY<0?1.09:.92)))});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)*W/r.width,my=(e.clientY-r.top)*H/r.height;
  for(const p of PLANETS){const x=(p.x-cam.x)*zoom,y=(p.y-cam.y)*zoom;
    if(Math.hypot(mx-x,my-y)<p.r*zoom+18){selected=p;revealed.add(p.id);msg=`${p.name} — ${p.kind}. Landing site: ${p.site}.`;log.push(`Inspected ${p.name}.`);}}});
function nearest(){let best=null,bd=1e9;for(const p of PLANETS){const d=Math.hypot(ship.x-p.x,ship.y-p.y);if(d<bd){bd=d;best=p}}return[p=>p,best,bd][1]&&{p:best,d:bd}}
function collect(){const{p,d}=nearest();
  if(d<p.r+150&&!charted.has(p.id)){charted.add(p.id);ship.he3+=p.he3;ship.fuel=Math.min(100,ship.fuel+34);revealed.add(p.id);
    log.push(`${p.name}: ${p.find}.`,`Collected ${p.he3} Helium-3 at ${p.site}.`);msg=`Landed at ${p.site}. +${p.he3} Helium-3, tanks refilled.`;
    if(charted.size>=4){won=true;routeGlow=1;msg='Sector charted. Press R to survey again.';}}
  else msg=`Fly closer to ${p.site}, then press E.`;}
function step(dt,t){
  if(shot)return;
  const thrust=keys['w']||keys['arrowup'];
  if(keys['a']||keys['arrowleft'])ship.angle-=.045; if(keys['d']||keys['arrowright'])ship.angle+=.045;
  if(thrust&&ship.fuel>0){ship.vx+=Math.cos(ship.angle)*.09;ship.vy+=Math.sin(ship.angle)*.09;ship.fuel-=.035;}
  if(keys['s']||keys['arrowdown']){ship.vx*=.94;ship.vy*=.94;}
  ship.vx*=.992;ship.vy*=.992;ship.x=Math.max(40,Math.min(SECTOR.w-40,ship.x+ship.vx*dt*3));
  ship.y=Math.max(40,Math.min(SECTOR.h-40,ship.y+ship.vy*dt*3));
  if(keys[' ']){scan=Math.min(1,scan+.012);
    for(const p of PLANETS)if(Math.hypot(ship.x-p.x,ship.y-p.y)<620&&!revealed.has(p.id)){
      revealed.add(p.id);log.push(`Echo fragment: ${p.name} revealed.`);msg=`Echo reveals ${p.name}. Travel near to chart it.`;}
    if(scan>=1)scan=0;}
  else scan=Math.max(0,scan-.02);
  const{p,d}=nearest(); if(d<p.r+230)revealed.add(p.id);
  if(ship.fuel<=0&&Math.hypot(ship.vx,ship.vy)<.05&&!won)lost=true;
  cam.x+=((ship.x-W/zoom/2)-cam.x)*.06;cam.y+=((ship.y-H/zoom/2)-cam.y)*.06;
  cam.x=Math.max(0,Math.min(SECTOR.w-W/zoom,cam.x));cam.y=Math.max(0,Math.min(SECTOR.h-H/zoom,cam.y));
}
function draw(t){
  drawNebula(ctx,cam,W,H,t);drawStars(ctx,stars,cam,zoom,t);
  if(routeGlow){ctx.strokeStyle='rgba(251,191,36,.85)';ctx.lineWidth=3;ctx.setLineDash([10,8]);
    ctx.beginPath();PLANETS.forEach((p,i)=>{const x=(p.x-cam.x)*zoom,y=(p.y-cam.y)*zoom;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();ctx.setLineDash([]);}
  for(const p of PLANETS)drawPlanet(ctx,p,(p.x-cam.x)*zoom,(p.y-cam.y)*zoom,p.r*zoom,revealed.has(p.id),t);
  const sx=(ship.x-cam.x)*zoom,sy=(ship.y-cam.y)*zoom;
  if(scan>0){ctx.strokeStyle=`rgba(103,232,249,${.9-scan*.5})`;ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(sx,sy,40+scan*430,0,7);ctx.stroke();
    const tx=(selected.x-cam.x)*zoom,ty=(selected.y-cam.y)*zoom;
    const bg=ctx.createLinearGradient(sx,sy,tx,ty);bg.addColorStop(0,'rgba(153,246,228,.9)');bg.addColorStop(1,'rgba(153,246,228,0)');
    ctx.strokeStyle=bg;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();}
  drawShip(ctx,sx,sy,ship.angle,1.35,keys['w']||shot==='1',t);
  ctx.font='bold 34px Georgia';ctx.textAlign='left';ctx.fillStyle='#ffffff';ctx.fillText('THE QUIET MERIDIAN',28,46);
  ctx.font='15px Georgia';ctx.fillStyle='#a5f3fc';ctx.fillText('Echo-map the sector  •  WASD steer  •  wheel zoom  •  SPACE scan  •  E collect',28,70);
  panel(ctx,28,92,300,150,'SURVEY SHIP');
  bar(ctx,46,132,250,ship.fuel,100,'#2dd4bf',`Fuel ${Math.round(ship.fuel)}%`);
  ctx.font='bold 24px Georgia';ctx.fillStyle='#fde68a';ctx.fillText(`Helium-3  ${ship.he3}`,46,196);
  ctx.font='14px Georgia';ctx.fillStyle='#e0f2fe';ctx.fillText(`Charted ${charted.size} / 4 worlds`,46,222);
  panel(ctx,928,92,324,252,'DISCOVERY LOG');
  ctx.font='14px Georgia';log.slice(-7).forEach((line,i)=>{ctx.fillStyle=i===log.slice(-7).length-1?'#fef9c3':'#dbeafe';
    ctx.fillText('• '+line.slice(0,42),946,132+i*27);});
  panel(ctx,28,648,760,112,selected?`${selected.name.toUpperCase()} — ${selected.kind.toUpperCase()}`:'INSPECT');
  ctx.font='16px Georgia';ctx.fillStyle='#ffffff';ctx.fillText(msg.slice(0,88),46,706);
  ctx.font='13px Georgia';ctx.fillStyle='#a5f3fc';
  ctx.fillText(selected?`Landing site: ${selected.site}   •   Yield: ${selected.he3} Helium-3`:'',46,734);
  panel(ctx,1052,560,200,200,'CHART');
  for(const p of PLANETS){ctx.fillStyle=revealed.has(p.id)?p.c1:'rgba(255,255,255,.25)';
    ctx.beginPath();ctx.arc(1066+p.x/SECTOR.w*172,592+p.y/SECTOR.h*150,charted.has(p.id)?6:4,0,7);ctx.fill();}
  ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(1066+ship.x/SECTOR.w*172,592+ship.y/SECTOR.h*150,4,0,7);ctx.fill();
  if(won||lost){ctx.fillStyle='rgba(2,6,23,.55)';ctx.fillRect(0,0,W,H);
    ctx.font='bold 52px Georgia';ctx.textAlign='center';ctx.fillStyle=won?'#fde68a':'#fca5a5';
    ctx.fillText(won?'SECTOR CHARTED':'ADRIFT IN THE QUIET',W/2,360);
    ctx.font='20px Georgia';ctx.fillStyle='#ffffff';
    ctx.fillText(won?`Helium-3 secured: ${ship.he3}  •  Press R to survey again`:'The tanks are dry. Press R to try again.',W/2,402);}
}
let last=performance.now();
function frame(t){step(Math.min(32,t-last)/16.7,t);last=t;draw(t);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
