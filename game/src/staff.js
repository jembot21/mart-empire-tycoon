// Every shop has an owner-cashier; hired floaters speed service across the street.
export const HIRE_COST=180,WAGE=45;
export const CASHIER_NAMES=['MIA','RUDI','SARI','TOM','MAYA','JONI','DEWI','ARI','LINA','BEN','NOAH','ANA'];
export function cashierName(plotId){return CASHIER_NAMES[plotId%CASHIER_NAMES.length];}
export function staffCount(s){return s.staff;}
export function wages(s){return s.staff*WAGE;}
export function serviceSeconds(s,p){return Math.max(.3,(2.5+p.level*.35)/(1+s.staff*.3));}
export function hire(s){if(s.money<HIRE_COST){s.notice='Hiring needs $180. Wages are $45 per day.';return;}s.money-=HIRE_COST;s.staff++;s.notice='Cashier hired. Shorter queues across every shop.';}
