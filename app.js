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
loggedIn:'Logged in.',loggedOut:'Logged out.',reviewAdded:'Review added. Thank you!',searchFirst:'Search and select a flight for every leg first.',
navExtras:'Extras',extrasTitle:'Extras & services (demo)',
extrasHint:'Live flight map, upgrade bidding, bundles, insurance, visa checker, weather, group booking, gift cards, price alerts, chat support, entertainment, carbon, transfers and more — all demo.',
liveMap:'Live flight map (simulated)',upgradeBidding:'Upgrade bidding',bidAmount:'Bid amount (SGD)',placeBid:'Place bid',myBids:'My bids',
hotelCar:'Hotel + car bundles',insurance:'Travel insurance',visaChecker:'Visa checker (demo)',nationality:'Nationality',checkVisa:'Check visa',
destWeather:'Weather at destination',groupBooking:'Group booking (10+)',groupNote:'10+ passengers: 10% group discount · 20+: 15% (demo).',
giftCards:'Gift cards (demo)',buyGiftCard:'Buy gift card',giftAmount:'Amount (SGD)',recipientEmail:'Recipient email',checkBalance:'Check balance',
priceAlerts:'Price alerts',targetPrice:'Target price (SGD)',createAlert:'Create alert',checkAlerts:'Check alerts now',
chatSupport:'Chat support',startChat:'Start chat',send:'Send',entertainment:'In-flight entertainment',
carbonCalc:'Carbon footprint calculator',carbonOffset:'Carbon offset',airportTransfer:'Airport transfer',
fastTrack:'Fast track / priority boarding',specialAssistance:'Special assistance',petTravel:'Pet travel',
unaccompaniedMinor:'Unaccompanied minor service',stopoverTours:'Stopover tours',addonsTitle:'Bundle & service add-ons (demo)',
hotel:'Hotel',nights:'Nights',car:'Rental car',days:'Days',none:'None',giftCardCode:'Gift card code',
groupDiscount:'Group discount',giftCardUsed:'Gift card',accept:'Accept',reject:'Reject',reply:'Reply',
adminBids:'Upgrade bids (admin)',adminChats:'Support chats (admin)',assistanceNotes:'Assistance notes',
wheelchair:'Wheelchair assistance',visual:'Visual assistance',hearing:'Hearing assistance',medical:'Medical assistance',
searchEntertainment:'Search entertainment…',allTypes:'All types',},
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
loggedIn:'Log in ဝင်ပြီး။',loggedOut:'Log out ထွက်ပြီး။',reviewAdded:'Review ထည့်ပြီး။ ကျေးဇူးတင်ပါသည်!',searchFirst:'Leg တိုင်းအတွက် flight ရှာပြီး ရွေးပါ။',
navExtras:'အပိုဝန်ဆောင်မှု',extrasTitle:'အပိုဝန်ဆောင်မှုများ (demo)',
extrasHint:'Live flight map၊ upgrade bidding၊ bundle များ၊ အာမခံ၊ visa စစ်ဆေးမှု၊ ရာသီဥတု၊ group booking၊ gift card၊ price alert၊ chat support၊ entertainment၊ carbon၊ transfer နှင့် အခြားများ — အားလုံး demo။',
liveMap:'Live flight map (သရုပ်ပြ)',upgradeBidding:'Upgrade bidding',bidAmount:'Bid ပမာဏ (SGD)',placeBid:'Bid တင်ရန်',myBids:'ကျွန်ုပ်၏ bid များ',
hotelCar:'Hotel + car bundle များ',insurance:'ခရီးသွားအာမခံ',visaChecker:'Visa စစ်ဆေးမှု (demo)',nationality:'နိုင်ငံသား',checkVisa:'Visa စစ်ရန်',
destWeather:'ရောက်မည့်နေရာ ရာသီဥတု',groupBooking:'Group booking (10+)',groupNote:'ခရီးသည် 10+ : group လျှော့စျေး 10% · 20+: 15% (demo)။',
giftCards:'Gift card များ (demo)',buyGiftCard:'Gift card ဝယ်ရန်',giftAmount:'ပမာဏ (SGD)',recipientEmail:'လက်ခံသူ email',checkBalance:'လက်ကျန် စစ်ရန်',
priceAlerts:'Price alert များ',targetPrice:'ပစ်မှတ်စျေး (SGD)',createAlert:'Alert ဖန်တီးရန်',checkAlerts:'Alert များ ယခု စစ်ရန်',
chatSupport:'Chat support',startChat:'Chat စတင်ရန်',send:'ပို့ရန်',entertainment:'လေယာဉ်ပေါ် entertainment',
carbonCalc:'Carbon footprint တွက်ချက်မှု',carbonOffset:'Carbon offset',airportTransfer:'လေဆိပ် transfer',
fastTrack:'Fast track / priority boarding',specialAssistance:'အထူးအကူအညီ',petTravel:'အိမ်မွေးတိရစ္ဆာန် ခရီး',
unaccompaniedMinor:'အဖော်မပါ ကလေး ဝန်ဆောင်မှု',stopoverTours:'Stopover tour များ',addonsTitle:'Bundle နှင့် ဝန်ဆောင်မှု အပိုများ (demo)',
hotel:'Hotel',nights:'ညများ',car:'ကားငှား',days:'ရက်များ',none:'မရှိ',giftCardCode:'Gift card code',
groupDiscount:'Group လျှော့စျေး',giftCardUsed:'Gift card',accept:'လက်ခံရန်',reject:'ငြင်းပယ်ရန်',reply:'Reply ပြန်ရန်',
adminBids:'Upgrade bid များ (admin)',adminChats:'Support chat များ (admin)',assistanceNotes:'အကူအညီ မှတ်ချက်',
wheelchair:'Wheelchair အကူအညီ',visual:'အမြင် အကူအညီ',hearing:'အကြား အကူအညီ',medical:'ဆေးဘက် အကူအညီ',
searchEntertainment:'Entertainment ရှာရန်…',allTypes:'အမျိုးအစားအားလုံး',}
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

const AIRPORT_LL={SIN:[1.3644,103.9915],LHR:[51.47,-0.4543],RGN:[16.9073,96.1332],BKK:[13.69,100.7501],KUL:[2.7456,101.7099],HKG:[22.308,113.9185],NRT:[35.772,140.3929],SYD:[-33.9399,151.1753],DXB:[25.2532,55.3657]};
const HOTELS=[{id:'jewel-suite',name:'Jewel View Suite (demo)',pricePerNight:220},{id:'city-boutique',name:'City Boutique Hotel (demo)',pricePerNight:140},{id:'budget-stay',name:'Budget Stay (demo)',pricePerNight:75}];
const CARS=[{id:'compact',name:'Compact car (demo)',pricePerDay:55},{id:'suv',name:'Family SUV (demo)',pricePerDay:95},{id:'premium-car',name:'Premium car (demo)',pricePerDay:160}];
const INSURANCE=[{id:'basic',name:'Basic travel insurance (demo)',price:18},{id:'plus',name:'Plus travel insurance (demo)',price:35},{id:'premium-ins',name:'Premium travel insurance (demo)',price:59}];
const TRANSFERS=[{id:'shared-shuttle',name:'Shared airport shuttle (demo)',price:15},{id:'private-sedan',name:'Private sedan transfer (demo)',price:45},{id:'private-van',name:'Private van transfer (demo)',price:70}];
const STOPOVERS=[{id:'singapore-1d',name:'Singapore stopover 1 day (demo)',price:99},{id:'singapore-2d',name:'Singapore stopover 2 days (demo)',price:179},{id:'singapore-3d',name:'Singapore stopover 3 days (demo)',price:259}];
const ADDON_PRICES={fastTrack:25,pet:120,unaccompaniedMinor:80};
const NATIONALITIES=['Myanmar','Singapore','United Kingdom','Thailand','Malaysia','Hong Kong','Japan','Australia','UAE','United States','India','China'];
function carbonLocal(legs,cls,pax){const km=legs.reduce((x,l)=>x+Number(l.distanceKm||0),0);
  const per=Math.round(km*(cls==='business'?0.21:0.115));
  return{distanceKm:km,kgPerPassenger:per,totalKg:per*pax,offsetSGD:Math.round(per*pax*0.02)};}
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
  const paxCount=Math.max(1,Math.min(30,Number(input.passengerCount)||1));
  const legs=input.legs.map(l=>enrich(byNo[l.flightNo],l.date,cls));
  const farePerPax=legs.reduce((s,l)=>s+l.priceSGD,0);const fare=farePerPax*paxCount;
  let seatFees=0,extrasTotal=0;const seatDetail=[],extrasDetail=[];
  (input.passengers||[]).forEach((p,i)=>{(p.seats||[]).forEach(s=>{const fee=seatFee(s.seat,cls);seatFees+=fee;seatDetail.push({passenger:i,...s,fee});});
    if(p.extraBag){extrasTotal+=EXTRAS.extraBag;extrasDetail.push({passenger:i,item:'extraBag',amount:EXTRAS.extraBag});}
    if(p.lounge){extrasTotal+=EXTRAS.lounge;extrasDetail.push({passenger:i,item:'lounge',amount:EXTRAS.lounge});}
    if(p.meal==='premium'){extrasTotal+=EXTRAS.premiumMeal;extrasDetail.push({passenger:i,item:'premiumMeal',amount:EXTRAS.premiumMeal});}});
  const addons=input.addons||{};const addonDetail=[];let addonsTotal=0;
  const addAddon=(item,label,amount)=>{amount=Math.round(amount);if(amount>0){addonsTotal+=amount;addonDetail.push({item,label,amount});}};
  const hotel=HOTELS.find(x=>x.id===addons.hotelId);
  if(hotel)addAddon('hotel',hotel.name,hotel.pricePerNight*Math.max(1,Number(addons.hotelNights)||1));
  const car=CARS.find(x=>x.id===addons.carId);
  if(car)addAddon('car',car.name,car.pricePerDay*Math.max(1,Number(addons.carDays)||1));
  const ins=INSURANCE.find(x=>x.id===addons.insuranceId);
  if(ins)addAddon('insurance',ins.name,ins.price*paxCount);
  const tr=TRANSFERS.find(x=>x.id===addons.transferId);
  if(tr)addAddon('transfer',tr.name,tr.id==='shared-shuttle'?tr.price*paxCount:tr.price);
  const so=STOPOVERS.find(x=>x.id===addons.stopoverId);
  if(so)addAddon('stopover',so.name,so.price*paxCount);
  if(addons.fastTrack)addAddon('fastTrack','Fast track',ADDON_PRICES.fastTrack*paxCount);
  const petCount=Math.max(0,Number(addons.petCount)||0);
  if(petCount)addAddon('pet','Pet travel',ADDON_PRICES.pet*petCount);
  const umCount=Math.max(0,Number(addons.unaccompaniedMinorCount)||0);
  if(umCount)addAddon('unaccompaniedMinor','Unaccompanied minor',ADDON_PRICES.unaccompaniedMinor*umCount);
  const carbon=carbonLocal(legs,cls,paxCount);
  if(addons.carbonOffset)addAddon('carbonOffset','Carbon offset',carbon.offsetSGD);
  const groupDiscountPct=paxCount>=20?15:paxCount>=10?10:0;
  const groupDiscount=Math.round(fare*groupDiscountPct/100);
  const promo=PROMOS[String(input.promo||'').toUpperCase()]?String(input.promo).toUpperCase():null;
  const promoDiscount=promo&&PROMOS[promo].type==='percent'?Math.round(fare*PROMOS[promo].value/100):0;
  let milesUsed=Math.max(0,Math.floor(Number(input.milesUsed)||0));
  const maxVal=Math.floor((fare-promoDiscount)*0.3);if(milesUsed>maxVal*100)milesUsed=maxVal*100;
  if(input.availableMiles!=null&&milesUsed>input.availableMiles)milesUsed=Math.floor(input.availableMiles/100)*100;
  const milesDiscount=Math.floor(milesUsed/100);const taxes=Math.round(fare*0.08);
  let milesEarned=Math.round(legs.reduce((s,l)=>s+l.distanceKm,0)*(cls==='business'?1.5:1));
  if(promo==='MILES2X')milesEarned*=2;
  const subtotal=Math.max(0,fare+taxes+seatFees+extrasTotal+addonsTotal-promoDiscount-groupDiscount-milesDiscount);
  const giftCardUsed=Math.min(subtotal,Math.max(0,Math.floor(Number(input.giftCardBalance)||0)));
  return{legs,class:cls,passengerCount:paxCount,farePerPax,fare,taxes,seatFees,seatDetail,extrasTotal,extrasDetail,
    addonsTotal,addonDetail,addons,groupDiscountPct,groupDiscount,carbon,giftCardUsed,
    promo,promoDiscount,milesUsed,milesDiscount,totalSGD:subtotal-giftCardUsed,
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
    case 'quote':{const u=localUserFromToken();let giftBalance=0;
      if(input.giftCardCode){const g=store.get('ca_giftcards',[]).find(x=>x.code===String(input.giftCardCode).toUpperCase()&&x.status==='active');
        giftBalance=g?g.balanceSGD:0;}
      return{ok:true,quote:computeQuoteLocal({...input,availableMiles:u?u.miles:0,giftCardBalance:giftBalance},flights)};}
    case 'book':{
      const u=localUserFromToken();
      let giftBalance=0;const giftCode=String(input.giftCardCode||'').toUpperCase();
      if(giftCode){const g=store.get('ca_giftcards',[]).find(x=>x.code===giftCode&&x.status==='active');
        if(!g)throw errWith('Gift card not found or inactive',404);giftBalance=g.balanceSGD;}
      const quote=computeQuoteLocal({...input,passengerCount:input.passengers.length,availableMiles:u?u.miles:0,giftCardBalance:giftBalance},flights);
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
        fareSGD:quote.fare,taxesSGD:quote.taxes,extrasSGD:quote.seatFees+quote.extrasTotal+quote.addonsTotal,totalSGD:quote.totalSGD,addons:{...quote.addons,addonDetail:quote.addonDetail,specialAssistance:(input.addons||{}).specialAssistance||null,assistanceNotes:(input.addons||{}).assistanceNotes||null},giftCardSGD:quote.giftCardUsed,groupDiscountSGD:quote.groupDiscount,carbonKg:quote.carbon.totalKg,
        promo:quote.promo,milesUsed:quote.milesUsed,milesEarned:quote.milesEarned,refundSGD:null,
        userEmail:u?u.email:null,createdAt:new Date().toISOString(),
        passengers:input.passengers.map((p,i)=>({name:p.name,dob:p.dob||null,meal:p.meal||'standard',
          seats:p.seats||[],extraBag:!!p.extraBag,lounge:!!p.lounge,
          baggageTag:'CA'+String(100000+(hashStr(ref+'|bag|'+i)%900000))})),demo:true};
      if(giftCode&&quote.giftCardUsed>0){const cards=store.get('ca_giftcards',[]);
        const g=cards.find(x=>x.code===giftCode);if(g){g.balanceSGD=Math.max(0,g.balanceSGD-quote.giftCardUsed);
        if(g.balanceSGD<=0)g.status='redeemed';store.set('ca_giftcards',cards);}}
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

    case 'extras_catalog':return{ok:true,hotels:HOTELS,cars:CARS,insurance:INSURANCE,transfers:TRANSFERS,stopovers:STOPOVERS,nationalities:NATIONALITIES,demo:true};
    case 'visa':{const rules={'Myanmar|SIN':['visa-free',30],'Myanmar|LHR':['visa-required',0],'Myanmar|BKK':['visa-free',14],'Myanmar|KUL':['evisa',30],'Myanmar|RGN':['citizen',0],'Singapore|LHR':['visa-free',180],'United Kingdom|SIN':['visa-free',90],'United Kingdom|RGN':['evisa',28]};
      const r=rules[input.nationality+'|'+input.dest]||['check-official',0];
      return{ok:true,visa:{nationality:input.nationality,destination:input.dest,status:r[0],days:r[1],
        note:'Demo rule — verify with official sources.',demo:true,
        disclaimer:'DEMO visa checker only — not immigration advice.'}};}
    case 'entertainment':{const items=[['Jewel Skies (demo film)','movie','Drama'],['Merlion Heist (demo film)','movie','Action'],['Little Pilots (demo film)','movie','Family'],['Orchid City (demo series)','tv','Drama'],['Street Food Heroes (demo series)','tv','Food'],['Sky Beats Playlist (demo)','music','Pop'],['Classical Clouds (demo)','music','Classical'],['Cloud Racer (demo game)','game','Racing'],['Puzzle Islands (demo game)','game','Puzzle']]
        .map((x,i)=>({id:'e'+(i+1),title:x[0],type:x[1],genre:x[2],desc:'Demo catalogue title.'}))
        .filter(x=>(!input.type||x.type===input.type)&&(!input.q||(x.title+' '+x.genre).toLowerCase().includes(String(input.q).toLowerCase())));
      return{ok:true,items,count:items.length,demo:true};}
    case 'weather':{const dest=input.dest||'SIN';const h=hashStr(dest+new Date().toISOString().slice(0,10));
      return{ok:true,weather:{dest,city:AIRPORTS[dest]||dest,tempC:18+h%14,
        condition:['Sunny intervals','Partly cloudy','Light showers','Clear'][h%4],humidity:55+h%35,windKmh:8+h%20,source:'demo-fallback',demo:true}};}
    case 'live_map':{const date=input.date||new Date().toISOString().slice(0,10);const now=new Date();
      const list=(input.flightNo?flights.filter(f=>f.flight_no===String(input.flightNo).toUpperCase()):flights)
        .filter(f=>f.active!==false).map(f=>{const st=simStatus(f,date);
          const dep=new Date(date+'T'+f.dep_time+':00Z');const dur=(Number(f.duration_min)+35)*60000;
          let progress=Math.max(0,Math.min(1,(now-dep)/dur));const a=AIRPORT_LL[f.origin],b=AIRPORT_LL[f.dest];
          let dlng=b[1]-a[1];if(dlng>180)dlng-=360;if(dlng<-180)dlng+=360;
          let lng=a[1]+dlng*progress;if(lng>180)lng-=360;if(lng<-180)lng+=360;
          return{...st,originLat:a[0],originLng:a[1],destLat:b[0],destLng:b[1],
            lat:a[0]+(b[0]-a[0])*progress+Math.sin(progress*Math.PI)*2,lng,
            progressPct:Math.round(progress*100),altitudeFt:progress>0&&progress<1?35000:0,
            speedKmh:progress>0&&progress<1?850:0,simulated:true};});
      return{ok:true,date,flights:list,simulated:true,demo:true};}
    case 'carbon':return{ok:true,carbon:carbonLocal((input.legs||[]).map(l=>{const f=flights.find(x=>x.flight_no===l.flightNo);
      return{distanceKm:f?f.distance_km:Number(l.distanceKm)||0};}),input.class,Number(input.passengerCount)||1)};
    case 'upgrade_bid_create':{const b=findLocalBooking(input.ref,input.lastName);
      if(!b)throw errWith('Booking not found',404);
      if(b.class==='business')throw errWith('Booking is already business class',409);
      const amount=Math.round(Number(input.amount));
      if(!(amount>=20&&amount<=5000))throw errWith('Bid amount S$20–5000 required',400);
      const bids=store.get('ca_bids',[]);const bid={id:Date.now(),bookingRef:b.ref,email:b.email,amountSGD:amount,status:'pending',createdAt:new Date().toISOString()};
      bids.unshift(bid);store.set('ca_bids',bids);
      localNotify({type:'upgrade_bid',bookingRef:b.ref,email:b.email,title:'Upgrade bid placed (demo) '+b.ref,body:'Bid S$'+amount+' pending review (demo).'});
      return{ok:true,bid,demo:true};}
    case 'upgrade_bids':{const b=findLocalBooking(input.ref,input.lastName);
      if(!b)throw errWith('Booking not found',404);
      return{ok:true,bids:store.get('ca_bids',[]).filter(x=>x.bookingRef===b.ref)};}
    case 'gift_card_buy':{const amount=Math.round(Number(input.amount));
      if(!(amount>=10&&amount<=1000))throw errWith('Gift card amount S$10–1000 required',400);
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(input.buyerEmail||'')))throw errWith('Valid buyer email required',400);
      const chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let code='CA-GIFT-';
      const rnd=new Uint8Array(12);crypto.getRandomValues(rnd);
      for(let i=0;i<12;i++){if(i&&i%4===0)code+='-';code+=chars[rnd[i]%chars.length];}
      const cards=store.get('ca_giftcards',[]);
      const card={code,amountSGD:amount,balanceSGD:amount,buyerEmail:input.buyerEmail,recipientEmail:input.recipientEmail||null,status:'active',createdAt:new Date().toISOString()};
      cards.unshift(card);store.set('ca_giftcards',cards);
      return{ok:true,giftCard:card,demo:true,note:'Demo gift card — no real payment taken.'};}
    case 'gift_card_balance':{const g=store.get('ca_giftcards',[]).find(x=>x.code===String(input.code||'').toUpperCase());
      if(!g)throw errWith('Gift card not found',404);return{ok:true,giftCard:g};}
    case 'price_alert_create':{const email=(localUserFromToken()||{}).email||String(input.email||'').toLowerCase();
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw errWith('Valid email required',400);
      const alerts=store.get('ca_alerts',[]);
      const alert={id:Date.now(),email,origin:input.origin,dest:input.dest,targetSGD:Math.round(Number(input.targetSGD||input.target)),
        class:input.class==='business'?'business':'economy',active:true,lastCheckedPrice:null,createdAt:new Date().toISOString()};
      if(!(alert.targetSGD>0))throw errWith('Target price required',400);
      alerts.unshift(alert);store.set('ca_alerts',alerts);return{ok:true,alert,demo:true};}
    case 'price_alerts':{const email=(localUserFromToken()||{}).email||String(input.email||state.lastEmail||'').toLowerCase();
      return{ok:true,alerts:store.get('ca_alerts',[]).filter(a=>a.active&&a.email===email)};}
    case 'price_alert_delete':{const alerts=store.get('ca_alerts',[]);
      const a=alerts.find(x=>x.id===Number(input.id));if(a)a.active=false;store.set('ca_alerts',alerts);return{ok:true};}
    case 'price_alert_check':{const email=(localUserFromToken()||{}).email||String(input.email||state.lastEmail||'').toLowerCase();
      const alerts=store.get('ca_alerts',[]);const results=[];
      alerts.filter(a=>a.active&&a.email===email).forEach(a=>{let best=null;
        for(let d=1;d<=60;d++){const date=new Date(Date.now()+d*86400000).toISOString().slice(0,10);
          flights.filter(f=>f.origin===a.origin&&f.dest===a.dest).forEach(f=>{
            const price=priceFor(f,date,a.class);if(!best||price<best.priceSGD)best={date,flightNo:f.flight_no,priceSGD:price};});}
        a.lastCheckedPrice=best?best.priceSGD:null;const hit=best&&best.priceSGD<=a.targetSGD;
        if(hit)localNotify({type:'price_alert',email,title:'Price alert hit (demo) '+a.origin+'→'+a.dest,
          body:'Cheapest demo fare '+money(best.priceSGD)+' on '+best.date+' is at/below your target.'});
        results.push({...a,cheapest:best,hit:!!hit});});
      store.set('ca_alerts',alerts);return{ok:true,results,demo:true};}
    case 'chat_start':{if(!input.name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(input.email||''))||!input.body)
        throw errWith('Name, valid email and message required',400);
      const threadId='CHAT-'+Date.now().toString(36).toUpperCase();
      const msgs=[{id:1,sender:'customer',name:input.name,email:input.email,body:input.body,createdAt:new Date().toISOString()},
        {id:2,sender:'bot',name:'Changi Air Bot (demo)',body:'Thanks for contacting Changi Air demo support. A demo agent will reply here.',createdAt:new Date().toISOString()}];
      const threads=store.get('ca_chats',{});threads[threadId]=msgs;store.set('ca_chats',threads);
      return{ok:true,threadId,messages:msgs,demo:true};}
    case 'chat_message':{const threads=store.get('ca_chats',{});
      const msgs=threads[input.threadId];if(!msgs)throw errWith('Chat thread not found',404);
      msgs.push({id:msgs.length+1,sender:'customer',name:msgs[0].name,email:msgs[0].email,body:input.body,createdAt:new Date().toISOString()});
      store.set('ca_chats',threads);return{ok:true,threadId:input.threadId,messages:msgs};}
    case 'chat_messages':{const msgs=store.get('ca_chats',{})[input.threadId];
      if(!msgs)throw errWith('Chat thread not found',404);
      return{ok:true,threadId:input.threadId,messages:msgs};}
    case 'admin_bids':return{ok:true,bids:store.get('ca_bids',[])};
    case 'admin_bid_decide':{const bids=store.get('ca_bids',[]);const bid=bids.find(x=>x.id===Number(input.id));
      if(!bid)throw errWith('Bid not found',404);
      if(bid.status!=='pending')throw errWith('Bid already decided',409);
      bid.status=input.decision;store.set('ca_bids',bids);
      const all=localBookings();const b=all.find(x=>x.ref===bid.bookingRef);
      if(b&&input.decision==='accepted'){b.class='business';b.extrasSGD+=bid.amountSGD;b.totalSGD+=bid.amountSGD;saveLocalBookings(all);}
      localNotify({type:'upgrade_bid_'+input.decision,bookingRef:bid.bookingRef,email:bid.email,
        title:'Upgrade bid '+input.decision+' (demo) '+bid.bookingRef,body:'Demo decision recorded.'});
      return{ok:true,bid,booking:b};}
    case 'admin_chats':{const threads=store.get('ca_chats',{});
      return{ok:true,threads:Object.entries(threads).map(([threadId,msgs])=>({threadId,name:msgs[0].name,
        email:msgs[0].email,messages:msgs.length,lastBody:msgs[msgs.length-1].body,
        lastAt:msgs[msgs.length-1].createdAt}))};}
    case 'admin_chat_reply':{const threads=store.get('ca_chats',{});
      const msgs=threads[input.threadId];if(!msgs)throw errWith('Chat thread not found',404);
      msgs.push({id:msgs.length+1,sender:'agent',name:'Changi Air Support (demo)',body:input.body,createdAt:new Date().toISOString()});
      store.set('ca_chats',threads);
      localNotify({type:'support_reply',email:msgs[0].email,title:'Support reply (demo)',body:'Changi Air demo support replied to your chat.'});
      return{ok:true,threadId:input.threadId,messages:msgs};}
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
['reviews','⭐','navReviews'],['extras','✨','navExtras'],['admin','🛠','navAdmin'],['logs','🧾','navLogs']];
function showView(view){
  state.view=view;
  document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));
  const el=document.getElementById('view-'+view);if(el)el.classList.remove('hidden');
  document.querySelectorAll('#topNav button,#bottomNav button').forEach(b=>
    b.classList.toggle('active',b.dataset.view===view));
  if(state.statusTimer){clearInterval(state.statusTimer);state.statusTimer=null;}
  if(state.mapTimer){clearInterval(state.mapTimer);state.mapTimer=null;}
  if(view==='status'){loadStatus();state.statusTimer=setInterval(loadStatus,60000);}
  if(view==='trips')loadMyBookings();
  if(view==='guide')renderGuide();
  if(view==='reviews')loadReviews();
  if(view==='notifications')loadNotifications();
  if(view==='logs')renderLogs();
  if(view==='account')renderAccount();
  if(view==='extras')renderExtras();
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

  /* Bundle & service add-ons */
  const addCard=h('div','card');addCard.append(h('h2',null,t('addonsTitle')),
    h('p','hint',t('groupNote')));
  const noneOpt=[{value:'',label:t('none')}];
  const hotelSel=selectEl(noneOpt.concat(HOTELS.map(x=>({value:x.id,label:x.name+' · '+money(x.pricePerNight)+'/night'}))));
  const hotelNights=inputEl('number',2);hotelNights.min=1;hotelNights.max=30;
  const carSel=selectEl(noneOpt.concat(CARS.map(x=>({value:x.id,label:x.name+' · '+money(x.pricePerDay)+'/day'}))));
  const carDays=inputEl('number',2);carDays.min=1;carDays.max=30;
  const insSel=selectEl(noneOpt.concat(INSURANCE.map(x=>({value:x.id,label:x.name+' · '+money(x.price)}))));
  const transferSel=selectEl(noneOpt.concat(TRANSFERS.map(x=>({value:x.id,label:x.name+' · '+money(x.price)}))));
  const stopoverSel=selectEl(noneOpt.concat(STOPOVERS.map(x=>({value:x.id,label:x.name+' · '+money(x.price)}))));
  const assistSel=selectEl(noneOpt.concat([['wheelchair',t('wheelchair')],['visual',t('visual')],['hearing',t('hearing')],['medical',t('medical')]]
    .map(([v,l])=>({value:v,label:l}))));
  const assistNotes=inputEl('text','','');
  const petCount=inputEl('number',0);petCount.min=0;petCount.max=4;
  const umCount=inputEl('number',0);umCount.min=0;umCount.max=10;
  const fastTrack=inputEl('checkbox');const carbonOffset=inputEl('checkbox');
  const addGrid=h('div','form-grid');
  addGrid.append(field(t('hotelCar')+' · '+t('hotel'),hotelSel),field(t('nights'),hotelNights),
    field(t('car'),carSel),field(t('days'),carDays),field(t('insurance'),insSel),
    field(t('airportTransfer'),transferSel),field(t('stopoverTours'),stopoverSel),
    field(t('specialAssistance')+' ('+t('free')+')',assistSel),field(t('assistanceNotes'),assistNotes),
    field(t('petTravel')+' (+'+money(ADDON_PRICES.pet)+')',petCount),
    field(t('unaccompaniedMinor')+' (+'+money(ADDON_PRICES.unaccompaniedMinor)+')',umCount));
  const addChecks=h('div','row-gap');
  const ftL=h('label');ftL.append(fastTrack,h('span',null,' '+t('fastTrack')+' (+'+money(ADDON_PRICES.fastTrack)+' '+t('perPassenger')+')'));
  const coL=h('label');coL.append(carbonOffset,h('span',null,' '+t('carbonOffset')));
  addChecks.append(ftL,coL);
  addCard.append(addGrid,addChecks);
  flow.append(addCard);
  const collectAddons=()=>({hotelId:hotelSel.value||null,hotelNights:Number(hotelNights.value)||1,
    carId:carSel.value||null,carDays:Number(carDays.value)||1,insuranceId:insSel.value||null,
    transferId:transferSel.value||null,stopoverId:stopoverSel.value||null,
    specialAssistance:assistSel.value||null,assistanceNotes:assistNotes.value.trim()||null,
    petCount:Number(petCount.value)||0,unaccompaniedMinorCount:Number(umCount.value)||0,
    fastTrack:fastTrack.checked,carbonOffset:carbonOffset.checked});
  [hotelSel,hotelNights,carSel,carDays,insSel,transferSel,stopoverSel,petCount,umCount,fastTrack,carbonOffset]
    .forEach(el=>el.addEventListener('change',refreshQuote));

  const pay=h('div','card');pay.append(h('h2',null,t('contact')+' & '+t('payDemo')));
  const contactName=inputEl('text',state.user?state.user.name:'');
  const email=inputEl('email',state.user?state.user.email:state.lastEmail);
  const phone=inputEl('tel');
  const promo=inputEl('text','','CHANGI10');
  const miles=inputEl('number',0);miles.min=0;miles.step=100;
  const grid2=h('div','form-grid');
  const giftCard=inputEl('text','','CA-GIFT-XXXX-XXXX-XXXX');
  grid2.append(field(t('contact')+' · '+t('fullName'),contactName),field(t('email'),email),
    field(t('phone'),phone),field(t('promoCode'),promo),field(t('milesRedeem'),miles),
    field(t('giftCardCode'),giftCard));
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
        promo:promo.value.trim().toUpperCase(),milesUsed:Number(miles.value)||0,addons:collectAddons(),giftCardCode:giftCard.value.trim().toUpperCase()||null}});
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
  flow._quoteBox=quoteBox;flow._promo=promo;flow._miles=miles;flow._addons=collectAddons;flow._giftCard=giftCard;
  promo.addEventListener('change',refreshQuote);miles.addEventListener('change',refreshQuote);giftCard.addEventListener('change',refreshQuote);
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
      milesUsed:Number(flow._miles.value)||0,addons:flow._addons?flow._addons():{},
      giftCardCode:flow._giftCard?flow._giftCard.value.trim().toUpperCase()||null:null}});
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
  (q.addonDetail||[]).forEach(a=>row(a.label,money(a.amount)));
  if(q.groupDiscount)row(t('groupDiscount')+' ('+q.groupDiscountPct+'%)','−'+money(q.groupDiscount));
  if(q.promoDiscount)row(t('promoDiscount')+' ('+q.promo+')','−'+money(q.promoDiscount));
  if(q.milesDiscount)row(t('milesDiscount')+' ('+q.milesUsed+')','−'+money(q.milesDiscount));
  if(q.giftCardUsed)row(t('giftCardUsed'),'−'+money(q.giftCardUsed));
  row(t('total'),money(q.totalSGD),'total');
  box.append(tbl,h('p','hint','+ '+q.milesEarned.toLocaleString()+' '+t('milesEarned')+' · SGD '+q.totalSGD.toLocaleString()+' (demo)'+(q.carbon?' · CO₂e '+q.carbon.totalKg.toLocaleString()+' kg ('+t('carbonCalc')+', demo)':'')));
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
  const addonDetail=(b.addons&&b.addons.addonDetail)||[];
  addonDetail.forEach(a=>left.append(h('p','muted','+ '+a.label+' · '+money(a.amount))));
  if(b.addons&&b.addons.specialAssistance)left.append(h('p','muted',t('specialAssistance')+': '+b.addons.specialAssistance+
    (b.addons.assistanceNotes?' · '+b.addons.assistanceNotes:'')));
  if(b.carbonKg)left.append(h('p','muted','CO₂e '+Number(b.carbonKg).toLocaleString()+' kg (demo)'));
  if(b.groupDiscountSGD)left.append(h('p','muted',t('groupDiscount')+': −'+money(b.groupDiscountSGD)));
  if(b.giftCardSGD)left.append(h('p','muted',t('giftCardUsed')+': −'+money(b.giftCardSGD)));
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
    const [analyticsRes,flightsRes,bookingsRes,bidsRes,chatsRes]=await Promise.all([
      api('admin_analytics',{body:{},admin:true}),
      api('admin_flights',{body:{},admin:true}),
      api('admin_bookings',{body:{},admin:true}),
      api('admin_bids',{body:{},admin:true}).catch(()=>({bids:[]})),
      api('admin_chats',{body:{},admin:true}).catch(()=>({threads:[]}))]);
    renderAdmin(box,analyticsRes.analytics,flightsRes.flights,bookingsRes.bookings,bidsRes.bids,chatsRes.threads);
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
function renderAdmin(box,a,flights,bookings,bids,threads){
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

  /* Upgrade bids (admin accept/reject) */
  box.append(h('h3',null,t('adminBids')));
  if(!(bids||[]).length)box.append(h('p','muted','—'));
  (bids||[]).forEach(bid=>{
    const row=h('div','flight-card');const main=h('div','flight-main');
    main.append(h('strong',null,bid.bookingRef+' · '+money(bid.amountSGD)+' · '+bid.status),
      h('div','flight-meta',bid.email||''));
    row.append(main);
    if(bid.status==='pending'){
      row.append(btn(t('accept'),'btn primary',async()=>{
        try{await api('admin_bid_decide',{admin:true,body:{id:bid.id,decision:'accepted'}});
          toast(t('accept')+' ✓');loadAdmin();}catch(e){toast(e.message);}}),
        btn(t('reject'),'btn ghost',async()=>{
        try{await api('admin_bid_decide',{admin:true,body:{id:bid.id,decision:'rejected'}});
          toast(t('reject')+' ✓');loadAdmin();}catch(e){toast(e.message);}}));
    }
    box.append(row);
  });

  /* Support chats (admin reply) */
  box.append(h('h3',null,t('adminChats')));
  if(!(threads||[]).length)box.append(h('p','muted','—'));
  (threads||[]).forEach(th=>{
    const row=h('div','flight-card');const main=h('div','flight-main');
    main.append(h('strong',null,(th.name||'')+' · '+(th.email||'')+' · '+th.messages+' msgs'),
      h('div','flight-meta',th.lastBody||''));
    const replyIn=inputEl('text','','Reply (demo)…');
    const threadBox=h('div','chat-box');
    row.append(main,replyIn,
      btn(t('reply'),'btn primary',async()=>{
        try{const r=await api('admin_chat_reply',{admin:true,body:{threadId:th.threadId,body:replyIn.value.trim()}});
          replyIn.value='';threadBox.replaceChildren();
          r.messages.forEach(m=>{const d=h('div','chat-msg '+(m.sender==='customer'?'mine':'theirs'));
            d.append(h('strong',null,m.name||m.sender),h('p',null,m.body));threadBox.append(d);});
          toast(t('reply')+' ✓');}catch(e){toast(e.message);}}),
      btn(t('refresh'),'btn ghost',async()=>{
        try{const r=await api('chat_messages',{body:{threadId:th.threadId}});
          threadBox.replaceChildren();
          r.messages.forEach(m=>{const d=h('div','chat-msg '+(m.sender==='customer'?'mine':'theirs'));
            d.append(h('strong',null,m.name||m.sender),h('p',null,m.body));threadBox.append(d);});
        }catch(e){toast(e.message);}}),
      threadBox);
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

/* ================= Extras (18 demo services) ================= */
function extraCard(title){const c=h('div','card extra-card');c.append(h('h3',null,title));return c;}
function catalogueList(items,priceFn){
  const wrap=h('div','guide-grid');
  items.forEach(x=>{const d=h('div','guide-card');
    d.append(h('strong',null,x.name),h('p','muted',x.desc||''),h('p',null,priceFn(x)));wrap.append(d);});
  return wrap;
}
let leafletMap=null,leafletMarkers=[];
async function renderExtras(){
  const box=$('extrasBox');if(!box)return;box.replaceChildren(h('p','muted',t('loading')));
  let catalog={hotels:HOTELS,cars:CARS,insurance:INSURANCE,transfers:TRANSFERS,stopovers:STOPOVERS,nationalities:NATIONALITIES};
  try{catalog=await api('extras_catalog',{body:{}});}catch(e){}
  box.replaceChildren();

  /* 1 Live flight map */
  const mapCard=extraCard('🗺 '+t('liveMap'));
  const mapFlight=inputEl('text','','CA100 (optional)');
  const mapDate=inputEl('date',new Date().toISOString().slice(0,10));
  const mapDiv=h('div','flight-map');mapDiv.id='flightMap';
  const mapInfo=h('div','muted');
  const loadMap=async()=>{
    try{
      const res=await api('live_map',{body:{flightNo:mapFlight.value.trim().toUpperCase()||undefined,date:mapDate.value}});
      const flights=res.flights;
      mapInfo.replaceChildren();
      flights.slice(0,12).forEach(f=>mapInfo.append(h('p',null,
        '✈ '+f.flightNo+' '+f.origin+'→'+f.dest+' · '+f.status+' · '+f.progressPct+'% · '+
        f.altitudeFt.toLocaleString()+' ft · '+f.speedKmh+' km/h (simulated)')));
      if(window.L){
        if(!leafletMap){leafletMap=L.map(mapDiv).setView([20,95],3);
          L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
            {attribution:'© OpenStreetMap contributors',maxZoom:10}).addTo(leafletMap);}
        leafletMarkers.forEach(m=>m.remove());leafletMarkers=[];
        flights.forEach(f=>{
          leafletMarkers.push(L.polyline([[f.originLat,f.originLng],[f.lat,f.lng],[f.destLat,f.destLng]],
            {color:'#c9a227',dashArray:'6 6'}).addTo(leafletMap));
          leafletMarkers.push(L.marker([f.lat,f.lng]).addTo(leafletMap)
            .bindPopup(f.flightNo+' '+f.origin+'→'+f.dest+' · '+f.progressPct+'% (simulated)'));
        });
        setTimeout(()=>leafletMap.invalidateSize(),100);
      }else mapInfo.prepend(h('p','hint','Map library unavailable — simulated positions listed below.'));
    }catch(e){mapInfo.replaceChildren(h('p','muted',e.message));}
  };
  const mapGrid=h('div','form-grid');
  mapGrid.append(field(t('flight'),mapFlight),field(t('date'),mapDate));
  mapCard.append(mapGrid,btn(t('refresh'),'btn primary',loadMap),mapDiv,mapInfo);
  box.append(mapCard);loadMap();
  if(state.mapTimer)clearInterval(state.mapTimer);
  state.mapTimer=setInterval(()=>{if(state.view==='extras')loadMap();},30000);

  /* 2 Upgrade bidding */
  const bidCard=extraCard('⬆ '+t('upgradeBidding'));
  const bidRef=inputEl('text','','ABC123');const bidLast=inputEl('text');
  const bidAmt=inputEl('number',150);bidAmt.min=20;
  const bidOut=h('div');
  const bidGrid=h('div','form-grid');
  bidGrid.append(field(t('bookingRef'),bidRef),field(t('lastName'),bidLast),field(t('bidAmount'),bidAmt));
  bidCard.append(bidGrid,h('div','row-gap'));
  bidCard.lastChild.append(
    btn(t('placeBid'),'btn primary',async()=>{
      try{const r=await api('upgrade_bid_create',{body:{ref:bidRef.value.trim().toUpperCase(),
        lastName:bidLast.value.trim(),amount:Number(bidAmt.value)}});
        bidOut.replaceChildren(h('p',null,'✓ '+r.bid.bookingRef+' · '+money(r.bid.amountSGD)+' · '+r.bid.status+' (demo)'));
        loadNotifications(true);}catch(e){toast(e.message);}}),
    btn(t('myBids'),'btn ghost',async()=>{
      try{const r=await api('upgrade_bids',{body:{ref:bidRef.value.trim().toUpperCase(),lastName:bidLast.value.trim()}});
        bidOut.replaceChildren();
        if(!r.bids.length)bidOut.append(h('p','muted','—'));
        r.bids.forEach(b=>bidOut.append(h('p',null,b.bookingRef+' · '+money(b.amountSGD)+' · '+b.status)));
      }catch(e){toast(e.message);}}));
  bidCard.append(bidOut);box.append(bidCard);

  /* 3 Hotel + car, 4 Insurance, 13 Transfers, 18 Stopover catalogues */
  const bundleCard=extraCard('🏨 '+t('hotelCar'));
  bundleCard.append(catalogueList(catalog.hotels,x=>money(x.pricePerNight)+' / night (demo)'),
    catalogueList(catalog.cars,x=>money(x.pricePerDay)+' / day (demo)'),
    h('p','hint',t('addonsTitle')+' — '+t('searchFlights')));
  box.append(bundleCard);
  const insCard=extraCard('🛡 '+t('insurance'));
  insCard.append(catalogueList(catalog.insurance,x=>money(x.price)+' '+t('perPassenger')+' (demo)'));
  box.append(insCard);
  const trCard=extraCard('🚐 '+t('airportTransfer'));
  trCard.append(catalogueList(catalog.transfers,x=>money(x.price)+' (demo)'));
  box.append(trCard);
  const soCard=extraCard('🌴 '+t('stopoverTours'));
  soCard.append(catalogueList(catalog.stopovers,x=>money(x.price)+' '+t('perPassenger')+' (demo)'));
  box.append(soCard);

  /* 14 Fast track, 15 Assistance, 16 Pet, 17 UM info */
  const svcCard=extraCard('⭐ '+t('fastTrack')+' · '+t('specialAssistance'));
  svcCard.append(
    h('p',null,t('fastTrack')+': '+money(ADDON_PRICES.fastTrack)+' '+t('perPassenger')+' (demo)'),
    h('p',null,t('specialAssistance')+': '+t('wheelchair')+' / '+t('visual')+' / '+t('hearing')+' / '+t('medical')+' — '+t('free')),
    h('p',null,'🐾 '+t('petTravel')+': '+money(ADDON_PRICES.pet)+' (demo)'),
    h('p',null,'🧒 '+t('unaccompaniedMinor')+': '+money(ADDON_PRICES.unaccompaniedMinor)+' (demo)'),
    h('p','hint',t('addonsTitle')));
  box.append(svcCard);

  /* 5 Visa checker */
  const visaCard=extraCard('🛂 '+t('visaChecker'));
  const natSel=selectEl((catalog.nationalities||NATIONALITIES).map(n=>({value:n,label:n})),'Myanmar');
  const visaDest=selectEl(airportOptions(),'SIN');
  const visaOut=h('div');
  const visaGrid=h('div','form-grid');
  visaGrid.append(field(t('nationality'),natSel),field(t('to'),visaDest));
  visaCard.append(visaGrid,btn(t('checkVisa'),'btn primary',async()=>{
    try{const r=await api('visa',{body:{nationality:natSel.value,dest:visaDest.value}});
      const v=r.visa;visaOut.replaceChildren(
        h('p',null,v.nationality+' → '+v.destination+' ('+v.country+'): '+v.status+(v.days?' · '+v.days+' days':'')),
        h('p','muted',v.note),h('p','hint',v.disclaimer));
    }catch(e){toast(e.message);}}),visaOut);
  box.append(visaCard);

  /* 6 Weather */
  const wxCard=extraCard('🌦 '+t('destWeather'));
  const wxDest=selectEl(airportOptions(),'SIN');const wxOut=h('div');
  const loadWx=async()=>{
    try{const r=await api('weather',{body:{dest:wxDest.value}});const w=r.weather;
      wxOut.replaceChildren(h('p',null,w.city+' ('+w.dest+'): '+w.tempC+'°C · '+w.condition+
        ' · 💧'+w.humidity+'% · 💨'+w.windKmh+' km/h'),
        h('p','muted',(w.source==='open-meteo'?'Open-Meteo live':'Demo fallback')+' · '+(w.note||'')));
      (w.daily||[]).forEach(d=>wxOut.append(h('p','muted',d.date+': '+d.lowC+'–'+d.highC+'°C · rain '+d.rainChancePct+'%')));
    }catch(e){wxOut.replaceChildren(h('p','muted',e.message));}};
  const wxGrid=h('div','form-grid');wxGrid.append(field(t('to'),wxDest));
  wxCard.append(wxGrid,btn(t('refresh'),'btn primary',loadWx),wxOut);
  box.append(wxCard);loadWx();

  /* 7 Group booking */
  const groupCard=extraCard('👥 '+t('groupBooking'));
  groupCard.append(h('p',null,t('groupNote')),
    btn(t('groupBooking'),'btn primary',()=>{
      $('paxCount').value='10';showView('search');toast(t('groupNote'));}));
  box.append(groupCard);

  /* 8 Gift cards */
  const giftCardEl=extraCard('🎁 '+t('giftCards'));
  const giftAmt=inputEl('number',100);giftAmt.min=10;giftAmt.max=1000;
  const giftBuyer=inputEl('email',state.user?state.user.email:state.lastEmail);
  const giftRecipient=inputEl('email');
  const giftCodeIn=inputEl('text','','CA-GIFT-XXXX-XXXX-XXXX');
  const giftOut=h('div');
  const giftGrid=h('div','form-grid');
  giftGrid.append(field(t('giftAmount'),giftAmt),field(t('email'),giftBuyer),
    field(t('recipientEmail'),giftRecipient),field(t('giftCardCode'),giftCodeIn));
  giftCardEl.append(giftGrid,h('div','row-gap'));
  giftCardEl.lastChild.append(
    btn(t('buyGiftCard'),'btn primary',async()=>{
      try{const r=await api('gift_card_buy',{body:{amount:Number(giftAmt.value),
        buyerEmail:giftBuyer.value.trim(),recipientEmail:giftRecipient.value.trim()||null}});
        giftCodeIn.value=r.giftCard.code;
        giftOut.replaceChildren(h('p',null,'🎁 '+r.giftCard.code+' · '+money(r.giftCard.balanceSGD)+' (demo)'),
          h('p','hint',r.note||''));loadNotifications(true);}catch(e){toast(e.message);}}),
    btn(t('checkBalance'),'btn ghost',async()=>{
      try{const r=await api('gift_card_balance',{body:{code:giftCodeIn.value.trim().toUpperCase()}});
        giftOut.replaceChildren(h('p',null,r.giftCard.code+' · '+money(r.giftCard.balanceSGD)+' / '+
          money(r.giftCard.amountSGD)+' · '+r.giftCard.status));
      }catch(e){toast(e.message);}}));
  giftCardEl.append(giftOut);box.append(giftCardEl);

  /* 9 Price alerts */
  const alertCard=extraCard('🔔 '+t('priceAlerts'));
  const alOrigin=selectEl(airportOptions(),'SIN');const alDest=selectEl(airportOptions(),'RGN');
  const alTarget=inputEl('number',180);alTarget.min=1;
  const alEmail=inputEl('email',state.user?state.user.email:state.lastEmail);
  const alOut=h('div');
  const renderAlerts=alerts=>{
    alOut.replaceChildren();
    if(!alerts.length)alOut.append(h('p','muted','—'));
    alerts.forEach(a=>{const row=h('div','row-gap');
      row.append(h('span',null,a.origin+'→'+a.dest+' ≤ '+money(a.targetSGD)+
        (a.lastCheckedPrice!=null?' · last '+money(a.lastCheckedPrice):'')),
        btn(t('deleteBtn'),'btn ghost',async()=>{
          try{await api('price_alert_delete',{body:{id:a.id,email:alEmail.value.trim()}});loadAlerts();}
          catch(e){toast(e.message);}}));
      alOut.append(row);});};
  const loadAlerts=async()=>{
    try{const r=await api('price_alerts',{body:{email:alEmail.value.trim()}});renderAlerts(r.alerts);}
    catch(e){alOut.replaceChildren(h('p','muted',e.message));}};
  const alGrid=h('div','form-grid');
  alGrid.append(field(t('from'),alOrigin),field(t('to'),alDest),
    field(t('targetPrice'),alTarget),field(t('email'),alEmail));
  alertCard.append(alGrid,h('div','row-gap'));
  alertCard.lastChild.append(
    btn(t('createAlert'),'btn primary',async()=>{
      try{await api('price_alert_create',{body:{origin:alOrigin.value,dest:alDest.value,
        targetSGD:Number(alTarget.value),email:alEmail.value.trim()}});
        toast(t('createAlert')+' ✓');loadAlerts();}catch(e){toast(e.message);}}),
    btn(t('checkAlerts'),'btn ghost',async()=>{
      try{const r=await api('price_alert_check',{body:{email:alEmail.value.trim()}});
        alOut.replaceChildren();
        r.results.forEach(x=>alOut.append(h('p',null,x.origin+'→'+x.dest+' ≤ '+money(x.targetSGD)+
          ' · cheapest '+(x.cheapest?money(x.cheapest.priceSGD)+' '+x.cheapest.date:'—')+(x.hit?' ✓ HIT':''))));
        loadNotifications(true);}catch(e){toast(e.message);}}));
  alertCard.append(alOut);box.append(alertCard);loadAlerts();

  /* 10 Chat support */
  const chatCard=extraCard('💬 '+t('chatSupport'));
  const chatName=inputEl('text',state.user?state.user.name:'');
  const chatEmail=inputEl('email',state.user?state.user.email:state.lastEmail);
  const chatBody=inputEl('text','','Hello, I need help with…');
  const chatThread=store.get('ca_chat_thread','');
  const chatOut=h('div','chat-box');
  const renderChat=messages=>{
    chatOut.replaceChildren();
    messages.forEach(m=>{const d=h('div','chat-msg '+(m.sender==='customer'?'mine':'theirs'));
      d.append(h('strong',null,m.name||m.sender),h('p',null,m.body));chatOut.append(d);});
    chatOut.scrollTop=chatOut.scrollHeight;};
  const chatGrid=h('div','form-grid');
  chatGrid.append(field(t('fullName'),chatName),field(t('email'),chatEmail),field(t('comment'),chatBody));
  chatCard.append(chatGrid,h('div','row-gap'));
  chatCard.lastChild.append(
    btn(chatThread?t('send'):t('startChat'),'btn primary',async()=>{
      try{
        let r;const thread=store.get('ca_chat_thread','');
        if(thread)r=await api('chat_message',{body:{threadId:thread,body:chatBody.value.trim()}});
        else{r=await api('chat_start',{body:{name:chatName.value.trim(),email:chatEmail.value.trim(),body:chatBody.value.trim()}});
          store.set('ca_chat_thread',r.threadId);}
        chatBody.value='';renderChat(r.messages);
      }catch(e){toast(e.message);}}),
    btn(t('refresh'),'btn ghost',async()=>{
      const thread=store.get('ca_chat_thread','');if(!thread){toast(t('startChat'));return;}
      try{const r=await api('chat_messages',{body:{threadId:thread}});renderChat(r.messages);}
      catch(e){toast(e.message);}}));
  chatCard.append(chatOut);box.append(chatCard);
  if(chatThread)api('chat_messages',{body:{threadId:chatThread}})
    .then(r=>renderChat(r.messages)).catch(()=>{});

  /* 11 Entertainment */
  const entCard=extraCard('🎬 '+t('entertainment'));
  const entType=selectEl([{value:'',label:t('allTypes')},{value:'movie',label:'Movie'},
    {value:'tv',label:'TV'},{value:'music',label:'Music'},{value:'game',label:'Game'}]);
  const entQ=inputEl('text','',t('searchEntertainment'));
  const entOut=h('div','guide-grid');
  const loadEnt=async()=>{
    try{const r=await api('entertainment',{body:{type:entType.value||undefined,q:entQ.value.trim()||undefined}});
      entOut.replaceChildren();
      r.items.forEach(x=>{const d=h('div','guide-card');
        d.append(h('strong',null,x.title),h('p','muted',x.type+' · '+x.genre+
          (x.durationMin?' · '+x.durationMin+' min':'')+' · '+(x.rating||'')),h('p','muted',x.desc||''));
        entOut.append(d);});
      if(!r.items.length)entOut.append(h('p','muted','—'));
    }catch(e){entOut.replaceChildren(h('p','muted',e.message));}};
  const entGrid=h('div','form-grid');
  entGrid.append(field(t('entertainment'),entType),field(t('searchEntertainment'),entQ));
  entCard.append(entGrid,btn(t('searchFlights'),'btn ghost',loadEnt),entOut);
  box.append(entCard);loadEnt();

  /* 12 Carbon calculator */
  const coCard=extraCard('🌱 '+t('carbonCalc'));
  const coOrigin=selectEl(airportOptions(),'SIN');const coDest=selectEl(airportOptions(),'LHR');
  const coPax=inputEl('number',1);coPax.min=1;
  const coOut=h('div');
  const coGrid=h('div','form-grid');
  coGrid.append(field(t('from'),coOrigin),field(t('to'),coDest),field(t('passengers'),coPax));
  coCard.append(coGrid,btn(t('carbonCalc'),'btn primary',async()=>{
    const km=(ROUTE_DATA[coDest.value]&&coOrigin.value==='SIN')?ROUTE_DATA[coDest.value].km
      :(ROUTE_DATA[coOrigin.value]&&coDest.value==='SIN')?ROUTE_DATA[coOrigin.value].km:3000;
    try{const r=await api('carbon',{body:{legs:[{distanceKm:km}],passengerCount:Number(coPax.value)||1}});
      const c=r.carbon;coOut.replaceChildren(h('p',null,coOrigin.value+'→'+coDest.value+' · '+
        c.distanceKm.toLocaleString()+' km · '+c.totalKg.toLocaleString()+' kg CO₂e · '+
        t('carbonOffset')+' '+money(c.offsetSGD)+' (demo estimate)'));
    }catch(e){toast(e.message);}}),coOut);
  box.append(coCard);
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
    prefs.lang=prefs.lang==='my'?'en':'my';savePrefs();applyI18n();renderGuide();renderAccount();if(state.view==='extras')renderExtras();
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
