// Shoppers walk from street edges to a shop, queue, pay, and leave on foot.
import {PRICE} from './config.js';
import {serviceSeconds} from './staff.js';
import {purchase,missedSale} from './economy.js';
export function spawnCustomer(s,rng){const shops=s.plots.filter(p=>p.type>=0);if(!shops.length)return;const p=shops[Math.floor(rng()*shops.length)],left=rng()<.5;const c={x:left?-18:965,y:p.y+106,target:p.id,phase:'walk',wait:0,service:0,color:['#d36b56','#3f7791','#d6a235','#65528d','#427958'][Math.floor(rng()*5)],skin:['#efbf91','#bf835c','#79533c'][Math.floor(rng()*3)],stride:rng()*6,bag:rng()<.12?['#e7b941','#db7159','#72a58a','#6a82b0'][Math.floor(rng()*4)]:null,exit:left?980:-30};s.customers.push(c);}
export function tickCustomers(s,dt,rng){const shops=s.plots.filter(p=>p.type>=0).length;s.spawnTimer-=dt;const interval=Math.max(.075,1.65/(1+shops*.16)/PRICE[s.price].volume);if(s.spawnTimer<=0){spawnCustomer(s,rng);s.spawnTimer+=interval;}
for(const c of s.customers){const p=s.plots[c.target];c.stride+=dt*9;
if(c.phase==='walk'){const targetX=p.x+104;if(Math.abs(c.x-targetX)<5){if(p.queue.length>=3+p.level+s.staff){missedSale(s,p);c.phase='exit';}else{p.queue.push(c);c.phase='queue';}}else c.x+=Math.sign(targetX-c.x)*dt*95;}
else if(c.phase==='queue'){c.wait+=dt;const n=p.queue.indexOf(c);c.x+=(p.x+105+n*14-c.x)*Math.min(1,dt*10);c.y+=(p.y+94+n*2-c.y)*Math.min(1,dt*10);if(n===0){c.service+=dt;if(c.service>=serviceSeconds(s,p)){purchase(s,p);p.queue.shift();c.phase='exit';c.y=p.y+107;}}else if(c.wait>8){p.queue=p.queue.filter(q=>q!==c);missedSale(s,p);c.phase='exit';}}
else {const distance=c.exit-c.x;if(Math.abs(distance)<=dt*110){c.done=true;}else c.x+=Math.sign(distance)*dt*110;}}
s.customers=s.customers.filter(c=>!c.done&&c.x>-40&&c.x<1000);}
export function stageCrowd(s,rng,count){for(let i=0;i<count;i++){spawnCustomer(s,rng);const c=s.customers.at(-1);if(c){c.x=18+rng()*920;c.y=s.plots[c.target].y+98+rng()*13;}}}
