// All balance constants, shared dimensions and the five retail identities.
export const WIDTH = 1280, HEIGHT = 720, DAY_SECONDS = 40;
export const TYPES = [
  {name:'Kiosk', sign:'DAILY GOODS', cost:120, ticket:12, income:180, shades:['#e9b941','#f0cb61','#f8dc87'], color:'#e9b941', dark:'#a66c28', roof:'#304e45'},
  {name:'Bakery', sign:'BREAD & BUTTER', cost:300, ticket:24, income:420, shades:['#e58d70','#eea282','#f4b99a'], color:'#e58d70', dark:'#aa4c42', roof:'#ac4c41'},
  {name:'Cafe', sign:'COFFEE CLUB', cost:650, ticket:40, income:760, shades:['#65aaa0','#7db8a8','#96cbb3'], color:'#65aaa0', dark:'#2f6e66', roof:'#2c615d'},
  {name:'Mart', sign:'MART MARKET', cost:1400, ticket:70, income:1400, shades:['#7298bc','#8bafd0','#a3c2de'], color:'#7298bc', dark:'#3d6486', roof:'#354c67'},
  {name:'Mega Store', sign:'MEGA / DEPT.', cost:3200, ticket:120, income:2600, shades:['#9c89c1','#b09bce','#c3addb'], color:'#9c89c1', dark:'#675081', roof:'#5b446c'},
];
export const PRICE = [{name:'LOW', volume:1.4, margin:0.8},{name:'NORMAL', volume:1, margin:1},{name:'HIGH', volume:0.7, margin:1.5}];
export const LEVEL_MULT = [0,1,2.2,4.8];
export const C = {ink:'#173b34', muted:'#64766a', cream:'#f6f1de', paper:'#fffbea', mint:'#d5ead2', green:'#1f7559', gold:'#efc54d', line:'#d6d9bd', red:'#aa4f3e'};
export const dollars = n => '$'+Math.round(n).toLocaleString('en-US');
export function randomSeed(seed) { let a=seed|0; return ()=>{ a=(a+0x6d2b79f5)|0; let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296; }; }
