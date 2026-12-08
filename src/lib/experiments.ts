export function pricingScenario(fill: number) {
 const safeFill=Math.max(0,Math.min(100,Number.isFinite(fill)?fill:0));
 const revenue=1_000_000*safeFill/100*2.4/1000;
 return {revenue,change:Math.round((revenue/1500-1)*1000)/10};
}
export function checkCampaign(endDate:string){return {matches:endDate==='2026-06-30',expected:'2026-06-30',actual:endDate};}
