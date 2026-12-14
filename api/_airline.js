'use strict';
/* Changi Air — DEMO airline. Not affiliated with Changi Airport / Singapore Airlines.
   Demo payment only; simulated statuses; demo exchange rates; QR-like codes are not scannable. */
const crypto = require('crypto');

const AIRPORTS = {
  SIN:{code:'SIN',city:'Singapore',name:'Singapore Changi (demo hub)',country:'Singapore',lat:1.3644,lng:103.9915,terminal:'T3'},
  LHR:{code:'LHR',city:'London',name:'London Heathrow',country:'United Kingdom',lat:51.47,lng:-0.4543,terminal:'T2'},
  RGN:{code:'RGN',city:'Yangon',name:'Yangon International',country:'Myanmar',lat:16.9073,lng:96.1332,terminal:'T1'},
  BKK:{code:'BKK',city:'Bangkok',name:'Suvarnabhumi',country:'Thailand',lat:13.69,lng:100.7501,terminal:'Main'},
  KUL:{code:'KUL',city:'Kuala Lumpur',name:'Kuala Lumpur Intl',country:'Malaysia',lat:2.7456,lng:101.7099,terminal:'KLIA'},
  HKG:{code:'HKG',city:'Hong Kong',name:'Hong Kong Intl',country:'Hong Kong',lat:22.308,lng:113.9185,terminal:'T1'},
  NRT:{code:'NRT',city:'Tokyo',name:'Narita Intl',country:'Japan',lat:35.772,lng:140.3929,terminal:'T1'},
  SYD:{code:'SYD',city:'Sydney',name:'Kingsford Smith',country:'Australia',lat:-33.9399,lng:151.1753,terminal:'T1'},
  DXB:{code:'DXB',city:'Dubai',name:'Dubai Intl',country:'UAE',lat:25.2532,lng:55.3657,terminal:'T3'}
};
/* distance km, duration min, base econ SGD from SIN */
const ROUTE_DATA = {
  LHR:{km:10884,dur:805,econ:720}, RGN:{km:1925,dur:175,econ:210}, BKK:{km:1417,dur:135,econ:160},
  KUL:{km:315,dur:65,econ:85}, HKG:{km:2557,dur:245,econ:280}, NRT:{km:5312,dur:420,econ:520},
  SYD:{km:6300,dur:470,econ:560}, DXB:{km:5835,dur:440,econ:540}
};
const AIRCRAFT = ['Airbus A350-900','Boeing 787-10','Airbus A380-800','Boeing 777-300ER'];
const PROMOS = {
  CHANGI10:{code:'CHANGI10',type:'percent',value:10,desc:'10% off fare (demo)'},
  MILES2X:{code:'MILES2X',type:'miles',value:2,desc:'Double loyalty miles (demo)'},
  JEWEL15:{code:'JEWEL15',type:'percent',value:15,desc:'15% off fare (demo)'}
};
/* Demo rates: 1 SGD = rate units. Labelled demo everywhere in UI. */
const RATES = {SGD:1,USD:0.74,EUR:0.68,GBP:0.58,MMK:1550,JPY:115,AUD:1.13};
const MEALS = ['standard','vegetarian','vegan','halal','kosher','child','premium'];
const EXTRAS = {extraBag:35,lounge:45,premiumMeal:12};
const GUIDE = [
  {id:'t1',name:'Terminal 1',desc:'General info (demo guide): gardens, cinema, pool, transit hotel. Check official sources before travel.',items:['Cactus Garden','Cinema','Swimming pool (paid)','Transit hotel']},
  {id:'t2',name:'Terminal 2',desc:'General info (demo guide): sunflower garden, entertainment deck, orchid garden.',items:['Sunflower Garden','Entertainment Deck','Orchid Garden','Family zone']},
  {id:'t3',name:'Terminal 3',desc:'General info (demo guide): butterfly garden, slide, movie theatre. Changi Air demo hub.',items:['Butterfly Garden','The Slide','Movie Theatre','Changi Air demo desks']},
  {id:'t4',name:'Terminal 4',desc:'General info (demo guide): automated check-in, heritage zone, petalcloud.',items:['Automated check-in','Heritage Zone','Petalcloud']},
  {id:'jewel',name:'Jewel',desc:'General info (demo guide): Rain Vortex waterfall, Canopy Park, shops and dining landside.',items:['Rain Vortex','Canopy Park','Shops & dining','Early check-in lounge']},
  {id:'lounges',name:'Lounges',desc:'General info (demo guide): pay-per-use and airline lounges in each terminal; access rules vary.',items:['Pay-per-use lounges','Business lounges','Shower facilities','Quiet rest areas']},
  {id:'transfer',name:'Transfer tips',desc:'General info only: allow generous connection time, check visa/transit rules, keep documents handy, follow airport signage.',items:['Minimum connection: check your ticket','Skytrain between T1-T3','Free transit tour may be offered by airport (check eligibility)','Keep boarding pass + passport ready']}
];


/* ===== Extras catalogues (all DEMO) ===== */
const HOTELS=[{id:'jewel-suite',name:'Jewel View Suite (demo)',area:'Changi / Jewel',stars:5,pricePerNight:220,desc:'Demo bundle hotel near the airport.'},
{id:'city-boutique',name:'City Boutique Hotel (demo)',area:'City centre',stars:4,pricePerNight:140,desc:'Demo bundle hotel in town.'},
{id:'budget-stay',name:'Budget Stay (demo)',area:'Near MRT',stars:3,pricePerNight:75,desc:'Demo value bundle hotel.'}];
const CARS=[{id:'compact',name:'Compact car (demo)',pricePerDay:55,desc:'Demo rental, unlimited km.'},
{id:'suv',name:'Family SUV (demo)',pricePerDay:95,desc:'Demo rental, 7 seats.'},
{id:'premium-car',name:'Premium car (demo)',pricePerDay:160,desc:'Demo rental, premium class.'}];
const INSURANCE=[{id:'basic',name:'Basic travel insurance (demo)',price:18,desc:'Demo cover: trip delay + baggage.'},
{id:'plus',name:'Plus travel insurance (demo)',price:35,desc:'Demo cover: medical + cancellation.'},
{id:'premium-ins',name:'Premium travel insurance (demo)',price:59,desc:'Demo cover: comprehensive.'}];
const TRANSFERS=[{id:'shared-shuttle',name:'Shared airport shuttle (demo)',price:15,desc:'Per person, demo.'},
{id:'private-sedan',name:'Private sedan transfer (demo)',price:45,desc:'Per car, demo.'},
{id:'private-van',name:'Private van transfer (demo)',price:70,desc:'Per van up to 8, demo.'}];
const STOPOVERS=[{id:'singapore-1d',name:'Singapore stopover 1 day (demo)',price:99,desc:'Demo: Jewel + city tour + hotel night.'},
{id:'singapore-2d',name:'Singapore stopover 2 days (demo)',price:179,desc:'Demo: tours, attractions pass, hotel.'},
{id:'singapore-3d',name:'Singapore stopover 3 days (demo)',price:259,desc:'Demo: full stopover package.'}];
const ENTERTAINMENT=[
{id:'e1',title:'Jewel Skies (demo film)',type:'movie',genre:'Drama',durationMin:118,rating:'PG',desc:'Demo catalogue title.'},
{id:'e2',title:'Merlion Heist (demo film)',type:'movie',genre:'Action',durationMin:104,rating:'PG13',desc:'Demo catalogue title.'},
{id:'e3',title:'Little Pilots (demo film)',type:'movie',genre:'Family',durationMin:92,rating:'G',desc:'Demo catalogue title.'},
{id:'e4',title:'Orchid City (demo series)',type:'tv',genre:'Drama',durationMin:45,rating:'PG',desc:'Demo series, 8 episodes.'},
{id:'e5',title:'Street Food Heroes (demo series)',type:'tv',genre:'Food',durationMin:30,rating:'G',desc:'Demo series.'},
{id:'e6',title:'Sky Beats Playlist (demo)',type:'music',genre:'Pop',durationMin:60,rating:'G',desc:'Demo audio playlist.'},
{id:'e7',title:'Classical Clouds (demo)',type:'music',genre:'Classical',durationMin:75,rating:'G',desc:'Demo audio playlist.'},
{id:'e8',title:'Cloud Racer (demo game)',type:'game',genre:'Racing',durationMin:0,rating:'G',desc:'Demo seatback game.'},
{id:'e9',title:'Puzzle Islands (demo game)',type:'game',genre:'Puzzle',durationMin:0,rating:'G',desc:'Demo seatback game.'},
{id:'e10',title:'Kids Colouring Sky (demo)',type:'game',genre:'Kids',durationMin:0,rating:'G',desc:'Demo kids activity.'}];
const NATIONALITIES=['Myanmar','Singapore','United Kingdom','Thailand','Malaysia','Hong Kong','Japan','Australia','UAE','United States','India','China'];
/* Demo visa rules only — always check official sources. key: nationality|destCode */
const VISA_RULES={
'Myanmar|SIN':{status:'visa-free',days:30,note:'Demo rule: visa-free short stay.'},
'Myanmar|LHR':{status:'visa-required',days:0,note:'Demo rule: visitor visa required in advance.'},
'Myanmar|BKK':{status:'visa-free',days:14,note:'Demo rule: visa-free short stay.'},
'Myanmar|KUL':{status:'evisa',days:30,note:'Demo rule: eVisa before travel.'},
'Myanmar|HKG':{status:'visa-required',days:0,note:'Demo rule: visa required.'},
'Myanmar|NRT':{status:'visa-required',days:0,note:'Demo rule: visa required.'},
'Myanmar|SYD':{status:'eta',days:90,note:'Demo rule: ETA/visitor visa required.'},
'Myanmar|DXB':{status:'evisa',days:30,note:'Demo rule: pre-arranged visa.'},
'Myanmar|RGN':{status:'citizen',days:0,note:'Home country (demo).'},
'Singapore|LHR':{status:'visa-free',days:180,note:'Demo rule: visa-free visitor.'},
'Singapore|RGN':{status:'visa-free',days:30,note:'Demo rule: visa-free short stay.'},
'United Kingdom|SIN':{status:'visa-free',days:90,note:'Demo rule: visa-free short stay.'},
'United Kingdom|RGN':{status:'evisa',days:28,note:'Demo rule: eVisa before travel.'}};
const ADDON_PRICES={fastTrack:25,pet:120,unaccompaniedMinor:80,carbonOffsetPerKg:0.02};
function visaInfo(nationality,dest){
  const d=AIRPORTS[dest];if(!d)throw err('Unknown destination code',400);
  const nat=String(nationality||'').trim();if(!nat)throw err('nationality required',400);
  const rule=VISA_RULES[nat+'|'+dest]||{status:'check-official',days:0,note:'Demo checker has no rule for this pair — check official embassy/immigration sources before travel.'};
  return {nationality:nat,destination:dest,country:d.country,...rule,demo:true,
    disclaimer:'DEMO visa checker only — not immigration advice. Always verify with official sources.'};
}
function entertainmentList(type,q){
  let list=ENTERTAINMENT.slice();
  if(type)list=list.filter(x=>x.type===type);
  if(q){const s=String(q).toLowerCase();list=list.filter(x=>(x.title+' '+x.genre).toLowerCase().includes(s));}
  return {items:list,count:list.length,demo:true,note:'Demo in-flight entertainment catalogue.'};
}
function carbonForLegs(legs,cls,pax){
  const km=(legs||[]).reduce((s,l)=>s+Number(l.distanceKm||l.distance_km||0),0);
  const perPax=Math.round(km*(cls==='business'?0.21:0.115));
  return {distanceKm:km,kgPerPassenger:perPax,totalKg:perPax*Math.max(1,pax||1),
    offsetSGD:Math.round(perPax*Math.max(1,pax||1)*ADDON_PRICES.carbonOffsetPerKg),demo:true,
    note:'Demo estimate only (distance-based factor).'};
}
function flightPosition(flight,dateStr,now){
  now=now||new Date();const st=simulatedStatus(flight,dateStr,now);
  const dep=new Date(dateStr+'T'+flight.dep_time+':00Z');const dur=(Number(flight.duration_min)+35)*60000;
  let progress=(now-dep)/dur;progress=Math.max(0,Math.min(1,progress));
  const a=AIRPORTS[flight.origin],b=AIRPORTS[flight.dest];
  const lat=a.lat+(b.lat-a.lat)*progress+Math.sin(progress*Math.PI)*2;
  let dlng=b.lng-a.lng;if(dlng>180)dlng-=360;if(dlng<-180)dlng+=360;
  let lng=a.lng+dlng*progress;if(lng>180)lng-=360;if(lng<-180)lng+=360;
  const airborne=progress>0&&progress<1;
  return {...st,originLat:a.lat,originLng:a.lng,destLat:b.lat,destLng:b.lng,lat:Math.round(lat*10000)/10000,
    lng:Math.round(lng*10000)/10000,progressPct:Math.round(progress*100),
    altitudeFt:airborne?35000+Math.round(Math.sin(progress*Math.PI)*4000):0,
    speedKmh:airborne?850+Math.round(Math.sin(progress*Math.PI)*60):0,simulated:true,demo:true};
}
const WEATHER_CODES={0:'Clear sky',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Fog',51:'Light drizzle',53:'Drizzle',55:'Drizzle',61:'Light rain',63:'Rain',65:'Heavy rain',71:'Snow',80:'Rain showers',81:'Rain showers',82:'Violent showers',95:'Thunderstorm'};
async function weatherFor(dest){
  const a=AIRPORTS[dest];if(!a)throw err('Unknown destination code',400);
  const demoWeather=()=>{const h=hashStr(dest+new Date().toISOString().slice(0,10));
    return {dest,city:a.city,tempC:18+h%14,condition:['Sunny intervals','Partly cloudy','Light showers','Clear'][h%4],
      humidity:55+h%35,windKmh:8+h%20,source:'demo-fallback',demo:true};};
  try{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),6000);
    const url='https://api.open-meteo.com/v1/forecast?latitude='+a.lat+'&longitude='+a.lng+
      '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&timezone=auto';
    const res=await fetch(url,{signal:ctrl.signal});clearTimeout(timer);
    if(!res.ok)throw new Error('weather upstream '+res.status);
    const d=await res.json();const c=d.current||{};
    return {dest,city:a.city,tempC:c.temperature_2m,condition:WEATHER_CODES[c.weather_code]||'—',
      humidity:c.relative_humidity_2m,windKmh:c.wind_speed_10m,
      daily:(d.daily&&d.daily.time||[]).map((t,i)=>({date:t,highC:d.daily.temperature_2m_max[i],
        lowC:d.daily.temperature_2m_min[i],rainChancePct:d.daily.precipitation_probability_max[i]})),
      source:'open-meteo',demo:false,note:'Live weather via Open-Meteo free API.'};
  }catch(e){return demoWeather();}
}
function giftCardCode(){const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';const b=crypto.randomBytes(12);
  let s='';for(let i=0;i<12;i++){if(i&&i%4===0)s+='-';s+=chars[b[i]%chars.length];}return 'CA-GIFT-'+s;}

function hashStr(s){let h=2166136261;const str=String(s);for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function pad(n){return String(n).padStart(2,'0');}
function addMinutesToTime(t,mins){const[a,b]=t.split(':').map(Number);let total=(a*60+b+mins)%(24*60);if(total<0)total+=24*60;return pad(Math.floor(total/60))+':'+pad(total%60);}
function dayOffset(t,mins){const[a,b]=t.split(':').map(Number);return Math.floor((a*60+b+mins)/(24*60));}

function seedFlights(){
  const out=[];let n=100;
  for(const dest of Object.keys(ROUTE_DATA)){
    const r=ROUTE_DATA[dest];
    for(let k=0;k<2;k++){
      const depHour=[8,19][k]+(hashStr(dest+k)%3);
      const dep=pad(depHour%24)+':'+pad((hashStr(dest+'m'+k)%4)*15);
      out.push({flight_no:'CA'+(n++),origin:'SIN',dest,dep_time:dep,arr_time:addMinutesToTime(dep,r.dur+35),
        duration_min:r.dur,aircraft:AIRCRAFT[hashStr(dest+k)%AIRCRAFT.length],
        base_econ:r.econ+k*40,base_biz:Math.round((r.econ*2.9+k*120)/10)*10,
        terminal:['T1','T2','T3','T4'][hashStr(dest+k)%4],gate:'A'+(1+hashStr(dest+'g'+k)%28),distance_km:r.km,active:true});
      const rdep=pad(([10,22][k]+hashStr(dest+'r'+k)%3)%24)+':'+pad((hashStr(dest+'rm'+k)%4)*15);
      out.push({flight_no:'CA'+(n++),origin:dest,dest:'SIN',dep_time:rdep,arr_time:addMinutesToTime(rdep,r.dur+35),
        duration_min:r.dur,aircraft:AIRCRAFT[hashStr(dest+'r'+k)%AIRCRAFT.length],
        base_econ:r.econ+15+k*40,base_biz:Math.round((r.econ*2.9+60+k*120)/10)*10,
        terminal:AIRPORTS[dest].terminal,gate:'B'+(1+hashStr(dest+'rg'+k)%24),distance_km:r.km,active:true});
    }
  }
  return out;
}
const SEED = seedFlights();

function validDate(s){return typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+'T00:00:00Z'));}
function priceFor(flight,date,cls){
  const base = cls==='business'?Number(flight.base_biz):Number(flight.base_econ);
  let factor = 0.85 + (hashStr(flight.flight_no+'|'+date+'|'+cls)%61)/100; // 0.85–1.45 deterministic
  const d=new Date(date+'T00:00:00Z');const dow=d.getUTCDay();
  if(dow===0||dow===6)factor*=1.15;
  const daysAhead=Math.floor((d - new Date(new Date().toISOString().slice(0,10)+'T00:00:00Z'))/86400000);
  if(daysAhead>=0&&daysAhead<3)factor*=1.35;else if(daysAhead>=0&&daysAhead<7)factor*=1.18;
  else if(daysAhead>60)factor*=0.92;
  return Math.round(base*factor);
}
function capacity(cls){return cls==='business'?16:156;}
function takenCount(flightNo,date,cls){
  const cap=capacity(cls);const pct=0.25+(hashStr(flightNo+'|'+date+'|taken|'+cls)%50)/100; // 25–74%
  return Math.min(cap-1,Math.floor(cap*pct));
}
function enrichFlight(f,date,cls,bookedSeats){
  const booked=(bookedSeats||[]).filter(s=>s.flightNo===f.flight_no&&s.date===date).length;
  const cap=capacity(cls);
  return {flightNo:f.flight_no,origin:f.origin,dest:f.dest,originCity:(AIRPORTS[f.origin]||{}).city||f.origin,
    destCity:(AIRPORTS[f.dest]||{}).city||f.dest,date,depTime:f.dep_time,arrTime:f.arr_time,
    arrDayOffset:dayOffset(f.dep_time,Number(f.duration_min)+35),durationMin:Number(f.duration_min),
    aircraft:f.aircraft,terminal:f.terminal,gate:f.gate,distanceKm:Number(f.distance_km||0),
    class:cls,priceSGD:priceFor(f,date,cls),econPriceSGD:priceFor(f,date,'economy'),bizPriceSGD:priceFor(f,date,'business'),
    seatsAvailable:Math.max(0,cap-takenCount(f.flight_no,date,cls)-booked),demo:true};
}
function seatFee(seat,cls){
  if(!seat)return 0;const row=parseInt(seat,10);
  if(cls==='business')return 20;
  if(row===5||row===12)return 25; // extra legroom
  if(row>=6&&row<=8)return 10;    // front
  return 0;
}
function seatMap(flightNo,date,cls,bookedSeats){
  const booked=new Set((bookedSeats||[]).filter(s=>s.flightNo===flightNo&&s.date===date).map(s=>s.seat));
  const rows=[];
  const mk=(row,letters,cabin)=>letters.map(L=>{
    const seat=row+L;const taken=booked.has(seat)||(hashStr(flightNo+'|'+date+'|'+seat)%100)<38;
    return {seat,row,letter:L,cabin,taken,extraLegroom:(row===5||row===12),fee:seatFee(seat,cabin)};
  });
  if(cls==='business'){for(let r=1;r<=4;r++)rows.push({row:r,cabin:'business',seats:mk(r,['A','C','D','F'],'business')});}
  else{for(let r=5;r<=30;r++)rows.push({row:r,cabin:'economy',seats:mk(r,['A','B','C','D','E','F'],'economy')});}
  return {flightNo,date,class:cls,rows,demo:true};
}
function milesForLegs(legs,cls,promo){
  let miles=0;for(const l of legs)miles+=Number(l.distanceKm||l.distance_km||0);
  miles=Math.round(miles*(cls==='business'?1.5:1));
  if(promo==='MILES2X')miles*=2;
  return miles;
}
function tierFor(miles){return miles>=50000?'Gold':miles>=15000?'Silver':'Member';}
function computeQuote(input,flightsByNo){
  const legs=input.legs||[];const cls=input.class==='business'?'business':'economy';
  const paxCount=Math.max(1,Math.min(30,Number(input.passengerCount)||1));
  const enriched=legs.map(l=>{
    const f=flightsByNo[l.flightNo];if(!f)throw err('Unknown flight '+l.flightNo,400);
    if(!validDate(l.date))throw err('Invalid date for '+l.flightNo,400);
    return enrichFlight(f,l.date,cls);
  });
  const farePerPax=enriched.reduce((s,l)=>s+l.priceSGD,0);
  const fare=farePerPax*paxCount;
  const passengers=input.passengers||[];
  let seatFees=0;const seatDetail=[];
  passengers.forEach((p,i)=>{(p.seats||[]).forEach(s=>{const fee=seatFee(s.seat,cls);seatFees+=fee;seatDetail.push({passenger:i,flightNo:s.flightNo,date:s.date,seat:s.seat,fee});});});
  let extrasTotal=0;const extrasDetail=[];
  passengers.forEach((p,i)=>{
    if(p.extraBag){extrasTotal+=EXTRAS.extraBag;extrasDetail.push({passenger:i,item:'extraBag',amount:EXTRAS.extraBag});}
    if(p.lounge){extrasTotal+=EXTRAS.lounge;extrasDetail.push({passenger:i,item:'lounge',amount:EXTRAS.lounge});}
    if(p.meal==='premium'){extrasTotal+=EXTRAS.premiumMeal;extrasDetail.push({passenger:i,item:'premiumMeal',amount:EXTRAS.premiumMeal});}
  });
  /* Bundle / service add-ons (demo) */
  const addons=input.addons||{};const addonDetail=[];let addonsTotal=0;
  const addAddon=(item,label,amount)=>{amount=Math.round(amount);if(amount>0){addonsTotal+=amount;addonDetail.push({item,label,amount});}};
  const hotel=HOTELS.find(x=>x.id===addons.hotelId);
  if(hotel)addAddon('hotel',hotel.name+' × '+Math.max(1,Math.min(30,Number(addons.hotelNights)||1))+' night(s)',
    hotel.pricePerNight*Math.max(1,Math.min(30,Number(addons.hotelNights)||1)));
  const car=CARS.find(x=>x.id===addons.carId);
  if(car)addAddon('car',car.name+' × '+Math.max(1,Math.min(30,Number(addons.carDays)||1))+' day(s)',
    car.pricePerDay*Math.max(1,Math.min(30,Number(addons.carDays)||1)));
  const ins=INSURANCE.find(x=>x.id===addons.insuranceId);
  if(ins)addAddon('insurance',ins.name+' × '+paxCount,ins.price*paxCount);
  const tr=TRANSFERS.find(x=>x.id===addons.transferId);
  if(tr)addAddon('transfer',tr.name,tr.id==='shared-shuttle'?tr.price*paxCount:tr.price);
  const so=STOPOVERS.find(x=>x.id===addons.stopoverId);
  if(so)addAddon('stopover',so.name+' × '+paxCount,so.price*paxCount);
  if(addons.fastTrack)addAddon('fastTrack','Fast track / priority boarding × '+paxCount,ADDON_PRICES.fastTrack*paxCount);
  const petCount=Math.max(0,Math.min(4,Number(addons.petCount)||0));
  if(petCount)addAddon('pet','Pet travel × '+petCount,ADDON_PRICES.pet*petCount);
  const umCount=Math.max(0,Math.min(10,Number(addons.unaccompaniedMinorCount)||0));
  if(umCount)addAddon('unaccompaniedMinor','Unaccompanied minor service × '+umCount,ADDON_PRICES.unaccompaniedMinor*umCount);
  const carbon=carbonForLegs(enriched,cls,paxCount);
  if(addons.carbonOffset)addAddon('carbonOffset','Carbon offset ('+carbon.totalKg+' kg CO₂e demo)',carbon.offsetSGD);
  const groupDiscountPct=paxCount>=20?15:paxCount>=10?10:0;
  const groupDiscount=Math.round(fare*groupDiscountPct/100);
  const promo=PROMOS[String(input.promo||'').toUpperCase()]||null;
  const promoDiscount=promo&&promo.type==='percent'?Math.round(fare*promo.value/100):0;
  let milesUsed=Math.max(0,Math.floor(Number(input.milesUsed)||0));
  const maxMilesValue=Math.floor((fare-promoDiscount)*0.3); // cap 30% of fare, 100 miles = S$1
  if(milesUsed>maxMilesValue*100)milesUsed=maxMilesValue*100;
  if(input.availableMiles!=null&&milesUsed>Number(input.availableMiles))milesUsed=Math.floor(Number(input.availableMiles)/100)*100;
  const milesDiscount=Math.floor(milesUsed/100);
  const taxes=Math.round(fare*0.08);
  const subtotal=Math.max(0,fare+taxes+seatFees+extrasTotal+addonsTotal-promoDiscount-groupDiscount-milesDiscount);
  let giftCardUsed=Math.max(0,Math.floor(Number(input.giftCardBalance)||0));
  if(giftCardUsed>subtotal)giftCardUsed=subtotal;
  const total=subtotal-giftCardUsed;
  const milesEarned=milesForLegs(enriched,cls,promo?promo.code:null);
  return {legs:enriched,class:cls,passengerCount:paxCount,farePerPax,fare,taxes,seatFees,seatDetail,
    extrasTotal,extrasDetail,addonsTotal,addonDetail,addons:{...addons,petCount,unaccompaniedMinorCount:umCount},
    groupDiscountPct,groupDiscount,carbon,giftCardUsed,
    promo:promo?promo.code:null,promoDiscount,milesUsed,milesDiscount,totalSGD:total,
    milesEarned,currency:'SGD',demo:true};
}
function refundCalc(booking,now){
  const first=(booking.legs||[])[0];if(!first)return{refundSGD:0,percent:0,reason:'No legs'};
  const dep=new Date(first.date+'T'+(first.depTime||'08:00')+':00Z');
  const hours=(dep-(now||new Date()))/3600000;const biz=booking.class==='business';
  let pct;if(hours>72)pct=biz?90:70;else if(hours>24)pct=biz?70:40;else if(hours>0)pct=biz?40:10;else pct=0;
  const farePart=Number(booking.fare_sgd||booking.fareSGD||0)+Number(booking.taxes_sgd||0);
  const extras=Number(booking.extras_sgd||booking.extrasTotal||0);
  const extrasRefund=hours>24?extras:0;
  const refund=Math.round(farePart*pct/100)+extrasRefund;
  return {refundSGD:Math.min(refund,Number(booking.total_sgd||booking.totalSGD||refund)),percent:pct,hoursToDeparture:Math.round(hours),
    extrasRefundSGD:extrasRefund,reason:'Demo fare rules: '+(biz?'Business':'Economy')+' '+pct+'% of fare+taxes'+(hours>24?', extras fully refunded':', extras non-refundable within 24h')+'.'};
}
function bookingRef(){
  const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';
  const b=crypto.randomBytes(6);for(let i=0;i<6;i++)s+=chars[b[i]%chars.length];
  return s;
}
function baggageTag(ref,i){return 'CA'+String(100000+(hashStr(ref+'|bag|'+i)%900000));}
function hashPassword(password,salt){
  salt=salt||crypto.randomBytes(16).toString('hex');
  const hash=crypto.pbkdf2Sync(String(password),salt,120000,32,'sha256').toString('hex');
  return {salt,hash};
}
function verifyPassword(password,salt,expected){
  const {hash}=hashPassword(password,salt);
  const a=Buffer.from(hash),b=Buffer.from(String(expected||''));
  return a.length===b.length&&crypto.timingSafeEqual(a,b);
}
function newSessionToken(){return crypto.randomBytes(32).toString('hex');}
function hashToken(t){return crypto.createHash('sha256').update(String(t)).digest('hex');}
function isAdmin(req){
  const expected=process.env.ADMIN_PASSWORD;
  if(!expected)return false; // fail closed
  const given=(req.headers&&req.headers['x-admin-password'])||'';
  const a=Buffer.from(String(given)),b=Buffer.from(String(expected));
  return a.length===b.length&&crypto.timingSafeEqual(a,b);
}
const SECRET_KEYS=/pass(word)?|token|card|cvv|cvc|authorization|secret|session|passport|admin/i;
function redact(v,depth){
  depth=depth||0;if(depth>6)return '[truncated]';
  if(Array.isArray(v))return v.slice(0,50).map(x=>redact(x,depth+1));
  if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v)){o[k]=SECRET_KEYS.test(k)?'[redacted]':redact(v[k],depth+1);}return o;}
  if(typeof v==='string'&&v.length>500)return v.slice(0,500)+'…';
  return v;
}
function err(msg,status){const e=new Error(msg);e.status=status||400;return e;}
function simulatedStatus(flight,dateStr,now){
  now=now||new Date();
  const dep=new Date(dateStr+'T'+flight.dep_time+':00Z');
  const arr=new Date(dep.getTime()+(Number(flight.duration_min)+35)*60000);
  const delay=flight.delay_min!=null?Number(flight.delay_min):(hashStr(flight.flight_no+'|'+dateStr+'|delay')%10===0?35+(hashStr(flight.flight_no+dateStr)%50):0);
  const depEff=new Date(dep.getTime()+delay*60000);
  let status;
  if(flight.status_override)status=flight.status_override;
  else if(now>=arr)status='arrived';
  else if(now>=depEff)status='departed';
  else if(now>=new Date(depEff.getTime()-45*60000))status='boarding';
  else if(delay>=30)status='delayed';
  else status='scheduled';
  return {flightNo:flight.flight_no,origin:flight.origin,dest:flight.dest,date:dateStr,depTime:flight.dep_time,
    arrTime:flight.arr_time,terminal:flight.terminal,gate:flight.gate,aircraft:flight.aircraft,
    status,delayMin:delay,boardingTime:addMinutesToTime(flight.dep_time,delay-45),simulated:true,demo:true};
}
function baggageTimeline(tag,booking,now){
  now=now||new Date();const first=(booking.legs||[])[0]||{};
  const dep=first.date?new Date(first.date+'T'+(first.depTime||'08:00')+':00Z'):now;
  const arr=new Date(dep.getTime()+((first.durationMin||180)+35)*60000);
  const steps=['checked-in','loaded','in-transit','arrived','on-belt'];
  let idx=0;
  if(booking.checked_in||booking.checkedIn)idx=0;
  if(now>=new Date(dep.getTime()-60*60000))idx=1;
  if(now>=dep)idx=2;
  if(now>=arr)idx=3;
  if(now>=new Date(arr.getTime()+30*60000))idx=4;
  return {tag,bookingRef:booking.ref,status:steps[idx],steps:steps.map((s,i)=>({step:s,done:i<=idx})),simulated:true,demo:true};
}

/* ---------- DB ---------- */
let pool=null,dbReady=null;
function dbConfigured(){return !!process.env.DATABASE_URL;}
function getPool(){
  if(!dbConfigured())return null;
  if(!pool){
    const {Pool}=require('pg');
    const url=process.env.DATABASE_URL;
    pool=new Pool({connectionString:url,ssl:/neon\.tech/.test(url)?{rejectUnauthorized:false}:undefined,max:5});
  }
  return pool;
}
async function ensureDb(){
  const p=getPool();if(!p)throw err('Database not configured (DATABASE_URL unset)',503);
  if(!dbReady){
    dbReady=(async()=>{
      await p.query(`CREATE TABLE IF NOT EXISTS flights(
        id SERIAL PRIMARY KEY, flight_no TEXT UNIQUE NOT NULL, origin TEXT NOT NULL, dest TEXT NOT NULL,
        dep_time TEXT NOT NULL, arr_time TEXT NOT NULL, duration_min INT NOT NULL, aircraft TEXT,
        base_econ NUMERIC NOT NULL, base_biz NUMERIC NOT NULL, terminal TEXT, gate TEXT,
        distance_km INT DEFAULT 0, status_override TEXT, delay_min INT, active BOOLEAN DEFAULT TRUE)`);
      await p.query(`CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
        pass_hash TEXT NOT NULL, salt TEXT NOT NULL, miles INT DEFAULT 0, created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS sessions(
        token_hash TEXT PRIMARY KEY, user_id INT REFERENCES users(id) ON DELETE CASCADE,
        expires_at TIMESTAMPTZ NOT NULL, created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS bookings(
        id SERIAL PRIMARY KEY, ref TEXT UNIQUE NOT NULL, user_id INT REFERENCES users(id),
        contact_name TEXT, email TEXT, phone TEXT, trip_type TEXT, class TEXT DEFAULT 'economy',
        legs JSONB NOT NULL, fare_sgd NUMERIC DEFAULT 0, taxes_sgd NUMERIC DEFAULT 0,
        extras_sgd NUMERIC DEFAULT 0, total_sgd NUMERIC DEFAULT 0, promo TEXT,
        miles_used INT DEFAULT 0, miles_earned INT DEFAULT 0, status TEXT DEFAULT 'confirmed',
        checked_in BOOLEAN DEFAULT FALSE, refund_sgd NUMERIC, created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS passengers(
        id SERIAL PRIMARY KEY, booking_id INT REFERENCES bookings(id) ON DELETE CASCADE,
        name TEXT NOT NULL, dob TEXT, passport TEXT, meal TEXT DEFAULT 'standard',
        seats JSONB DEFAULT '[]', extra_bag BOOLEAN DEFAULT FALSE, lounge BOOLEAN DEFAULT FALSE,
        baggage_tag TEXT)`);
      await p.query(`CREATE TABLE IF NOT EXISTS baggage(
        id SERIAL PRIMARY KEY, tag TEXT UNIQUE NOT NULL, booking_ref TEXT, passenger_name TEXT,
        created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS reviews(
        id SERIAL PRIMARY KEY, route TEXT NOT NULL, rating INT NOT NULL, name TEXT, comment TEXT,
        created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS notifications(
        id SERIAL PRIMARY KEY, user_id INT, email TEXT, booking_ref TEXT, type TEXT,
        title TEXT, body TEXT, is_read BOOLEAN DEFAULT FALSE, created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS api_logs(
        id SERIAL PRIMARY KEY, ts TIMESTAMPTZ DEFAULT now(), action TEXT, method TEXT,
        status INT, duration_ms INT, req JSONB, res JSONB)`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS addons JSONB DEFAULT '{}'`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS gift_card_code TEXT`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS gift_card_sgd NUMERIC DEFAULT 0`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS group_discount_sgd NUMERIC DEFAULT 0`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS carbon_kg INT DEFAULT 0`);
      await p.query(`CREATE TABLE IF NOT EXISTS upgrade_bids(
        id SERIAL PRIMARY KEY, booking_ref TEXT NOT NULL, email TEXT, amount_sgd NUMERIC NOT NULL,
        status TEXT DEFAULT 'pending', created_at TIMESTAMPTZ DEFAULT now(), decided_at TIMESTAMPTZ)`);
      await p.query(`CREATE TABLE IF NOT EXISTS gift_cards(
        id SERIAL PRIMARY KEY, code TEXT UNIQUE NOT NULL, amount_sgd NUMERIC NOT NULL,
        balance_sgd NUMERIC NOT NULL, buyer_email TEXT, recipient_email TEXT, message TEXT,
        status TEXT DEFAULT 'active', created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS price_alerts(
        id SERIAL PRIMARY KEY, user_id INT, email TEXT NOT NULL, origin TEXT NOT NULL, dest TEXT NOT NULL,
        target_sgd NUMERIC NOT NULL, class TEXT DEFAULT 'economy', active BOOLEAN DEFAULT TRUE,
        last_checked_price NUMERIC, created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS support_messages(
        id SERIAL PRIMARY KEY, thread_id TEXT NOT NULL, sender TEXT NOT NULL, name TEXT, email TEXT,
        body TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now())`);
      const c=await p.query('SELECT COUNT(*)::int AS n FROM flights');
      if(c.rows[0].n===0){
        for(const f of SEED){
          await p.query(`INSERT INTO flights(flight_no,origin,dest,dep_time,arr_time,duration_min,aircraft,base_econ,base_biz,terminal,gate,distance_km,active)
            VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,TRUE) ON CONFLICT(flight_no) DO NOTHING`,
            [f.flight_no,f.origin,f.dest,f.dep_time,f.arr_time,f.duration_min,f.aircraft,f.base_econ,f.base_biz,f.terminal,f.gate,f.distance_km]);
        }
      }
      if(Math.random()<0.05){await p.query("DELETE FROM api_logs WHERE ts < now() - interval '30 days'").catch(()=>{});}
    })().catch(e=>{dbReady=null;throw e;});
  }
  await dbReady;return p;
}
async function allFlights(p){
  const r=await p.query('SELECT * FROM flights WHERE active=TRUE ORDER BY flight_no');
  return r.rows;
}
async function bookedSeats(p){
  const r=await p.query(`SELECT ps.seats FROM passengers ps JOIN bookings b ON b.id=ps.booking_id WHERE b.status='confirmed'`);
  const out=[];for(const row of r.rows){for(const s of (row.seats||[]))out.push(s);}
  return out;
}
async function notify(p,n){
  try{await p.query('INSERT INTO notifications(user_id,email,booking_ref,type,title,body) VALUES($1,$2,$3,$4,$5,$6)',
    [n.userId||null,n.email||null,n.bookingRef||null,n.type,n.title,n.body]);}catch(e){/* best effort */}
}
async function logApi(entry){
  if(!dbConfigured())return;
  try{
    const p=await ensureDb();
    await p.query('INSERT INTO api_logs(action,method,status,duration_ms,req,res) VALUES($1,$2,$3,$4,$5,$6)',
      [entry.action,entry.method,entry.status,entry.durationMs,JSON.stringify(redact(entry.req||{})),
       (()=>{const str=JSON.stringify(redact(entry.res||{}));return str.length<=4096?str:JSON.stringify({truncated:str.slice(0,4096)});})()]);
  }catch(e){/* fire-and-forget */}
}
async function sessionUser(p,req){
  const token=(req.headers&&(req.headers['x-session-token']||String(req.headers.authorization||'').replace(/^Bearer\s+/i,'')))||'';
  if(!token)return null;
  const r=await p.query(`SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id
    WHERE s.token_hash=$1 AND s.expires_at>now()`,[hashToken(token)]);
  return r.rows[0]||null;
}
function publicUser(u){return u?{id:u.id,email:u.email,name:u.name,miles:u.miles,tier:tierFor(u.miles)}:null;}
async function getBookingFull(p,ref){
  const b=await p.query('SELECT * FROM bookings WHERE ref=$1',[String(ref||'').toUpperCase()]);
  if(!b.rows[0])return null;
  const ps=await p.query('SELECT * FROM passengers WHERE booking_id=$1 ORDER BY id',[b.rows[0].id]);
  const bk=b.rows[0];
  return {ref:bk.ref,status:bk.status,checkedIn:bk.checked_in,class:bk.class,tripType:bk.trip_type,
    contactName:bk.contact_name,email:bk.email,phone:bk.phone,legs:bk.legs,
    fareSGD:Number(bk.fare_sgd),taxesSGD:Number(bk.taxes_sgd),extrasSGD:Number(bk.extras_sgd),
    totalSGD:Number(bk.total_sgd),promo:bk.promo,milesUsed:bk.miles_used,milesEarned:bk.miles_earned,
    refundSGD:bk.refund_sgd==null?null:Number(bk.refund_sgd),createdAt:bk.created_at,addons:bk.addons||{},giftCardSGD:Number(bk.gift_card_sgd||0),groupDiscountSGD:Number(bk.group_discount_sgd||0),carbonKg:bk.carbon_kg||0,
    passengers:ps.rows.map(x=>({name:x.name,dob:x.dob,meal:x.meal,seats:x.seats,extraBag:x.extra_bag,
      lounge:x.lounge,baggageTag:x.baggage_tag})),demo:true};
}
function lastNameOf(name){const parts=String(name||'').trim().split(/\s+/);return (parts[parts.length-1]||'').toLowerCase();}
function bookingMatchesName(booking,lastName){
  const ln=String(lastName||'').trim().toLowerCase();if(!ln)return false;
  if(lastNameOf(booking.contactName)===ln)return true;
  return (booking.passengers||[]).some(p=>lastNameOf(p.name)===ln);
}
async function searchFlights(p,legs,cls){
  const flights=await allFlights(p);const seats=await bookedSeats(p);
  return legs.map(leg=>{
    if(!AIRPORTS[leg.origin]||!AIRPORTS[leg.dest])throw err('Unknown airport code',400);
    if(!validDate(leg.date))throw err('Invalid date',400);
    return {origin:leg.origin,dest:leg.dest,date:leg.date,
      options:flights.filter(f=>f.origin===leg.origin&&f.dest===leg.dest)
        .map(f=>enrichFlight(f,leg.date,cls,seats)).sort((a,b)=>a.priceSGD-b.priceSGD)};
  });
}
async function analytics(p){
  const tot=await p.query(`SELECT COUNT(*)::int AS bookings, COALESCE(SUM(total_sgd),0)::float AS revenue,
    COUNT(*) FILTER (WHERE status='cancelled')::int AS cancelled FROM bookings`);
  const byRoute=await p.query(`SELECT (legs->0->>'origin')||'-'||(legs->0->>'dest') AS route,
    COUNT(*)::int AS n, COALESCE(SUM(total_sgd),0)::float AS revenue FROM bookings GROUP BY 1 ORDER BY n DESC`);
  const byDay=await p.query(`SELECT to_char(created_at,'YYYY-MM-DD') AS day, COUNT(*)::int AS n,
    COALESCE(SUM(total_sgd),0)::float AS revenue FROM bookings GROUP BY 1 ORDER BY 1 DESC LIMIT 14`);
  const pax=await p.query('SELECT COUNT(*)::int AS n FROM passengers');
  const flights=await p.query('SELECT COUNT(*)::int AS n FROM flights WHERE active=TRUE');
  const capacityPerDay=flights.rows[0].n*172;
  const extraCounts={};
  for(const [k,q] of [['upgradeBids','SELECT COUNT(*)::int AS n FROM upgrade_bids'],['giftCards','SELECT COUNT(*)::int AS n FROM gift_cards'],['priceAlerts','SELECT COUNT(*)::int AS n FROM price_alerts WHERE active=TRUE'],['supportThreads','SELECT COUNT(DISTINCT thread_id)::int AS n FROM support_messages']]){
    try{extraCounts[k]=(await p.query(q)).rows[0].n;}catch(e){extraCounts[k]=0;}}
  return {...extraCounts,bookings:tot.rows[0].bookings,revenueSGD:tot.rows[0].revenue,cancelled:tot.rows[0].cancelled,
    passengers:pax.rows[0].n,flights:flights.rows[0].n,
    loadFactorPct:capacityPerDay?Math.min(100,Math.round(pax.rows[0].n/Math.max(1,capacityPerDay)*1000)/10):0,
    byRoute:byRoute.rows,byDay:byDay.rows.reverse(),demo:true};
}

module.exports={AIRPORTS,ROUTE_DATA,PROMOS,RATES,MEALS,EXTRAS,GUIDE,SEED,HOTELS,CARS,INSURANCE,TRANSFERS,STOPOVERS,ENTERTAINMENT,NATIONALITIES,ADDON_PRICES,visaInfo,entertainmentList,carbonForLegs,flightPosition,weatherFor,giftCardCode,hashStr,validDate,priceFor,
  seatFee,seatMap,enrichFlight,milesForLegs,tierFor,computeQuote,refundCalc,bookingRef,baggageTag,
  hashPassword,verifyPassword,newSessionToken,hashToken,isAdmin,redact,err,simulatedStatus,baggageTimeline,
  dbConfigured,getPool,ensureDb,allFlights,bookedSeats,notify,logApi,sessionUser,publicUser,
  getBookingFull,bookingMatchesName,lastNameOf,searchFlights,analytics,addMinutesToTime};
