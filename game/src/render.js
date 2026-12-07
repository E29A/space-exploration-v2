// Canvas painting: nebula, planets, ship, HUD panels.
export function drawNebula(ctx,cam,W,H,t){
  const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,'#070a2e');g.addColorStop(.55,'#0a1440');g.addColorStop(1,'#03141f');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  for(const [x,y,r,c] of [[300,220,420,'rgba(45,212,191,.20)'],[980,180,380,'rgba(99,102,241,.22)'],[760,640,460,'rgba(14,165,183,.16)'],[150,700,320,'rgba(168,85,247,.14)']]){
    const px=x-cam.x*.08,py=y-cam.y*.08,rg=ctx.createRadialGradient(px,py,0,px,py,r);
    rg.addColorStop(0,c);rg.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=rg;ctx.fillRect(px-r,py-r,r*2,r*2);}
}
export function drawStars(ctx,stars,cam,zoom,t){
  for(const s of stars){const x=(s.x-cam.x)*zoom,y=(s.y-cam.y)*zoom;if(x<-4||y<-4||x>1290||y>810)continue;
    ctx.globalAlpha=.55+.45*Math.sin(t/700+s.tw);ctx.fillStyle='#e8f4ff';ctx.beginPath();ctx.arc(x,y,s.r,0,7);ctx.fill();}
  ctx.globalAlpha=1;
}
export function drawPlanet(ctx,p,x,y,r,revealed,t){
  ctx.save();ctx.globalAlpha=revealed?1:.28;
  const halo=ctx.createRadialGradient(x,y,r*.7,x,y,r*1.55);halo.addColorStop(0,p.c1+'55');halo.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=halo;ctx.beginPath();ctx.arc(x,y,r*1.55,0,7);ctx.fill();
  const g=ctx.createRadialGradient(x-r*.4,y-r*.45,r*.1,x,y,r);g.addColorStop(0,'#ffffff');g.addColorStop(.25,p.c1);g.addColorStop(1,p.c2);
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.clip();
  ctx.globalAlpha*=.35;ctx.fillStyle='#ffffff';
  for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(x-r*.5+i*r*.26,y-r*.35+((i*37)%60),r*.34,r*.09,-.4,0,7);ctx.fill();}
  ctx.globalAlpha=revealed?1:.28;
  const sh=ctx.createLinearGradient(x-r,y,x+r,y);sh.addColorStop(.55,'rgba(0,0,0,0)');sh.addColorStop(1,'rgba(0,0,20,.55)');
  ctx.fillStyle=sh;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();
  if(revealed){ctx.strokeStyle='rgba(153,246,228,.75)';ctx.setLineDash([5,6]);ctx.beginPath();ctx.arc(x,y,r+16+3*Math.sin(t/500),0,7);ctx.stroke();ctx.setLineDash([]);
    ctx.fillStyle='#fef9c3';ctx.beginPath();ctx.arc(x+r*.55,y+r*.45,5,0,7);ctx.fill();
    ctx.font='bold 15px Georgia';ctx.textAlign='center';ctx.fillStyle='#ffffff';ctx.fillText(p.name,x,y-r-26);
    ctx.font='12px Georgia';ctx.fillStyle='#a5f3fc';ctx.fillText(p.site,x,y+r+34);}
}
export function drawShip(ctx,x,y,angle,scale,thrust,t){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(scale,scale);
  if(thrust){const f=26+8*Math.sin(t/40);const fg=ctx.createLinearGradient(-24,0,-24-f,0);
    fg.addColorStop(0,'rgba(254,240,138,.95)');fg.addColorStop(1,'rgba(249,115,22,0)');
    ctx.fillStyle=fg;ctx.beginPath();ctx.moveTo(-22,-7);ctx.lineTo(-24-f,0);ctx.lineTo(-22,7);ctx.fill();}
  ctx.fillStyle='#164e63';ctx.beginPath();ctx.moveTo(-14,-6);ctx.lineTo(-34,-30);ctx.lineTo(-26,-4);ctx.fill();
  ctx.beginPath();ctx.moveTo(-14,6);ctx.lineTo(-34,30);ctx.lineTo(-26,4);ctx.fill();
  const g=ctx.createLinearGradient(0,-16,0,16);g.addColorStop(0,'#f8fafc');g.addColorStop(.5,'#7dd3fc');g.addColorStop(1,'#155e75');
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(44,0);ctx.quadraticCurveTo(10,-17,-26,-10);ctx.lineTo(-20,0);ctx.lineTo(-26,10);ctx.quadraticCurveTo(10,17,44,0);ctx.fill();
  ctx.fillStyle='#0f172a';ctx.beginPath();ctx.ellipse(14,0,13,7,0,0,7);ctx.fill();
  ctx.fillStyle='#a5f3fc';ctx.beginPath();ctx.ellipse(17,-2,7,3.4,-.3,0,7);ctx.fill();
  ctx.fillStyle='#fbbf24';ctx.beginPath();ctx.arc(-18,0,4,0,7);ctx.fill();ctx.restore();
}
export function panel(ctx,x,y,w,h,title){
  ctx.fillStyle='rgba(4,10,32,.78)';ctx.strokeStyle='rgba(103,232,249,.55)';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.roundRect(x,y,w,h,12);ctx.fill();ctx.stroke();
  ctx.font='bold 14px Georgia';ctx.textAlign='left';ctx.fillStyle='#99f6e4';ctx.fillText(title,x+14,y+24);
}
export function bar(ctx,x,y,w,v,max,color,label){
  ctx.font='13px Georgia';ctx.fillStyle='#e0f2fe';ctx.fillText(label,x,y-4);
  ctx.fillStyle='rgba(255,255,255,.16)';ctx.beginPath();ctx.roundRect(x,y,w,10,5);ctx.fill();
  ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(x,y,w*Math.max(0,Math.min(1,v/max)),10,5);ctx.fill();
}
