// Deterministic editorial snapshots of the same state and renderer used in play.
import {randomSeed} from './config.js';
import {stageCrowd} from './customers.js';
import {saleValue} from './economy.js';
export function stageShot(s,name){const rng=randomSeed(s.seed);s.screen=name==='title'?'title':name==='profit'?'profit':'play';if(name==='title')return;s.cover=name==='cover';s.day=name==='play'?12:47;s.money=name==='play'?2860:1284560;s.displayMoney=s.money;s.total=name==='play'?18640:2847300;s.stars=name==='play'?0:8;s.staff=name==='play'?2:6;s.time=26.8;if(name==='cover')s.stagedRate=96400;else if(name==='profit')s.stagedRate=435;s.demand=1;s.best=name==='play'?2160:78320;s.menu=name==='play';s.selected=name==='play'?1:7;
const mix=[0,1,2,4,3,2,1,3,4,0,3,4];s.plots.forEach((p,i)=>{if(name==='play'&&i>=7)return;p.type=mix[i];p.level=name==='play'?1+i%2:([2,3,3,3,3,2,3,2,3,3,3,3][i]);});if(name==='play'){const p=s.plots[s.selected];p.soldToday=4;p.earnedToday=saleValue(s,p)*p.soldToday;s.revenues[p.type]=p.earnedToday;}
s.cashierLabels=name==='cover'?[1,4,6,8]:name==='play'?[1]:[];
if(name==='cover'){const earned=[132000,185000,205000,280000,412600,205000,230000,310000,280000,145000,235000,227700];s.plots.forEach((p,i)=>p.earned=earned[i]);
// Whole completed purchases at the real level/price/prestige/event values.
// Keep the cover's existing $96,400 HUD, now reconciled to its shop receipts.
const sold=[28,46,60,6,6,26,46,1,6,50,7,6];s.revenues.fill(0);s.coverEventBonus=0;
s.plots.forEach((p,i)=>{p.soldToday=sold[i];p.earnedToday=saleValue(s,p)*p.soldToday;s.revenues[p.type]+=p.earnedToday;if(p.type===s.demand)s.coverEventBonus+=(saleValue(s,p)-saleValue({...s,demand:-1},p))*p.soldToday;});
s.stagedRate=s.revenues.reduce((a,b)=>a+b,0);}
stageCrowd(s,rng,name==='play'?30:name==='cover'?90:60);
const queues=name==='cover'?[[1,5],[6,5],[2,5],[7,3],[11,4]]:name==='play'?[[1,3]]:[];
const queueCustomers=[];
for(const [id,count] of queues){const p=s.plots[id];p.queue=[];for(let n=0;n<count;n++){const c=s.customers.pop();if(!c)break;c.target=id;c.phase='queue';c.x=p.x+105+n*14;c.y=p.y+117;c.wait=0;c.service=0;p.queue.push(c);queueCustomers.push(c);}}
s.customers.push(...queueCustomers);
for(const c of s.customers){if(c.phase==='queue')continue;const p=s.plots[c.target],queuePlot=queues.map(([id])=>s.plots[id]).find(q=>Math.floor(q.id/4)===Math.floor(p.id/4)&&c.x>=q.x+67&&c.x<=q.x+176);if(queuePlot)c.x=c.x<queuePlot.x+120?queuePlot.x+50:queuePlot.x+186;if((s.cover||s.cashierLabels.includes(p.id))&&c.x<=p.x+79&&c.y<p.y+105)c.y=p.y+105;}
s.notice=name==='play'?'AMBER OVEN SELECTED — inspect the live shop details below.':'A little street. A very big ambition.';
if(name!=='play')s.popups=[{x:145,y:213,value:194,life:1.4},{x:397,y:327,value:415,life:1.5},{x:641,y:206,value:346,life:1.2},{x:854,y:449,value:1037,life:1.5},{x:170,y:452,value:576,life:1.3}];
if(name==='profit'){s.staff=18;s.plots.forEach((p,i)=>{p.type=i<4?[0,2,3,4][i]:-1;p.level=i<4?2:0;});s.stagedLossDossier={day:47,revenue:435,revenues:[0,0,158,277,0],wages:810,rent:32,upkeep:32,costs:874,missedSales:475,missedCount:1,staff:18,stores:4,levels:8,net:-439,lostType:4,lost:1,loss:475,stars:8,newStars:1};s.ledger={day:47,revenue:96400,revenues:[6400,24800,15600,22400,27200],wages:270,rent:9600,upkeep:8210,net:78320,lostType:2,lost:3,loss:86,stars:8,newStars:1};}}
