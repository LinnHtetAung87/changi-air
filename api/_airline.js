'use strict';
/* Changi Air — DEMO airline. Not affiliated with Changi Airport / Singapore Airlines.
   Demo-card payment, or Stripe TEST Checkout when STRIPE_SECRET_KEY is set (no real money
   in test mode); Resend confirmation email when RESEND_API_KEY + EMAIL_FROM are set,
   otherwise queued. Simulated statuses; demo exchange rates; QR-like codes are not scannable. */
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
const ADDON_PRICES={fastTrack:25,pet:120,unaccompaniedMinor:80,carbonOffsetPerKg:0.02,emptySeat:60};

/* ===== Trip planner / duty-free / lounges / crew / maintenance (all DEMO) ===== */
const TRIP_SPOTS={
SIN:[['Jewel Rain Vortex & Canopy Park','family',25],['Gardens by the Bay','nature',28],['National Gallery Singapore','culture',20],['Maxwell Food Centre hawker lunch','food',12],['Sentosa beach & cable car','family',35],['Chinatown heritage walk','culture',0],['Singapore Zoo','family',48],['Marina Bay evening light show','romantic',0],['Little India food trail','food',15],['Botanic Gardens','nature',0],['Orchard Road shopping','shopping',0],['Night Safari','nature',55]],
LHR:[['British Museum','culture',0],['Tower of London','culture',35],['Borough Market food crawl','food',20],['Hyde Park picnic','nature',0],['West End theatre (demo seats)','culture',60],['Camden Market','shopping',10],['Kew Gardens','nature',22],['Thames evening walk','romantic',0],['Natural History Museum','family',0],['Notting Hill stroll','shopping',0]],
RGN:[['Shwedagon Pagoda at sunset','culture',10],['Bogyoke Aung San Market','shopping',5],['Mohinga breakfast trail','food',4],['Kandawgyi Lake boardwalk','nature',3],['Yangon circular train','culture',1],['Chinatown street food','food',6],['National Museum','culture',5],['Inya Lake sunset','romantic',0],['Chaukhtatgyi reclining Buddha','culture',2],['Downtown colonial walk','culture',0]],
BKK:[['Grand Palace & Wat Pho','culture',18],['Chatuchak Weekend Market','shopping',5],['Yaowarat street food','food',12],['Chao Phraya boat ride','family',8],['Jim Thompson House','culture',10],['Lumpini Park','nature',0],['Floating market day trip','food',30],['Rooftop sunset (demo)','romantic',25],['MBK & Siam shopping','shopping',0],['Wat Arun at dusk','culture',4]],
KUL:[['Petronas Towers & KLCC Park','family',20],['Batu Caves','culture',5],['Jalan Alor food street','food',10],['Islamic Arts Museum','culture',6],['Bukit Bintang shopping','shopping',0],['Perdana Botanical Gardens','nature',0],['Chinatown Petaling Street','food',8],['KL Tower sky deck','romantic',25],['Central Market crafts','shopping',0],['Aquaria KLCC','family',18]],
HKG:[['Victoria Peak tram','family',12],['Star Ferry & Tsim Sha Tsui','romantic',2],['Dim sum breakfast','food',15],['Big Buddha & Ngong Ping','culture',25],['Temple Street night market','shopping',5],['Hong Kong Museum of History','culture',0],['Dragon\u2019s Back hike','nature',0],['Mong Kok street food','food',10],['Sky100 observation deck','romantic',20],['Ocean Park (demo day)','family',55]],
NRT:[['Senso-ji Temple, Asakusa','culture',0],['Tsukiji outer market sushi','food',25],['Meiji Shrine & Harajuku','culture',0],['Shibuya crossing & shopping','shopping',0],['teamLab-style digital art (demo)','family',30],['Ueno museums','culture',12],['Akihabara arcades','shopping',15],['Shinjuku Gyoen picnic','nature',1],['Ramen street dinner','food',14],['Tokyo Skytree','romantic',22]],
SYD:[['Sydney Opera House tour','culture',30],['Harbour Bridge walk','family',0],['Bondi to Coogee coastal walk','nature',0],['The Rocks markets','shopping',5],['Taronga Zoo ferry day','family',45],['Fish Market lunch','food',20],['Royal Botanic Garden','nature',0],['Darling Harbour evening','romantic',0],['Blue Mountains day trip','nature',60],['Newtown food & vintage','food',15]],
DXB:[['Burj Khalifa At The Top','family',45],['Dubai Mall & fountain show','shopping',0],['Old Dubai abra & souks','culture',5],['Desert safari (demo)','nature',70],['Al Fahidi heritage district','culture',3],['Jumeirah beach','nature',0],['Global Village (seasonal demo)','family',8],['Marina evening cruise','romantic',40],['Spice & gold souks','shopping',0],['Arabic breakfast trail','food',12]]};
const TRIP_INTERESTS=['food','culture','nature','family','shopping','romantic'];
function tripPlan(input){
  const dest=String((input&&input.dest)||input.destination||'SIN').toUpperCase();
  if(!AIRPORTS[dest])throw err('Unknown destination code',400);
  const days=Math.max(1,Math.min(14,Number(input.days)||3));
  const budget=Math.max(0,Number(input.budgetSGD||input.budget)||0);
  let interests=input.interests||[];
  if(typeof interests==='string')interests=interests.split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  interests=(Array.isArray(interests)?interests:[]).map(x=>String(x).toLowerCase()).filter(x=>TRIP_INTERESTS.includes(x));
  const spots=TRIP_SPOTS[dest].map(([name,interest,costSGD])=>({name,interest,costSGD}));
  const preferred=spots.filter(x=>interests.includes(x.interest));
  const pool=(preferred.length?preferred:spots).concat(spots.filter(x=>!preferred.includes(x)));
  const dailyFood=budget&&budget/days<80?25:budget&&budget/days>250?90:50;
  const dailyStay=budget&&budget/days<80?45:budget&&budget/days>250?220:120;
  const itinerary=[];let activitiesTotal=0;
  for(let d=0;d<days;d++){
    const picks=[0,1,2].map(k=>pool[(d*3+k)%pool.length]);
    const actCost=picks.reduce((sum,x)=>sum+x.costSGD,0);activitiesTotal+=actCost;
    itinerary.push({day:d+1,theme:picks[0].interest,activities:[
      {time:'09:00',name:picks[0].name,interest:picks[0].interest,costSGD:picks[0].costSGD},
      {time:'13:00',name:picks[1].name,interest:picks[1].interest,costSGD:picks[1].costSGD},
      {time:'18:30',name:picks[2].name,interest:picks[2].interest,costSGD:picks[2].costSGD}],
      estimatedCostSGD:actCost+dailyFood+dailyStay});
  }
  const estimatedTotalSGD=activitiesTotal+(dailyFood+dailyStay)*days;
  return {destination:dest,city:AIRPORTS[dest].city,days,budgetSGD:budget||null,interests,
    itinerary,estimatedTotalSGD,withinBudget:budget?estimatedTotalSGD<=budget:null,
    budgetNote:budget?(estimatedTotalSGD<=budget?'Within your demo budget.':'Over your demo budget — trim paid activities or stay options.'):'No budget given — mid-range demo estimate.',
    tips:['Rule-based demo planner — check opening hours, weather and official sources before travel.',
      'Book popular attractions early; keep one flexible half-day.','Demo costs in SGD, excluding flights.'],
    demo:true,note:'AI trip planner (rule-based demo, not a live AI model).'};
}
const DUTY_FREE=[
{id:'df1',name:'Orchid Garden Perfume 50ml (demo)',category:'beauty',priceSGD:68,desc:'Demo duty-free fragrance.'},
{id:'df2',name:'Jewel Skincare Set (demo)',category:'beauty',priceSGD:92,desc:'Demo skincare gift set.'},
{id:'df3',name:'Merlion Chocolate Box (demo)',category:'food',priceSGD:18,desc:'Demo souvenir chocolates.'},
{id:'df4',name:'Kaya & Pandan Gift Set (demo)',category:'food',priceSGD:24,desc:'Demo Singapore flavours.'},
{id:'df5',name:'Single Malt Whisky 1L (demo)',category:'spirits',priceSGD:118,desc:'Demo duty-free spirits. Age rules apply.'},
{id:'df6',name:'Singapore Sling Kit (demo)',category:'spirits',priceSGD:46,desc:'Demo cocktail kit. Age rules apply.'},
{id:'df7',name:'Noise-Cancel Headphones (demo)',category:'electronics',priceSGD:249,desc:'Demo travel electronics.'},
{id:'df8',name:'Travel Power Adapter (demo)',category:'electronics',priceSGD:29,desc:'Demo universal adapter.'},
{id:'df9',name:'Silk Scarf — Orchid Print (demo)',category:'fashion',priceSGD:74,desc:'Demo fashion accessory.'},
{id:'df10',name:'Leather Card Wallet (demo)',category:'fashion',priceSGD:88,desc:'Demo leather goods.'},
{id:'df11',name:'Kids Pilot Plush (demo)',category:'kids',priceSGD:22,desc:'Demo plush toy.'},
{id:'df12',name:'Changi Air Model A350 (demo)',category:'kids',priceSGD:39,desc:'Demo model aircraft.'}];
function dutyFreeList(category,q){
  let items=DUTY_FREE.slice();
  if(category)items=items.filter(x=>x.category===String(category).toLowerCase());
  if(q){const s=String(q).toLowerCase();items=items.filter(x=>(x.name+' '+x.category+' '+x.desc).toLowerCase().includes(s));}
  return {items,count:items.length,categories:[...new Set(DUTY_FREE.map(x=>x.category))],demo:true,
    note:'Demo duty-free catalogue — no real goods or payment. Customs/age rules apply in real life.'};
}
const LOUNGES=[
{id:'jewel-lounge',name:'Jewel Lounge (demo)',terminal:'Jewel',priceSGD:45,desc:'Demo lounge: showers, nap pods, light bites.',amenities:['Showers','Nap pods','Wi-Fi','Light bites']},
{id:'t3-orchid',name:'Orchid Lounge T3 (demo)',terminal:'T3',priceSGD:55,desc:'Demo business lounge near demo hub gates.',amenities:['Hot food','Bar (demo)','Showers','Quiet zone']},
{id:'t1-cactus',name:'Cactus Lounge T1 (demo)',terminal:'T1',priceSGD:40,desc:'Demo pay-per-use lounge.',amenities:['Snacks','Wi-Fi','Work pods']},
{id:'t2-sunflower',name:'Sunflower Lounge T2 (demo)',terminal:'T2',priceSGD:42,desc:'Demo garden-view lounge.',amenities:['Garden view','Coffee','Showers']},
{id:'t4-petal',name:'Petal Lounge T4 (demo)',terminal:'T4',priceSGD:38,desc:'Demo automated-terminal lounge.',amenities:['Snacks','Wi-Fi','Family corner']},
{id:'first-suite',name:'First Suite (demo)',terminal:'T3',priceSGD:120,desc:'Demo premium suite with private rooms.',amenities:['Private rooms','À la carte (demo)','Spa (demo)','Chauffeur desk']}];
const CREW_NAMES=['Capt. Aisha Rahman','FO Daniel Tan','Capt. Mei Ling Koh','FO Arjun Nair','Capt. Sarah Lim','FO Min Thu Aung','Capt. Grace Ong','FO Ken Watanabe','CSM Priya Devi','CSM Lucas Meyer','Crew Nurul Huda','Crew Thiri Nanda','Crew Emily Chen','Crew Raj Kumar','Crew Sofia Rossi','Crew Htet Myat'];
function crewRoster(dateStr,flights){
  const date=validDate(dateStr)?dateStr:new Date().toISOString().slice(0,10);
  const list=(flights&&flights.length?flights:SEED).filter(f=>f.active!==false).slice(0,12);
  const roster=list.map((f,i)=>{
    const h=hashStr(f.flight_no+'|'+date+'|crew');
    const report=addMinutesToTime(f.dep_time,-90);
    const dutyEnd=addMinutesToTime(f.arr_time,45);
    return {flightNo:f.flight_no,origin:f.origin,dest:f.dest,date,depTime:f.dep_time,arrTime:f.arr_time,
      aircraft:f.aircraft,reportTime:report,dutyEndTime:dutyEnd,
      restHoursBefore:12+(h%10),status:['confirmed','confirmed','standby'][h%3],
      crew:[{name:CREW_NAMES[(h+i)%CREW_NAMES.length],role:'Captain'},
        {name:CREW_NAMES[(h+i+5)%CREW_NAMES.length],role:'First Officer'},
        {name:CREW_NAMES[(h+i+9)%CREW_NAMES.length],role:'Cabin Service Manager'},
        {name:CREW_NAMES[(h+i+12)%CREW_NAMES.length],role:'Cabin Crew'}],demo:true};
  });
  return {date,roster,demo:true,note:'Demo crew roster — fictional crew, simulated duty times.'};
}
function maintenanceList(flights){
  const types=[...new Set((flights&&flights.length?flights:SEED).map(f=>f.aircraft).filter(Boolean))];
  const tails=['9V-CAA','9V-CAB','9V-CAC','9V-CAD','9V-CAE','9V-CAF','9V-CAG','9V-CAH'];
  const today=new Date(new Date().toISOString().slice(0,10)+'T00:00:00Z');
  const aircraft=tails.map((tail,i)=>{
    const h=hashStr(tail+'|maint');
    const mk=(label,maxDays)=>{const inDays=(h%(maxDays*2))-Math.floor(maxDays/3);
      const due=new Date(today.getTime()+inDays*86400000);
      return {check:label,dueDate:due.toISOString().slice(0,10),dueInDays:inDays,
        status:inDays<0?'overdue':inDays<=7?'due-soon':'ok'};};
    const checks=[mk('A-check',60),mk('B-check',180),mk('C-check',540)];
    const worst=checks.some(c=>c.status==='overdue')?'overdue':checks.some(c=>c.status==='due-soon')?'due-soon':'ok';
    return {tail,aircraft:types[i%types.length]||'Airbus A350-900',status:worst,
      hoursFlown:12000+(h%28000),cycles:1800+(h%4200),checks,
      nextCheck:checks.slice().sort((a,b)=>a.dueInDays-b.dueInDays)[0],demo:true};
  });
  return {aircraft,demo:true,note:'Demo maintenance tracking — fictional tails/checks, not airworthiness data.'};
}
function revenueManagement(flights,bookings){
  const list=(flights&&flights.length?flights:SEED).filter(f=>f.active!==false);
  const priceByDate=[];
  for(let d=0;d<14;d++){
    const date=new Date(Date.now()+d*86400000).toISOString().slice(0,10);
    const econ=list.map(f=>priceFor(f,date,'economy'));
    const biz=list.map(f=>priceFor(f,date,'business'));
    const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
    priceByDate.push({date,avgEconSGD:avg(econ),minEconSGD:econ.length?Math.min(...econ):0,
      maxEconSGD:econ.length?Math.max(...econ):0,avgBizSGD:avg(biz),
      simulatedLoadFactorPct:Math.round((55+(hashStr(date+'|load')%38))*10)/10});
  }
  const routes={};
  list.forEach(f=>{const key=f.origin+'-'+f.dest;routes[key]=routes[key]||{route:key,flights:0,baseEconSGD:0};
    routes[key].flights++;routes[key].baseEconSGD+=Number(f.base_econ||0);});
  const priceByRoute=Object.values(routes).map(r=>({...r,avgBaseEconSGD:Math.round(r.baseEconSGD/Math.max(1,r.flights)),
    next7AvgEconSGD:Math.round(list.filter(f=>f.origin+'-'+f.dest===r.route)
      .reduce((s,f)=>s+priceByDate.slice(0,7).reduce((x,p)=>x+priceFor(f,p.date,'economy'),0)/7,0)/Math.max(1,r.flights))}))
    .sort((a,b)=>b.next7AvgEconSGD-a.next7AvgEconSGD);
  const bk=bookings||[];
  const pax=bk.reduce((s,b)=>s+((b.passengers||[]).length||1),0);
  return {priceByDate,priceByRoute,bookings:bk.length,
    revenueSGD:bk.reduce((s,b)=>s+Number(b.totalSGD||b.total_sgd||0),0),
    actualLoadFactorPct:Math.min(100,Math.round(pax/Math.max(1,list.length*172)*1000)/10),
    simulatedAvgLoadFactorPct:Math.round(priceByDate.reduce((s,x)=>s+x.simulatedLoadFactorPct,0)/priceByDate.length*10)/10,
    demo:true,note:'Demo revenue management — deterministic demo pricing, simulated load factors.'};
}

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

/* ---- OpenSky Network live flight data (OAuth2 if env set, else anonymous; Singapore bbox, 60s cache) ---- */
const OPENSKY_BBOX={lamin:0,lomin:100,lamax:5,lomax:108};
const OPENSKY_URL='https://opensky-network.org/api/states/all?lamin=0&lomin=100&lamax=5&lomax=108';
const OPENSKY_TOKEN_URL='https://auth.opensky-network.org/auth/realms/opensky-network/protocol/openid-connect/token';
let openskyCache=null; // {at: epochMs, auth, payload}
let openskyTokenCache=null; // {accessToken, expiresAtMs, clientId} — server memory only, never returned
let openskyTokenPromise=null;
function openskyAuthConfigured(){
  return !!(process.env.OPENSKY_CLIENT_ID&&String(process.env.OPENSKY_CLIENT_ID).trim()
    &&process.env.OPENSKY_CLIENT_SECRET&&String(process.env.OPENSKY_CLIENT_SECRET).trim());
}
async function _getOpenSkyAccessToken(opts){
  opts=opts||{};
  if(!openskyAuthConfigured())return null;
  const clientId=String(process.env.OPENSKY_CLIENT_ID).trim();
  const now=opts.now||Date.now();
  // Reuse until 60s before expiry.
  if(openskyTokenCache&&openskyTokenCache.clientId===clientId
    &&openskyTokenCache.expiresAtMs-60000>now)return openskyTokenCache.accessToken;
  if(openskyTokenPromise&&!opts.forceToken)return openskyTokenPromise;
  const doFetch=opts.fetchImpl||fetch;
  const request=(async()=>{
    let res;
    try{
      const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),10000);
      try{
        res=await doFetch(OPENSKY_TOKEN_URL,{method:'POST',signal:ctrl.signal,
          headers:{'Content-Type':'application/x-www-form-urlencoded',Accept:'application/json',
            'User-Agent':'ChangiAirDemo/1.3 (personal demo project)'},
          body:new URLSearchParams({grant_type:'client_credentials',client_id:clientId,
            client_secret:String(process.env.OPENSKY_CLIENT_SECRET).trim()}).toString()});
      }finally{clearTimeout(timer);}
    }catch(e){
      // Sanitized: never include upstream body/message details that could echo credentials.
      throw err('OpenSky Network authentication unreachable'+(e&&e.name==='AbortError'?' (timed out)':''),502);
    }
    let data=null;
    try{data=await res.json();}catch(e){/* handled below without echoing body */}
    if(!res.ok||!data||typeof data.access_token!=='string'||!data.access_token){
      throw err('OpenSky Network authentication failed (HTTP '+(res&&res.status?res.status:'unknown')+')',502);
    }
    const expiresIn=(typeof data.expires_in==='number'&&isFinite(data.expires_in)&&data.expires_in>0)
      ?data.expires_in:300;
    openskyTokenCache={accessToken:data.access_token,clientId,
      expiresAtMs:(opts.now||Date.now())+expiresIn*1000};
    return data.access_token;
  })();
  openskyTokenPromise=request;
  try{return await request;}
  finally{if(openskyTokenPromise===request)openskyTokenPromise=null;}
}
function parseOpenSkyStates(data,limit){
  const states=(data&&Array.isArray(data.states))?data.states:[];
  const out=[];
  for(const v of states){
    if(!Array.isArray(v))continue;
    const lng=v[5],lat=v[6],onGround=v[8]===true;
    if(onGround)continue;
    if(typeof lat!=='number'||typeof lng!=='number'||!isFinite(lat)||!isFinite(lng))continue;
    const altitude=(typeof v[13]==='number')?v[13]:(typeof v[7]==='number'?v[7]:null); // metres (geo, else baro)
    const velocity=(typeof v[9]==='number')?v[9]:null; // m/s
    out.push({
      icao24:v[0]||null,
      callsign:typeof v[1]==='string'?v[1].trim()||null:null,
      origin_country:v[2]||null,
      lat,lng,altitude,velocity,
      heading:(typeof v[10]==='number')?v[10]:null,
      on_ground:false,
      altitudeFt:altitude==null?null:Math.round(altitude*3.28084),
      velocityKmh:velocity==null?null:Math.round(velocity*3.6),
      verticalRate:(typeof v[11]==='number')?v[11]:null,
      lastContact:(typeof v[4]==='number')?v[4]:null,
    });
  }
  // Callsigned aircraft first, then highest — most useful top slice.
  out.sort((a,b)=>((b.callsign?1:0)-(a.callsign?1:0))||((b.altitude||0)-(a.altitude||0)));
  return out.slice(0,limit||100);
}
async function fetchOpenSkyLive(opts){
  opts=opts||{};
  const now=opts.now||Date.now();
  const authenticated=openskyAuthConfigured();
  const auth=authenticated?'oauth2':'anonymous';
  if(openskyCache&&openskyCache.auth===auth&&now-openskyCache.at<60000&&!opts.force){
    return {...openskyCache.payload,cached:true,cacheAgeSec:Math.round((now-openskyCache.at)/1000)};
  }
  const doFetch=opts.fetchImpl||fetch;
  let res=null;
  // Authenticated: Bearer token; on 401 drop the cached token and retry once with a fresh one.
  for(let attempt=0;attempt<2;attempt++){
    const token=authenticated
      ?await _getOpenSkyAccessToken({...opts,forceToken:attempt>0}):null;
    const headers={'User-Agent':'ChangiAirDemo/1.3 (personal demo project)'};
    if(token)headers.Authorization='Bearer '+token;
    try{
      const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),10000);
      try{res=await doFetch(OPENSKY_URL,{signal:ctrl.signal,headers});}
      finally{clearTimeout(timer);}
    }catch(e){throw err('OpenSky Network unreachable: '+(e&&e.name==='AbortError'?'timed out':'network error'),502);}
    if(authenticated&&res.status===401&&attempt===0){openskyTokenCache=null;continue;}
    break;
  }
  if(res.status===429)throw err('OpenSky Network rate limit reached (429) — '
    +(authenticated?'authenticated quota reached':'anonymous access is limited')
    +'; try again in a minute.',429);
  if(!res.ok)throw err('OpenSky Network error (HTTP '+res.status+')',502);
  let data;
  try{data=await res.json();}catch(e){throw err('OpenSky Network returned invalid JSON',502);}
  const flights=parseOpenSkyStates(data,100);
  const payload={ok:true,source:'opensky-network',attribution:'OpenSky Network',
    bbox:OPENSKY_BBOX,time:(data&&data.time)||Math.floor(now/1000),
    fetchedAt:new Date(now).toISOString(),count:flights.length,flights,
    cached:false,simulated:false,demo:false,authenticated,auth,
    note:'Real live ADS-B positions near Singapore via OpenSky Network ('
      +(authenticated?'OAuth2 authenticated':'anonymous')+', cached 60s). Personal/research use.'};
  openskyCache={at:now,auth,payload};
  return payload;
}
function _resetOpenSkyCache(){openskyCache=null;openskyTokenCache=null;openskyTokenPromise=null;}


/* ---- Aviationstack + AirLabs (free-key ready; keys only in env, never returned) ---- */
const providerCaches={aviationstack:new Map(),airlabs:new Map()}; // queryKey -> {at,payload}
function providerConfigured(name){
  return name==='aviationstack'?!!process.env.AVIATIONSTACK_API_KEY
    :name==='airlabs'?!!process.env.AIRLABS_API_KEY
    :name==='opensky'?openskyAuthConfigured():false;}
function notConfiguredPayload(name){
  const info=name==='aviationstack'
    ?{signupUrl:'https://aviationstack.com/signup/free',freeQuota:'100 requests/month (free plan)',
      hint:'Aviationstack not configured. Get a free API key (100 requests/month) at aviationstack.com, then set AVIATIONSTACK_API_KEY in the server environment.'}
    :{signupUrl:'https://airlabs.co/signup',freeQuota:'1,000 requests/month (free plan)',
      hint:'AirLabs not configured. Get a free API key (1,000 requests/month) at airlabs.co, then set AIRLABS_API_KEY in the server environment.'};
  return {ok:true,configured:false,source:name,flights:[],count:0,...info};
}
function stripKey(text,key){return key?String(text).split(key).join('[redacted]'):String(text);}
function parseAviationstack(data,limit){
  const rows=(data&&Array.isArray(data.data))?data.data:[];
  return rows.slice(0,limit||100).map(r=>{
    const live=r.live||{};
    const altitude=(typeof live.altitude==='number')?live.altitude:null; // metres
    const speedKmh=(typeof live.speed_horizontal==='number')?Math.round(live.speed_horizontal):null;
    return {
      callsign:(r.flight&&r.flight.iata)||null,
      flightIata:(r.flight&&r.flight.iata)||null,
      airline:(r.airline&&r.airline.name)||null,
      status:r.flight_status||null,
      dep:(r.departure&&r.departure.iata)||null,arr:(r.arrival&&r.arrival.iata)||null,
      depScheduled:(r.departure&&r.departure.scheduled)||null,
      arrScheduled:(r.arrival&&r.arrival.scheduled)||null,
      delayMin:(r.departure&&typeof r.departure.delay==='number')?r.departure.delay:null,
      lat:(typeof live.latitude==='number')?live.latitude:null,
      lng:(typeof live.longitude==='number')?live.longitude:null,
      altitude,altitudeFt:altitude==null?null:Math.round(altitude*3.28084),
      velocity:speedKmh==null?null:Math.round(speedKmh/3.6*100)/100,velocityKmh:speedKmh,
      heading:(typeof live.direction==='number')?live.direction:null,
      on_ground:live.is_ground===true,
      icao24:(r.aircraft&&r.aircraft.icao24)||null,
    };});
}
function parseAirLabs(data,limit){
  const rows=(data&&Array.isArray(data.response))?data.response:[];
  return rows.slice(0,limit||100).map(r=>{
    const altitude=(typeof r.alt==='number')?r.alt:null; // metres
    const speedKmh=(typeof r.speed==='number')?Math.round(r.speed):null; // km/h
    return {
      callsign:r.flight_iata||r.flight_icao||null,
      flightIata:r.flight_iata||null,
      airline:r.airline_iata||null,
      status:r.status||null,
      dep:r.dep_iata||null,arr:r.arr_iata||null,
      lat:(typeof r.lat==='number')?r.lat:null,
      lng:(typeof r.lng==='number')?r.lng:null,
      altitude,altitudeFt:altitude==null?null:Math.round(altitude*3.28084),
      velocity:speedKmh==null?null:Math.round(speedKmh/3.6*100)/100,velocityKmh:speedKmh,
      heading:(typeof r.dir==='number')?r.dir:null,
      on_ground:r.status==='landed',
      icao24:r.hex||null,registration:r.reg_number||null,
      origin_country:r.flag||null,
    };});
}
async function fetchProviderLive(name,opts){
  opts=opts||{};
  if(!providerConfigured(name))return notConfiguredPayload(name);
  const key=name==='aviationstack'?process.env.AVIATIONSTACK_API_KEY:process.env.AIRLABS_API_KEY;
  const flightNo=opts.flightNo?String(opts.flightNo).trim().toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10):'';
  const cacheMs=name==='aviationstack'?6*3600*1000:3600*1000; // free quotas: 100/mo -> 6h, 1000/mo -> 1h
  const cache=providerCaches[name];const cacheKey=flightNo||'SIN';
  const now=opts.now||Date.now();
  const hit=cache.get(cacheKey);
  if(hit&&now-hit.at<cacheMs&&!opts.force)
    return {...hit.payload,cached:true,cacheAgeSec:Math.round((now-hit.at)/1000)};
  const url=name==='aviationstack'
    ?'https://api.aviationstack.com/v1/flights?access_key='+encodeURIComponent(key)+
      (flightNo?'&flight_iata='+flightNo:'&dep_iata=SIN&flight_status=active')+'&limit=100'
    :'https://airlabs.co/api/v9/flights?api_key='+encodeURIComponent(key)+
      (flightNo?'&flight_iata='+flightNo:'&dep_iata=SIN');
  const label=name==='aviationstack'?'Aviationstack':'AirLabs';
  let res;
  try{
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),12000);
    try{res=await (opts.fetchImpl||fetch)(url,{signal:ctrl.signal});}
    finally{clearTimeout(timer);}
  }catch(e){throw err(label+' unreachable: '+(e&&e.name==='AbortError'?'timed out':'network error'),502);}
  let data=null;try{data=await res.json();}catch(e){}
  const apiError=data&&(data.error||(data.response&&data.response.error));
  if(!res.ok||apiError){
    const detail=apiError?(apiError.info||apiError.message||apiError.code||''):'';
    const status=res.status===429?429:502;
    throw err(stripKey(label+' error (HTTP '+res.status+')'+(detail?': '+detail:''),key),status);
  }
  const flights=name==='aviationstack'?parseAviationstack(data,100):parseAirLabs(data,100);
  const payload={ok:true,configured:true,source:name,
    attribution:name==='aviationstack'?'Aviationstack':'AirLabs',
    query:flightNo?{flightNo}:{dep_iata:'SIN'},
    fetchedAt:new Date(now).toISOString(),count:flights.length,flights,
    cached:false,cacheHours:cacheMs/3600000,simulated:false,demo:false,
    note:'Real flight data via '+label+' free plan (cached '+cacheMs/3600000+'h to respect free quota).'};
  cache.set(cacheKey,{at:now,payload});
  return payload;
}
const fetchAviationstackLive=(opts)=>fetchProviderLive('aviationstack',opts);
/* AirLabs worldwide: one dep_iata query per major hub, merged + deduped.
   10 requests per cache miss, cached 1h (free quota 1,000/month). */
const AIRLABS_HUBS=['SIN','LHR','DXB','NRT','SYD','LAX','JFK','FRA','HKG','BKK'];
async function fetchAirLabsWorldwide(opts){
  opts=opts||{};
  if(!providerConfigured('airlabs'))return notConfiguredPayload('airlabs');
  const key=process.env.AIRLABS_API_KEY;
  const cacheMs=3600*1000,now=opts.now||Date.now();
  const cache=providerCaches.airlabs,hit=cache.get('WORLDWIDE');
  if(hit&&now-hit.at<cacheMs&&!opts.force)
    return {...hit.payload,cached:true,cacheAgeSec:Math.round((now-hit.at)/1000)};
  const fetchHub=async(hub)=>{
    const url='https://airlabs.co/api/v9/flights?api_key='+encodeURIComponent(key)+'&dep_iata='+hub;
    const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),12000);
    let res;try{res=await (opts.fetchImpl||fetch)(url,{signal:ctrl.signal});}
    finally{clearTimeout(timer);}
    let data=null;try{data=await res.json();}catch(e){}
    const apiError=data&&(data.error||(data.response&&data.response.error));
    if(!res.ok||apiError){
      const detail=apiError?(apiError.info||apiError.message||apiError.code||''):'';
      throw err(stripKey('AirLabs error (HTTP '+res.status+')'+(detail?': '+detail:''),key),
        res.status===429?429:502);}
    return parseAirLabs(data,60);};
  const settled=await Promise.allSettled(AIRLABS_HUBS.map(fetchHub));
  const okHubs=[],failedHubs=[];let firstError=null;
  const byId=new Map();
  settled.forEach((r,i)=>{
    if(r.status!=='fulfilled'){failedHubs.push(AIRLABS_HUBS[i]);
      if(!firstError)firstError=r.reason;return;}
    okHubs.push(AIRLABS_HUBS[i]);
    for(const f of r.value){
      const id=f.flightIata||f.callsign||f.icao24;
      if(!id)continue;
      const prev=byId.get(id);
      if(!prev||(prev.lat==null&&f.lat!=null))byId.set(id,f);}});
  if(!okHubs.length)throw firstError||err('AirLabs unreachable',502);
  const flights=[...byId.values()]
    .sort((a,b)=>((b.lat!=null)-(a.lat!=null))).slice(0,500);
  const payload={ok:true,configured:true,source:'airlabs',attribution:'AirLabs',
    query:{scope:'worldwide',hubs:AIRLABS_HUBS},hubsOk:okHubs,hubsFailed:failedHubs,
    fetchedAt:new Date(now).toISOString(),count:flights.length,flights,
    cached:false,cacheHours:1,simulated:false,demo:false,
    note:'Real worldwide flight data via AirLabs free plan ('+AIRLABS_HUBS.length+
      ' hub queries, merged + deduped, cached 1h to respect free quota).'};
  cache.set('WORLDWIDE',{at:now,payload});
  return payload;
}
const fetchAirLabsLive=(opts)=>{
  opts=opts||{};
  const flightNo=opts.flightNo?String(opts.flightNo).trim().toUpperCase().replace(/[^A-Z0-9]/g,''):'';
  return flightNo?fetchProviderLive('airlabs',opts):fetchAirLabsWorldwide(opts);};
function _resetProviderCaches(){providerCaches.aviationstack.clear();providerCaches.airlabs.clear();}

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
  const emptySeatCount=Math.max(0,Math.min(paxCount,Number(addons.emptySeatCount)||0));
  if(emptySeatCount)addAddon('emptySeat','Empty seat beside you × '+emptySeatCount+' (subject to availability, demo)',ADDON_PRICES.emptySeat*emptySeatCount);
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
    extrasTotal,extrasDetail,addonsTotal,addonDetail,addons:{...addons,petCount,unaccompaniedMinorCount:umCount,emptySeatCount},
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
const SECRET_KEYS=/pass(word)?|token|card|cvv|cvc|authorization|bearer|secret|client_?id|session|passport|admin|api_?key|access_?key|stripe|resend|checkout_?url/i;
function redact(v,depth){
  depth=depth||0;if(depth>6)return '[truncated]';
  if(Array.isArray(v))return v.slice(0,50).map(x=>redact(x,depth+1));
  if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v)){
    // Integration booleans (stripeConfigured, emailConfigured, stripeTestMode…) are safe to show.
    o[k]=(SECRET_KEYS.test(k)&&!(typeof v[k]==='boolean'&&/Configured$|TestMode$/.test(k)))?'[redacted]':redact(v[k],depth+1);}return o;}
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
const BAG_STEPS=['checked-in','loaded','in-transit','arrived','on-belt'];
function baggageTimeline(tag,booking,now,storedStatus){
  now=now||new Date();const first=(booking.legs||[])[0]||{};
  const dep=first.date?new Date(first.date+'T'+(first.depTime||'08:00')+':00Z'):now;
  const arr=new Date(dep.getTime()+((first.durationMin||180)+35)*60000);
  const steps=BAG_STEPS;
  let idx=0;
  if(now>=new Date(dep.getTime()-60*60000))idx=1;
  if(now>=dep)idx=2;
  if(now>=arr)idx=3;
  if(now>=new Date(arr.getTime()+30*60000))idx=4;
  // Persisted demo advance (baggage.status) can move it ahead of the clock;
  // the clock-based simulation still auto-advances it further over time.
  const storedIdx=steps.indexOf(storedStatus);
  if(storedIdx>idx)idx=storedIdx;
  return {tag,bookingRef:booking.ref,status:steps[idx],statusIndex:idx,
    nextStatus:idx<steps.length-1?steps[idx+1]:null,canAdvance:idx<steps.length-1,
    steps:steps.map((s,i)=>({step:s,done:i<=idx})),
    autoAdvance:true,
    note:'Demo: status also auto-advances with flight time (loaded 1h before departure, in transit at departure, arrived after landing, on belt +30 min). Use Advance status to move it now.',
    simulated:true,demo:true};
}

/* ---- Stripe (test mode) + Resend integrations: env-ready, keys never exposed/logged ---- */
function integrationsStatus(env){env=env||process.env;
  const stripeKey=String(env.STRIPE_SECRET_KEY||'').trim();
  const resendKey=String(env.RESEND_API_KEY||'').trim();
  const emailFrom=String(env.EMAIL_FROM||'').trim();
  return {stripeConfigured:!!stripeKey,stripeTestMode:stripeKey.startsWith('sk_test_'),
    stripeWebhookConfigured:!!String(env.STRIPE_WEBHOOK_SECRET||'').trim(),
    resendConfigured:!!resendKey,emailFromConfigured:!!emailFrom,
    emailConfigured:!!(resendKey&&emailFrom)};}
function safeOrigin(origin){try{const u=new URL(String(origin||''));
    if(u.protocol==='https:'||u.hostname==='localhost'||u.hostname==='127.0.0.1')return u.origin;}catch(e){}
  return 'https://changi-air.vercel.app';}
function stripSecrets(text,env){let out=String(text||'');
  for(const k of ['STRIPE_SECRET_KEY','RESEND_API_KEY','STRIPE_WEBHOOK_SECRET']){const v=String((env||process.env)[k]||'').trim();
    if(v)out=out.split(v).join('[redacted]');}
  return out.replace(/sk_(test|live)_[A-Za-z0-9]+/g,'[redacted]').replace(/re_[A-Za-z0-9_]+/g,'[redacted]')
    .replace(/whsec_[A-Za-z0-9]+/g,'[redacted]');}
function escHtml(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
/* booking: {ref,totalSGD,email,contactName,class,legs}. Amount is the server-recomputed
   quote total (SGD); the client never supplies the amount. */
async function createStripeCheckout(opts){opts=opts||{};const env=opts.env||process.env;
  const key=String(env.STRIPE_SECRET_KEY||'').trim();
  if(!key)return {configured:false,demoPayment:true,
    note:'Stripe not configured (STRIPE_SECRET_KEY unset) — demo payment used. Free test mode: dashboard.stripe.com/test/apikeys'};
  const booking=opts.booking||{};const total=Number(booking.totalSGD);
  if(!(total>0))return {configured:true,skipped:true,note:'Nothing to pay (total S$0).'};
  const origin=safeOrigin(opts.origin);
  const legs=booking.legs||[];
  const route=legs.length?legs[0].origin+' → '+legs[legs.length-1].dest:'';
  const params=new URLSearchParams();
  params.set('mode','payment');
  params.set('success_url',origin+'/?payment=success&booking='+encodeURIComponent(booking.ref||'')+'&session_id={CHECKOUT_SESSION_ID}');
  params.set('cancel_url',origin+'/?payment=cancel&booking='+encodeURIComponent(booking.ref||''));
  if(booking.email)params.set('customer_email',booking.email);
  params.set('client_reference_id',String(booking.ref||''));
  params.set('metadata[booking_ref]',String(booking.ref||''));
  params.set('payment_intent_data[metadata][booking_ref]',String(booking.ref||''));
  params.set('line_items[0][quantity]','1');
  params.set('line_items[0][price_data][currency]','sgd');
  params.set('line_items[0][price_data][unit_amount]',String(Math.round(total*100)));
  params.set('line_items[0][price_data][product_data][name]',
    ('Changi Air (demo) '+route+' '+(booking.class||'economy')).slice(0,120));
  params.set('line_items[0][price_data][product_data][description]',
    ('Booking '+(booking.ref||'')+(legs[0]?' · '+legs[0].flightNo+' '+legs[0].date:'')+
     (key.startsWith('sk_test_')?' · Stripe TEST mode (no real money, no real ticket)':' · demo airline, no real ticket')).slice(0,250));
  const fetchImpl=opts.fetchImpl||fetch;
  const r=await fetchImpl('https://api.stripe.com/v1/checkout/sessions',{method:'POST',
    headers:{Authorization:'Bearer '+key,'Content-Type':'application/x-www-form-urlencoded'},
    body:params.toString(),signal:AbortSignal.timeout(15000)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok||!j.url)throw err('Stripe checkout failed: '+
    stripSecrets((j.error&&j.error.message)||('HTTP '+r.status),env),502);
  return {configured:true,testMode:key.startsWith('sk_test_'),sessionId:j.id,checkoutUrl:j.url};}
async function verifyStripeSession(sessionId,opts){opts=opts||{};const env=opts.env||process.env;
  const key=String(env.STRIPE_SECRET_KEY||'').trim();
  if(!key)return {configured:false,paid:false,note:'Stripe not configured (STRIPE_SECRET_KEY unset).'};
  if(!/^cs_[A-Za-z0-9_]+$/.test(String(sessionId||'')))throw err('Invalid Stripe session id',400);
  const fetchImpl=opts.fetchImpl||fetch;
  const r=await fetchImpl('https://api.stripe.com/v1/checkout/sessions/'+encodeURIComponent(sessionId),
    {headers:{Authorization:'Bearer '+key},signal:AbortSignal.timeout(15000)});
  const j=await r.json().catch(()=>({}));
  if(!r.ok)throw err('Stripe session check failed: '+
    stripSecrets((j.error&&j.error.message)||('HTTP '+r.status),env),502);
  return {configured:true,testMode:key.startsWith('sk_test_'),sessionId:j.id,
    paid:j.payment_status==='paid',paymentStatus:j.payment_status||null,status:j.status||null,
    amountTotal:j.amount_total,currency:j.currency,
    bookingRef:(j.metadata&&j.metadata.booking_ref)||j.client_reference_id||null};}
/* Verify a Stripe webhook delivery against STRIPE_WEBHOOK_SECRET: HMAC-SHA256
   over "<t>.<rawBody>", timing-safe compare (any v1 candidate, for secret
   rotation), timestamp tolerance (default 300s, both directions). Raw body
   must be the exact bytes received. {configured:false} when secret unset;
   throws 400 on mismatch. The secret is never returned or logged. */
function verifyStripeWebhook(rawBody,signatureHeader,opts){opts=opts||{};const env=opts.env||process.env;
  const secret=String(env.STRIPE_WEBHOOK_SECRET||'').trim();
  if(!secret)return {configured:false,ok:false,note:'Stripe webhook not configured (STRIPE_WEBHOOK_SECRET unset).'};
  let t=null;const sigs=[];
  for(const part of String(signatureHeader||'').split(',')){const i=part.indexOf('=');if(i<0)continue;
    const k=part.slice(0,i).trim(),v=part.slice(i+1).trim();
    if(k==='t')t=v;else if(k==='v1'&&v)sigs.push(v);}
  if(!t||!sigs.length)throw err('Invalid Stripe webhook signature header',400);
  const ts=Number(t);if(!Number.isFinite(ts))throw err('Invalid Stripe webhook timestamp',400);
  const tolerance=opts.toleranceSec==null?300:Number(opts.toleranceSec);
  const now=opts.nowSec==null?Math.floor(Date.now()/1000):Number(opts.nowSec);
  if(tolerance>0&&Math.abs(now-ts)>tolerance)throw err('Stripe webhook timestamp outside tolerance',400);
  const payload=Buffer.isBuffer(rawBody)?Buffer.concat([Buffer.from(t+'.','utf8'),rawBody])
    :Buffer.from(t+'.'+String(rawBody==null?'':rawBody),'utf8');
  const expected=crypto.createHmac('sha256',secret).update(payload).digest();
  const ok=sigs.some(sig=>{const given=Buffer.from(sig,'hex');
    return given.length===expected.length&&crypto.timingSafeEqual(given,expected);});
  if(!ok)throw err('Stripe webhook signature verification failed',400);
  let event;try{event=JSON.parse(Buffer.isBuffer(rawBody)?rawBody.toString('utf8'):String(rawBody||''));}
  catch(e){throw err('Invalid Stripe webhook JSON',400);}
  return {configured:true,ok:true,event};}
/* Exact request bytes for signature verification (bodyParser disabled on
   api/stripe-webhook.js); fails closed if the body was already parsed. */
async function readRawBody(req,limit){limit=limit||1024*1024;
  /* Stream first: accessing req.body triggers Vercel's JSON parser and
     destroys the exact signed bytes. */
  if(req&&typeof req.on==='function'&&typeof req[Symbol.asyncIterator]==='function'&&req.readable!==false){
    const chunks=[];let total=0;
    for await(const chunk of req){const b=Buffer.isBuffer(chunk)?chunk:Buffer.from(String(chunk));
      total+=b.length;if(total>limit)throw err('Body too large',413);chunks.push(b);}
    if(total>0)return Buffer.concat(chunks);}
  if(Buffer.isBuffer(req.body)){if(req.body.length>limit)throw err('Body too large',413);return req.body;}
  if(typeof req.body==='string'){const b=Buffer.from(req.body,'utf8');
    if(b.length>limit)throw err('Body too large',413);return b;}
  if(req.body&&typeof req.body==='object'&&Object.keys(req.body).length)
    throw err('Raw body unavailable (body already parsed) — cannot verify webhook signature',400);
  if(!req||typeof req[Symbol.asyncIterator]!=='function')
    throw err('Raw body unavailable — cannot verify webhook signature',400);
  return Buffer.alloc(0);}
async function sendEmail(opts){opts=opts||{};const env=opts.env||process.env;
  const key=String(env.RESEND_API_KEY||'').trim();const from=String(env.EMAIL_FROM||'').trim();
  if(!key||!from)return {configured:false,queued:true,sent:false,
    note:'queued — no mail provider configured (set RESEND_API_KEY + EMAIL_FROM)'};
  if(!/.+@.+\..+/.test(opts.to||''))return {configured:true,queued:true,sent:false,note:'queued — recipient email invalid'};
  try{const fetchImpl=opts.fetchImpl||fetch;
    const r=await fetchImpl('https://api.resend.com/emails',{method:'POST',
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({from,to:[opts.to],subject:opts.subject,html:opts.html||undefined,text:opts.text||undefined}),
      signal:AbortSignal.timeout(15000)});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)return {configured:true,queued:true,sent:false,
      note:'queued — Resend send failed: '+stripSecrets(j.message||j.name||('HTTP '+r.status),env)};
    return {configured:true,queued:false,sent:true,providerId:j.id||null,note:'Confirmation email sent via Resend.'};
  }catch(e){return {configured:true,queued:true,sent:false,
    note:'queued — Resend unreachable: '+stripSecrets(e.message,env)};}}
const EMAIL_RETRY_DEFAULT=20,EMAIL_RETRY_MAX=50;
function emailRetryLimit(v){const n=parseInt(v,10);
  return Number.isFinite(n)&&n>0?Math.min(EMAIL_RETRY_MAX,n):EMAIL_RETRY_DEFAULT;}
/* Admin retry of queued confirmation emails. Claims a capped batch
   (queued -> sending, stale sending reclaimable after 10 min) so concurrent
   admins cannot double-send; success -> sent + provider_id/sent_at, failure
   -> back to queued with the provider note. Unconfigured Resend: no-op. */
async function retryEmailQueue(p,opts){opts=opts||{};const env=opts.env||process.env;
  const limit=emailRetryLimit(opts.limit);
  if(!integrationsStatus(env).emailConfigured)return {configured:false,attempted:0,sent:0,failed:0,skipped:0,limit,results:[],
    note:'Email not configured (RESEND_API_KEY + EMAIL_FROM unset) — queued rows left untouched.'};
  const claimed=(await p.query(`UPDATE email_queue SET status='sending',attempts=COALESCE(attempts,0)+1,last_attempt_at=now()
    WHERE id IN (SELECT id FROM email_queue WHERE status='queued'
     OR (status='sending' AND last_attempt_at<now()-interval '10 minutes')
     ORDER BY created_at ASC,id ASC LIMIT $1) RETURNING *`,[limit])).rows;
  let sent=0,failed=0,skipped=0;const results=[];
  for(const row of claimed){
    let subject=row.subject,text=row.body_text,html=row.body_html;
    if(!text&&!html){ // legacy rows queued before body storage: rebuild from the booking
      const booking=row.booking_ref?await getBookingFull(p,row.booking_ref):null;
      if(booking){const c=bookingEmailContent({booking,
        paymentNote:booking.paymentStatus==='paid'?'Stripe payment completed.':'No real payment was taken.'});
        subject=subject||c.subject;text=c.text;html=c.html;}}
    if(!text&&!html){skipped++;
      await p.query(`UPDATE email_queue SET status='queued',detail=$1 WHERE id=$2`,
        ['queued — no stored body and booking not found; cannot resend',row.id]);
      results.push({id:row.id,to:row.to_email,status:'queued',note:'skipped — no stored body and booking not found'});continue;}
    const r=await sendEmail({env,fetchImpl:opts.fetchImpl,to:row.to_email,subject,text,html});
    if(r.sent){sent++;
      await p.query(`UPDATE email_queue SET status='sent',detail=$1,provider_id=$2,sent_at=now() WHERE id=$3`,
        [r.note,r.providerId||null,row.id]);
      if(row.booking_ref)await p.query(`UPDATE bookings SET email_status='sent' WHERE ref=$1`,[row.booking_ref]);
      results.push({id:row.id,to:row.to_email,status:'sent',providerId:r.providerId||null});
    }else{failed++;
      await p.query(`UPDATE email_queue SET status='queued',detail=$1 WHERE id=$2`,[r.note,row.id]);
      results.push({id:row.id,to:row.to_email,status:'queued',note:r.note});}}
  return {configured:true,attempted:claimed.length,sent,failed,skipped,limit,results};}
/* booking: getBookingFull shape {ref,contactName,email,class,legs,totalSGD,milesEarned,passengers}. */
function bookingEmailContent(opts){const b=opts.booking||{};
  const subject='Changi Air (demo) booking confirmed — '+(b.ref||'');
  const lines=['Hello '+(b.contactName||'traveller')+',','',
    'Your Changi Air demo booking is confirmed.','',
    'Booking reference: '+(b.ref||''),
    'Class: '+(b.class||'economy')];
  (b.legs||[]).forEach(l=>lines.push(l.flightNo+' · '+l.origin+' → '+l.dest+' · '+l.date+
    ' · '+l.depTime+' → '+l.arrTime+' · Terminal '+l.terminal+' · Gate '+l.gate));
  (b.passengers||[]).forEach(p=>lines.push('Passenger: '+p.name+
    ((p.seats||[]).length?' · Seat '+(p.seats.map(s=>s.flightNo+' '+s.seat).join(', ')):'')+
    (p.baggageTag?' · Bag tag '+p.baggageTag:'')));
  lines.push('Total: S$'+Number(b.totalSGD||0).toFixed(2));
  if(b.milesEarned)lines.push('Loyalty miles earned: +'+b.milesEarned);
  lines.push('','Changi Air is a fictional demo airline — no real ticket is issued. '+
    (opts.paymentNote||'No real payment was taken.'));
  const text=lines.filter(x=>x!=='').join('\n');
  const html='<div style="font-family:system-ui,sans-serif;line-height:1.6"><h2>'+escHtml(subject)+'</h2>'+
    lines.filter(Boolean).map(l=>'<p>'+escHtml(l)+'</p>').join('')+'</div>';
  return {subject,text,html};}
async function sendBookingEmail(opts){opts=opts||{};const env=opts.env||process.env;
  const key=String(env.RESEND_API_KEY||'').trim();const from=String(env.EMAIL_FROM||'').trim();
  const content=bookingEmailContent(opts);const to=(opts.booking||{}).email;
  if(!key||!from)return {configured:false,queued:true,sent:false,subject:content.subject,
    note:'queued — no mail provider configured (set RESEND_API_KEY + EMAIL_FROM; Resend free tier available)'};
  if(!/.+@.+\..+/.test(to||''))return {configured:true,queued:true,sent:false,subject:content.subject,note:'queued — contact email invalid'};
  try{const fetchImpl=opts.fetchImpl||fetch;
    const r=await fetchImpl('https://api.resend.com/emails',{method:'POST',
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({from,to:[to],subject:content.subject,html:content.html,text:content.text}),
      signal:AbortSignal.timeout(15000)});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)return {configured:true,queued:true,sent:false,subject:content.subject,
      note:'queued — Resend send failed: '+stripSecrets(j.message||j.name||('HTTP '+r.status),env)};
    return {configured:true,queued:false,sent:true,subject:content.subject,providerId:j.id||null,
      note:'Confirmation email sent via Resend.'};
  }catch(e){return {configured:true,queued:true,sent:false,subject:content.subject,
    note:'queued — Resend unreachable: '+stripSecrets(e.message,env)};}}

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
        status TEXT DEFAULT 'checked-in', status_updated_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`ALTER TABLE baggage ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'checked-in'`);
      await p.query(`ALTER TABLE baggage ADD COLUMN IF NOT EXISTS status_updated_at TIMESTAMPTZ`);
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
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'demo_paid'`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_provider TEXT DEFAULT 'demo'`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS stripe_session_id TEXT`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS email_status TEXT`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS miles_awarded BOOLEAN`);
      await p.query(`ALTER TABLE bookings ADD COLUMN IF NOT EXISTS gift_refunded BOOLEAN DEFAULT FALSE`);
      /* Legacy confirmed bookings already had miles awarded at booking time. */
      await p.query(`UPDATE bookings SET miles_awarded=TRUE WHERE miles_awarded IS NULL AND status='confirmed'`);
      await p.query(`CREATE TABLE IF NOT EXISTS email_queue(
        id SERIAL PRIMARY KEY, booking_ref TEXT, to_email TEXT, subject TEXT,
        status TEXT, detail TEXT, provider_id TEXT,
        created_at TIMESTAMPTZ DEFAULT now(), sent_at TIMESTAMPTZ)`);
      await p.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS body_text TEXT`);
      await p.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS body_html TEXT`);
      await p.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS attempts INT DEFAULT 0`);
      await p.query(`ALTER TABLE email_queue ADD COLUMN IF NOT EXISTS last_attempt_at TIMESTAMPTZ`);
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
      await p.query(`CREATE TABLE IF NOT EXISTS duty_free_orders(
        id SERIAL PRIMARY KEY, ref TEXT UNIQUE NOT NULL, email TEXT NOT NULL, name TEXT,
        items JSONB NOT NULL, total_sgd NUMERIC NOT NULL, status TEXT DEFAULT 'confirmed',
        created_at TIMESTAMPTZ DEFAULT now())`);
      await p.query(`CREATE TABLE IF NOT EXISTS lounge_bookings(
        id SERIAL PRIMARY KEY, ref TEXT UNIQUE NOT NULL, lounge_id TEXT NOT NULL, email TEXT NOT NULL,
        name TEXT, visit_date TEXT NOT NULL, visit_time TEXT, guests INT DEFAULT 1,
        total_sgd NUMERIC NOT NULL, status TEXT DEFAULT 'confirmed',
        created_at TIMESTAMPTZ DEFAULT now())`);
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
  const r=await p.query(`SELECT ps.seats FROM passengers ps JOIN bookings b ON b.id=ps.booking_id WHERE b.status IN('confirmed','pending_payment')`);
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
    paymentStatus:bk.payment_status||'demo_paid',paymentProvider:bk.payment_provider||'demo',emailStatus:bk.email_status||null,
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
  const tot=await p.query(`SELECT COUNT(*)::int AS bookings,
    COALESCE(SUM(total_sgd) FILTER (WHERE status NOT IN('cancelled','pending_payment')),0)::float AS revenue,
    COUNT(*) FILTER (WHERE status='cancelled')::int AS cancelled,
    COUNT(*) FILTER (WHERE status='pending_payment')::int AS pending_payment FROM bookings`);
  const byRoute=await p.query(`SELECT (legs->0->>'origin')||'-'||(legs->0->>'dest') AS route,
    COUNT(*)::int AS n, COALESCE(SUM(total_sgd) FILTER (WHERE status NOT IN('cancelled','pending_payment')),0)::float AS revenue FROM bookings GROUP BY 1 ORDER BY n DESC`);
  const byDay=await p.query(`SELECT to_char(created_at,'YYYY-MM-DD') AS day, COUNT(*)::int AS n,
    COALESCE(SUM(total_sgd) FILTER (WHERE status NOT IN('cancelled','pending_payment')),0)::float AS revenue FROM bookings GROUP BY 1 ORDER BY 1 DESC LIMIT 14`);
  const pax=await p.query('SELECT COUNT(*)::int AS n FROM passengers');
  const flights=await p.query('SELECT COUNT(*)::int AS n FROM flights WHERE active=TRUE');
  const capacityPerDay=flights.rows[0].n*172;
  const extraCounts={};
  for(const [k,q] of [['upgradeBids','SELECT COUNT(*)::int AS n FROM upgrade_bids'],['giftCards','SELECT COUNT(*)::int AS n FROM gift_cards'],['priceAlerts','SELECT COUNT(*)::int AS n FROM price_alerts WHERE active=TRUE'],['supportThreads','SELECT COUNT(DISTINCT thread_id)::int AS n FROM support_messages'],['dutyFreeOrders','SELECT COUNT(*)::int AS n FROM duty_free_orders'],['loungeBookings','SELECT COUNT(*)::int AS n FROM lounge_bookings']]){
    try{extraCounts[k]=(await p.query(q)).rows[0].n;}catch(e){extraCounts[k]=0;}}
  return {...extraCounts,bookings:tot.rows[0].bookings,revenueSGD:tot.rows[0].revenue,cancelled:tot.rows[0].cancelled,pendingPayment:tot.rows[0].pending_payment||0,integrations:integrationsStatus(),
    passengers:pax.rows[0].n,flights:flights.rows[0].n,
    loadFactorPct:capacityPerDay?Math.min(100,Math.round(pax.rows[0].n/Math.max(1,capacityPerDay)*1000)/10):0,
    byRoute:byRoute.rows,byDay:byDay.rows.reverse(),demo:true};
}

/* ===== Packing checklist / baggage allowance / fare rules (all DEMO, pure) ===== */
const PACKING_CLIMATE={SIN:'tropical',RGN:'tropical',BKK:'tropical',KUL:'tropical',HKG:'subtropical',DXB:'desert',SYD:'temperate',NRT:'temperate',LHR:'cool'};
function packingChecklist(input){
  input=input||{};const dest=String(input.dest||input.destination||'SIN').toUpperCase();
  if(!AIRPORTS[dest])throw err('Unknown destination code',400);
  const days=Math.max(1,Math.min(30,Number(input.days)||3));
  const purpose=['leisure','business','family'].includes(String(input.purpose||'').toLowerCase())?String(input.purpose).toLowerCase():'leisure';
  const climate=PACKING_CLIMATE[dest]||'temperate';
  const clothing={tropical:['Light breathable clothes','Rain jacket / umbrella','Sun hat + sunscreen','Sandals + walking shoes'],
    subtropical:['Light layers','Rain jacket / umbrella','Comfortable walking shoes'],
    desert:['Light modest clothing','Sun hat + sunscreen + sunglasses','Light jacket for air-conditioning'],
    temperate:['Layers (t-shirts + light jacket)','Comfortable walking shoes','Compact umbrella'],
    cool:['Warm coat + layers','Waterproof shoes','Compact umbrella','Scarf / gloves in winter']}[climate];
  const sections=[
    {title:'Documents',items:['Passport (6+ months validity — check official rules)','Booking reference / e-ticket','Visa / entry approval if required (demo checker is not advice)','Travel insurance details','Payment card + some local cash']},
    {title:'Clothing ('+climate+', '+days+' days)',items:clothing.concat([Math.min(days,7)+' days of clothes (laundry after that)','Sleepwear','Underwear + socks x'+Math.min(days+1,8)])},
    {title:'Cabin bag',items:['Phone + charger + power bank (cabin only)','Headphones','Medicines in original packaging','Change of clothes','Liquids 100ml or less in a clear bag','Snacks + empty water bottle']},
    {title:'Before you leave',items:['Online check-in (demo: anytime; real window 48h)','Weigh bags against your allowance','Check passport/visa validity on official sources','Tell your bank you are travelling']}];
  if(purpose==='business')sections.splice(2,0,{title:'Business',items:['Laptop + charger + adapter','Formal outfit + shoes','Business cards / documents']});
  if(purpose==='family')sections.splice(2,0,{title:'Family / kids',items:['Kids snacks + entertainment','Spare clothes for kids (cabin)','Child documents / consent letters if needed','Pushchair / carrier if needed']});
  return {dest,city:AIRPORTS[dest].city,country:AIRPORTS[dest].country,days,purpose,climate,sections,demo:true,
    note:'DEMO packing checklist — general guidance only. Check official entry, visa and baggage rules before travel.'};
}
function baggageAllowance(input){
  input=input||{};const cls=input.class==='business'?'business':'economy';
  const tier=['silver','gold'].includes(String(input.tier||'').toLowerCase())?String(input.tier).toLowerCase():'member';
  const base=cls==='business'?{pieces:2,kgPerPiece:32,cabinKg:10}:{pieces:1,kgPerPiece:25,cabinKg:7};
  const tierBonusKg=tier==='gold'?10:tier==='silver'?5:0;
  const extraBags=Math.max(0,Math.min(5,Number(input.extraBags)||0));
  return {class:cls,tier,checkedPieces:base.pieces,kgPerPiece:base.kgPerPiece,tierBonusKg,
    totalCheckedKg:base.pieces*base.kgPerPiece+tierBonusKg+extraBags*25,
    cabinKg:base.cabinKg,cabinPieces:cls==='business'?2:1,personalItem:true,
    extraBagKg:25,extraBagPriceSGD:EXTRAS.extraBag,extraBags,
    extraBagsCostSGD:extraBags*EXTRAS.extraBag,demo:true,
    note:'DEMO baggage allowance for the fictional Changi Air. Extra bag +25kg = S$'+EXTRAS.extraBag+' (demo). Real airlines differ — check your ticket.'};
}
function fareRules(input){
  input=input||{};const cls=input.class==='business'?'business':'economy';const biz=cls==='business';
  return {class:cls,demo:true,
    refundTable:[{when:'More than 72h before departure',refundPctOfFareAndTaxes:biz?90:70,extras:'fully refunded'},
      {when:'24-72h before departure',refundPctOfFareAndTaxes:biz?70:40,extras:'fully refunded'},
      {when:'Under 24h before departure',refundPctOfFareAndTaxes:biz?40:10,extras:'non-refundable'},
      {when:'After departure / no-show',refundPctOfFareAndTaxes:0,extras:'non-refundable'}],
    changeFeeSGD:biz?0:50,seatSelection:biz?'included':'extra-legroom seats charged (demo)',
    loungeAccess:biz?'included (demo)':'paid add-on (demo)',milesEarning:biz?'distance-based, higher rate':'distance-based',
    note:'DEMO fare rules matching the in-app refund calculator. No real tickets, no real refunds.'};
}


/* ===== Round-2 free features: route guide, miles calculator, CSV export =====
   Seed/demo logic only — NO provider calls (AirLabs/Aviationstack/OpenSky
   quotas untouched) and the live-map flight-number behaviour is unchanged. */
function routeLegKm(origin,dest){
  if(origin===dest)return null;
  if(origin==='SIN'&&ROUTE_DATA[dest])return ROUTE_DATA[dest];
  if(dest==='SIN'&&ROUTE_DATA[origin])return ROUTE_DATA[origin];
  return null; // Changi Air demo network is SIN-hub only
}
function routeGuide(input){
  input=input||{};
  const origin=String(input.origin||'SIN').toUpperCase();
  const dest=String(input.dest||input.destination||'LHR').toUpperCase();
  if(!AIRPORTS[origin]||!AIRPORTS[dest])throw err('Unknown airport code (use SIN,LHR,RGN,BKK,KUL,HKG,NRT,SYD,DXB)',400);
  const r=routeLegKm(origin,dest);
  if(!r)throw err('Changi Air demo flies via SIN hub only — try '+origin+'→SIN or SIN→'+dest,400);
  const flights=SEED.filter(f=>f.origin===origin&&f.dest===dest)
    .map(f=>({flightNo:f.flight_no,depTime:f.dep_time,arrTime:f.arr_time,aircraft:f.aircraft,
      terminal:f.terminal,baseEconSGD:f.base_econ,baseBizSGD:f.base_biz}));
  const date=validDate(input.date)?input.date:new Date(Date.now()+14*864e5).toISOString().slice(0,10);
  const seedFlights=SEED.filter(f=>f.origin===origin&&f.dest===dest);
  const econ=seedFlights.map(f=>priceFor(f,date,'economy'));
  const biz=seedFlights.map(f=>priceFor(f,date,'business'));
  return {origin,dest,originCity:AIRPORTS[origin].city,destCity:AIRPORTS[dest].city,
    distanceKm:r.km,durationMin:r.dur,
    durationLabel:Math.floor(r.dur/60)+'h '+String(r.dur%60).padStart(2,'0')+'m',
    flightsPerDay:flights.length,flights,
    sampleDate:date,
    demoFareRangeSGD:{economy:econ.length?[Math.min(...econ),Math.max(...econ)]:null,
      business:biz.length?[Math.min(...biz),Math.max(...biz)]:null},
    milesEconomy:milesForLegs([{distanceKm:r.km}],'economy'),
    milesBusiness:milesForLegs([{distanceKm:r.km}],'business'),
    demo:true,note:'DEMO route guide for the fictional Changi Air (SIN hub). Fares are demo sample-date prices, not real tickets.'};
}
function milesCalculator(input){
  input=input||{};
  const origin=String(input.origin||'SIN').toUpperCase();
  const dest=String(input.dest||input.destination||'LHR').toUpperCase();
  if(!AIRPORTS[origin]||!AIRPORTS[dest])throw err('Unknown airport code (use SIN,LHR,RGN,BKK,KUL,HKG,NRT,SYD,DXB)',400);
  const r=routeLegKm(origin,dest);
  if(!r)throw err('Changi Air demo flies via SIN hub only — try '+origin+'→SIN or SIN→'+dest,400);
  const cls=input.class==='business'?'business':'economy';
  const roundTrip=!!input.roundTrip;
  const promo=String(input.promo||'').toUpperCase()==='MILES2X'?'MILES2X':null;
  const legs=roundTrip?[{distanceKm:r.km},{distanceKm:r.km}]:[{distanceKm:r.km}];
  const earned=milesForLegs(legs,cls,promo);
  const currentMiles=Math.max(0,Math.min(10000000,parseInt(input.currentMiles,10)||0));
  const after=currentMiles+earned;
  const nextTier=after>=50000?null:(after>=15000?{tier:'Gold',at:50000,need:50000-after}:{tier:'Silver',at:15000,need:15000-after});
  return {origin,dest,class:cls,roundTrip,promo,distanceKm:r.km*(roundTrip?2:1),
    milesEarned:earned,valueSGD:Math.round(earned/100), // demo: 100 miles = S$1, up to 30% of fare
    currentMiles,milesAfter:after,tierNow:tierFor(currentMiles),tierAfter:tierFor(after),nextTier,
    demo:true,note:'DEMO miles: distance-based, business x1.5, MILES2X doubles. 100 miles = S$1 off up to 30% of fare (demo). Silver 15,000 / Gold 50,000.'};
}
function csvCell(v){const s=String(v??'');return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}
/* Admin CSV of bookings WITHOUT contact name/email/phone/passenger data. */
function bookingsCsv(rows){
  const head=['ref','created_at','status','class','trip_type','route','first_date','fare_sgd','taxes_sgd','extras_sgd','total_sgd','promo','miles_earned','checked_in'];
  const lines=[head.join(',')];
  for(const b of (rows||[])){
    let legs=b.legs; if(typeof legs==='string'){try{legs=JSON.parse(legs);}catch(e){legs=[];}}
    legs=Array.isArray(legs)?legs:[];
    const route=legs.map(l=>(l.origin||'?')+'-'+(l.dest||'?')).join(' ');
    lines.push([b.ref,b.created_at?new Date(b.created_at).toISOString():'',b.status||'',b.class||'',
      b.trip_type||'',route,(legs[0]&&legs[0].date)||'',Number(b.fare_sgd)||0,Number(b.taxes_sgd)||0,
      Number(b.extras_sgd)||0,Number(b.total_sgd)||0,b.promo||'',b.miles_earned||0,
      b.checked_in?'yes':'no'].map(csvCell).join(','));}
  return lines.join('\n')+'\n';
}

/* Round-3 free features: seat recommendation + connection risk + validated
   admin flight-status override (demo/pure; NO provider/AirLabs calls). */
function seatRecommendation(input){
  input=input||{};
  const pref=['window','aisle','legroom','quiet','family'].includes(input.preference)?input.preference:'window';
  const cls=input.class==='business'?'business':'economy';
  const hours=Math.max(0.5,Math.min(20,Number(input.flightHours)||4));
  const zones={window:{zone:'Forward window (rows 8-14, A/K)',why:'Views + wall to lean on for sleep; forward cabin is quieter.'},
    aisle:{zone:'Mid-cabin aisle (rows 15-24, C/D/G/H)',why:'Easy to stand and stretch without climbing over anyone.'},
    legroom:{zone:'Exit-row / extra-legroom (demo fee in economy)',why:'Most knee room; exit rows need able-bodied passengers, no bags on floor.'},
    quiet:{zone:'Forward cabin, away from galley/toilets (rows 8-12)',why:'Furthest from galley noise and toilet queues.'},
    family:{zone:'Rear centre block near toilets (rows 30-36)',why:'Sit together, toilets close for children; board early in this demo.'}};
  const z=zones[pref];
  return {preference:pref,class:cls,flightHours:hours,recommendedZone:z.zone,why:z.why,
    feeNote:cls==='business'?'Seat selection included (demo).':'Extra-legroom seats charged in economy (demo); standard seats per fare rules.',
    longHaulTip:hours>=6?'Long flight: aisle or extra-legroom helps you move every 1-2 hours.':'Short flight: any standard seat is fine.',
    demo:true,note:'DEMO seat guidance for the fictional Changi Air cabin — not a real seat map or reservation.'};
}
function connectionRisk(input){
  input=input||{};
  const layover=Math.max(0,Math.min(1440,parseInt(input.layoverMins,10)||90));
  const sameTerminal=input.sameTerminal!==false, checkedBag=!!input.checkedBag,
    international=!!input.international;
  const minRecommended=45+(sameTerminal?0:30)+(checkedBag?15:0)+(international?30:0);
  const buffer=layover-minRecommended;
  const level=buffer<0?'high risk':buffer<30?'tight':buffer<90?'comfortable':'relaxed';
  return {layoverMins:layover,sameTerminal,checkedBag,international,minRecommendedMins:minRecommended,
    bufferMins:buffer,level,demo:true,
    advice:buffer<0?'Below the demo minimum — pick a later onward flight.'
      :buffer<30?'Doable if the first flight is on time; go straight to the next gate.'
      :'Enough buffer for a coffee; still check the departure board.',
    note:'DEMO connection guidance only — real minimum connect times depend on the airport/airline; check official sources.'};
}
function flightStatusOverride(input){
  input=input||{};
  const flightNo=String(input.flightNo||'').trim().toUpperCase().slice(0,10);
  if(!/^[A-Z0-9]{3,10}$/.test(flightNo))throw err('flightNo required e.g. CA106',400);
  const allowed=['On time','Boarding','Delayed','Departed','Arrived','Cancelled'];
  let statusOverride=input.statusOverride==null||input.statusOverride===''?null:String(input.statusOverride);
  if(statusOverride&&!allowed.includes(statusOverride))
    throw err('statusOverride must be one of '+allowed.join(', ')+' or empty to clear',400);
  const gate=input.gate?String(input.gate).trim().toUpperCase().slice(0,10):null;
  if(gate&&!/^[A-Z0-9-]{1,10}$/.test(gate))throw err('gate must be letters/numbers e.g. A12',400);
  const delayMin=input.delayMin==null||input.delayMin===''?null:Number(input.delayMin);
  if(delayMin!=null&&(!Number.isFinite(delayMin)||delayMin<0||delayMin>1440))
    throw err('delayMin must be 0-1440',400);
  return {flightNo,statusOverride,gate,delayMin};
}

/* Round-4 free features: jet-lag planner, travel budget, departure timeline.
   Pure demo compute on seed data — NO provider calls (AirLabs/Aviationstack/
   OpenSky quotas untouched), live-map flight-number behaviour unchanged. */
const TZ_OFFSET_H={SIN:8,LHR:0,RGN:6.5,BKK:7,KUL:8,HKG:8,NRT:9,SYD:10,DXB:4};
function airportCode(v,fb){const c=String(v||fb||'SIN').toUpperCase();
  if(!AIRPORTS[c])throw err('Unknown airport code (use SIN,LHR,RGN,BKK,KUL,HKG,NRT,SYD,DXB)',400);return c;}
function jetLagPlanner(input){
  input=input||{};const origin=airportCode(input.origin,'SIN'),dest=airportCode(input.dest||input.destination,'LHR');
  let shift=TZ_OFFSET_H[dest]-TZ_OFFSET_H[origin];
  if(shift>12)shift-=24;if(shift<-12)shift+=24;
  const abs=Math.abs(shift),direction=shift>0?'eastbound':shift<0?'westbound':'same time zone';
  const adjustDays=abs===0?0:Math.ceil(abs/(shift>0?0.75:1)); // rule of thumb: east adjusts slower
  const arrivalHour=Math.max(0,Math.min(23,parseInt(input.arrivalHour,10)||14));
  const tips=abs<2?['Time-zone shift is small — keep your normal sleep time.']
    :['Shift sleep 1 hour per day toward destination time for '+Math.min(3,Math.ceil(abs))+' days before departure.',
      shift>0?'Eastbound: get bright morning light at the destination, avoid late caffeine.':'Westbound: get late-afternoon light at the destination, stay up until local bedtime.',
      arrivalHour<12?'Morning arrival: nap at most 30 min, then daylight + a walk.':'Stay awake until at least 21:00 local on arrival day.',
      'Drink water on the flight; avoid alcohol as a sleep aid.'];
  return {origin,dest,originCity:AIRPORTS[origin].city,destCity:AIRPORTS[dest].city,
    tzShiftHours:shift,direction,estimatedAdjustmentDays:adjustDays,arrivalHourLocal:arrivalHour,tips,demo:true,
    note:'DEMO jet-lag guide using standard-time offsets (daylight saving not modelled, e.g. London/Sydney). General guidance only, not medical advice.'};
}
const BUDGET_DAILY_SGD={SIN:{hotel:180,food:60,transport:15,activities:40},LHR:{hotel:230,food:85,transport:25,activities:55},
  RGN:{hotel:70,food:25,transport:10,activities:20},BKK:{hotel:90,food:35,transport:12,activities:30},
  KUL:{hotel:85,food:32,transport:12,activities:28},HKG:{hotel:200,food:70,transport:18,activities:45},
  NRT:{hotel:190,food:75,transport:22,activities:50},SYD:{hotel:210,food:80,transport:24,activities:52},
  DXB:{hotel:220,food:85,transport:25,activities:60}};
function travelBudget(input){
  input=input||{};const dest=airportCode(input.dest||input.destination,'RGN');
  const days=Math.max(1,Math.min(30,parseInt(input.days,10)||3));
  const travellers=Math.max(1,Math.min(10,parseInt(input.travellers,10)||1));
  const style=['backpacker','comfort','luxury'].includes(input.style)?input.style:'comfort';
  const mult={backpacker:0.55,comfort:1,luxury:1.9}[style];
  const base=BUDGET_DAILY_SGD[dest],rooms=Math.ceil(travellers/2);
  const perDay={hotel:Math.round(base.hotel*mult*rooms),food:Math.round(base.food*mult*travellers),
    transport:Math.round(base.transport*mult*travellers),activities:Math.round(base.activities*mult*travellers)};
  const perDayTotal=perDay.hotel+perDay.food+perDay.transport+perDay.activities;
  const contingency=Math.round(perDayTotal*days*0.1);
  return {dest,city:AIRPORTS[dest].city,days,travellers,rooms,style,perDaySGD:perDay,perDayTotalSGD:perDayTotal,
    subtotalSGD:perDayTotal*days,contingencySGD:contingency,totalSGD:perDayTotal*days+contingency,
    perPersonSGD:Math.round((perDayTotal*days+contingency)/travellers),demo:true,
    note:'DEMO travel-budget estimate in SGD (hotel per room, other items per person, +10% contingency). Excludes flights. Real prices vary — not a quote.'};
}
function departureTimeline(input){
  input=input||{};const origin=airportCode(input.origin,'SIN'),dest=airportCode(input.dest||input.destination,'RGN');
  const r=routeLegKm(origin,dest);
  if(!r)throw err('Changi Air demo flies via SIN hub only — try '+origin+'→SIN or SIN→'+dest,400);
  const date=validDate(input.date)?input.date:new Date(Date.now()+7*864e5).toISOString().slice(0,10);
  const depTime=/^\d{2}:\d{2}$/.test(input.depTime||'')?input.depTime:'09:00';
  const [dh,dm]=depTime.split(':').map(Number);
  const depMin=dh*60+dm, fmt=m=>{const x=((m%1440)+1440)%1440;return String(Math.floor(x/60)).padStart(2,'0')+':'+String(x%60).padStart(2,'0');};
  const dayOff=m=>Math.floor(m/1440);
  const arrLocalMin=depMin+r.dur+(TZ_OFFSET_H[dest]-TZ_OFFSET_H[origin])*60;
  const step=(label,mins,note)=>({label,time:fmt(mins),dayOffset:dayOff(mins),note});
  return {origin,dest,date,depTimeLocal:depTime,durationMin:r.dur,distanceKm:r.km,
    arrivalTimeLocal:fmt(arrLocalMin),arrivalDayOffset:dayOff(arrLocalMin),
    steps:[step('Arrive at airport',depMin-180,'Demo: 3h before an international departure.'),
      step('Check-in / bag drop closes',depMin-60,'Demo cutoff — real cutoffs vary by airline/airport.'),
      step('Boarding starts',depMin-45,'Be at the gate before this.'),
      step('Gate closes',depMin-15,'Demo cutoff.'),
      step('Departure',depMin,origin+' local time.'),
      step('Arrival',arrLocalMin,dest+' local time (standard-time offsets; daylight saving not modelled).')],
    demo:true,note:'DEMO departure timeline for the fictional Changi Air. Always follow your real ticket and airport screens.'};
}

module.exports={AIRPORTS,ROUTE_DATA,PROMOS,RATES,MEALS,EXTRAS,GUIDE,SEED,HOTELS,CARS,INSURANCE,TRANSFERS,STOPOVERS,ENTERTAINMENT,NATIONALITIES,ADDON_PRICES,TRIP_SPOTS,TRIP_INTERESTS,tripPlan,packingChecklist,baggageAllowance,fareRules,DUTY_FREE,dutyFreeList,LOUNGES,crewRoster,maintenanceList,revenueManagement,visaInfo,entertainmentList,carbonForLegs,flightPosition,weatherFor,OPENSKY_BBOX,OPENSKY_TOKEN_URL,openskyAuthConfigured,_getOpenSkyAccessToken,parseOpenSkyStates,fetchOpenSkyLive,_resetOpenSkyCache,providerConfigured,notConfiguredPayload,parseAviationstack,parseAirLabs,fetchAviationstackLive,fetchAirLabsLive,AIRLABS_HUBS,fetchAirLabsWorldwide,_resetProviderCaches,giftCardCode,hashStr,validDate,priceFor,
  seatFee,seatMap,enrichFlight,milesForLegs,tierFor,computeQuote,refundCalc,bookingRef,baggageTag,
  hashPassword,verifyPassword,newSessionToken,hashToken,isAdmin,redact,err,simulatedStatus,baggageTimeline,BAG_STEPS,
  dbConfigured,getPool,ensureDb,allFlights,bookedSeats,notify,logApi,sessionUser,publicUser,
  getBookingFull,bookingMatchesName,lastNameOf,searchFlights,analytics,addMinutesToTime,
  integrationsStatus,createStripeCheckout,verifyStripeSession,verifyStripeWebhook,readRawBody,
  sendEmail,sendBookingEmail,bookingEmailContent,retryEmailQueue,emailRetryLimit,safeOrigin,stripSecrets,
  routeGuide,milesCalculator,bookingsCsv,seatRecommendation,connectionRisk,flightStatusOverride,jetLagPlanner,travelBudget,departureTimeline};
