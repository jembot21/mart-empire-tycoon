// Bootstrap, fixed-step simulation and the deterministic two-paint capture contract.
import {randomSeed} from './config.js';
import {createEconomy,tickEconomy} from './economy.js';
import {tickCustomers} from './customers.js';
import {createRenderer} from './render.js';
import {stageShot} from './shots.js';
import {createInput} from './input.js';
const params=new URLSearchParams(location.search),seed=Number.parseInt(params.get('seed')||'1',10)||1;
const state=createEconomy(seed),rng=randomSeed(seed),canvas=document.getElementById('game'),draw=createRenderer(canvas);
const status=document.getElementById('status');createInput(canvas,state,message=>status.textContent=message);
Object.defineProperty(window,'__mart',{get:()=>({screen:state.screen,money:state.money,displayMoney:state.displayMoney,day:state.day,time:state.time,speed:state.speed,paused:state.paused,total:state.total,staff:state.staff,price:state.price,stars:state.stars,demand:state.demand,menu:state.menu,selected:state.selected,plots:state.plots.map(p=>({type:p.type,level:p.level,queue:p.queue.length})),customers:state.customers.length,popups:state.popups.length,ledger:state.stagedLossDossier||state.ledger})});
if(params.has('shot')){stageShot(state,params.get('shot'));let paints=0;function paint(){draw(state);if(++paints<2)requestAnimationFrame(paint);else window.__shotReady=true;}requestAnimationFrame(paint);}else{let last=performance.now(),acc=0;function frame(now){const dt=Math.min(.2,(now-last)/1000);last=now;if(state.screen==='play'&&!state.paused){acc+=dt*state.speed;while(acc>=1/60&&state.screen==='play'){tickCustomers(state,1/60,rng);tickEconomy(state,1/60);acc-=1/60;}}else acc=0;draw(state);requestAnimationFrame(frame);}requestAnimationFrame(frame);}
