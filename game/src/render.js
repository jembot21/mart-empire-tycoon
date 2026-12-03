// Canvas illustration. Transforms and atmospheric colours are presentation only.
import {C,TYPES,dollars} from './config.js';
import {LOOK,COVER} from './theme.js';
import {box,text,line,star,button,drawTop,drawDemand,drawSide,drawBuildMenu,drawPopups,drawFooter} from './hud.js';
import {drawProfit} from './profit.js';
import {cashierName} from './staff.js';
function poly(c,pts,fill,stroke){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke();}}
function ellipse(c,x,y,rx,ry,fill){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=fill;c.fill();}
function gradient(c,x,y,x2,y2,stops){const g=c.createLinearGradient(x,y,x2,y2);stops.forEach(([at,color])=>g.addColorStop(at,color));return g;}
function glow(c,x,y,r){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#ffdb8a65');g.addColorStop(1,'#ffdb8a00');ellipse(c,x,y,r,r,g);}
export function drawPerson(c,x,y,color,skin='#e8b58c',stride=0,cashier=false,bag='#f4d27c',scale=1){
  poly(c,[[x-4*scale,y],[x+4*scale,y],[x+19*scale,y+6*scale],[x+11*scale,y+7*scale]],LOOK.shadow);
  line(c,x-2*scale,y-5*scale,x-2*scale-Math.sin(stride)*2*scale,y,color,2.6*scale);line(c,x+2*scale,y-5*scale,x+2*scale+Math.sin(stride)*2*scale,y,color,2.6*scale);
  box(c,x-4*scale,y-14*scale,8*scale,10*scale,color,2);
  if(cashier){box(c,x-3*scale,y-12*scale,6*scale,8*scale,'#fff5d9',1);line(c,x-3*scale,y-7*scale,x+3*scale,y-7*scale,color,scale);}
  ellipse(c,x,y-17*scale,4*scale,4.5*scale,skin);ellipse(c,x,y-20*scale,4*scale,1.6*scale,'#443d35');line(c,x-5*scale,y-12*scale,x-6*scale,y-6*scale,skin,2*scale);line(c,x+5*scale,y-12*scale,x+6*scale,y-7*scale,skin,2*scale);
  if(!cashier&&bag){box(c,x+5*scale,y-8*scale,5*scale,7*scale,bag,1);if(bag!=='#f4d27c')line(c,x+6*scale,y-8*scale,x+9*scale,y-8*scale,C.ink,scale);}
}
function tree(c,x,y){ellipse(c,x+17,y+5,23,4,LOOK.shadow);box(c,x-7,y-7,14,10,'#987453',2);line(c,x,y,x,y-28,'#796541',4);ellipse(c,x,y-30,13,15,'#4e725c');ellipse(c,x-5,y-35,10,11,'#829761');ellipse(c,x+5,y-29,8,10,'#657f5b');ellipse(c,x-5,y-39,4,3,'#c1bc79');}
function lamp(c,x,y){
  ellipse(c,x+16,y+3,18,3,LOOK.shadow);line(c,x,y,x,y-49,'#354c46',2.8);box(c,x-5,y-2,10,4,'#354c46',2);glow(c,x,y-48,23);
  box(c,x-5,y-54,10,13,LOOK.lamp,2,'#405048');poly(c,[[x-8,y-54],[x,y-61],[x+8,y-54]],C.ink);line(c,x,y-54,x,y-42,'#9d8551',1);ellipse(c,x,y+1,17,5,'#f5cf7e32');
}
function awning(c,x,y,w,dark,scalloped=false){
  poly(c,[[x+4,y-7],[x+w-4,y-7],[x+w+4,y],[x-4,y]],dark,C.ink);
  for(let i=0;i<10;i++){const xx=x-4+i*(w+8)/10;box(c,xx,y,(w+8)/10,scalloped?8:5,i%2?dark:C.paper,scalloped?3:0);}
}
export function drawBuilding(c,p){
  const t=TYPES[p.type],lv=p.level,w=(p.type===0?92:p.type===4?173:145)+lv*3,x=p.x+(196-w)/2,y=p.y+83,h=(p.type===0?30:p.type===4?45:36)+lv*7,top=y-h;
  c.save();c.shadowColor='#3d354632';c.shadowBlur=9;poly(c,[[x+8,y-2],[x+w,y-5],[x+w+63,y+23],[x+61,y+28]],LOOK.shadow);c.restore();
  poly(c,[[x+w,top],[x+w+15,top-11],[x+w+15,y-10],[x+w,y]],t.dark,C.ink);
  box(c,x,top,w,h,gradient(c,x,top,x+w,y,[[0,t.shades[lv-1]],[1,t.color]]),2,C.ink);line(c,x+2,top+2,x+2,y-1,'#ffe1a2',2);
  if(lv>=2&&p.type!==0){const count=p.type===4?6:4;for(let k=0;k<count;k++){const wx=x+10+k*(w-16)/count;box(c,wx,top+21,(w-30)/count,lv===3?10:6,k%2?'#d9ce9c':'#ffdc90',1);line(c,wx+3,top+22,wx+3,top+29,'#8d8f77',1);}}
  if(p.type===0){
    // Penny Post: tented pavilion, copper finial and brass fascia.
    poly(c,[[x-9,top],[x+w/2,top-26-lv*2],[x+w+9,top]],t.roof,C.ink);
    poly(c,[[x+w+9,top],[x+w+24,top-10],[x+w/2+15,top-38-lv*2],[x+w/2,top-26-lv*2]],'#344d47',C.ink);
    line(c,x-9,top,x+w+9,top,'#d7af59',3);ellipse(c,x+w/2,top-29-lv*2,3,4,C.gold);
    for(let k=0;k<3+lv;k++)box(c,x+8+k*14,y-17,10,10,['#f0dbac','#c2785b','#72916b'][k%3],1);
    box(c,x-2,top+3,w+4,16,C.ink,2,'#d7af59');text(c,t.sign,x+w/2,top+11,12,C.paper,800,'center');
    if(lv===3){line(c,x+w/2,top-30,x+w/2,top-44,C.ink,2);poly(c,[[x+w/2,top-44],[x+w/2+23,top-38],[x+w/2,top-33]],C.gold);}
  }else if(p.type===1){
    // Amber Oven: tiled gable, chimney and oval enamel sign.
    poly(c,[[x-8,top+2],[x+w/2,top-37],[x+w+8,top+2]],t.roof,C.ink);poly(c,[[x+w/2,top-37],[x+w/2+15,top-47],[x+w+23,top-9],[x+w+8,top+2]],'#793e39',C.ink);
    for(let k=0;k<3;k++)line(c,x+24+k*17,top-10-k*7,x+w-24-k*17,top-10-k*7,'#c17155',1);
    box(c,x+w-27,top-38,12,22,'#9d6252',1);box(c,x+w-29,top-40,16,4,'#dbac81',1);
    ellipse(c,x+w/2,top-4,w*.42,12,C.ink);ellipse(c,x+w/2,top-5,w*.40,10,C.paper);text(c,t.sign,x+w/2,top-5,12.5,t.dark,800,'center');
    awning(c,x,y-28,w,t.roof,true);box(c,x+13,y-19,48,15,'#65513b',1);for(let j=0;j<3;j++)ellipse(c,x+22+j*13,y-11,5,3,C.gold);
  }else if(p.type===2){
    // Night Owl: barrel roof, curved valance and crescent blade sign.
    c.beginPath();c.moveTo(x-6,top+3);c.quadraticCurveTo(x+w/2,top-47,x+w+6,top+3);c.closePath();c.fillStyle=t.roof;c.fill();c.strokeStyle=C.ink;c.stroke();
    line(c,x-6,top+3,x+w+6,top+3,'#caaf68',3);ellipse(c,x+22,top-16,14,14,'#d9bb74');ellipse(c,x+27,top-20,11,11,t.roof);
    box(c,x+4,top+1,w-8,17,t.dark,7,'#cab780');text(c,t.sign,x+w/2,top+9.5,13,C.paper,800,'center');
    awning(c,x,y-18,w,t.roof,true);ellipse(c,x+17,y+2,15,4,'#a68963');line(c,x+17,y+2,x+17,y-10,C.ink,2);ellipse(c,x+17,y-11,14,4,'#eed09c');
  }else if(p.type===3){
    // Clover Co.: northlight teeth and clipped market board.
    const points=[[x-5,top+1]];for(let k=0;k<3;k++)points.push([x+k*w/3+23,top-21],[x+(k+1)*w/3,top-3]);points.push([x+w+5,top+1]);poly(c,points,t.roof,C.ink);
    for(let k=0;k<3;k++)poly(c,[[x+k*w/3+24,top-18],[x+(k+1)*w/3-3,top-4],[x+k*w/3+24,top-4]],'#ddb971');
    poly(c,[[x+12,top+1],[x+w-12,top+1],[x+w-3,top+10],[x+w-12,top+20],[x+12,top+20],[x+3,top+10]],C.paper,t.dark);text(c,t.sign,x+w/2,top+10,13,t.dark,800,'center');
    awning(c,x,y-16,w,t.dark);box(c,x+10,y-20,63,16,'#839c7c',1);for(let k=0;k<5;k++)box(c,x+14+k*11,y-13,7,8,['#e3a44d','#78905a','#bf7156'][k%3],1);
  }else{
    // Grand Arcade: stepped Deco crown, brass ribs and lit marquee.
    poly(c,[[x-5,top+1],[x-5,top-12],[x+32,top-12],[x+32,top-23],[x+65,top-23],[x+65,top-34],[x+w-65,top-34],[x+w-65,top-23],[x+w-32,top-23],[x+w-32,top-12],[x+w+5,top-12],[x+w+5,top+1]],t.roof,C.ink);
    for(let k=-1;k<=1;k++)line(c,x+w/2+k*8,top-30,x+w/2+k*8,top-16,'#d4b779',2);
    box(c,x+5,top-13,w-10,23,t.dark,2,'#d7b46d');text(c,t.sign,x+w/2,top-1,13.5,C.paper,800,'center');
    line(c,x+8,top+12,x+w-8,top+12,'#f3cf80',2);box(c,x+9,y-28,w-18,24,'#dfc99a',1);for(let k=0;k<6;k++)line(c,x+12+k*(w-20)/6,y-28,x+12+k*(w-20)/6,y-4,t.dark,2);
    for(const xx of [x+4,x+w-7])box(c,xx,top+15,3,h-16,'#ead29e',0);
  }
  if(p.type!==0){box(c,x+w-39,y-25,24,25,t.dark,1);box(c,x+w-37,y-23,20,10,'#f3d796',1);drawPerson(c,x+w-27,y-3,t.dark,'#edbb8c',0,true);}else drawPerson(c,x+w-18,y-2,t.dark,'#edbb8c',0,true);
  line(c,x-2,y+1,x+w+2,y+1,C.ink,3);box(c,p.x+159,p.y+1,39,19,C.ink,9);text(c,'Lv'+lv,p.x+178.5,p.y+10.5,12,C.paper,800,'center');if(lv===3)star(c,p.x+150,p.y+11,7,'#b78a2f');
}
function emptyPlot(c,p,selected){box(c,p.x+7,p.y+13,198,77,selected?'#f5e0a4':'#b6bea0',7);c.setLineDash([6,5]);c.strokeStyle=selected?'#b5892d':'#7d9278';c.lineWidth=2;c.strokeRect(p.x+13,p.y+19,186,65);c.setLineDash([]);text(c,'+',p.x+106,p.y+30,27,selected?C.ink:'#6b8064',500,'center');text(c,'EMPTY PLOT',p.x+106,p.y+51,16,C.ink,800,'center');text(c,'— CLICK TO BUILD',p.x+106,p.y+70,11,C.muted,800,'center');}
function drawStoreDetails(c,p,s){
  const w=(p.type===0?92:p.type===4?173:145)+p.level*3,x=p.x+(196-w)/2,y=p.y+83,panelW=s.cover?Math.min(110,w):Math.min(82,w-30),center=x+3+panelW/2;
  if(s.cover){box(c,x+3,y-25,panelW,22,C.ink,3,'#8d6f2d');text(c,'EARNED '+dollars(p.earned),center,y-18,8.5,C.gold,800,'center');}
  if(s.cashierLabels?.includes(p.id)){if(!s.cover)box(c,x+3,y-26,panelW,12,C.ink,3,'#8d6f2d');text(c,'CASHIER: '+cashierName(p.id),center,s.cover?y-8:y-20,7.4,C.paper,800,'center');}
}
function drawQueueBadges(c,s){for(const p of s.plots){if(p.queue.length<3)continue;const x=p.x+70,y=p.y+80;box(c,x,y,70,13,C.ink,5,'#d6ae47');text(c,'QUEUE '+p.queue.length,x+35,y+6.5,9,C.gold,900,'center');}}
function dusk(c,x,y,w,h){box(c,x,y,w,h,gradient(c,0,y,0,y+h,[[0,LOOK.skyTop],[.42,LOOK.skyHorizon],[1,'#f2c18b']]),0);}
function promenade(c){
  box(c,982,175,177,376,LOOK.lawn,0);box(c,1009,185,44,366,'#c9b696',17);line(c,1010,185,1010,550,'#e5d0a4',2);
  for(const y of [415,493]){tree(c,1087,y);lamp(c,995,y+22);}
  box(c,1062,437,69,9,'#805d48',2);line(c,1072,446,1072,456,C.ink,3);line(c,1121,446,1121,456,C.ink,3);
  ellipse(c,1018,534,41,10,'#677762');ellipse(c,1018,531,35,7,'#b5b894');ellipse(c,1018,531,28,5,'#6a9390');box(c,1014,514,8,18,'#bca982',3);ellipse(c,1018,513,14,4,'#d5c4a1');
  drawPerson(c,1032,463,'#b76f51');drawPerson(c,1019,480,'#536b88');drawPerson(c,1041,501,'#dab361');
}
function drawStreet(c,s){
  const sx=s.cover?COVER.scaleX:1,sy=s.cover?COVER.scaleY:1,worldW=s.cover?1280/sx:977;
  c.save();c.translate(0,145);c.scale(sx,sy);c.translate(0,-145);
  dusk(c,0,145,worldW,66);ellipse(c,worldW-96,166,25,25,'#ffd79b65');box(c,0,178,worldW,378,LOOK.lawn,0);box(c,13,181,951,371,gradient(c,0,181,0,552,[[0,'#e5c59a'],[1,'#b6a38e']]),10);
  for(let row=0;row<3;row++){const y=186+row*121;box(c,16,y+90,945,27,LOOK.road,0);line(c,17,y+91,960,y+91,LOOK.curb,2);for(let i=0;i<12;i++)line(c,30+i*80,y+108,62+i*80,y+108,'#d8cdb0',2);}
  text(c,'LANTERN LANE',26,161,14,'#fff0ce',900);
  if(!s.cover)text(c,'THE HIGH STREET / '+s.plots.filter(p=>p.type>=0).length+' OF 12 PLOTS OPEN',953,161,12,'#fff0ce',800,'right');
  for(const p of s.plots){
    if(p.type<0)emptyPlot(c,p,s.menu&&s.selected===p.id);else{box(c,p.x+7,p.y+10,198,80,gradient(c,p.x,p.y,p.x+196,p.y+90,[[0,'#ead1a5'],[1,'#c1aa90']]),5);drawBuilding(c,p);}
    if(p.id%4<3){tree(c,p.x+222,p.y+81);if(p.id%4===1)lamp(c,p.x+217,p.y+92);}
    s.hitAreas.push({id:'plot'+p.id,x:p.x*sx,y:145+(p.y-145)*sy,w:210*sx,h:94*sy});
  }
  if(s.cover)promenade(c);
  c.save();c.beginPath();c.rect(4,174,965,379);c.clip();for(const a of [...s.customers].sort((a,b)=>a.y-b.y))drawPerson(c,a.x,a.y,a.color,a.skin,a.stride,false,a.bag,1.12);c.restore();
  for(const p of s.plots)if(p.type>=0)drawStoreDetails(c,p,s);drawQueueBadges(c,s);drawPopups(c,s);c.restore();
}
function drawTitle(c,s){
  box(c,24,157,951,399,C.paper,14,'#acaa87');text(c,'A LITTLE STREET. A VERY BIG AMBITION.',53,185,15,C.green,800);text(c,'MART',49,267,112,C.ink,900);text(c,'EMPIRE',47,371,112,C.ink,900);
  c.save();c.beginPath();c.roundRect(495,206,451,227,78);c.clip();dusk(c,495,206,451,227);box(c,495,344,451,89,LOOK.paving,0);
  const demo=[{type:1,level:3,x:509,y:238},{type:4,level:3,x:713,y:235},{type:0,level:2,x:596,y:321}];demo.forEach(p=>drawBuilding(c,p));tree(c,929,407);lamp(c,875,425);drawPerson(c,720,430,'#d36b56');drawPerson(c,751,428,'#417895');c.restore();
  text(c,'12 PLOTS · 5 BUILDING TYPES · 15 UPGRADES · PRESTIGE x8',54,453,23,C.ink,800);button(c,s,'start','CLICK OR PRESS ENTER TO OPEN YOUR MART',53,482,893,49,C.green,C.paper,23);text(c,'BUILD A BLOCK. SERVE THE CROWD. OWN THE WHOLE STREET.',640,614,23,C.ink,800,'center');text(c,'Start with $500  /  Daily demand  /  Real queues  /  Honest profit',640,649,19,C.muted,600,'center');text(c,'Mouse to build & upgrade  ·  1–5 choose shop  ·  SPACE pause  ·  +/− speed  ·  N close day',640,695,16,C.muted,600,'center');
}
export function createRenderer(canvas){const c=canvas.getContext('2d');return function draw(s){
  s.hitAreas=[];c.clearRect(0,0,1280,720);dusk(c,0,145,1280,575);drawTop(c,s);drawDemand(c,s);
  if(s.screen==='profit'){drawProfit(c,s);return;}if(s.screen==='title'){drawSide(c,s);drawTitle(c,s);return;}
  drawStreet(c,s);drawSide(c,s);box(c,0,s.cover?614:556,1280,s.cover?106:164,C.cream,0);drawBuildMenu(c,s);drawFooter(c,s);
  if(s.paused){box(c,257,289,493,117,C.ink,15);text(c,'TAKING A BREATHER',503,328,32,C.paper,800,'center');text(c,'PRESS SPACE TO REOPEN',503,369,17,C.gold,800,'center');}
};}
