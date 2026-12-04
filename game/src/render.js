// Oblique streetscape illustration only. Simulation coordinates remain unchanged.
import {C,TYPES,dollars} from './config.js';
import {LOOK,ISO,STREET} from './theme.js';
import {project,plotTile,customerTile,depth,screenPoint,popupAnchor,buildingHeight} from './iso.js';
import {box,text,line,button,drawTop,drawDemand,drawSide,drawBuildMenu,drawFooter} from './hud.js';
import {drawProfit} from './profit.js';
import {cashierName} from './staff.js';
function poly(c,pts,fill,stroke){c.beginPath();pts.forEach((p,i)=>{const [x,y]=Array.isArray(p)?p:[p.x,p.y];i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
function gradient(c,x,y,x2,y2,stops){const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([at,color])=>g.addColorStop(at,color));return g;}
function glow(c,x,y,r){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffdb8a65');g.addColorStop(1,'#ffdb8a00');ellipse(c,x,y,r,r,g);}
function ground(c,u,v,w,d,fill,stroke){poly(c,[project(u,v),project(u+w,v),project(u+w,v+d),project(u,v+d)],fill,stroke);}
function prism(c,u,v,w,d,h,left,right,roof,base=0){
  const a=project(u,v,h),b=project(u+w,v,h),cc=project(u+w,v+d,h),dd=project(u,v+d,h),e=project(u+w,v,base),f=project(u+w,v+d,base),g=project(u,v+d,base);
  poly(c,[dd,cc,f,g],left,C.ink);poly(c,[b,cc,f,e],right,C.ink);poly(c,[a,b,cc,dd],roof,C.ink);
}
// Front faces stay level, while roofs and right walls recede into depth.
function front(c,u,v,z,draw){const p=project(u,v,z);c.save();c.translate(p.x,p.y);draw();c.restore();}
export function drawPerson(c,x,y,color,skin='#e8b58c',stride=0,cashier=false,bag='#f4d27c',scale=1){
  line(c,x-2*scale,y-5*scale,x-2*scale-Math.sin(stride)*2*scale,y,color,2.6*scale);line(c,x+2*scale,y-5*scale,x+2*scale+Math.sin(stride)*2*scale,y,color,2.6*scale);
  box(c,x-4*scale,y-14*scale,8*scale,10*scale,color,2);
  if(cashier)box(c,x-3*scale,y-12*scale,6*scale,8*scale,'#fff5d9',1);
  ellipse(c,x,y-17*scale,4*scale,4.5*scale,skin);ellipse(c,x,y-20*scale,4*scale,1.6*scale,'#443d35');line(c,x-5*scale,y-12*scale,x-6*scale,y-6*scale,skin,2*scale);line(c,x+5*scale,y-12*scale,x+6*scale,y-7*scale,skin,2*scale);
  if(!cashier&&bag)box(c,x+5*scale,y-8*scale,5*scale,7*scale,bag,1);
}
function tree(c,u,v){const p=project(u,v);prism(c,u-.04,v-.04,.08,.08,8,'#a28461','#796b52','#c0a782');line(c,p.x,p.y-6,p.x,p.y-29,'#796541',4);ellipse(c,p.x,p.y-31,13,16,'#4e725c');ellipse(c,p.x-5,p.y-37,10,11,'#829761');ellipse(c,p.x+5,p.y-31,8,10,'#657f5b');}
function lamp(c,u,v){const p=project(u,v);line(c,p.x,p.y,p.x,p.y-42,'#354c46',2.8);ellipse(c,p.x,p.y,5,2,'#354c46');glow(c,p.x,p.y-43,23);box(c,p.x-4,p.y-49,8,11,LOOK.lamp,1,'#405048');poly(c,[[p.x-7,p.y-49],[p.x,p.y-55],[p.x+7,p.y-49]],C.ink);ellipse(c,p.x,p.y,15,7,'#f5cf7e32');}
function bollard(c,u,v){prism(c,u-.02,v-.02,.04,.04,9,'#667568','#40564e','#d4bc80');}
function bench(c,u,v){const p=project(u,v);line(c,p.x-12,p.y-8,p.x-12,p.y,'#40564e',2);line(c,p.x+12,p.y-8,p.x+12,p.y,'#40564e',2);box(c,p.x-17,p.y-15,34,6,'#ad7f53',1,C.ink);box(c,p.x-17,p.y-7,34,4,'#d0a16d',1,C.ink);}
function flowerbed(c,x,y,w,accent='#df9b73'){
  box(c,x,y,w,17,'#617554',5,'#49624d');box(c,x+4,y+3,w-8,11,'#9aab79',3,'#c3bd8f');
  for(let i=0;i<Math.floor((w-12)/12);i++){const fx=x+10+i*12,fy=y+7+(i%2)*2;ellipse(c,fx,fy,3.5,3.5,accent);ellipse(c,fx+2,fy-2,2.2,2.2,'#f2d78c');}
}
function marketStall(c,u,v,accent='#d26f53'){
  const p=project(u,v);prism(c,u-.17,v-.08,.34,.2,11,'#dfc596','#8e6849','#b88b59');
  awning(c,u-.2,v-.12,.4,24,accent);line(c,p.x-25,p.y-24,p.x+24,p.y-24,'#594b40',2);
  ellipse(c,p.x-9,p.y-8,3,3,'#d96b4f');ellipse(c,p.x,p.y-9,3,3,'#e6bd56');ellipse(c,p.x+10,p.y-8,3,3,'#77a477');
}
function fountain(c,u,v){
  const p=project(u,v);ellipse(c,p.x,p.y,23,10,'#63785f');ellipse(c,p.x,p.y-2,18,7,'#aeb18e');ellipse(c,p.x,p.y-3,13,5,'#72a5a0');
  line(c,p.x,p.y-3,p.x,p.y-16,'#e8d5a6',2);ellipse(c,p.x,p.y-17,3,4,'#d8e1c0');
}
function handcart(c,u,v){
  const p=project(u,v);box(c,p.x-13,p.y-17,25,11,'#c48448',2,C.ink);line(c,p.x+12,p.y-14,p.x+20,p.y-21,'#4d5548',2);
  ellipse(c,p.x-8,p.y-4,3,3,'#344b44');ellipse(c,p.x+8,p.y-4,3,3,'#344b44');ellipse(c,p.x-6,p.y-20,4,4,'#d1a24d');ellipse(c,p.x+3,p.y-22,4,4,'#76965e');
}
function awning(c,u,v,w,z,dark){for(let i=0;i<8;i++){
  const a=u+w*i/8,b=u+w*(i+1)/8,fill=i%2?dark:C.paper;
  poly(c,[project(a,v,z),project(b,v,z),project(b,v+.13,z-5),project(a,v+.13,z-5)],fill,C.ink);
  poly(c,[project(a,v+.13,z-5),project(b,v+.13,z-5),project(b,v+.13,z-9),project(a,v+.13,z-9)],fill);
}}
function roofShape(c,p,u,v,w,d,h){
  const t=TYPES[p.type],a=project(u,v,h),b=project(u+w,v,h),cc=project(u+w,v+d,h),dd=project(u,v+d,h);
  if(p.type===0){
    const peak=project(u+w/2,v+d/2,h+21);poly(c,[a,b,peak],t.roof,C.ink);poly(c,[b,cc,peak],t.dark,C.ink);poly(c,[cc,dd,peak],t.roof,C.ink);poly(c,[dd,a,peak],'#789585',C.ink);ellipse(c,peak.x,peak.y-2,2,3,C.gold);
  }else if(p.type===1){
    const r=project(u+w/2,v,h+22),rr=project(u+w/2,v+d,h+22);poly(c,[a,r,rr,dd],'#d28a62',C.ink);poly(c,[r,b,cc,rr],t.roof,C.ink);poly(c,[dd,rr,cc],'#be8867',C.ink);
    for(let k=1;k<4;k++){const q=project(u+w/2+w*k/8,v,h+22*(1-k/4)),qq=project(u+w/2+w*k/8,v+d,h+22*(1-k/4));line(c,q.x,q.y,qq.x,qq.y,'#ab6049',1);}
    prism(c,u+.08,v+.08,.09,.1,h+25,'#a76f58','#78483f','#d9b18a',h+10);
  }else if(p.type===2){
    for(let i=0;i<8;i++){const x1=w*i/8,x2=w*(i+1)/8,z1=h+16*Math.sin(Math.PI*i/8),z2=h+16*Math.sin(Math.PI*(i+1)/8);poly(c,[project(u+x1,v,z1),project(u+x2,v,z2),project(u+x2,v+d,z2),project(u+x1,v+d,z1)],i<4?'#8e9b9d':t.roof,C.ink);}
    const moon=project(u+.14,v+d,h+11);ellipse(c,moon.x,moon.y,6,6,C.gold);ellipse(c,moon.x+3,moon.y-2,5,5,t.roof);
  }else if(p.type===3){
    for(let k=0;k<3;k++){const x=u+w*k/3,step=w/3;poly(c,[project(x,v,h+14),project(x+step,v,h),project(x+step,v+d,h),project(x,v+d,h+14)],t.roof,C.ink);poly(c,[project(x,v+d,h),project(x,v+d,h+14),project(x+step,v+d,h)],'#d8c48f',C.ink);}
  }else{
    prism(c,u+.03,v+.03,w-.06,d-.06,h+5,t.color,t.dark,t.roof,h);prism(c,u+.15,v+.15,w-.3,d-.3,h+14,t.color,t.dark,'#d8bf83',h+5);prism(c,u+.27,v+.23,w-.54,d-.46,h+23,t.color,t.dark,t.roof,h+14);
    const top=project(u+w/2,v+d/2,h+24);for(let k=-1;k<=1;k++)line(c,top.x+k*4,top.y,top.x+k*4,top.y+8,C.gold,1.5);
  }
}
export function drawBuilding(c,p,s={}){
  const t=TYPES[p.type],tile=plotTile(p),w=p.type===0?.60:.76,d=p.type===0?.50:.62,u=tile.u+.10,v=tile.v+.12,h=buildingHeight(p),faceW=w*ISO.halfWidth;
  const anchor=project(tile.u+.5,tile.v+.74),scale=1;
  c.save();c.translate(anchor.x,anchor.y);c.scale(scale,scale);c.translate(-anchor.x,-anchor.y);
  prism(c,u,v,w,d,h,t.shades[p.level-1],t.dark,t.roof);roofShape(c,p,u,v,w,d,h);
  // Warm display windows on the lit, horizontal storefront.
  front(c,u+.035,v+d,h-31,()=>{for(let i=0;i<3;i++){const x=i*(faceW-12)/3;box(c,x,0,(faceW-24)/3,21,LOOK.lamp,1,t.dark);line(c,x+9,0,x+9,21,'#a98151',1);} });
  front(c,u,v+d,h-9,()=>{box(c,0,-7,faceW,15,t.dark,1,'#c8ab67');text(c,t.sign,faceW/2,.5,p.type===0?10:11,C.paper,800,'center');});
  awning(c,u-.025,v+d,w+.05,h-18,t.roof);
  if(s.cover){
    // The event is binary in the real economy; the other markers show queue pressure.
    const hot=p.type===s.demand,steady=p.queue.length>=3,marker=project(u+w/2,v+d,h+9);
    if(tile.v===0)marker.x=Math.min(marker.x,1051); // Clear the unchanged right-hand rail.
    box(c,marker.x-34,marker.y-7,68,14,hot?C.red:C.ink,4,hot?C.gold:'#a4b7a0');
    text(c,hot?'▲▲ HOT':steady?'▲ STEADY':'▼ SLOW',marker.x,marker.y,9,hot?C.gold:C.paper,900,'center');
  }
  front(c,u+.015,v+d,13,()=>{box(c,0,-5,faceW-3,12,C.ink,1);text(c,'EARNED '+dollars(s.cover?p.earned:(p.earnedToday||0)),(faceW-3)/2,1,8,C.gold,800,'center');});
  const cashier=project(u+w-.08,v+d+.035);drawPerson(c,cashier.x,cashier.y,t.dark,'#edbb8c',0,true,null,.58);
  if(s.cashierLabels?.includes(p.id)){const cp=project(u+.30,v+d+.18);box(c,cp.x-35,cp.y-4,70,10,C.ink,2);text(c,'CASHIER: '+cashierName(p.id),cp.x,cp.y+1,6.8,C.paper,800,'center');}
  const badge=project(u+w,v,h+5);box(c,badge.x-12,badge.y-8,27,14,C.ink,6,'#b99855');text(c,'Lv'+p.level,badge.x+1,badge.y-1,9,C.paper,800,'center');
  if(s.menu&&s.selected===p.id)ground(c,tile.u+.055,tile.v+.055,.90,.90,'#ffe0a018',C.gold);
  c.restore();
}
function emptyPlot(c,p,selected){
  const {u,v}=plotTile(p);ground(c,u+.06,v+.06,.87,.87,selected?'#b8bb8f':'#9aa77e','#687e68');
  ground(c,u+.12,v+.12,.75,.72,'#d3c39e','#c6d1aa');
  if(p.id%4===0){marketStall(c,u+.52,v+.48,'#d59c58');flowerbed(c,project(u+.16,v+.61).x,project(u+.16,v+.61).y-15,44,'#dd8a73');}
  else if(p.id%4===1){ground(c,u+.24,v+.20,.48,.3,'#6f9b7a','#55745c');fountain(c,u+.49,v+.42);flowerbed(c,project(u+.14,v+.68).x,project(u+.14,v+.68).y-13,48);}
  else if(p.id%4===2){marketStall(c,u+.47,v+.43,'#81a68a');handcart(c,u+.73,v+.69);}
  else{ground(c,u+.24,v+.20,.48,.3,'#789976','#55745c');tree(c,u+.49,v+.46);bench(c,u+.68,v+.7);}
  const a=project(u+.48,v+.76);box(c,a.x-33,a.y-8,66,16,'#f0e5c8',3,'#9b9a73');text(c,'+  PLOT '+String(p.id+1).padStart(2,'0'),a.x,a.y,9,C.ink,800,'center');
}
function dusk(c,x,y,w,h){box(c,x,y,w,h,gradient(c,0,y,0,y+h,[[0,LOOK.skyTop],[.42,LOOK.skyHorizon],[1,'#f2c18b']]),0);}
function drawIsland(c,s){
  // Only the two shop rows, their plaza gaps and a curb-side pavement remain.
  box(c,0,STREET.pavingTop,1280,STREET.roadTop-STREET.pavingTop,LOOK.paving,0);
  for(let y=STREET.pavingTop+2,row=0;y<STREET.roadTop;y+=24,row++){
    line(c,0,y,1280,y,'#b2a488',.8);
    const offset=row%2?24:0;for(let x=offset;x<1280;x+=48)line(c,x,y,x,y+24,'#b2a488',.8);
    for(let x=offset+8;x<1280;x+=96)box(c,x,y+4,15,2,'#e3d4b7',0);
  }
  // Long planted seams and wide, readable walkways break up the paving.
  box(c,0,394,1280,17,'#82936f',0);line(c,0,393,1280,393,'#d9c79d',2);line(c,0,411,1280,411,'#d9c79d',2);
  box(c,0,STREET.sidewalkTop,1280,18,'#ded0b1',0);for(let x=12;x<1280;x+=42)line(c,x,560,x,574,'#c1ad8e',1);
  box(c,0,STREET.roadTop,1280,STREET.roadBottom-STREET.roadTop,LOOK.road,0);line(c,0,STREET.roadTop,1280,STREET.roadTop,LOOK.curb,3);
  for(let x=24;x<1280;x+=82)line(c,x,595,x+38,595,'#ead9aa',2);
  for(let i=0;i<6;i++)box(c,1110+i*18,580,10,29,'#ead9aa',0);
  // Former median planting now lives in the plaza between the shop rows.
  for(let x=36;x<1280;x+=200)flowerbed(c,x,440,62,'#df9b73');
  for(const p of s.plots){const {u,v}=plotTile(p);if(p.type>=0){ground(c,u+.06,v+.06,.87,.87,LOOK.curb);ground(c,u+.09,v+.09,.81,.81,LOOK.paving);}}
}
function drawShadows(c,s,people){
  // Long dusk shadows travel along the ground, toward +u.
  for(const p of s.plots.filter(p=>p.type>=0)){const {u,v}=plotTile(p);poly(c,[project(u+.15,v+.15),project(u+.83,v+.15),project(u+1.25,v+.76),project(u+.57,v+.76)],LOOK.shadow);}
  for(const a of people)ground(c,a.u-.025,a.v-.02,.23,.055,LOOK.shadow);
}
function drawStreet(c,s){
  dusk(c,0,145,1280,s.cover?469:411);ellipse(c,941,189,24,24,'#ffd79b65');
  c.save();if(!s.cover){c.translate(24,145);c.scale(ISO.playScale,ISO.playScale);c.translate(0,-145);}
  drawIsland(c,s);
  const people=s.customers.map(a=>{
    const p=s.plots[a.target];
    // Cover-only spacing keeps all five existing customer sprites distinct.
    // Live simulation and its shared coordinate adapter stay untouched.
    if(s.cover&&a.phase==='queue'&&p.type===s.demand){const tile=plotTile(p),n=p.queue.indexOf(a);return {u:tile.u+.24+n*.105,v:tile.v+.88+n*.025,person:a};}
    return {...customerTile(a,s.plots),person:a};
  }).filter(a=>{const p=project(a.u,a.v);return p.x>34&&p.x<1236;});
  drawShadows(c,s,people);
  // Prisms sort at their nearest ground corner, people at their feet. Sorting
  // prisms at their rear corner lets pedestrians behind them paint over roofs.
  const actors=s.plots.map(p=>{const {u,v}=plotTile(p);return {u:u+.83,v:v+.74,kind:'plot',plot:p};});actors.push(...people.map(a=>({...a,kind:'person'})));
  // Trees in the breathing gaps, plus a market square and planted promenade.
  for(const row of [0,2.55])for(let col=1;col<6;col++)actors.push({u:col+.06+row*ISO.sideShift/ISO.halfWidth,v:row+.65,kind:'tree'});
  for(const [u,v,kind] of [[.55,1.55,'stall'],[2.45,1.35,'lamp'],[3.35,1.5,'bench'],[5.35,1.55,'stall'],[.6,3.43,'lamp'],[2.4,3.43,'bench'],[4.4,3.43,'lamp'],[6.25,3.43,'bench'],[.35,1.8,'bench'],[1.5,1.75,'tree'],[2.7,1.8,'bench'],[3.8,1.75,'tree'],[5.0,1.8,'bench'],[6.2,1.75,'tree'],[.95,1.9,'cart'],[4.65,1.75,'fountain'],[.35,3.5,'bollard'],[2.35,3.5,'bollard'],[4.35,3.5,'bollard'],[6.35,3.5,'bollard']])actors.push({u,v,kind});
  actors.sort(depth);
  for(const a of actors){
    if(a.kind==='plot'){
      const p=a.plot;if(p.type<0)emptyPlot(c,p,s.menu&&s.selected===p.id);else drawBuilding(c,p,s);
      const tile=plotTile(p),base=screenPoint(project(tile.u+.5,tile.v+.5),s.cover),scale=s.cover?1:ISO.playScale;
      // Include the visible facade/roof, not just the ground beneath it.
      const roofTop=screenPoint(project(tile.u+.5,tile.v+.12,buildingHeight(p)+24),s.cover).y;
      const rowTop=screenPoint(project(0,tile.v?1.1:-2.1),s.cover).y;
      const top=p.type<0?base.y-35*scale:Math.max(roofTop,rowTop);
      s.hitAreas.push({id:'plot'+p.id,x:base.x-69*scale,y:top,w:138*scale,h:base.y+35*scale-top});
    }else if(a.kind==='person'){const p=project(a.u,a.v),b=a.person;drawPerson(c,p.x,p.y,b.color,b.skin,b.stride,false,b.bag,.76);
      if(s.cover&&b.phase==='queue'&&s.plots[b.target].type===s.demand){ellipse(c,p.x,p.y-35,4.5,5,C.gold);text(c,'$',p.x,p.y-35,7,C.ink,900,'center');}
    }
    else if(a.kind==='tree')tree(c,a.u,a.v);else if(a.kind==='bollard')bollard(c,a.u,a.v);else if(a.kind==='bench')bench(c,a.u,a.v);else if(a.kind==='stall')marketStall(c,a.u,a.v);else if(a.kind==='cart')handcart(c,a.u,a.v);else if(a.kind==='fountain')fountain(c,a.u,a.v);else lamp(c,a.u,a.v);
  }
  // Queue cards sit at each front corner, above people and decorative foliage.
  for(const p of s.plots.filter(p=>p.type>=0&&p.queue.length>=3)){const {u,v}=plotTile(p),q=project(u+.83,v+.91);box(c,q.x-21,q.y-5,49,12,C.ink,5,C.gold);text(c,'QUEUE '+p.queue.length,q.x+3,q.y+1,8,C.gold,900,'center');}
  // Popup cards are screen overlays. Their rise has no horizontal component.
  for(const pop of s.popups){const p=popupAnchor(pop,s.plots);if(pop.x<200)p.x+=220;c.save();c.globalAlpha=Math.min(1,pop.life);box(c,p.x-33,p.y-12,74,25,C.gold,12,C.ink);text(c,'+'+dollars(pop.value),p.x+4,p.y+.5,17,C.ink,800,'center');c.restore();}
  c.restore();
  // A final screen-space label keeps every subtitle glyph clear of coin cards.
  box(c,18,151,330,43,'#776579',5);text(c,'EMBER LANE',26,166,14,'#fff0ce',900);text(c,'THE GOLDEN HOUR / A LITTLE STREET, BUILT UP',26,187,10,'#f7dbb6',700);
}
function drawTitle(c,s){
  box(c,0,556,1280,164,LOOK.paving,0);for(let y=558,row=0;y<720;y+=24,row++){line(c,0,y,1280,y,'#b2a488',.8);const offset=row%2?24:0;for(let x=offset;x<1280;x+=48)line(c,x,y,x,y+24,'#b2a488',.8);}
  for(let x=0;x<1280;x+=48)line(c,x,557,x,720,'#e3d4b7',.6);
  box(c,24,157,951,399,C.paper,14,'#acaa87');text(c,'A LITTLE STREET. A VERY BIG AMBITION.',53,185,15,C.green,800);text(c,'MART',49,267,112,C.ink,900);text(c,'EMPIRE',47,371,112,C.ink,900);
  c.save();c.beginPath();c.roundRect(495,206,451,227,78);c.clip();dusk(c,495,206,451,227);c.translate(480,195);c.scale(.58,.58);c.translate(0,-145);
  const demo=[{id:0,type:1,level:3,earnedToday:0},{id:1,type:4,level:3,earnedToday:0},{id:2,type:0,level:2,earnedToday:0},{id:3,type:3,level:2,earnedToday:0}],scene={plots:demo};drawIsland(c,scene);demo.sort((a,b)=>depth(plotTile(a),plotTile(b))).forEach(p=>drawBuilding(c,p));lamp(c,1.9,1.9);c.restore();
  text(c,'12 PLOTS · 5 BUILDING TYPES · 15 UPGRADES · PRESTIGE x8',54,453,23,C.ink,800);button(c,s,'start','CLICK OR PRESS ENTER TO OPEN YOUR MART',53,482,893,49,C.green,C.paper,23);text(c,'BUILD A BLOCK. SERVE THE CROWD. OWN THE WHOLE STREET.',640,614,23,C.ink,800,'center');text(c,'Start with $500  /  Daily demand  /  Real queues  /  Honest profit',640,649,19,C.muted,600,'center');text(c,'Mouse to build & upgrade  ·  1–5 choose shop  ·  SPACE pause  ·  +/− speed  ·  N close day',640,695,16,C.muted,600,'center');
}
export function createRenderer(canvas){const c=canvas.getContext('2d');return function draw(s){
  s.hitAreas=[];c.clearRect(0,0,1280,720);dusk(c,0,145,1280,575);drawTop(c,s);drawDemand(c,s);
  if(s.screen==='profit'){drawProfit(c,s);return;}if(s.screen==='title'){drawSide(c,s);drawTitle(c,s);return;}
  drawStreet(c,s);drawSide(c,s);box(c,0,s.cover?614:556,1280,s.cover?106:164,C.cream,0);drawBuildMenu(c,s);drawFooter(c,s);
  if(s.paused){box(c,257,289,493,117,C.ink,15);text(c,'TAKING A BREATHER',503,328,32,C.paper,800,'center');text(c,'PRESS SPACE TO REOPEN',503,369,17,C.gold,800,'center');}
};}
