import {ISO} from './theme.js';
export function project(u,v,z=0){return {x:ISO.originX+u*ISO.halfWidth-v*ISO.sideShift,y:ISO.originY+v*ISO.halfHeight-z};}
export function plotTile(p){const v=Math.floor(p.id/6)*2.55;return {u:p.id%6+v*ISO.sideShift/ISO.halfWidth,v};}
// Adapt each unchanged simulation lane to its target's horizontal sidewalk.
export function customerTile(a,plots){
  const p=plots[a.target],tile=plotTile(p);
  if(a.phase==='queue')return {u:tile.u+.43+Math.max(0,Math.min(3,(a.x-p.x-105)/14))*.075,v:tile.v+.88};
  const v=tile.v+.96+Math.max(-.1,Math.min(.1,(a.y-p.y-106)/240));
  return {u:(a.x+18)/1018*6.7,v};
}
export function depth(a,b){return a.v-b.v||a.u-b.u;}
export function screenPoint(p,cover){const scale=cover?1:ISO.playScale;return {x:cover?p.x:24+p.x*scale,y:145+(p.y-145)*scale};}
// Popup y is animated by the economy. Only its original anchor is projected:
// the rise stays vertical on screen, never along an isometric ground axis.
export function popupAnchor(pop,plots){
  const col=Math.max(0,Math.min(3,Math.round((pop.x-147)/233)));
  const row=Math.max(0,Math.min(2,Math.round((pop.y+19*(1.8-pop.life)-221)/121)));
  const p=plots[row*4+col],{u,v}=plotTile(p),point=project(u+.48,v+.52,buildingHeight(p)+38);
  return {...point,y:point.y-19*(1.8-pop.life)};
}
export function buildingHeight(p){return ((p.type===4?65:p.type===0?44:54)+p.level*5)*1.6;}
