// Plot ownership, build transactions and the three physical upgrade levels.
import {TYPES,LEVEL_MULT,PRICE} from './config.js';
export function createPlots(){return Array.from({length:12},(_,i)=>({id:i,x:27+(i%4)*233,y:186+Math.floor(i/4)*121,type:-1,level:0,queue:[],served:0}));}
export function upgradeCost(plot){return Math.round(TYPES[plot.type].cost*(plot.level===1?0.85:1.6));}
export function plotRate(s,p){return p.type<0?0:TYPES[p.type].income*LEVEL_MULT[p.level]*(p.type===s.demand?2:1)*(1+s.stars*.1)*PRICE[s.price].margin*PRICE[s.price].volume;}
export function build(s,type){const p=s.plots[s.selected];if(!p||p.type!==-1)return false;const t=TYPES[type];if(s.money<t.cost){s.notice='Need '+(t.cost-Math.floor(s.money))+' more coins. Try a Kiosk!';return false;}s.money-=t.cost;p.type=type;p.level=1;s.menu=false;s.notice=t.name+' is open! Customers are on their way.';return true;}
export function upgrade(s){const p=s.plots[s.selected];if(!p||p.type<0||p.level>=3)return false;const cost=upgradeCost(p);if(s.money<cost){s.notice='Save '+(cost-Math.floor(s.money))+' more coins to upgrade.';return false;}s.money-=cost;p.level++;s.notice=TYPES[p.type].name+' upgraded to Lv'+p.level+' — more income, bigger queues!';return true;}
