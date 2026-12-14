'use strict';
/* Changi Air — DEMO airline. Not affiliated with Changi Airport / Singapore Airlines.
   Demo payment (card validated client-side only, never sent/stored), simulated statuses,
   demo exchange rates, decorative QR-like codes (not scannable). Zero innerHTML: DOM + textContent only. */

/* ================= i18n ================= */
const I18N = {
en:{demoAirline:'DEMO airline',account:'Account',
demoBanner:'DEMO ONLY — Changi Air is a fictional demo airline, not affiliated with Changi Airport or Singapore Airlines. Demo payment, simulated flight statuses, demo exchange rates. No real tickets are issued.',
offlineBanner:"Offline demo mode: database not configured/reachable, so bundled demo data + this browser's local storage are used. Bookings are stored only on this device.",
heroTitle:'Fly the Jewel way — in demo',heroSub:'Singapore hub to London, Yangon, Bangkok, Kuala Lumpur, Hong Kong, Tokyo, Sydney and Dubai. Demo fares in SGD.',
oneWay:'One-way',roundTrip:'Round-trip',multiCity:'Multi-city',addLeg:'+ Add leg',passengers:'Passengers',cabinClass:'Class',
economy:'Economy',business:'Business',searchFlights:'Search flights',priceCalendar:'Price calendar',
promoHint:'Demo promos: CHANGI10 = 10% off fare · JEWEL15 = 15% off · MILES2X = double miles',
calendarHint:'Cheapest demo fare per day. Tap a day to search it.',flightStatus:'Flight status board',
simulatedNote:'Simulated statuses — demo only',refresh:'Refresh',autoRefresh:'Auto-refreshes every 60 seconds.',
flight:'Flight',route:'Route',departure:'Departure',arrival:'Arrival',terminal:'Terminal',gate:'Gate',status:'Status',
myBookings:'My bookings',bookingRef:'Booking reference',lastName:'Last name',findBooking:'Find booking',
onlineCheckin:'Online check-in',checkinWindow:'Check-in normally opens 48 hours before departure. In this demo you may check in anytime.',
checkInNow:'Check in now',baggageTracking:'Baggage tracking',baggageHint:'Enter the tag number from your e-ticket (simulated timeline, demo).',
bagTag:'Baggage tag',track:'Track',airportGuide:'Airport guide — Changi & Jewel',
guideHint:'General information only (demo guide). Always check official airport sources before travel.',
currencyConverter:'Currency converter (demo rates)',toCurrency:'To',demoRates:'Demo exchange rates — not live market rates.',
loyaltyAccount:'Loyalty account',loyaltyHint:'Earn miles on every demo booking (distance-based). 100 miles = S$1 off, up to 30% of fare. Silver at 15,000 miles, Gold at 50,000.',
fullName:'Full name',email:'Email',password:'Password',login:'Log in',register:'Register',logout:'Log out',
reviews:'Route reviews',rating:'Rating',yourName:'Your name',comment:'Comment',addReview:'Add review',
notifications:'Notifications',markRead:'Mark all read',notifHint:'In-app only in this demo — no email/SMS is sent.',
adminPanel:'Admin panel',adminPassword:'Admin password',loadAdmin:'Load admin data',
adminHint:'Server checks the shared ADMIN_PASSWORD (fail-closed if unset). In offline demo mode use password: demo-admin',
apiLog:'API JSON log',frontendLog:'Frontend',serverLog:'Server',all:'All',errors:'Errors',searchLogs:'Search logs…',
export:'Export',clear:'Clear',logHint:'Passwords, tokens, card numbers and CVV are redacted and never logged. Server log needs the admin password (Admin tab).',
footerNote:'Changi Air is a fictional demo. Not affiliated with Changi Airport Group or Singapore Airlines. Demo payment only — no real money, tickets, email or SMS. QR-like codes are decorative patterns, not scannable.',
navSearch:'Search',navStatus:'Status',navTrips:'My Trips',navCheckin:'Check-in',navBaggage:'Baggage',navGuide:'Guide',
navReviews:'Reviews',navAdmin:'Admin',navLogs:'Logs',from:'From',to:'To',date:'Date',leg:'Leg',
selectFlight:'Select',selected:'Selected',seatsLeft:'seats left',duration:'Duration',aircraft:'Aircraft',
chooseSeats:'Choose seats',continueBtn:'Continue to passenger details',passenger:'Passenger',meal:'Meal',
extraBag:'Extra baggage 25kg',loungeAccess:'Lounge access',contact:'Contact',phone:'Phone',promoCode:'Promo code',
applyPromo:'Apply',milesRedeem:'Redeem miles (100 = S$1, max 30% of fare)',payDemo:'Pay (demo) & book',
cardNumber:'Card number (demo)',expiry:'Expiry MM/YY',cvv:'CVV',nameOnCard:'Name on card',
demoPaymentNote:'Demo payment: card is validated in your browser only and is never sent or stored. Try 4242 4242 4242 4242.',
priceBreakdown:'Price breakdown (server-recomputed)',fare:'Fare',taxes:'Taxes & fees (8%)',seatFees:'Seat fees',
extras:'Extras',promoDiscount:'Promo discount',milesDiscount:'Miles discount',total:'Total',milesEarned:'Miles earned',
bookingConfirmed:'Booking confirmed (demo)',eticket:'E-ticket',downloadPrint:'Print / save PDF',cancelBooking:'Cancel booking',
refund:'Demo refund',checkedIn:'Checked in',boardingPass:'Boarding pass',group:'Group',boarding:'Boarding',
seat:'Seat',extraLegroom:'Extra legroom',taken:'Taken',available:'Available',passport:'Passport (optional)',dob:'Date of birth',
noResults:'No flights found for that route/date in the demo schedule.',searching:'Searching…',loading:'Loading…',
welcome:'Welcome',tier:'Tier',milesBalance:'Miles balance',averageRating:'Average rating',noReviews:'No reviews yet — be the first.',
noNotifications:'No notifications yet.',noBookings:'No bookings yet.',demoQr:'Demo QR-like code — not scannable',
perPassenger:'per passenger',free:'Free',statusScheduled:'Scheduled',statusBoarding:'Boarding',statusDeparted:'Departed',
statusDelayed:'Delayed',statusArrived:'Arrived',statusConfirmed:'Confirmed',statusCancelled:'Cancelled',delayedBy:'delayed by',
minutes:'min',updated:'Updated',analytics:'Analytics',revenue:'Revenue (demo)',loadFactor:'Load factor',
salesByRoute:'Sales by route',salesByDay:'Sales by day',flightsAdmin:'Flights (create / update / delete)',
bookingsAdmin:'Bookings',save:'Save',deleteBtn:'Delete',updateStatus:'Update status / gate / delay',
mealStandard:'Standard',mealVegetarian:'Vegetarian',mealVegan:'Vegan',mealHalal:'Halal',mealKosher:'Kosher',mealChild:'Child',mealPremium:'Premium (+S$12)',
bagCheckedIn:'Checked in',bagLoaded:'Loaded',bagInTransit:'In transit',bagArrived:'Arrived',bagOnBelt:'On belt',
copy:'Copy',copied:'Copied',serverLogNeedsAdmin:'Enter the admin password in the Admin tab first, then open Server log.',
offlineAdminNote:'Offline demo admin: data is this browser only.',changeSeatHint:'Tap a free seat to change passenger 1 seat on the first leg (optional), then check in.',
checkinDone:'Check-in complete (demo)',cancelConfirm:'Cancel this demo booking? Refund is calculated by demo fare rules.',
invalidCard:'Please check the demo card number, expiry and CVV.',fillRequired:'Please fill the required fields.',
loginFirst:'Log in to see account bookings and miles.',registered:'Account created — welcome aboard (demo).',
loggedIn:'Logged in.',loggedOut:'Logged out.',reviewAdded:'Review added. Thank you!',searchFirst:'Search and select a flight for every leg first.'},
my:{demoAirline:'DEMO လေကြောင်းလိုင်း',account:'အကောင့်',
demoBanner:'DEMO သာဖြစ်သည် — Changi Air သည် စိတ်ကူးယဉ် demo လေကြောင်းလိုင်းဖြစ်ပြီး Changi Airport သို့မဟုတ် Singapore Airlines နှင့် မသက်ဆိုင်ပါ။ Demo ငွေပေးချေမှု၊ သရုပ်ပြ flight status များ၊ demo ငွေလဲနှုန်းများသာ ဖြစ်သည်။ လက်မှတ်အစစ် မထုတ်ပေးပါ။',
offlineBanner:'Offline demo mode: database မသတ်မှတ်ထားပါ/မရပါ၊ ထို့ကြောင့် ပါဝင်သော demo data နှင့် ဤ browser ၏ local storage ကို သုံးပါသည်။ Booking များကို ဤစက်တွင်သာ သိမ်းပါသည်။',
heroTitle:'Jewel ပုံစံဖြင့် ပျံသန်းပါ — demo တွင်',heroSub:'Singapore hub မှ London, Yangon, Bangkok, Kuala Lumpur, Hong Kong, Tokyo, Sydney နှင့် Dubai သို့။ Demo စျေးနှုန်းများ SGD ဖြင့်။',
oneWay:'အသွားတစ်ကြောင်း',roundTrip:'အသွားအပြန်',multiCity:'မြို့အများ',addLeg:'+ Leg ထည့်ရန်',passengers:'ခရီးသည်များ',cabinClass:'အတန်း',
economy:'Economy',business:'Business',searchFlights:'Flight ရှာရန်',priceCalendar:'စျေးနှုန်း ပြက္ခဒိန်',
promoHint:'Demo promo များ: CHANGI10 = fare 10% လျှော့ · JEWEL15 = 15% လျှော့ · MILES2X = miles နှစ်ဆ',
calendarHint:'နေ့အလိုက် အသက်သာဆုံး demo စျေး။ ရှာရန် နေ့ကို နှိပ်ပါ။',flightStatus:'Flight status ဘုတ်',
simulatedNote:'သရုပ်ပြ status များ — demo သာ',refresh:'Refresh',autoRefresh:'စက္ကန့် ၆၀ တိုင်း အလိုအလျောက် refresh လုပ်ပါသည်။',
flight:'Flight',route:'လမ်းကြောင်း',departure:'ထွက်ခွာ',arrival:'ရောက်ရှိ',terminal:'Terminal',gate:'Gate',status:'Status',
myBookings:'ကျွန်ုပ်၏ booking များ',bookingRef:'Booking reference',lastName:'နောက်ဆုံးအမည်',findBooking:'Booking ရှာရန်',
onlineCheckin:'Online check-in',checkinWindow:'Check-in သည် ပုံမှန်အားဖြင့် မထွက်မီ ၄၈ နာရီအလို ဖွင့်ပါသည်။ ဤ demo တွင် အချိန်မရွေး check in လုပ်နိုင်ပါသည်။',
checkInNow:'ယခု check in လုပ်ရန်',baggageTracking:'အိတ်ခြေရာခံခြင်း',baggageHint:'E-ticket မှ tag နံပါတ်ကို ထည့်ပါ (သရုပ်ပြ timeline, demo)။',
bagTag:'အိတ် tag',track:'ခြေရာခံရန်',airportGuide:'လေဆိပ်လမ်းညွှန် — Changi & Jewel',
guideHint:'အထွေထွေအချက်အလက်သာ (demo လမ်းညွှန်)။ ခရီးမသွားမီ တရားဝင် လေဆိပ်အရင်းအမြစ်များကို စစ်ဆေးပါ။',
currencyConverter:'ငွေကြေးပြောင်းလဲမှု (demo နှုန်းများ)',toCurrency:'သို့',demoRates:'Demo ငွေလဲနှုန်းများ — စျေးကွက်နှုန်းအစစ် မဟုတ်ပါ။',
loyaltyAccount:'Loyalty အကောင့်',loyaltyHint:'Demo booking တိုင်းတွင် miles ရရှိပါသည် (အကွာအဝေးအခြေပြု)။ Miles ၁၀၀ = S$1 လျှော့၊ fare ၏ ၃၀% အထိ။ Silver 15,000 miles၊ Gold 50,000 miles။',
fullName:'အမည်အပြည့်အစုံ',email:'Email',password:'စကားဝှက်',login:'Log in ဝင်ရန်',register:'မှတ်ပုံတင်ရန်',logout:'Log out ထွက်ရန်',
reviews:'လမ်းကြောင်း review များ',rating:'အဆင့်သတ်မှတ်ချက်',yourName:'သင့်အမည်',comment:'မှတ်ချက်',addReview:'Review ထည့်ရန်',
notifications:'အသိပေးချက်များ',markRead:'အားလုံးဖတ်ပြီးအဖြစ် မှတ်ရန်',notifHint:'ဤ demo တွင် app အတွင်းသာ — email/SMS မပို့ပါ။',
adminPanel:'Admin panel',adminPassword:'Admin စကားဝှက်',loadAdmin:'Admin data ဖွင့်ရန်',
adminHint:'Server က shared ADMIN_PASSWORD ကို စစ်ဆေးပါသည် (မသတ်မှတ်ထားလျှင် fail-closed)။ Offline demo mode တွင် စကားဝှက်: demo-admin',
apiLog:'API JSON log',frontendLog:'Frontend',serverLog:'Server',all:'အားလုံး',errors:'အမှားများ',searchLogs:'Log ရှာရန်…',
export:'Export',clear:'ရှင်းလင်းရန်',logHint:'စကားဝှက်၊ token၊ ကတ်နံပါတ်နှင့် CVV များကို ဖျောက်ထားပြီး ဘယ်တော့မှ log မလုပ်ပါ။ Server log အတွက် admin စကားဝှက် လိုအပ်ပါသည် (Admin tab)။',
footerNote:'Changi Air သည် စိတ်ကူးယဉ် demo ဖြစ်သည်။ Changi Airport Group သို့မဟုတ် Singapore Airlines နှင့် မသက်ဆိုင်ပါ။ Demo ငွေပေးချေမှုသာ — ငွေအစစ်၊ လက်မှတ်၊ email သို့မဟုတ် SMS မရှိပါ။ QR ပုံစံကုဒ်များသည် အလှဆင်ပုံစံသာဖြစ်ပြီး scan မရပါ။',
navSearch:'ရှာရန်',navStatus:'Status',navTrips:'ခရီးစဉ်များ',navCheckin:'Check-in',navBaggage:'အိတ်',navGuide:'လမ်းညွှန်',
navReviews:'Review',navAdmin:'Admin',navLogs:'Logs',from:'မှ',to:'သို့',date:'ရက်စွဲ',leg:'Leg',
selectFlight:'ရွေးရန်',selected:'ရွေးပြီး',seatsLeft:'ခုံကျန်',duration:'ကြာချိန်',aircraft:'လေယာဉ်',
chooseSeats:'ခုံရွေးရန်',continueBtn:'ခရီးသည်အချက်အလက်သို့ ဆက်ရန်',passenger:'ခရီးသည်',meal:'အစားအသောက်',
extraBag:'အပိုအိတ် 25kg',loungeAccess:'Lounge ဝင်ခွင့်',contact:'ဆက်သွယ်ရန်',phone:'ဖုန်း',promoCode:'Promo code',
applyPromo:'သုံးရန်',milesRedeem:'Miles သုံးရန် (100 = S$1, fare 30% အထိ)',payDemo:'ငွေပေးချေ (demo) နှင့် book လုပ်ရန်',
cardNumber:'ကတ်နံပါတ် (demo)',expiry:'သက်တမ်း MM/YY',cvv:'CVV',nameOnCard:'ကတ်ပေါ်အမည်',
demoPaymentNote:'Demo ငွေပေးချေမှု: ကတ်ကို browser အတွင်းသာ စစ်ဆေးပြီး ဘယ်တော့မှ မပို့/မသိမ်းပါ။ 4242 4242 4242 4242 စမ်းပါ။',
priceBreakdown:'စျေးနှုန်းအသေးစိတ် (server ပြန်တွက်ထား)',fare:'Fare',taxes:'အခွန်နှင့် အခကြေး (8%)',seatFees:'ခုံခ',
extras:'အပိုများ',promoDiscount:'Promo လျှော့စျေး',milesDiscount:'Miles လျှော့စျေး',total:'စုစုပေါင်း',milesEarned:'ရရှိသော miles',
bookingConfirmed:'Booking အတည်ပြုပြီး (demo)',eticket:'E-ticket',downloadPrint:'Print / PDF သိမ်းရန်',cancelBooking:'Booking ပယ်ဖျက်ရန်',
refund:'Demo ပြန်အမ်းငွေ',checkedIn:'Check in ပြီးပြီ',boardingPass:'Boarding pass',group:'Group',boarding:'Boarding',
seat:'ခုံ',extraLegroom:'ခြေထောက်နေရာ ကျယ်',taken:'ယူပြီး',available:'ရနိုင်သည်',passport:'Passport (ရွေးချယ်နိုင်)',dob:'မွေးသက္ကရာဇ်',
noResults:'ထိုလမ်းကြောင်း/ရက်အတွက် demo schedule တွင် flight မတွေ့ပါ။',searching:'ရှာနေသည်…',loading:'ဖွင့်နေသည်…',
welcome:'ကြိုဆိုပါသည်',tier:'အဆင့်',milesBalance:'Miles လက်ကျန်',averageRating:'ပျမ်းမျှ အဆင့်',noReviews:'Review မရှိသေးပါ — ပထမဆုံးရေးပါ။',
noNotifications:'အသိပေးချက် မရှိသေးပါ။',noBookings:'Booking မရှိသေးပါ။',demoQr:'Demo QR ပုံစံကုဒ် — scan မရပါ',
perPassenger:'ခရီးသည်တစ်ဦးလျှင်',free:'အခမဲ့',statusScheduled:'စီစဉ်ထား',statusBoarding:'Boarding',statusDeparted:'ထွက်ခွာပြီး',
statusDelayed:'နောက်ကျ',statusArrived:'ရောက်ရှိပြီး',statusConfirmed:'အတည်ပြုပြီး',statusCancelled:'ပယ်ဖျက်ပြီး',delayedBy:'နောက်ကျ',
minutes:'မိနစ်',updated:'Update လုပ်ပြီး',analytics:'Analytics',revenue:'ဝင်ငွေ (demo)',loadFactor:'Load factor',
salesByRoute:'လမ်းကြောင်းအလိုက် ရောင်းအား',salesByDay:'နေ့အလိုက် ရောင်းအား',flightsAdmin:'Flight များ (ဖန်တီး / ပြင် / ဖျက်)',
bookingsAdmin:'Booking များ',save:'သိမ်းရန်',deleteBtn:'ဖျက်ရန်',updateStatus:'Status / gate / delay ပြင်ရန်',
mealStandard:'ပုံမှန်',mealVegetarian:'သက်သတ်လွတ်',mealVegan:'Vegan',mealHalal:'Halal',mealKosher:'Kosher',mealChild:'ကလေး',mealPremium:'Premium (+S$12)',
bagCheckedIn:'Check in ပြီးပြီ',bagLoaded:'တင်ပြီး',bagInTransit:'လမ်းခရီးတွင်',bagArrived:'ရောက်ရှိပြီး',bagOnBelt:'Belt ပေါ်တွင်',
copy:'Copy',copied:'Copy ပြီးပြီ',serverLogNeedsAdmin:'Admin tab တွင် admin စကားဝှက် အရင်ထည့်ပြီး Server log ဖွင့်ပါ။',
offlineAdminNote:'Offline demo admin: data သည် ဤ browser တွင်သာ ဖြစ်သည်။',changeSeatHint:'ပထမ leg တွင် ခရီးသည် ၁ ခုံ ပြောင်းရန် လွတ်သောခုံကို နှိပ်ပါ (ရွေးချယ်နိုင်)၊ ထို့နောက် check in လုပ်ပါ။',
checkinDone:'Check-in ပြီးဆုံးပြီ (demo)',cancelConfirm:'ဤ demo booking ကို ပယ်ဖျက်မလား? ပြန်အမ်းငွေကို demo fare စည်းမျဉ်းဖြင့် တွက်ပါသည်။',
invalidCard:'Demo ကတ်နံပါတ်၊ သက်တမ်းနှင့် CVV ကို စစ်ဆေးပါ။',fillRequired:'လိုအပ်သော အကွက်များကို ဖြည့်ပါ။',
loginFirst:'အကောင့် booking နှင့် miles ကြည့်ရန် log in ဝင်ပါ။',registered:'အကောင့် ဖန်တီးပြီး — ကြိုဆိုပါသည် (demo)။',
loggedIn:'Log in ဝင်ပြီး။',loggedOut:'Log out ထွက်ပြီး။',reviewAdded:'Review ထည့်ပြီး။ ကျေးဇူးတင်ပါသည်!',searchFirst:'Leg တိုင်းအတွက် flight ရှာပြီး ရွေးပါ။'}
};

/* ================= Demo data (mirrors api/_airline.js for offline fallback) ================= */
const AIRPORTS={SIN:'Singapore',LHR:'London',RGN:'Yangon',BKK:'Bangkok',KUL:'Kuala Lumpur',HKG:'Hong Kong',NRT:'Tokyo',SYD:'Sydney',DXB:'Dubai'};
const ROUTE_DATA={LHR:{km:10884,dur:805,econ:720},RGN:{km:1925,dur:175,econ:210},BKK:{km:1417,dur:135,econ:160},
KUL:{km:315,dur:65,econ:85},HKG:{km:2557,dur:245,econ:280},NRT:{km:5312,dur:420,econ:520},SYD:{km:6300,dur:470,econ:560},DXB:{km:5835,dur:440,econ:540}};
const AIRCRAFT=['Airbus A350-900','Boeing 787-10','Airbus A380-800','Boeing 777-300ER'];
const PROMOS={CHANGI10:{type:'percent',value:10},MILES2X:{type:'miles',value:2},JEWEL15:{type:'percent',value:15}};
const RATES={SGD:1,USD:0.74,EUR:0.68,GBP:0.58,MMK:1550,JPY:115,AUD:1.13};
const SYMBOLS={SGD:'S$',USD:'US$',EUR:'€',GBP:'£',MMK:'Ks ',JPY:'¥',AUD:'A$'};
const EXTRAS={extraBag:35,lounge:45,premiumMeal:12};
const GUIDE=[
{id:'t1',name:'Terminal 1',desc:'General info (demo guide): gardens, cinema, pool, transit hotel. Check official sources before travel.',items:['Cactus Garden','Cinema','Swimming pool (paid)','Transit hotel']},
{id:'t2',name:'Terminal 2',desc:'General info (demo guide): sunflower garden, entertainment deck, orchid garden.',items:['Sunflower Garden','Entertainment Deck','Orchid Garden','Family zone']},
{id:'t3',name:'Terminal 3',desc:'General info (demo guide): butterfly garden, slide, movie theatre. Changi Air demo hub.',items:['Butterfly Garden','The Slide','Movie Theatre','Changi Air demo desks']},
{id:'t4',name:'Terminal 4',desc:'General info (demo guide): automated check-in, heritage zone, petalcloud.',items:['Automated check-in','Heritage Zone','Petalcloud']},
{id:'jewel',name:'Jewel',desc:'General info (demo guide): Rain Vortex waterfall, Canopy Park, shops and dining landside.',items:['Rain Vortex','Canopy Park','Shops & dining','Early check-in lounge']},
{id:'lounges',name:'Lounges',desc:'General info (demo guide): pay-per-use and airline lounges in each terminal; access rules vary.',items:['Pay-per-use lounges','Business lounges','Shower facilities','Quiet rest areas']},
{id:'transfer',name:'Transfer tips',desc:'General info only: allow generous connection time, check visa/transit rules, keep documents handy, follow airport signage.',items:['Minimum connection: check your ticket','Skytrain between T1-T3','Free transit tour may be offered by airport (check eligibility)','Keep boarding pass + passport ready']}];

function hashStr(s){let h=2166136261;const str=String(s);for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const pad=n=>String(n).padStart(2,'0');
function addMin(t,mins){const[a,b]=t.split(':').map(Number);let tot=(a*60+b+mins)%1440;if(tot<0)tot+=1440;return pad(Math.floor(tot/60))+':'+pad(tot%60);}
function seedFlights(){const out=[];let n=100;
  for(const dest of Object.keys(ROUTE_DATA)){const r=ROUTE_DATA[dest];
    for(let k=0;k<2;k++){
      const dep=pad(([8,19][k]+hashStr(dest+k)%3)%24)+':'+pad((hashStr(dest+'m'+k)%4)*15);
      out.push({flight_no:'CA'+(n++),origin:'SIN',dest,dep_time:dep,arr_time:addMin(dep,r.dur+35),duration_min:r.dur,
        aircraft:AIRCRAFT[hashStr(dest+k)%4],base_econ:r.econ+k*40,base_biz:Math.round((r.econ*2.9+k*120)/10)*10,
        terminal:['T1','T2','T3','T4'][hashStr(dest+k)%4],gate:'A'+(1+hashStr(dest+'g'+k)%28),distance_km:r.km,active:true});
      const rdep=pad(([10,22][k]+hashStr(dest+'r'+k)%3)%24)+':'+pad((hashStr(dest+'rm'+k)%4)*15);
      out.push({flight_no:'CA'+(n++),origin:dest,dest:'SIN',dep_time:rdep,arr_time:addMin(rdep,r.dur+35),duration_min:r.dur,
        aircraft:AIRCRAFT[hashStr(dest+'r'+k)%4],base_econ:r.econ+15+k*40,base_biz:Math.round((r.econ*2.9+60+k*120)/10)*10,
        terminal:'T1',gate:'B'+(1+hashStr(dest+'rg'+k)%24),distance_km:r.km,active:true});
    }}
  return out;}
function priceFor(f,date,cls){const base=cls==='business'?Number(f.base_biz):Number(f.base_econ);
  let factor=0.85+(hashStr(f.flight_no+'|'+date+'|'+cls)%61)/100;
  const d=new Date(date+'T00:00:00Z');const dow=d.getUTCDay();if(dow===0||dow===6)factor*=1.15;
  const ahead=Math.floor((d-new Date(new Date().toISOString().slice(0,10)+'T00:00:00Z'))/86400000);
  if(ahead>=0&&ahead<3)factor*=1.35;else if(ahead>=0&&ahead<7)factor*=1.18;else if(ahead>60)factor*=0.92;
  return Math.round(base*factor);}
function seatFee(seat,cls){if(!seat)return 0;const row=parseInt(seat,10);
  if(cls==='business')return 20;if(row===5||row===12)return 25;if(row>=6&&row<=8)return 10;return 0;}
function enrich(f,date,cls,booked){const cap=cls==='business'?16:156;
  const taken=Math.min(cap-1,Math.floor(cap*(0.25+(hashStr(f.flight_no+'|'+date+'|taken|'+cls)%50)/100)));
  const bk=(booked||[]).filter(s=>s.flightNo===f.flight_no&&s.date===date).length;
  return{flightNo:f.flight_no,origin:f.origin,dest:f.dest,originCity:AIRPORTS[f.origin]||f.origin,destCity:AIRPORTS[f.dest]||f.dest,
    date,depTime:f.dep_time,arrTime:f.arr_time,durationMin:Number(f.duration_min),aircraft:f.aircraft,terminal:f.terminal,
    gate:f.gate,distanceKm:Number(f.distance_km||0),class:cls,priceSGD:priceFor(f,date,cls),
    econPriceSGD:priceFor(f,date,'economy'),bizPriceSGD:priceFor(f,date,'business'),
    seatsAvailable:Math.max(0,cap-taken-bk),demo:true};}
function seatMapData(flightNo,date,cls,booked){const bk=new Set((booked||[]).filter(s=>s.flightNo===flightNo&&s.date===date).map(s=>s.seat));
  const rows=[];const mk=(row,letters,cabin)=>letters.map(L=>{const seat=row+L;
    return{seat,row,letter:L,cabin,taken:bk.has(seat)||(hashStr(flightNo+'|'+date+'|'+seat)%100)<38,
      extraLegroom:(row===5||row===12),fee:seatFee(seat,cabin)};});
  if(cls==='business'){for(let r=1;r<=4;r++)rows.push({row:r,cabin:'business',seats:mk(r,['A','C','D','F'],'business')});}
  else{for(let r=5;r<=30;r++)rows.push({row:r,cabin:'economy',seats:mk(r,['A','B','C','D','E','F'],'economy')});}
  return{flightNo,date,class:cls,rows};}
function computeQuoteLocal(input,flights){
  const byNo={};flights.forEach(f=>byNo[f.flight_no]=f);
  const cls=input.class==='business'?'business':'economy';
  const paxCount=Math.max(1,Math.min(9,Number(input.passengerCount)||1));
  const legs=input.legs.map(l=>enrich(byNo[l.flightNo],l.date,cls));
  const farePerPax=legs.reduce((s,l)=>s+l.priceSGD,0);const fare=farePerPax*paxCount;
  let seatFees=0,extrasTotal=0;const seatDetail=[],extrasDetail=[];
  (input.passengers||[]).forEach((p,i)=>{(p.seats||[]).forEach(s=>{const fee=seatFee(s.seat,cls);seatFees+=fee;seatDetail.push({passenger:i,...s,fee});});
    if(p.extraBag){extrasTotal+=EXTRAS.extraBag;extrasDetail.push({passenger:i,item:'extraBag',amount:EXTRAS.extraBag});}
    if(p.lounge){extrasTotal+=EXTRAS.lounge;extrasDetail.push({passenger:i,item:'lounge',amount:EXTRAS.lounge});}
    if(p.meal==='premium'){extrasTotal+=EXTRAS.premiumMeal;extrasDetail.push({passenger:i,item:'premiumMeal',amount:EXTRAS.premiumMeal});}});
  const promo=PROMOS[String(input.promo||'').toUpperCase()]?String(input.promo).toUpperCase():null;
  const promoDiscount=promo&&PROMOS[promo].type==='percent'?Math.round(fare*PROMOS[promo].value/100):0;
  let milesUsed=Math.max(0,Math.floor(Number(input.milesUsed)||0));
  const maxVal=Math.floor((fare-promoDiscount)*0.3);if(milesUsed>maxVal*100)milesUsed=maxVal*100;
  if(input.availableMiles!=null&&milesUsed>input.availableMiles)milesUsed=Math.floor(input.availableMiles/100)*100;
  const milesDiscount=Math.floor(milesUsed/100);const taxes=Math.round(fare*0.08);
  let milesEarned=Math.round(legs.reduce((s,l)=>s+l.distanceKm,0)*(cls==='business'?1.5:1));
  if(promo==='MILES2X')milesEarned*=2;
  return{legs,class:cls,passengerCount:paxCount,farePerPax,fare,taxes,seatFees,seatDetail,extrasTotal,extrasDetail,
    promo,promoDiscount,milesUsed,milesDiscount,totalSGD:Math.max(0,fare+taxes+seatFees+extrasTotal-promoDiscount-milesDiscount),
    milesEarned,currency:'SGD',demo:true};}
function refundLocal(booking){const first=(booking.legs||[])[0];if(!first)return{refundSGD:0,percent:0,reason:''};
  const dep=new Date(first.date+'T'+(first.depTime||'08:00')+':00Z');const hours=(dep-new Date())/3600000;
  const biz=booking.class==='business';let pct;if(hours>72)pct=biz?90:70;else if(hours>24)pct=biz?70:40;else if(hours>0)pct=biz?40:10;else pct=0;
  const extrasRefund=hours>24?Number(booking.extrasSGD||0):0;
  const refund=Math.min(Number(booking.totalSGD||0),Math.round((Number(booking.fareSGD||0)+Number(booking.taxesSGD||0))*pct/100)+extrasRefund);
  return{refundSGD:refund,percent:pct,hoursToDeparture:Math.round(hours),extrasRefundSGD:extrasRefund,
    reason:'Demo fare rules: '+(biz?'Business':'Economy')+' '+pct+'% of fare+taxes'+(hours>24?', extras fully refunded':', extras non-refundable within 24h')+'.'};}
function simStatus(f,dateStr){const now=new Date();const dep=new Date(dateStr+'T'+f.dep_time+':00Z');
  const arr=new Date(dep.getTime()+(Number(f.duration_min)+35)*60000);
  const delay=f.delay_min!=null?Number(f.delay_min):(hashStr(f.flight_no+'|'+dateStr+'|delay')%10===0?35+(hashStr(f.flight_no+dateStr)%50):0);
  const depEff=new Date(dep.getTime()+delay*60000);let status;
  if(f.status_override)status=f.status_override;else if(now>=arr)status='arrived';
  else if(now>=depEff)status='departed';else if(now>=new Date(depEff.getTime()-45*60000))status='boarding';
  else if(delay>=30)status='delayed';else status='scheduled';
  return{flightNo:f.flight_no,origin:f.origin,dest:f.dest,date:dateStr,depTime:f.dep_time,arrTime:f.arr_time,
    terminal:f.terminal,gate:f.gate,aircraft:f.aircraft,status,delayMin:delay,boardingTime:addMin(f.dep_time,delay-45),simulated:true};}
function bagTimeline(tag,booking){const now=new Date();const first=(booking.legs||[])[0]||{};
  const dep=first.date?new Date(first.date+'T'+(first.depTime||'08:00')+':00Z'):now;
  const arr=new Date(dep.getTime()+((first.durationMin||180)+35)*60000);
  const steps=['checked-in','loaded','in-transit','arrived','on-belt'];let idx=0;
  if(now>=new Date(dep.getTime()-3600000))idx=1;if(now>=dep)idx=2;if(now>=arr)idx=3;
  if(now>=new Date(arr.getTime()+1800000))idx=4;
  return{tag,bookingRef:booking.ref,status:steps[idx],steps:steps.map((s,i)=>({step:s,done:i<=idx})),simulated:true};}

/* ================= State / storage ================= */
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const prefs=Object.assign({lang:'en',theme:'light',currency:'SGD'},store.get('ca_prefs',{}));
const state={offline:false,view:'search',tripType:'oneway',user:null,token:store.get('ca_token',null),
  results:[],selected:{},seats:{},activePax:0,quote:null,booking:null,ciBooking:null,ciSeatChange:null,
  adminPass:'',logTab:'frontend',serverLogs:[],statusTimer:null,lastEmail:store.get('ca_last_email','')};
function t(k){return (I18N[prefs.lang]&&I18N[prefs.lang][k])||I18N.en[k]||k;}
function savePrefs(){store.set('ca_prefs',prefs);}
function money(sgd){const cur=prefs.currency;const v=Number(sgd||0)*RATES[cur];
  const dec=(cur==='MMK'||cur==='JPY')?0:2;
  return SYMBOLS[cur]+v.toLocaleString('en-SG',{minimumFractionDigits:dec,maximumFractionDigits:dec});}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.remove('hidden');
  clearTimeout(toast._h);toast._h=setTimeout(()=>el.classList.add('hidden'),3400);}
function h(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;
  if(text!=null)el.textContent=text;return el;}
function btn(label,cls,onClick){const b=h('button',cls||'btn',label);b.type='button';
  if(onClick)b.addEventListener('click',onClick);return b;}
function field(labelText,input){const l=h('label');l.append(h('span',null,labelText),input);return l;}
function inputEl(type,value,ph){const i=document.createElement('input');i.type=type||'text';
  if(value!=null)i.value=value;if(ph)i.placeholder=ph;return i;}
function selectEl(options,value){const s=document.createElement('select');
  options.forEach(o=>{const op=h('option',null,o.label);op.value=o.value;s.append(op);});
  if(value!=null)s.value=value;return s;}
function airportOptions(sel){return Object.keys(AIRPORTS).map(c=>({value:c,label:c+' — '+AIRPORTS[c]}));}
function todayPlus(days){const d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,10);}

/* ================= API layer + frontend log ================= */
const SECRET_RE=/pass(word)?|token|card|cvv|cvc|authorization|secret|session|passport|admin/i;
function redact(v,depth){depth=depth||0;if(depth>6)return'[truncated]';
  if(Array.isArray(v))return v.slice(0,50).map(x=>redact(x,depth+1));
  if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v))o[k]=SECRET_RE.test(k)?'[redacted]':redact(v[k],depth+1);return o;}
  if(typeof v==='string'&&v.length>500)return v.slice(0,500)+'…';return v;}
function truncForLog(obj){const str=JSON.stringify(obj||{});if(str.length<=4096)return obj;return{truncated:str.slice(0,4096)};}
function pushLog(entry){const logs=store.get('ca_logs',[]);logs.unshift(entry);
  store.set('ca_logs',logs.slice(0,200));if(state.view==='logs'&&state.logTab==='frontend')renderLogs();}
async function api(action,opts){
  opts=opts||{};const method=opts.method||(opts.body?'POST':'GET');const started=Date.now();
  let status=0,payload=null;
  if(state.offline&&action!=='status'){
    try{payload=await localApi(action,opts.body||{});status=200;}
    catch(e){status=e.status||400;payload={ok:false,error:e.message};}
    pushLog({time:new Date().toISOString(),action,method:'LOCAL',status,durationMs:Date.now()-started,
      request:redact(opts.body||{}),response:redact(truncForLog(payload))});
    if(!payload.ok)throw new Error(payload.error||'Error');
    return payload;
  }
  try{
    const headers={'Content-Type':'application/json'};
    if(state.token)headers['x-session-token']=state.token;
    if(opts.admin)headers['x-admin-password']=state.adminPass;
    const res=await fetch('/api/airline?action='+encodeURIComponent(action),
      {method,headers,body:opts.body?JSON.stringify(opts.body):undefined});
    status=res.status;payload=await res.json().catch(()=>({ok:false,error:'Bad response'}));
  }catch(e){status=0;payload={ok:false,error:'Network unreachable'};}
  pushLog({time:new Date().toISOString(),action,method,status,durationMs:Date.now()-started,
    request:redact(opts.body||{}),response:redact(truncForLog(payload))});
  if(status===503&&action!=='status'){setOffline(true);return api(action,opts);}
  if(!payload||!payload.ok)throw new Error((payload&&payload.error)||('Request failed ('+status+')'));
  return payload;
}
function setOffline(v){state.offline=v;$('offlineBanner').classList.toggle('hidden',!v);}

/* ================= Offline local API ================= */
function localFlights(){return store.get('ca_flights',null)||seedFlights();}
function saveLocalFlights(f){store.set('ca_flights',f);}
function localBookings(){return store.get('ca_bookings',[]);}
function saveLocalBookings(b){store.set('ca_bookings',b);}
function localBookedSeats(){const out=[];localBookings().filter(b=>b.status==='confirmed')
  .forEach(b=>b.passengers.forEach(p=>(p.seats||[]).forEach(s=>out.push(s))));return out;}
function localNotify(n){const all=store.get('ca_notifs',[]);
  all.unshift({id:Date.now()+Math.random(),isRead:false,createdAt:new Date().toISOString(),...n});
  store.set('ca_notifs',all.slice(0,100));updateNotifBadge();}
function lastNameOf(name){const p=String(name||'').trim().split(/\s+/);return(p[p.length-1]||'').toLowerCase();}
function findLocalBooking(ref,lastName){const b=localBookings().find(x=>x.ref===String(ref||'').toUpperCase());
  if(!b)return null;if(lastName!=null){const ln=String(lastName).trim().toLowerCase();
    if(lastNameOf(b.contactName)!==ln&&!b.passengers.some(p=>lastNameOf(p.name)===ln))return null;}
  return b;}
async function sha256Hex(s){const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  return[...new Uint8Array(buf)].map(x=>x.toString(16).padStart(2,'0')).join('');}
function tierFor(m){return m>=50000?'Gold':m>=15000?'Silver':'Member';}
function publicLocalUser(u){return{id:u.id,email:u.email,name:u.name,miles:u.miles,tier:tierFor(u.miles)};}
function localUserFromToken(){const users=store.get('ca_users',[]);
  return users.find(u=>u.sessionToken&&u.sessionToken===state.token)||null;}
function errWith(msg,status){const e=new Error(msg);e.status=status||400;return e;}

async function localApi(action,input){
  const flights=localFlights();
  switch(action){
    case 'search':{const cls=input.class==='business'?'business':'economy';const booked=localBookedSeats();
      return{ok:true,results:input.legs.map(leg=>({origin:leg.origin,dest:leg.dest,date:leg.date,
        options:flights.filter(f=>f.active!==false&&f.origin===leg.origin&&f.dest===leg.dest)
          .map(f=>enrich(f,leg.date,cls,booked)).sort((a,b)=>a.priceSGD-b.priceSGD)}))};}
    case 'calendar':{const cls=input.class==='business'?'business':'economy';
      const fs=flights.filter(f=>f.origin===input.origin&&f.dest===input.dest);
      const[y,m]=input.month.split('-').map(Number);const days=new Date(Date.UTC(y,m,0)).getUTCDate();const out=[];
      for(let d=1;d<=days;d++){const date=input.month+'-'+pad(d);
        const prices=fs.map(f=>priceFor(f,date,cls));out.push({date,cheapestSGD:prices.length?Math.min(...prices):null});}
      return{ok:true,origin:input.origin,dest:input.dest,month:input.month,days};}
    case 'seatmap':return{ok:true,seatmap:seatMapData(input.flightNo,input.date,
      input.class==='business'?'business':'economy',localBookedSeats())};
    case 'quote':{const u=localUserFromToken();
      return{ok:true,quote:computeQuoteLocal({...input,availableMiles:u?u.miles:0},flights)};}
    case 'book':{
      const u=localUserFromToken();
      const quote=computeQuoteLocal({...input,passengerCount:input.passengers.length,availableMiles:u?u.miles:0},flights);
      if(quote.milesUsed>0&&!u)throw errWith('Login required to redeem miles',401);
      const taken=new Set(localBookedSeats().map(s=>s.flightNo+'|'+s.date+'|'+s.seat));
      for(const p of input.passengers)for(const s of(p.seats||[])){
        if(taken.has(s.flightNo+'|'+s.date+'|'+s.seat))throw errWith('Seat '+s.seat+' just taken',409);
        const sm=seatMapData(s.flightNo,s.date,quote.class,[]);
        const f=sm.rows.flatMap(r=>r.seats).find(x=>x.seat===s.seat);
        if(f&&f.taken)throw errWith('Seat '+s.seat+' is taken',409);}
      const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let ref='';
      const rnd=new Uint8Array(6);crypto.getRandomValues(rnd);
      for(let i=0;i<6;i++)ref+=chars[rnd[i]%chars.length];
      const booking={ref,status:'confirmed',checkedIn:false,class:quote.class,tripType:input.tripType||'oneway',
        contactName:input.contactName,email:input.email,phone:input.phone||'',legs:quote.legs,
        fareSGD:quote.fare,taxesSGD:quote.taxes,extrasSGD:quote.seatFees+quote.extrasTotal,totalSGD:quote.totalSGD,
        promo:quote.promo,milesUsed:quote.milesUsed,milesEarned:quote.milesEarned,refundSGD:null,
        userEmail:u?u.email:null,createdAt:new Date().toISOString(),
        passengers:input.passengers.map((p,i)=>({name:p.name,dob:p.dob||null,meal:p.meal||'standard',
          seats:p.seats||[],extraBag:!!p.extraBag,lounge:!!p.lounge,
          baggageTag:'CA'+String(100000+(hashStr(ref+'|bag|'+i)%900000))})),demo:true};
      const all=localBookings();all.unshift(booking);saveLocalBookings(all);
      if(u){const users=store.get('ca_users',[]);const me=users.find(x=>x.id===u.id);
        me.miles=Math.max(0,me.miles-quote.milesUsed)+quote.milesEarned;store.set('ca_users',users);
        state.user=publicLocalUser(me);}
      localNotify({type:'booking_confirmed',bookingRef:ref,email:booking.email,
        title:'Booking confirmed (demo) '+ref,body:'Total '+money(quote.totalSGD)+'. Demo payment — no real charge.'});
      return{ok:true,booking,quote,baggageTags:booking.passengers.map(p=>p.baggageTag)};}
    case 'booking':{const b=findLocalBooking(input.ref,input.lastName);
      if(!b)throw errWith('Booking not found for that reference + last name',404);return{ok:true,booking:b};}
    case 'my_bookings':{const u=localUserFromToken();if(!u)throw errWith('Login required',401);
      return{ok:true,bookings:localBookings().filter(b=>b.userEmail===u.email)};}
    case 'cancel':{const b=findLocalBooking(input.ref,input.lastName);
      if(!b)throw errWith('Booking not found',404);
      if(b.status==='cancelled')throw errWith('Already cancelled',409);
      const refund=refundLocal(b);b.status='cancelled';b.refundSGD=refund.refundSGD;
      saveLocalBookings(localBookings().map(x=>x.ref===b.ref?b:x));
      if(b.userEmail){const users=store.get('ca_users',[]);const me=users.find(x=>x.email===b.userEmail);
        if(me){me.miles=Math.max(0,me.miles-b.milesEarned)+b.milesUsed;store.set('ca_users',users);}}
      localNotify({type:'booking_cancelled',bookingRef:b.ref,email:b.email,
        title:'Booking cancelled (demo) '+b.ref,body:'Demo refund '+money(refund.refundSGD)+'. No real money moves.'});
      return{ok:true,booking:b,refund};}
    case 'checkin':{const b=findLocalBooking(input.ref,input.lastName);
      if(!b)throw errWith('Booking not found',404);
      if(b.status==='cancelled')throw errWith('Booking is cancelled',409);
      (input.seatChanges||[]).forEach(ch=>{const p=b.passengers[ch.passenger||0];if(!p)return;
        p.seats=(p.seats||[]).map(s=>s.flightNo===ch.flightNo?{...s,seat:ch.seat}:s);});
      b.checkedIn=true;saveLocalBookings(localBookings().map(x=>x.ref===b.ref?b:x));
      const passes=b.passengers.map((p,i)=>({passenger:p.name,ref:b.ref,legs:b.legs.map(leg=>{
        const f=flights.find(x=>x.flight_no===leg.flightNo)||{dep_time:leg.depTime,duration_min:leg.durationMin,gate:leg.gate,terminal:leg.terminal};
        const st=simStatus({...f,flight_no:leg.flightNo},leg.date);
        return{flightNo:leg.flightNo,origin:leg.origin,dest:leg.dest,date:leg.date,depTime:leg.depTime,
          seat:(p.seats||[]).find(s=>s.flightNo===leg.flightNo)?.seat||'—',gate:st.gate,terminal:st.terminal,
          boardingTime:st.boardingTime,group:b.class==='business'?1:2+(i%3),baggageTag:p.baggageTag};})}));
      localNotify({type:'checkin',bookingRef:b.ref,email:b.email,title:'Checked in (demo) '+b.ref,
        body:'Boarding pass ready. Demo allows check-in anytime; real window opens 48h before departure.'});
      return{ok:true,booking:b,boardingPasses:passes};}
    case 'status_board':{const date=input.date||new Date().toISOString().slice(0,10);
      const board=flights.filter(f=>f.active!==false).map(f=>simStatus(f,date))
        .sort((a,b)=>a.depTime.localeCompare(b.depTime));
      board.filter(x=>x.delayMin>=30).forEach(x=>{
        localBookings().filter(b=>b.status==='confirmed'&&b.legs.some(l=>l.flightNo===x.flightNo&&l.date===date))
          .forEach(b=>{const notifs=store.get('ca_notifs',[]);
            const title='Delay alert (simulated) '+x.flightNo;
            if(!notifs.some(n=>n.bookingRef===b.ref&&n.title===title&&n.createdAt.slice(0,10)===date))
              localNotify({type:'delay',bookingRef:b.ref,email:b.email,title,
                body:'Flight '+x.flightNo+' delayed about '+x.delayMin+' min (simulated). Boarding '+x.boardingTime+', gate '+x.gate+'.'});});});
      return{ok:true,date,flights:board,simulated:true};}
    case 'baggage':{const tag=String(input.tag||'').toUpperCase();
      for(const b of localBookings()){const p=b.passengers.find(x=>x.baggageTag===tag);
        if(p)return{ok:true,baggage:{...bagTimeline(tag,b),passenger:p.name}};}
      throw errWith('Baggage tag not found',404);}
    case 'register':{const users=store.get('ca_users',[]);
      const email=String(input.email||'').toLowerCase();
      if(users.some(u=>u.email===email))throw errWith('Email already registered',409);
      if(String(input.password||'').length<8)throw errWith('Password must be at least 8 characters',400);
      const salt=Math.random().toString(36).slice(2)+Date.now().toString(36);
      const u={id:Date.now(),email,name:input.name,salt,miles:0,
        passHash:await sha256Hex(salt+'|'+input.password),sessionToken:null};
      const token=await sha256Hex(email+'|'+Date.now()+'|'+Math.random());
      u.sessionToken=token;users.push(u);store.set('ca_users',users);
      return{ok:true,user:publicLocalUser(u),token};}
    case 'login':{const users=store.get('ca_users',[]);
      const u=users.find(x=>x.email===String(input.email||'').toLowerCase());
      if(!u||u.passHash!==await sha256Hex(u.salt+'|'+input.password))throw errWith('Invalid email or password',401);
      const token=await sha256Hex(u.email+'|'+Date.now()+'|'+Math.random());
      u.sessionToken=token;store.set('ca_users',users);
      return{ok:true,user:publicLocalUser(u),token};}
    case 'logout':{const users=store.get('ca_users',[]);const u=localUserFromToken();
      if(u){u.sessionToken=null;store.set('ca_users',users);}return{ok:true};}
    case 'me':{const u=localUserFromToken();if(!u)throw errWith('Not logged in',401);
      return{ok:true,user:publicLocalUser(u)};}
    case 'reviews':{const all=store.get('ca_reviews',[]);
      const list=input.route?all.filter(r=>r.route===input.route):all;
      return{ok:true,reviews:list,average:list.length?Math.round(list.reduce((s,r)=>s+r.rating,0)/list.length*10)/10:null,count:list.length};}
    case 'add_review':{const all=store.get('ca_reviews',[]);
      const review={id:Date.now(),route:input.route,rating:Number(input.rating),name:input.name||'Anonymous',
        comment:input.comment||'',createdAt:new Date().toISOString()};
      all.unshift(review);store.set('ca_reviews',all);return{ok:true,review};}
    case 'notifications':{const u=localUserFromToken();const email=u?u.email:(input.email||state.lastEmail);
      const all=store.get('ca_notifs',[]);
      return{ok:true,notifications:email?all.filter(n=>!n.email||n.email===email):all};}
    case 'notifications_read':{const all=store.get('ca_notifs',[]);all.forEach(n=>n.isRead=true);
      store.set('ca_notifs',all);return{ok:true};}
    case 'admin_flights':return{ok:true,flights};
    case 'admin_flight_save':{const f=input.flight;const idx=flights.findIndex(x=>x.flight_no===f.flight_no);
      if(idx>=0)flights[idx]={...flights[idx],...f,active:true};else flights.push({...f,active:true});
      saveLocalFlights(flights);return{ok:true,flights};}
    case 'admin_flight_delete':{const f=flights.find(x=>x.flight_no===input.flightNo);
      if(f)f.active=false;saveLocalFlights(flights);return{ok:true,flights};}
    case 'admin_bookings':return{ok:true,bookings:localBookings()};
    case 'admin_booking_status':{const all=localBookings();const b=all.find(x=>x.ref===input.ref);
      if(b)b.status=input.status;saveLocalBookings(all);return{ok:true,booking:b};}
    case 'admin_flight_status':{const f=flights.find(x=>x.flight_no===input.flightNo);
      if(f){f.status_override=input.statusOverride||null;if(input.gate)f.gate=input.gate;
        f.delay_min=input.delayMin==null?null:Number(input.delayMin);}
      saveLocalFlights(flights);return{ok:true,flights};}
    case 'admin_analytics':{const all=localBookings();
      const byRouteMap={},byDayMap={};
      all.forEach(b=>{const r=b.legs[0]?b.legs[0].origin+'-'+b.legs[0].dest:'?';
        byRouteMap[r]=byRouteMap[r]||{route:r,n:0,revenue:0};byRouteMap[r].n++;byRouteMap[r].revenue+=b.totalSGD;
        const d=String(b.createdAt||'').slice(0,10);byDayMap[d]=byDayMap[d]||{day:d,n:0,revenue:0};
        byDayMap[d].n++;byDayMap[d].revenue+=b.totalSGD;});
      const pax=all.reduce((s,b)=>s+b.passengers.length,0);
      return{ok:true,analytics:{bookings:all.length,revenueSGD:all.reduce((s,b)=>s+b.totalSGD,0),
        cancelled:all.filter(b=>b.status==='cancelled').length,passengers:pax,
        flights:flights.filter(f=>f.active!==false).length,
        loadFactorPct:Math.min(100,Math.round(pax/Math.max(1,flights.length*172)*1000)/10),
        byRoute:Object.values(byRouteMap).sort((a,b)=>b.n-a.n),
        byDay:Object.values(byDayMap).sort((a,b)=>a.day.localeCompare(b.day))}};}
    case 'api_log':throw errWith('Server log unavailable in offline demo mode',503);
    case 'api_log_clear':throw errWith('Server log unavailable in offline demo mode',503);
    default:throw errWith('Unknown action '+action,400);
  }
}

/* ================= QR-like decorative code ================= */
function qrSvg(seedText,size){
  size=size||132;const N=21,cell=size/N;let seed=hashStr(seedText);
  const rnd=()=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return seed/4294967296;};
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',size);svg.setAttribute('height',size);
  svg.setAttribute('viewBox','0 0 '+size+' '+size);svg.setAttribute('role','img');
  svg.setAttribute('aria-label',t('demoQr'));
  const rect=(x,y,w,hgt,fill)=>{const r=document.createElementNS('http://www.w3.org/2000/svg','rect');
    r.setAttribute('x',x);r.setAttribute('y',y);r.setAttribute('width',w);r.setAttribute('height',hgt);
    r.setAttribute('fill',fill);svg.append(r);};
  rect(0,0,size,size,'#ffffff');
  const finder=(fx,fy)=>{rect(fx*cell,fy*cell,7*cell,7*cell,'#062a5e');rect((fx+1)*cell,(fy+1)*cell,5*cell,5*cell,'#ffffff');rect((fx+2)*cell,(fy+2)*cell,3*cell,3*cell,'#c9a227');};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const inFinder=(x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);
    if(!inFinder&&rnd()<0.44)rect(x*cell,y*cell,cell,cell,'#062a5e');
  }
  finder(0,0);finder(N-7,0);finder(0,N-7);
  return svg;
}
function qrBox(seedText){const box=h('div','qr-box');box.append(qrSvg(seedText),h('div',null,t('demoQr')));return box;}

/* ================= Navigation / i18n / theme ================= */
const NAV=[['search','✈','navSearch'],['status','🛫','navStatus'],['trips','🧳','navTrips'],
['checkin','🎫','navCheckin'],['baggage','🧳','navBaggage'],['guide','🌴','navGuide'],
['reviews','⭐','navReviews'],['admin','🛠','navAdmin'],['logs','🧾','navLogs']];
function showView(view){
  state.view=view;
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  const el=document.getElementById('view-'+view);if(el)el.classList.remove('hidden');
  document.querySelectorAll('#topNav button,#bottomNav button').forEach(b=>
    b.classList.toggle('active',b.dataset.view===view));
  if(state.statusTimer){clearInterval(state.statusTimer);state.statusTimer=null;}
  if(view==='status'){loadStatus();state.statusTimer=setInterval(loadStatus,60000);}
  if(view==='trips')loadMyBookings();
  if(view==='guide')renderGuide();
  if(view==='reviews')loadReviews();
  if(view==='notifications')loadNotifications();
  if(view==='logs')renderLogs();
  if(view==='account')renderAccount();
  window.scrollTo({top:0,behavior:'smooth'});
}
function buildNav(){
  const top=$('topNav'),bottom=$('bottomNav');top.replaceChildren();bottom.replaceChildren();
  NAV.forEach(([view,icon,key])=>{
    const b=btn(t(key),'',()=>showView(view));b.dataset.view=view;top.append(b);
    const m=h('button');m.type='button';m.dataset.view=view;
    m.append(h('span','ic',icon),h('span',null,t(key)));
    m.addEventListener('click',()=>showView(view));bottom.append(m);
  });
}
function applyI18n(){
  document.documentElement.lang=prefs.lang==='my'?'my':'en';
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});
  $('langBtn').textContent=prefs.lang==='my'?'EN':'မြန်မာ';
  buildNav();renderLegs(legInputs.length>0);updateFx();
  document.querySelectorAll('#topNav button,#bottomNav button').forEach(b=>
    b.classList.toggle('active',b.dataset.view===state.view));
}
function applyTheme(){document.documentElement.dataset.theme=prefs.theme;
  $('darkBtn').textContent=prefs.theme==='dark'?'☀️':'🌙';}

/* ================= Search legs ================= */
let legInputs=[];
function defaultLegs(){
  if(state.tripType==='oneway')return[{origin:'SIN',dest:'RGN',date:todayPlus(14)}];
  if(state.tripType==='roundtrip')return[{origin:'SIN',dest:'RGN',date:todayPlus(14)},{origin:'RGN',dest:'SIN',date:todayPlus(21)}];
  return[{origin:'SIN',dest:'BKK',date:todayPlus(14)},{origin:'BKK',dest:'SIN',date:todayPlus(18)},{origin:'SIN',dest:'KUL',date:todayPlus(22)}];
}
function currentLegValues(){
  if(!legInputs.length)return defaultLegs();
  return legInputs.map(l=>({origin:l.origin.value,dest:l.dest.value,date:l.date.value}));
}
function renderLegs(keep){
  const values=keep?currentLegValues():defaultLegs();
  const box=$('legsBox');box.replaceChildren();legInputs=[];
  values.forEach((v,i)=>{
    const row=h('div','leg-row');
    const origin=selectEl(airportOptions(),v.origin);
    const dest=selectEl(airportOptions(),v.dest);
    const date=inputEl('date',v.date);date.min=todayPlus(0);
    const swap=btn('⇄','swap-btn',()=>{const tmp=origin.value;origin.value=dest.value;dest.value=tmp;});
    swap.setAttribute('aria-label','Swap');
    row.append(field(t('from')+' · '+t('leg')+' '+(i+1),origin),swap,field(t('to'),dest),field(t('date'),date));
    if(state.tripType==='multicity'&&values.length>1){
      const rm=btn('✕','btn ghost',()=>{const vals=currentLegValues();vals.splice(i,1);
        legInputs=[];renderLegsFrom(vals);});
      row.append(rm);
    }
    box.append(row);legInputs.push({origin,dest,date});
  });
  $('addLegBtn').classList.toggle('hidden',state.tripType!=='multicity');
}
function renderLegsFrom(values){
  const box=$('legsBox');box.replaceChildren();legInputs=[];
  values.forEach((v,i)=>{
    const row=h('div','leg-row');
    const origin=selectEl(airportOptions(),v.origin);
    const dest=selectEl(airportOptions(),v.dest);
    const date=inputEl('date',v.date);date.min=todayPlus(0);
    const swap=btn('⇄','swap-btn',()=>{const tmp=origin.value;origin.value=dest.value;dest.value=tmp;});
    row.append(field(t('from')+' · '+t('leg')+' '+(i+1),origin),swap,field(t('to'),dest),field(t('date'),date));
    if(values.length>1){row.append(btn('✕','btn ghost',()=>{const vals=currentLegValues();vals.splice(i,1);renderLegsFrom(vals);}));}
    box.append(row);legInputs.push({origin,dest,date});
  });
  $('addLegBtn').classList.toggle('hidden',state.tripType!=='multicity');
}
async function doSearch(){
  const legs=currentLegValues();const cls=$('cabinClass').value;
  const box=$('resultsBox');box.replaceChildren(h('div','card',t('searching')));
  $('flowBox').replaceChildren();state.selected={};state.seats={};state.quote=null;
  try{
    const res=await api('search',{body:{legs,class:cls}});
    state.results=res.results;renderResults();
  }catch(e){box.replaceChildren(h('div','card',e.message));}
}
function renderResults(){
  const box=$('resultsBox');box.replaceChildren();
  state.results.forEach((legRes,li)=>{
    const head=h('h3',null,t('leg')+' '+(li+1)+': '+legRes.origin+' → '+legRes.dest+' · '+legRes.date);
    box.append(head);
    if(!legRes.options.length){box.append(h('div','card',t('noResults')));return;}
    legRes.options.forEach(f=>{
      const card=h('div','flight-card'+(state.selected[li]&&state.selected[li].flightNo===f.flightNo?' selected':''));
      const main=h('div','flight-main');
      main.append(h('div','flight-times',f.depTime+' '+f.origin+'  →  '+f.arrTime+' '+f.dest),
        h('div','flight-meta',f.flightNo+' · '+f.aircraft+' · '+t('duration')+' '+Math.floor(f.durationMin/60)+'h '+pad(f.durationMin%60)+'m · '+
          t('terminal')+' '+f.terminal+' · '+t('gate')+' '+f.gate+' · '+f.seatsAvailable+' '+t('seatsLeft')+' · '+
          (f.class==='business'?t('business'):t('economy'))));
      const priceBox=h('div','price-box');
      priceBox.append(h('div','price',money(f.priceSGD)),
        h('div','muted',t('perPassenger')+' · '+t('economy')+' '+money(f.econPriceSGD)+' / '+t('business')+' '+money(f.bizPriceSGD)));
      const sel=btn(state.selected[li]&&state.selected[li].flightNo===f.flightNo?t('selected'):t('selectFlight'),
        'btn '+(state.selected[li]&&state.selected[li].flightNo===f.flightNo?'gold':'primary'),
        ()=>{state.selected[li]=f;renderResults();maybeShowFlow();});
      card.append(main,priceBox,sel);box.append(card);
    });
  });
}
function selectedLegs(){
  return state.results.map((_,li)=>state.selected[li]).filter(Boolean);
}
function maybeShowFlow(){
  if(!state.results.length||selectedLegs().length<state.results.length)return;
  renderSeatStep();
}

/* ================= Booking flow: seats -> details -> payment ================= */
let paxForms=[];
async function renderSeatStep(){
  const flow=$('flowBox');flow.replaceChildren();
  const card=h('div','card');card.append(h('h2',null,t('chooseSeats')));
  const paxCount=Number($('paxCount').value);const cls=$('cabinClass').value;
  const chips=h('div','row-gap');
  for(let i=0;i<paxCount;i++){
    const c=btn(t('passenger')+' '+(i+1),'btn '+(state.activePax===i?'gold':'ghost'),
      ()=>{state.activePax=i;renderSeatStep();});
    chips.append(c);
  }
  card.append(chips);
  const legend=h('div','legend');
  legend.append(h('span',null,'■ '+t('available')),h('span',null,'■ '+t('taken')),
    h('span',null,'■ '+t('selected')),h('span',null,'— '+t('extraLegroom')+' (+'+money(25)+')'));
  card.append(legend);
  flow.append(card);
  for(let li=0;li<state.results.length;li++){
    const f=state.selected[li];
    const legCard=h('div','card');
    legCard.append(h('h3',null,t('leg')+' '+(li+1)+': '+f.flightNo+' '+f.origin+' → '+f.dest+' · '+f.date));
    const holder=h('div',null,t('loading'));legCard.append(holder);flow.append(legCard);
    try{
      const res=await api('seatmap',{body:{flightNo:f.flightNo,date:f.date,class:cls}});
      holder.replaceChildren(seatMapEl(res.seatmap,li));
    }catch(e){holder.replaceChildren(h('p','muted',e.message));}
  }
  const cont=h('div','card');
  cont.append(btn(t('continueBtn'),'btn primary big',renderDetailsStep));
  flow.append(cont);
}
function seatMapEl(sm,legIdx){
  const wrap=h('div','seatmap');
  sm.rows.forEach(row=>{
    const r=h('div','seat-row');r.append(h('span','rnum',String(row.row)));
    row.seats.forEach((s,idx)=>{
      if((sm.class==='business'&&idx===2)||(sm.class!=='business'&&idx===3))r.append(h('span','aisle'));
      const isMine=Object.keys(state.seats).some(p=>state.seats[p]&&state.seats[p][legIdx]===s.seat);
      const b=btn(s.seat,'seat'+(s.taken?' taken':'')+(isMine?' selected':'')+(s.extraLegroom?' legroom':''));
      b.title=s.seat+(s.fee?' +'+money(s.fee):' '+t('free'))+(s.extraLegroom?' · '+t('extraLegroom'):'');
      b.disabled=s.taken&&!isMine;
      b.addEventListener('click',()=>{
        state.seats[state.activePax]=state.seats[state.activePax]||{};
        if(state.seats[state.activePax][legIdx]===s.seat)delete state.seats[state.activePax][legIdx];
        else{
          Object.keys(state.seats).forEach(p=>{if(state.seats[p]&&state.seats[p][legIdx]===s.seat)delete state.seats[p][legIdx];});
          state.seats[state.activePax][legIdx]=s.seat;
        }
        renderSeatStep();
      });
      r.append(b);
    });
    wrap.append(r);
  });
  return wrap;
}
const MEALS=[['standard','mealStandard'],['vegetarian','mealVegetarian'],['vegan','mealVegan'],['halal','mealHalal'],
['kosher','mealKosher'],['child','mealChild'],['premium','mealPremium']];
function collectPassengers(){
  return paxForms.map((f,i)=>({
    name:f.name.value.trim(),dob:f.dob.value||null,passport:f.passport.value.trim()||null,
    meal:f.meal.value,extraBag:f.extraBag.checked,lounge:f.lounge.checked,
    seats:state.results.map((_,li)=>{const seat=state.seats[i]&&state.seats[i][li];
      return seat?{flightNo:state.selected[li].flightNo,date:state.selected[li].date,seat}:null;}).filter(Boolean)
  }));
}
function renderDetailsStep(){
  const flow=$('flowBox');flow.replaceChildren();
  const paxCount=Number($('paxCount').value);paxForms=[];
  const card=h('div','card');card.append(h('h2',null,t('passengers')));
  for(let i=0;i<paxCount;i++){
    const name=inputEl('text',i===0&&state.user?state.user.name:'','e.g. Linn Aung');
    const dob=inputEl('date');const passport=inputEl('text','','optional');
    const meal=selectEl(MEALS.map(([v,k])=>({value:v,label:t(k)})));
    const extraBag=inputEl('checkbox');const lounge=inputEl('checkbox');
    const grid=h('div','form-grid');
    grid.append(field(t('passenger')+' '+(i+1)+' · '+t('fullName'),name),field(t('dob'),dob),
      field(t('passport'),passport),field(t('meal'),meal));
    const checks=h('div','row-gap');
    const l1=h('label');l1.append(extraBag,h('span',null,' '+t('extraBag')+' (+'+money(EXTRAS.extraBag)+')'));
    const l2=h('label');l2.append(lounge,h('span',null,' '+t('loungeAccess')+' (+'+money(EXTRAS.lounge)+')'));
    const seatSummary=state.results.map((_,li)=>state.seats[i]&&state.seats[i][li]).filter(Boolean).join(', ');
    checks.append(l1,l2,h('span','muted',t('seat')+': '+(seatSummary||'—')));
    card.append(grid,checks);
    paxForms.push({name,dob,passport,meal,extraBag,lounge});
    [name,meal].forEach(el=>el.addEventListener('change',refreshQuote));
    [extraBag,lounge].forEach(el=>el.addEventListener('change',refreshQuote));
  }
  flow.append(card);

  const pay=h('div','card');pay.append(h('h2',null,t('contact')+' & '+t('payDemo')));
  const contactName=inputEl('text',state.user?state.user.name:'');
  const email=inputEl('email',state.user?state.user.email:state.lastEmail);
  const phone=inputEl('tel');
  const promo=inputEl('text','','CHANGI10');
  const miles=inputEl('number',0);miles.min=0;miles.step=100;
  const grid2=h('div','form-grid');
  grid2.append(field(t('contact')+' · '+t('fullName'),contactName),field(t('email'),email),
    field(t('phone'),phone),field(t('promoCode'),promo),field(t('milesRedeem'),miles));
  pay.append(grid2,btn(t('applyPromo'),'btn ghost',refreshQuote));
  const quoteBox=h('div');pay.append(quoteBox);
  const cardName=inputEl('text');const cardNum=inputEl('text','','4242 4242 4242 4242');
  cardNum.autocomplete='cc-number';const expiry=inputEl('text','','12/28');const cvv=inputEl('password','','123');
  const grid3=h('div','form-grid');
  grid3.append(field(t('nameOnCard'),cardName),field(t('cardNumber'),cardNum),field(t('expiry'),expiry),field(t('cvv'),cvv));
  pay.append(grid3,h('p','hint',t('demoPaymentNote')));
  const payBtn=btn(t('payDemo'),'btn gold big',async()=>{
    const passengers=collectPassengers();
    if(passengers.some(p=>!p.name)||!contactName.value.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){
      toast(t('fillRequired'));return;}
    if(!validCard(cardNum.value,expiry.value,cvv.value)){toast(t('invalidCard'));return;}
    payBtn.disabled=true;
    try{
      const res=await api('book',{body:{legs:state.results.map((_,li)=>({
          flightNo:state.selected[li].flightNo,date:state.selected[li].date})),
        class:$('cabinClass').value,tripType:state.tripType,passengers,
        contactName:contactName.value.trim(),email:email.value.trim(),phone:phone.value.trim(),
        promo:promo.value.trim().toUpperCase(),milesUsed:Number(miles.value)||0}});
      /* Card fields are cleared and were never sent to the API. */
      cardNum.value='';cvv.value='';expiry.value='';
      state.booking=res.booking;state.lastEmail=email.value.trim();store.set('ca_last_email',state.lastEmail);
      if(state.user)refreshMe();
      renderTicket(res.booking,flow);toast(t('bookingConfirmed')+' · '+res.booking.ref);
      loadNotifications(true);
    }catch(e){toast(e.message);payBtn.disabled=false;}
  });
  pay.append(payBtn);
  flow.append(pay);
  flow._quoteBox=quoteBox;flow._promo=promo;flow._miles=miles;
  promo.addEventListener('change',refreshQuote);miles.addEventListener('change',refreshQuote);
  refreshQuote();
  flow.scrollIntoView({behavior:'smooth'});
}
function validCard(num,expiry,cvv){
  const digits=String(num).replace(/[\s-]/g,'');
  if(!/^\d{13,19}$/.test(digits))return false;
  let sum=0,alt=false;
  for(let i=digits.length-1;i>=0;i--){let d=Number(digits[i]);if(alt){d*=2;if(d>9)d-=9;}sum+=d;alt=!alt;}
  if(sum%10!==0)return false;
  const m=String(expiry).match(/^(\d{2})\/(\d{2})$/);if(!m)return false;
  const exp=new Date(2000+Number(m[2]),Number(m[1]),0);
  if(exp<new Date())return false;
  return /^\d{3,4}$/.test(String(cvv).trim());
}
async function refreshQuote(){
  const flow=$('flowBox');if(!flow._quoteBox)return;
  try{
    const res=await api('quote',{body:{legs:state.results.map((_,li)=>({
        flightNo:state.selected[li].flightNo,date:state.selected[li].date})),
      class:$('cabinClass').value,passengerCount:Number($('paxCount').value),
      passengers:collectPassengers(),promo:flow._promo.value.trim().toUpperCase(),
      milesUsed:Number(flow._miles.value)||0}});
    state.quote=res.quote;renderQuote(flow._quoteBox,res.quote);
  }catch(e){flow._quoteBox.replaceChildren(h('p','muted',e.message));}
}
function renderQuote(box,q){
  box.replaceChildren(h('h3',null,t('priceBreakdown')));
  const tbl=h('table','breakdown');
  const row=(label,val,cls)=>{const tr=h('tr',cls||'');tr.append(h('td',null,label),h('td',null,val));tbl.append(tr);};
  row(t('fare')+' ('+q.passengerCount+' × '+money(q.farePerPax)+')',money(q.fare));
  row(t('taxes'),money(q.taxes));
  if(q.seatFees)row(t('seatFees'),money(q.seatFees));
  if(q.extrasTotal)row(t('extras'),money(q.extrasTotal));
  if(q.promoDiscount)row(t('promoDiscount')+' ('+q.promo+')','−'+money(q.promoDiscount));
  if(q.milesDiscount)row(t('milesDiscount')+' ('+q.milesUsed+')','−'+money(q.milesDiscount));
  row(t('total'),money(q.totalSGD),'total');
  box.append(tbl,h('p','hint','+ '+q.milesEarned.toLocaleString()+' '+t('milesEarned')+' · SGD '+q.totalSGD.toLocaleString()+' (demo)'));
}

/* ================= Ticket / boarding pass ================= */
function bookingCard(b,opts){
  opts=opts||{};const wrap=h('div','ticket');
  const grid=h('div','ticket-grid');const left=h('div');
  left.append(h('h3',null,'Changi Air · '+t('eticket')+' (DEMO)'),
    h('div','ref-big',b.ref),
    h('p','muted',b.contactName+' · '+b.email+' · '+(b.class==='business'?t('business'):t('economy'))));
  const pill=h('span','pill '+(b.status==='cancelled'?'cancelled':'confirmed'),
    b.status==='cancelled'?t('statusCancelled'):t('statusConfirmed'));
  left.append(pill);
  if(b.checkedIn)left.append(h('span','pill boarding',' '+t('checkedIn')));
  b.legs.forEach(leg=>{
    left.append(h('p',null,leg.flightNo+' · '+leg.origin+' ('+(leg.originCity||'')+') → '+leg.dest+' ('+(leg.destCity||'')+') · '+
      leg.date+' · '+leg.depTime+' → '+leg.arrTime+' · '+t('terminal')+' '+leg.terminal+' · '+t('gate')+' '+leg.gate));
  });
  b.passengers.forEach(p=>{
    left.append(h('p','muted',p.name+' · '+t('meal')+': '+p.meal+' · '+t('seat')+': '+
      ((p.seats||[]).map(s=>s.flightNo+' '+s.seat).join(', ')||'—')+' · '+t('bagTag')+': '+(p.baggageTag||'—')+
      (p.extraBag?' · '+t('extraBag'):'')+(p.lounge?' · '+t('loungeAccess'):'')));
  });
  left.append(h('p',null,t('total')+': '+money(b.totalSGD)+' · +'+Number(b.milesEarned||0).toLocaleString()+' '+t('milesEarned')+
    (b.refundSGD!=null?' · '+t('refund')+': '+money(b.refundSGD):'')));
  grid.append(left,qrBox(b.ref));wrap.append(grid);
  const actions=h('div','row-gap');
  actions.append(btn(t('downloadPrint'),'btn ghost',()=>window.print()));
  if(b.status!=='cancelled'&&opts.cancellable!==false){
    actions.append(btn(t('cancelBooking'),'btn ghost',async()=>{
      if(!confirm(t('cancelConfirm')))return;
      try{const res=await api('cancel',{body:{ref:b.ref,lastName:lastNameOf(b.contactName)}});
        toast(t('refund')+': '+money(res.refund.refundSGD)+' — '+res.refund.reason);
        if(opts.onChange)opts.onChange(res.booking);
      }catch(e){toast(e.message);}
    }));
  }
  wrap.append(actions);
  return wrap;
}
function renderTicket(booking,container){
  container.replaceChildren(h('h2',null,t('bookingConfirmed')),bookingCard(booking,{
    onChange:b=>renderTicket(b,container)}));
  container.scrollIntoView({behavior:'smooth'});
}
function boardingPassCard(pass){
  const wrap=h('div','ticket');
  pass.legs.forEach(leg=>{
    const grid=h('div','ticket-grid');const left=h('div');
    left.append(h('h3',null,'Changi Air · '+t('boardingPass')+' (DEMO)'),
      h('div','ref-big',pass.ref),
      h('p',null,pass.passenger+' · '+leg.flightNo+' · '+leg.origin+' → '+leg.dest+' · '+leg.date),
      h('p',null,t('departure')+' '+leg.depTime+' · '+t('boarding')+' '+leg.boardingTime+' · '+
        t('terminal')+' '+leg.terminal+' · '+t('gate')+' '+leg.gate+' · '+t('group')+' '+leg.group+' · '+t('seat')+' '+leg.seat),
      h('p','muted',t('bagTag')+': '+(leg.baggageTag||'—')));
    grid.append(left,qrBox(pass.ref+leg.flightNo+leg.seat));wrap.append(grid);
  });
  wrap.append(btn(t('downloadPrint'),'btn ghost',()=>window.print()));
  return wrap;
}

/* ================= Price calendar ================= */
async function loadCalendar(){
  const legs=currentLegValues();const first=legs[0];
  const month=$('calMonth').value||todayPlus(14).slice(0,7);
  $('calMonth').value=month;
  $('calendarBox').classList.remove('hidden');
  $('calRoute').textContent=first.origin+' → '+first.dest;
  const grid=$('calendarGrid');grid.replaceChildren(h('p','muted',t('loading')));
  try{
    const res=await api('calendar',{body:{origin:first.origin,dest:first.dest,month,class:$('cabinClass').value}});
    const cheapest=Math.min(...res.days.map(d=>d.cheapestSGD==null?Infinity:d.cheapestSGD));
    grid.replaceChildren();
    res.days.forEach(d=>{
      const cell=h('div','cal-day'+(d.cheapestSGD===cheapest?' cheapest':''));
      cell.append(h('div','d',String(Number(d.date.slice(8)))),
        h('div','p',d.cheapestSGD==null?'—':money(d.cheapestSGD)));
      cell.addEventListener('click',()=>{
        if(legInputs[0])legInputs[0].date.value=d.date;
        $('calendarBox').classList.add('hidden');doSearch();
      });
      grid.append(cell);
    });
  }catch(e){grid.replaceChildren(h('p','muted',e.message));}
}

/* ================= Status board ================= */
function statusLabel(s){return{scheduled:t('statusScheduled'),boarding:t('statusBoarding'),
  departed:t('statusDeparted'),delayed:t('statusDelayed'),arrived:t('statusArrived')}[s]||s;}
async function loadStatus(){
  const body=$('statusBody');
  try{
    const res=await api('status_board',{body:{date:new Date().toISOString().slice(0,10)}});
    body.replaceChildren();
    res.flights.forEach(f=>{
      const tr=h('tr');
      tr.append(h('td',null,f.flightNo),h('td',null,f.origin+' → '+f.dest),
        h('td',null,f.depTime),h('td',null,f.arrTime),h('td',null,f.terminal),h('td',null,f.gate));
      const td=h('td');const pill=h('span','pill '+f.status,statusLabel(f.status)+
        (f.delayMin>=30?' · '+t('delayedBy')+' '+f.delayMin+' '+t('minutes'):''));
      td.append(pill);tr.append(td);body.append(tr);
    });
    $('statusUpdated').textContent=t('updated')+' '+new Date().toLocaleTimeString()+' ('+res.date+')';
  }catch(e){body.replaceChildren();const tr=h('tr');const td=h('td',null,e.message);td.colSpan=7;tr.append(td);body.append(tr);}
}

/* ================= Trips / check-in / baggage ================= */
async function loadMyBookings(){
  const box=$('myBookingsBox');box.replaceChildren();
  if(!state.user){box.append(h('p','muted',t('loginFirst')));return;}
  try{
    const res=await api('my_bookings',{body:{}});
    if(!res.bookings.length){box.append(h('p','muted',t('noBookings')));return;}
    res.bookings.forEach(b=>box.append(bookingCard(b,{onChange:()=>loadMyBookings()})));
  }catch(e){box.append(h('p','muted',e.message));}
}
async function lookupBooking(){
  const box=$('lookupResult');box.replaceChildren(h('p','muted',t('loading')));
  try{
    const res=await api('booking',{body:{ref:$('lookupRef').value.trim().toUpperCase(),lastName:$('lookupLast').value.trim()}});
    box.replaceChildren(bookingCard(res.booking,{onChange:b=>box.replaceChildren(bookingCard(b))}));
  }catch(e){box.replaceChildren(h('p','muted',e.message));}
}
async function ciFind(){
  const box=$('ciSeatBox');box.replaceChildren(h('p','muted',t('loading')));
  $('boardingBox').replaceChildren();
  try{
    const res=await api('booking',{body:{ref:$('ciRef').value.trim().toUpperCase(),lastName:$('ciLast').value.trim()}});
    state.ciBooking=res.booking;state.ciSeatChange=null;
    box.replaceChildren(bookingCard(res.booking,{cancellable:false}),
      h('p','hint',t('changeSeatHint')));
    const leg=res.booking.legs[0];
    if(leg){
      const sm=await api('seatmap',{body:{flightNo:leg.flightNo,date:leg.date,class:res.booking.class}});
      const holder=h('div');
      const renderMap=()=>{
        holder.replaceChildren(seatMapElSimple(sm.seatmap,seat=>{
          state.ciSeatChange={passenger:0,flightNo:leg.flightNo,seat};renderMap();toast(t('seat')+' '+seat);
        },state.ciSeatChange&&state.ciSeatChange.seat));
      };
      renderMap();box.append(holder);
    }
  }catch(e){box.replaceChildren(h('p','muted',e.message));}
}
function seatMapElSimple(sm,onPick,chosen){
  const wrap=h('div','seatmap');
  sm.rows.forEach(row=>{
    const r=h('div','seat-row');r.append(h('span','rnum',String(row.row)));
    row.seats.forEach((s,idx)=>{
      if((sm.class==='business'&&idx===2)||(sm.class!=='business'&&idx===3))r.append(h('span','aisle'));
      const b=btn(s.seat,'seat'+(s.taken?' taken':'')+(chosen===s.seat?' selected':'')+(s.extraLegroom?' legroom':''));
      b.disabled=s.taken;b.addEventListener('click',()=>onPick(s.seat));r.append(b);
    });
    wrap.append(r);
  });
  return wrap;
}
async function ciDo(){
  const box=$('boardingBox');box.replaceChildren(h('p','muted',t('loading')));
  try{
    const res=await api('checkin',{body:{ref:$('ciRef').value.trim().toUpperCase(),
      lastName:$('ciLast').value.trim(),
      seatChanges:state.ciSeatChange?[state.ciSeatChange]:[]}});
    box.replaceChildren(h('h3',null,t('checkinDone')));
    res.boardingPasses.forEach(p=>box.append(boardingPassCard(p)));
    loadNotifications(true);
  }catch(e){box.replaceChildren(h('p','muted',e.message));}
}
const BAG_LABELS={'checked-in':'bagCheckedIn','loaded':'bagLoaded','in-transit':'bagInTransit','arrived':'bagArrived','on-belt':'bagOnBelt'};
async function trackBag(){
  const box=$('bagResult');box.replaceChildren(h('p','muted',t('loading')));
  try{
    const res=await api('baggage',{body:{tag:$('bagTagInput').value.trim().toUpperCase()}});
    const b=res.baggage;
    box.replaceChildren(h('h3',null,b.tag+' · '+b.passenger+' · '+b.bookingRef));
    const tl=h('div','timeline');
    b.steps.forEach(s=>tl.append(h('div','tl-step'+(s.done?' done':''),t(BAG_LABELS[s.step]||s.step))));
    box.append(tl,h('p','muted',t('status')+': '+t(BAG_LABELS[b.status]||b.status)+' (simulated)'));
  }catch(e){box.replaceChildren(h('p','muted',e.message));}
}

/* ================= Guide / FX ================= */
function renderGuide(){
  const grid=$('guideGrid');grid.replaceChildren();
  GUIDE.forEach(g=>{
    const card=h('div','guide-card');card.append(h('h3',null,g.name),h('p','muted',g.desc));
    const ul=h('ul');g.items.forEach(i=>ul.append(h('li',null,i)));card.append(ul);grid.append(card);
  });
  updateFx();
}
function updateFx(){
  const amt=Number($('fxAmount').value)||0;const to=$('fxTo').value;
  const v=amt*RATES[to];const dec=(to==='MMK'||to==='JPY')?0:2;
  $('fxResult').textContent=SYMBOLS[to]+v.toLocaleString('en-SG',{minimumFractionDigits:dec,maximumFractionDigits:dec})+' ('+to+', demo)';
}

/* ================= Account ================= */
async function refreshMe(){
  if(!state.token){state.user=null;renderAccount();return;}
  try{const res=await api('me',{body:{}});state.user=res.user;}
  catch(e){state.user=null;state.token=null;store.set('ca_token',null);}
  renderAccount();
}
function renderAccount(){
  const box=$('accountBox');box.replaceChildren();
  $('logoutBtn').classList.toggle('hidden',!state.user);
  $('accountBtn').textContent=state.user?state.user.name.split(' ')[0]:t('account');
  if(!state.user)return;
  const grid=h('div','stat-grid');
  const stat=(num,label)=>{const s=h('div','stat');s.append(h('div','num',num),h('div','muted',label));return s;};
  grid.append(stat(state.user.miles.toLocaleString(),t('milesBalance')),
    stat(state.user.tier,t('tier')),stat(state.user.email,t('email')));
  box.append(h('h3',null,t('welcome')+', '+state.user.name),grid,
    btn(t('myBookings'),'btn primary',()=>showView('trips')));
}
async function authAction(action){
  try{
    const res=await api(action,{body:{name:$('authName').value.trim(),
      email:$('authEmail').value.trim(),password:$('authPass').value}});
    $('authPass').value='';
    state.token=res.token;store.set('ca_token',res.token);state.user=res.user;
    state.lastEmail=res.user.email;store.set('ca_last_email',state.lastEmail);
    renderAccount();toast(action==='register'?t('registered'):t('loggedIn'));loadNotifications(true);
  }catch(e){toast(e.message);}
}

/* ================= Reviews ================= */
function buildReviewRoutes(){
  const sel=$('reviewRoute');sel.replaceChildren();
  Object.keys(ROUTE_DATA).forEach(d=>{
    ['SIN-'+d,d+'-SIN'].forEach(r=>{const o=h('option',null,r);o.value=r;sel.append(o);});
  });
}
async function loadReviews(){
  const box=$('reviewsBox');box.replaceChildren(h('p','muted',t('loading')));
  try{
    const res=await api('reviews',{body:{route:$('reviewRoute').value}});
    $('reviewSummary').textContent=res.count?t('averageRating')+': ★ '+res.average+' ('+res.count+')':'';
    box.replaceChildren();
    if(!res.reviews.length){box.append(h('p','muted',t('noReviews')));return;}
    res.reviews.forEach(r=>{
      const div=h('div','review');
      div.append(h('div','stars','★'.repeat(r.rating)+'☆'.repeat(5-r.rating)),
        h('strong',null,(r.name||'Anonymous')+' · '+r.route),
        h('p',null,r.comment||''),h('p','muted',String(r.createdAt||'').slice(0,10)));
      box.append(div);
    });
  }catch(e){box.replaceChildren(h('p','muted',e.message));}
}

/* ================= Notifications ================= */
async function loadNotifications(silent){
  try{
    const res=await api('notifications',{body:{email:state.lastEmail||undefined}});
    const unread=res.notifications.filter(n=>!n.isRead).length;
    const badge=$('notifCount');badge.textContent=unread;badge.classList.toggle('hidden',!unread);
    if(!silent||state.view==='notifications'){
      const box=$('notifBox');box.replaceChildren();
      if(!res.notifications.length)box.append(h('p','muted',t('noNotifications')));
      res.notifications.forEach(n=>{
        const div=h('div','notif'+(n.isRead?'':' unread'));
        div.append(h('strong',null,n.title),h('p',null,n.body),
          h('p','muted',String(n.createdAt||'').replace('T',' ').slice(0,16)+(n.bookingRef?' · '+n.bookingRef:'')));
        box.append(div);
      });
    }
  }catch(e){if(!silent)toast(e.message);}
}
function updateNotifBadge(){loadNotifications(true);}

/* ================= Admin ================= */
async function loadAdmin(){
  state.adminPass=$('adminPass').value;
  const box=$('adminBox');box.replaceChildren(h('p','muted',t('loading')));
  if(state.offline&&state.adminPass!=='demo-admin'){box.replaceChildren(h('p','muted',t('adminHint')));return;}
  try{
    const [analyticsRes,flightsRes,bookingsRes]=await Promise.all([
      api('admin_analytics',{body:{},admin:true}),
      api('admin_flights',{body:{},admin:true}),
      api('admin_bookings',{body:{},admin:true})]);
    renderAdmin(box,analyticsRes.analytics,flightsRes.flights,bookingsRes.bookings);
  }catch(e){box.replaceChildren(h('p','muted',e.message));}
}
function barChart(title,rows,labelKey,valueKey,fmt){
  const wrap=h('div');wrap.append(h('h3',null,title));
  const max=Math.max(1,...rows.map(r=>Number(r[valueKey])||0));
  rows.forEach(r=>{
    const row=h('div','bar-row');
    const track=h('div','bar-track');const fill=h('div','bar-fill');
    fill.style.width=Math.round((Number(r[valueKey])||0)/max*100)+'%';track.append(fill);
    row.append(h('span',null,String(r[labelKey])),track,h('span',null,fmt?fmt(r):String(r[valueKey])));
    wrap.append(row);
  });
  if(!rows.length)wrap.append(h('p','muted','—'));
  return wrap;
}
function renderAdmin(box,a,flights,bookings){
  box.replaceChildren();
  if(state.offline)box.append(h('p','hint',t('offlineAdminNote')));
  box.append(h('h3',null,t('analytics')));
  const grid=h('div','stat-grid');
  const stat=(num,label)=>{const s=h('div','stat');s.append(h('div','num',num),h('div','muted',label));return s;};
  grid.append(stat(String(a.bookings),t('bookingsAdmin')),stat(money(a.revenueSGD),t('revenue')),
    stat(a.loadFactorPct+'%',t('loadFactor')),stat(String(a.passengers),t('passengers')),
    stat(String(a.cancelled),t('statusCancelled')),stat(String(a.flights),t('flight')));
  box.append(grid,
    barChart(t('salesByRoute'),a.byRoute,'route','revenue',r=>money(r.revenue)+' · '+r.n),
    barChart(t('salesByDay'),a.byDay,'day','revenue',r=>money(r.revenue)+' · '+r.n));

  /* Flight CRUD */
  box.append(h('h3',null,t('flightsAdmin')));
  const fNo=inputEl('text','','CA100');const fOrigin=selectEl(airportOptions(),'SIN');
  const fDest=selectEl(airportOptions(),'RGN');const fDep=inputEl('time','08:00');const fArr=inputEl('time','10:00');
  const fDur=inputEl('number',175);const fAir=inputEl('text','Airbus A350-900');
  const fEcon=inputEl('number',210);const fBiz=inputEl('number',610);
  const fTerm=inputEl('text','T3');const fGate=inputEl('text','A1');const fKm=inputEl('number',1925);
  const fGrid=h('div','form-grid');
  fGrid.append(field(t('flight'),fNo),field(t('from'),fOrigin),field(t('to'),fDest),
    field(t('departure'),fDep),field(t('arrival'),fArr),field(t('duration')+' (min)',fDur),
    field(t('aircraft'),fAir),field(t('economy')+' SGD',fEcon),field(t('business')+' SGD',fBiz),
    field(t('terminal'),fTerm),field(t('gate'),fGate),field('km',fKm));
  box.append(fGrid,h('div','row-gap'));
  const fActions=box.lastChild;
  fActions.append(btn(t('save'),'btn primary',async()=>{
    try{await api('admin_flight_save',{admin:true,body:{flight:{flight_no:fNo.value.trim().toUpperCase(),
      origin:fOrigin.value,dest:fDest.value,dep_time:fDep.value,arr_time:fArr.value,
      duration_min:Number(fDur.value),aircraft:fAir.value,base_econ:Number(fEcon.value),
      base_biz:Number(fBiz.value),terminal:fTerm.value,gate:fGate.value,distance_km:Number(fKm.value)}}});
      toast(t('save')+' ✓');loadAdmin();}catch(e){toast(e.message);}
  }),btn(t('deleteBtn'),'btn ghost',async()=>{
    try{await api('admin_flight_delete',{admin:true,body:{flightNo:fNo.value.trim().toUpperCase()}});
      toast(t('deleteBtn')+' ✓');loadAdmin();}catch(e){toast(e.message);}
  }));
  const fTableWrap=h('div','table-wrap');const fTable=h('table','tbl');
  const fHead=h('tr');[t('flight'),t('route'),t('departure'),t('arrival'),t('economy'),t('business'),t('terminal'),t('gate'),''].forEach(x=>fHead.append(h('th',null,x)));
  fTable.append(fHead);
  flights.forEach(f=>{
    const tr=h('tr');
    tr.append(h('td',null,f.flight_no),h('td',null,f.origin+' → '+f.dest),h('td',null,f.dep_time),
      h('td',null,f.arr_time),h('td',null,money(f.base_econ)),h('td',null,money(f.base_biz)),
      h('td',null,f.terminal||''),h('td',null,f.gate||''));
    const td=h('td');td.append(btn(t('save')+' ✎','btn ghost',()=>{
      fNo.value=f.flight_no;fOrigin.value=f.origin;fDest.value=f.dest;fDep.value=f.dep_time;fArr.value=f.arr_time;
      fDur.value=f.duration_min;fAir.value=f.aircraft||'';fEcon.value=f.base_econ;fBiz.value=f.base_biz;
      fTerm.value=f.terminal||'';fGate.value=f.gate||'';fKm.value=f.distance_km||0;
      fNo.scrollIntoView({behavior:'smooth'});
    }));tr.append(td);fTable.append(tr);
  });
  fTableWrap.append(fTable);box.append(fTableWrap);

  /* Flight status / gate / delay */
  box.append(h('h3',null,t('updateStatus')));
  const sFlight=selectEl(flights.map(f=>({value:f.flight_no,label:f.flight_no+' '+f.origin+'→'+f.dest})));
  const sStatus=selectEl([{value:'',label:'(simulated)'},{value:'scheduled',label:t('statusScheduled')},
    {value:'boarding',label:t('statusBoarding')},{value:'departed',label:t('statusDeparted')},
    {value:'delayed',label:t('statusDelayed')},{value:'arrived',label:t('statusArrived')}]);
  const sGate=inputEl('text','','A12');const sDelay=inputEl('number','');sDelay.placeholder='0';
  const sGrid=h('div','form-grid');
  sGrid.append(field(t('flight'),sFlight),field(t('status'),sStatus),field(t('gate'),sGate),
    field(t('delayedBy')+' ('+t('minutes')+')',sDelay));
  box.append(sGrid,btn(t('save'),'btn primary',async()=>{
    try{await api('admin_flight_status',{admin:true,body:{flightNo:sFlight.value,
      statusOverride:sStatus.value||null,gate:sGate.value||null,
      delayMin:sDelay.value===''?null:Number(sDelay.value)}});
      toast(t('save')+' ✓');}catch(e){toast(e.message);}
  }));

  /* Bookings */
  box.append(h('h3',null,t('bookingsAdmin')));
  if(!bookings.length)box.append(h('p','muted',t('noBookings')));
  bookings.forEach(b=>{
    const row=h('div','flight-card');
    const main=h('div','flight-main');
    main.append(h('strong',null,b.ref+' · '+b.contactName+' · '+b.email),
      h('div','flight-meta',b.legs.map(l=>l.flightNo+' '+l.origin+'→'+l.dest+' '+l.date).join(' · ')+
        ' · '+money(b.totalSGD)+' · '+b.status));
    const statusSel=selectEl([{value:'confirmed',label:t('statusConfirmed')},
      {value:'cancelled',label:t('statusCancelled')},{value:'completed',label:'Completed'}],b.status);
    row.append(main,statusSel,btn(t('save'),'btn ghost',async()=>{
      try{await api('admin_booking_status',{admin:true,body:{ref:b.ref,status:statusSel.value}});
        toast(t('save')+' ✓');loadAdmin();}catch(e){toast(e.message);}
    }));
    box.append(row);
  });
}

/* ================= API log view ================= */
async function loadServerLogs(){
  if(!state.adminPass){toast(t('serverLogNeedsAdmin'));return;}
  try{const res=await api('api_log',{body:{},admin:true});
    state.serverLogs=res.logs.map(l=>({time:l.ts,action:l.action,method:l.method,status:l.status,
      durationMs:l.durationMs,request:l.req,response:l.res}));
  }catch(e){toast(e.message);state.serverLogs=[];}
  renderLogs();
}
function renderLogs(){
  $('logTabFrontend').className='btn '+(state.logTab==='frontend'?'primary':'ghost');
  $('logTabServer').className='btn '+(state.logTab==='server'?'primary':'ghost');
  const box=$('logBox');box.replaceChildren();
  let logs=state.logTab==='frontend'?store.get('ca_logs',[]):state.serverLogs;
  const filter=$('logFilter').value;const q=$('logSearch').value.toLowerCase();
  logs=logs.filter(l=>{
    if(filter==='errors'&&l.status<400&&l.status!==0)return false;
    if(filter==='ok'&&!(l.status>=200&&l.status<400))return false;
    if(q&&!JSON.stringify(l).toLowerCase().includes(q))return false;
    return true;
  });
  if(!logs.length){box.append(h('p','muted','—'));return;}
  logs.forEach(l=>{
    const entry=h('div','log-entry '+(l.status>=400||l.status===0?'err':'ok'));
    const head=h('div','row-gap');
    head.append(h('strong',null,l.action),h('span','pill',l.method+' '+l.status),
      h('span','muted',String(l.time||'').replace('T',' ').slice(0,19)+' · '+l.durationMs+'ms'));
    const detail=h('div','hidden');
    const pre=h('pre',null,JSON.stringify({request:l.request,response:l.response},null,2));
    detail.append(pre,btn(t('copy'),'btn ghost',async()=>{
      try{await navigator.clipboard.writeText(pre.textContent);toast(t('copied'));}catch(e){toast(e.message);}
    }));
    head.append(btn('{ }','btn ghost',()=>detail.classList.toggle('hidden')));
    entry.append(head,detail);box.append(entry);
  });
}
function exportLogs(){
  const logs=state.logTab==='frontend'?store.get('ca_logs',[]):state.serverLogs;
  const blob=new Blob([JSON.stringify(logs,null,2)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='changi-air-'+state.logTab+'-log.json';a.click();URL.revokeObjectURL(a.href);
}

/* ================= Init ================= */
function init(){
  applyTheme();
  $('currencySel').value=prefs.currency;
  buildReviewRoutes();
  renderLegs(false);
  applyI18n();
  document.querySelectorAll('.trip-tab').forEach(tab=>{
    tab.addEventListener('click',()=>{
      document.querySelectorAll('.trip-tab').forEach(x=>x.classList.toggle('active',x===tab));
      state.tripType=tab.dataset.trip;legInputs=[];renderLegs(false);
      $('resultsBox').replaceChildren();$('flowBox').replaceChildren();state.results=[];state.selected={};
    });
  });
  $('addLegBtn').addEventListener('click',()=>{
    const vals=currentLegValues();if(vals.length>=4)return;
    const last=vals[vals.length-1];
    vals.push({origin:last.dest,dest:'SIN',date:last.date});renderLegsFrom(vals);
  });
  $('searchBtn').addEventListener('click',doSearch);
  $('calendarBtn').addEventListener('click',loadCalendar);
  $('calMonth').addEventListener('change',loadCalendar);
  $('statusRefresh').addEventListener('click',loadStatus);
  $('lookupBtn').addEventListener('click',lookupBooking);
  $('ciFindBtn').addEventListener('click',ciFind);
  $('ciBtn').addEventListener('click',ciDo);
  $('bagBtn').addEventListener('click',trackBag);
  $('fxAmount').addEventListener('input',updateFx);
  $('fxTo').addEventListener('change',updateFx);
  $('loginBtn').addEventListener('click',()=>authAction('login'));
  $('registerBtn').addEventListener('click',()=>authAction('register'));
  $('logoutBtn').addEventListener('click',async()=>{
    try{await api('logout',{body:{}});}catch(e){}
    state.token=null;state.user=null;store.set('ca_token',null);renderAccount();toast(t('loggedOut'));
  });
  $('reviewAddBtn').addEventListener('click',async()=>{
    try{await api('add_review',{body:{route:$('reviewRoute').value,rating:Number($('reviewRating').value),
      name:$('reviewName').value.trim(),comment:$('reviewComment').value.trim()}});
      $('reviewComment').value='';toast(t('reviewAdded'));loadReviews();
    }catch(e){toast(e.message);}
  });
  $('reviewRoute').addEventListener('change',loadReviews);
  $('notifBtn').addEventListener('click',()=>showView('notifications'));
  $('notifReadBtn').addEventListener('click',async()=>{
    try{await api('notifications_read',{body:{}});}catch(e){}
    loadNotifications();
  });
  $('accountBtn').addEventListener('click',()=>showView('account'));
  $('brandHome').addEventListener('click',()=>showView('search'));
  $('adminLoadBtn').addEventListener('click',loadAdmin);
  $('langBtn').addEventListener('click',()=>{
    prefs.lang=prefs.lang==='my'?'en':'my';savePrefs();applyI18n();renderGuide();renderAccount();
  });
  $('darkBtn').addEventListener('click',()=>{
    prefs.theme=prefs.theme==='dark'?'light':'dark';savePrefs();applyTheme();
  });
  $('currencySel').addEventListener('change',()=>{
    prefs.currency=$('currencySel').value;savePrefs();updateFx();
    if(state.results.length)renderResults();
    if(state.quote&&$('flowBox')._quoteBox)renderQuote($('flowBox')._quoteBox,state.quote);
  });
  $('logTabFrontend').addEventListener('click',()=>{state.logTab='frontend';renderLogs();});
  $('logTabServer').addEventListener('click',()=>{state.logTab='server';loadServerLogs();});
  $('logFilter').addEventListener('change',renderLogs);
  $('logSearch').addEventListener('input',renderLogs);
  $('logExportBtn').addEventListener('click',exportLogs);
  $('logClearBtn').addEventListener('click',async()=>{
    if(state.logTab==='frontend'){store.set('ca_logs',[]);renderLogs();}
    else{
      try{await api('api_log_clear',{body:{},admin:true});state.serverLogs=[];renderLogs();}
      catch(e){toast(e.message);}
    }
  });
  showView('search');
  /* Detect DB configuration; fall back to offline demo data when unset/unreachable. */
  api('status').then(res=>{setOffline(!res.configured);refreshMe();loadNotifications(true);})
    .catch(()=>{setOffline(true);refreshMe();loadNotifications(true);});
}
document.addEventListener('DOMContentLoaded',init);
