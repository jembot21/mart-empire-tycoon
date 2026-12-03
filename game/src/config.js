// All balance constants, shared dimensions and the five retail identities.
export const WIDTH = 1280, HEIGHT = 720, DAY_SECONDS = 40;
export const TYPES = [
  {name:'Penny Post', type:'Kiosk', sign:'PENNY POST', cost:120, ticket:12, income:180, shades:['#dca942','#ecc267','#f3d283'], color:'#e9b941', dark:'#926327', roof:'#3f615a'},
  {name:'Amber Oven', type:'Bakery', sign:'AMBER OVEN', cost:300, ticket:24, income:420, shades:['#de896a','#eaa386','#efb796'], color:'#e58d70', dark:'#934b3e', roof:'#a14e43'},
  {name:'Night Owl', type:'Cafe', sign:'NIGHT OWL', cost:650, ticket:40, income:760, shades:['#639a95','#7eaea3','#97c0ac'], color:'#65aaa0', dark:'#2b5b57', roof:'#254945'},
  {name:'Clover Co.', type:'Mart', sign:'CLOVER CO.', cost:1400, ticket:70, income:1400, shades:['#7695ae','#91abc0','#abc1cf'], color:'#7298bc', dark:'#3c6172', roof:'#3b5666'},
  {name:'Grand Arcade', type:'Mega Store', sign:'GRAND ARCADE', cost:3200, ticket:120, income:2600, shades:['#9d89b4','#b19cc5','#c5aed3'], color:'#9c89c1', dark:'#644d72', roof:'#4f3d5e'},
];
export const PRICE = [{name:'LOW', volume:1.4, margin:0.8},{name:'NORMAL', volume:1, margin:1},{name:'HIGH', volume:0.7, margin:1.5}];
export const LEVEL_MULT = [0,1,2.2,4.8];
export const C = {ink:'#173b34', muted:'#626b5c', cream:'#f3e8cf', paper:'#fff4dd', mint:'#d5ead2', green:'#1f7559', gold:'#efc54d', line:'#d6ccb2', red:'#aa4f3e'};
export const dollars = n => '$'+Math.round(n).toLocaleString('en-US');
export function randomSeed(seed) { let a=seed|0; return ()=>{ a=(a+0x6d2b79f5)|0; let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296; }; }
