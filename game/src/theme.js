// Presentation only. The simulation keeps its original coordinates and constants.
export const LOOK = Object.freeze({
  skyTop:'#776579', skyHorizon:'#e6ac83', sunlight:'#ffe0a0',
  paving:'#c5b89b', road:'#7c8b80', curb:'#e4d3ac', lawn:'#84966f',
  shadow:'#423e4a30', lamp:'#ffda83',
});
export const COVER = Object.freeze({
  street:{x:0,y:145,w:1280,h:469},
  scaleX:1.1, scaleY:469/411,
  rail:{x:1090,y:158,w:174,h:256},
  ledger:{x:24,y:614,w:1232,h:17},
  cards:{y:634,h:43},
});
// Visible street area, conservatively subtracting the entire opaque rail rectangle.
export const COVER_STREET_SHARE = (COVER.street.w*COVER.street.h-COVER.rail.w*COVER.rail.h)/(1280*720);
