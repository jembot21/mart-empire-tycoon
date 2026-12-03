// Deterministic editorial snapshots of the same state and renderer used in play.
import {randomSeed} from './config.js';
import {stageCrowd} from './customers.js';
export function stageShot(s,name){const rng=randomSeed(s.seed);s.screen=name==='title'?'title':name==='profit'?'profit':'play';if(name==='title')return;s.cover=name==='cover';s.day=name==='play'?12:47;s.money=name==='play'?2860:1284560;s.displayMoney=s.money;s.total=name==='play'?18640:2847300;s.stars=name==='play'?0:8;s.staff=name==='play'?2:6;s.time=26.8;if(name!=='play')s.stagedRate=96400;s.demand=1;s.best=name==='play'?2160:78320;s.menu=name==='play';s.selected=7;
const mix=[0,1,2,4,3,2,1,3,4,0,3,4];s.plots.forEach((p,i)=>{if(name==='play'&&i>=7)return;p.type=mix[i];p.level=name==='play'?1+i%2:([2,3,3,3,3,2,3,2,3,3,3,3][i]);});stageCrowd(s,rng,name==='play'?30:60);s.notice=name==='play'?'PLOT 08 SELECTED — choose a business below.':'A little street. A very big ambition.';
if(name!=='play')s.popups=[{x:145,y:213,value:194,life:1.4},{x:397,y:327,value:415,life:1.5},{x:641,y:206,value:346,life:1.2},{x:854,y:449,value:1037,life:1.5},{x:170,y:452,value:576,life:1.3}];
if(name==='profit')s.ledger={day:47,revenue:96400,revenues:[6400,24800,15600,22400,27200],wages:270,rent:9600,upkeep:8210,net:78320,lostType:2,lost:3,loss:86,stars:8,newStars:1};}
