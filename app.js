'use strict';
/* Changi Air — DEMO airline. Not affiliated with Changi Airport / Singapore Airlines.
   Demo-card payment (validated client-side only, never sent/stored) or Stripe TEST
   Checkout when configured; Resend confirmation email when configured, else queued.
   Simulated statuses, demo exchange rates, decorative QR-like codes (not scannable).
   Zero innerHTML: DOM + textContent only. */

/* ================= i18n ================= */
const I18N = {
en:{demoAirline:'DEMO airline',account:'Account',
demoBanner:'DEMO ONLY — Changi Air is a fictional demo airline, not affiliated with Changi Airport or Singapore Airlines. Demo-card payment or Stripe TEST checkout when configured, simulated flight statuses, demo exchange rates. No real tickets or real money.',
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
notifications:'Notifications',markRead:'Mark all read',notifHint:'In-app notifications, plus booking confirmation email via Resend when configured (otherwise queued). No SMS.',
adminPanel:'Admin panel',adminPassword:'Admin password',loadAdmin:'Load admin data',
adminHint:'Server checks the shared ADMIN_PASSWORD (fail-closed if unset). In offline demo mode use password: demo-admin',
apiLog:'API JSON log',frontendLog:'Frontend',serverLog:'Server',all:'All',errors:'Errors',searchLogs:'Search logs…',
export:'Export',clear:'Clear',logHint:'Passwords, tokens, card numbers and CVV are redacted and never logged. Server log needs the admin password (Admin tab).',
footerNote:'Changi Air is a fictional demo. Not affiliated with Changi Airport Group or Singapore Airlines. Demo-card payment or Stripe TEST checkout; confirmation email via Resend only when configured, otherwise queued. No real money, tickets or SMS. QR-like codes are decorative patterns, not scannable.',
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
bagAdvance:'Advance status (demo)',bagAutoNote:'Demo: status also auto-advances with flight time — loaded 1h before departure, in transit at departure, arrived after landing, on belt about 30 min later. Tap Advance status to move it now; it is saved.',bagFinal:'On belt — final step (demo).',bagAdvanced:'Baggage status advanced (demo).',
bagRealNote:'Honest note: flight APIs (OpenSky, Aviationstack, AirLabs) provide aircraft/flight data only — they do not provide baggage scans. Real baggage tracking comes from the airline/airport baggage system (bag-tag scans at check-in, loading, arrival and reclaim), which is not available to this demo. So this baggage timeline is simulated, even when the flight data is real.',
bagAutoMode:'Auto mode (demo timer)',bagAutoHint:'When on, the status advances one step every 20 seconds while this page is open, and each step is saved. This is a demo timer, not real baggage scans.',
bagAutoNext:'Next auto step in',bagAutoTo:'→',bagAutoOn:'Auto mode on — advancing every 20 seconds (demo).',bagAutoOff:'Auto mode off.',bagAutoDone:'Auto mode finished — bag is on the belt (demo).',secondsShort:'s',
copy:'Copy',copied:'Copied',serverLogNeedsAdmin:'Enter the admin password in the Admin tab first, then open Server log.',
offlineAdminNote:'Offline demo admin: data is this browser only.',changeSeatHint:'Tap a free seat to change passenger 1 seat on the first leg (optional), then check in.',
checkinDone:'Check-in complete (demo)',cancelConfirm:'Cancel this demo booking? Refund is calculated by demo fare rules.',
invalidCard:'Please check the demo card number, expiry and CVV.',fillRequired:'Please fill the required fields.',
loginFirst:'Log in to see account bookings and miles.',registered:'Account created — welcome aboard (demo).',
loggedIn:'Logged in.',loggedOut:'Logged out.',reviewAdded:'Review added. Thank you!',searchFirst:'Search and select a flight for every leg first.',
navExtras:'Extras',extrasTitle:'Extras & services (demo)',
extrasHint:'AI trip planner, duty-free, lounge booking, flight simulator, live flight map, upgrade bidding, bundles, insurance, visa checker, weather, group booking, gift cards, price alerts, chat support, entertainment, carbon, transfers and more — all demo.',
liveMap:'Live flight map',mapSimulated:'Simulated',mapReal:'OpenSky (free)',keyNeeded:'free key needed',keyReady:'key ready',sourceNotConfigured:'is not configured yet — get a free API key at',providerFallback:'live data unavailable — showing simulated flights instead.',providerNote:'Real flight data · Source:',cachedNote:'cached to respect free quota',openskyNote:'Real live ADS-B data near Singapore · Source: OpenSky Network · refreshes every 60s',openskyFallback:'OpenSky live data unavailable — showing simulated flights instead.',openskyEmpty:'No airborne flights reported near Singapore right now (OpenSky Network).',liveAircraft:'aircraft airborne near Singapore',liveAircraftWorldwide:'aircraft airborne worldwide',mapFlightPlaceholder:'e.g. CA106 or SQ322 (shows only this flight)',mapFlightFound:'showing only this flight',mapFlightNotFound:'not found in live or demo data',mapFlightDemo:'not in live data — showing demo (simulated) data for this flight only',upgradeBidding:'Upgrade bidding',bidAmount:'Bid amount (SGD)',placeBid:'Place bid',myBids:'My bids',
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
searchEntertainment:'Search entertainment…',allTypes:'All types',
tripPlanner:'AI trip planner (rule-based demo)',tripDays:'Days',tripBudget:'Budget (SGD, optional)',interests:'Interests',
planTrip:'Plan my trip',estimatedTotal:'Estimated total',emptySeat:'Empty seat beside you',emptySeatNote:'Subject to availability — demo, refunded if unavailable.',
dutyFree:'Duty-free shopping (demo)',dutyCategory:'Category',addToCart:'Add to cart',cart:'Cart',checkoutDemo:'Checkout (demo)',
loungeBooking:'Lounge booking (standalone demo)',bookLounge:'Book lounge',guests:'Guests',visitTime:'Visit time',
simulator:'Flight simulator mini-game',simHint:'Land the plane: use ↑/↓ or W/S (or touch buttons) to control descent. Touch down gently on the runway!',
simStart:'Start landing',simScore:'Score',crewView:'Crew / pilot view (admin)',maintenance:'Maintenance tracking (admin)',
revenueMgmt:'Revenue management (admin)',priceByDate:'Avg economy price by date (next 14 days)',priceByRoute:'Price by route',
loadFactorSim:'Simulated load factor',checksDue:'Checks due',roster:'Roster',duty:'Duty',rest:'Rest before',
paymentMethod:'Payment method',payDemoCard:'Demo card',payStripeTest:'Stripe test checkout',
stripeReadyNote:'Stripe TEST mode is configured: you will be redirected to Stripe Checkout. Use test card 4242 4242 4242 4242 — no real money, no real ticket.',
stripeNotReadyNote:'Stripe is not configured yet (STRIPE_SECRET_KEY unset on the server), so demo-card payment is used.',
payWithStripe:'Continue to Stripe test checkout',redirectingStripe:'Redirecting to Stripe test checkout…',
paymentSuccess:'Stripe test payment verified — booking confirmed.',paymentCancelledNote:'Stripe checkout cancelled — booking cancelled, no payment taken.',
paymentPendingNote:'Payment not completed yet — booking is still pending payment.',
statusPendingPayment:'Pending payment',emailSentNote:'Confirmation email sent via Resend.',
emailQueuedNote:'Confirmation email queued — no mail provider configured yet (RESEND_API_KEY + EMAIL_FROM).',
emailAfterPaymentNote:'Confirmation email sends after Stripe payment completes.',
integrations:'Integrations',configured:'Configured',notConfigured:'Not configured',testMode:'test mode',
paymentLabel:'Payment',emailLabel:'Email',emailQueueLabel:'Email queue',
myDutyFreeOrders:'My duty-free orders',myLoungeBookings:'My lounge bookings',
packingChecklist:'Packing checklist (demo)',purpose:'Purpose',leisure:'Leisure',businessTrip:'Business trip',familyTrip:'Family trip',makeChecklist:'Make checklist',
baggageAllowance:'Baggage allowance (demo)',fareRules:'Fare rules & refunds (demo)',tier:'Loyalty tier',extraBagsCount:'Extra bags (25kg each)',checkAllowance:'Check allowance',viewFareRules:'View fare rules',
routeGuide:'Route guide (demo, via SIN hub)',fromAirport:'From',toAirport:'To',showRouteGuide:'Show route guide',milesCalc:'Miles calculator (demo)',currentMiles:'Current miles',calculateMiles:'Calculate miles',exportCsv:'Export bookings CSV (admin, no passenger details)',flightsPerDay:'flights/day',demoFareRange:'demo fare range',milesEarnedLabel:'miles earned',
seatRecommend:'Seat recommendation (demo)',seatPreference:'Preference',flightHours:'Flight hours',recommendSeat:'Recommend seat',
connectionRisk:'Connection risk (demo)',layoverMins:'Layover minutes',sameTerminal:'Same terminal',checkedBag:'Checked bag',
international:'International',checkConnection:'Check connection',flightStatusAdmin:'Set flight status (admin, demo)',
delayMins:'Delay minutes',saveFlightStatus:'Save flight status',jetLag:'Jet-lag planner (demo)',arrivalHour:'Arrival hour (local)',planJetLag:'Plan jet lag',travelBudget:'Travel budget estimator (demo)',travelStyle:'Style',estimateBudget:'Estimate budget',departureTimeline:'Departure timeline (demo)',showTimeline:'Show timeline'},
my:{demoAirline:'DEMO လေကြောင်းလိုင်း',account:'အကောင့်',
demoBanner:'DEMO သာဖြစ်သည် — Changi Air သည် စိတ်ကူးယဉ် demo လေကြောင်းလိုင်းဖြစ်ပြီး Changi Airport သို့မဟုတ် Singapore Airlines နှင့် မသက်ဆိုင်ပါ။ Demo ကတ် ငွေပေးချေမှု သို့မဟုတ် သတ်မှတ်ထားလျှင် Stripe TEST checkout၊ သရုပ်ပြ flight status များ၊ demo ငွေလဲနှုန်းများ။ လက်မှတ်အစစ်၊ ငွေအစစ် မရှိပါ။',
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
notifications:'အသိပေးချက်များ',markRead:'အားလုံးဖတ်ပြီးအဖြစ် မှတ်ရန်',notifHint:'App အတွင်း အသိပေးချက်များ၊ ထို့အပြင် သတ်မှတ်ထားလျှင် Resend ဖြင့် booking အတည်ပြု email (မသတ်မှတ်ရသေးလျှင် queue ထဲ သိမ်းထား)။ SMS မရှိပါ။',
adminPanel:'Admin panel',adminPassword:'Admin စကားဝှက်',loadAdmin:'Admin data ဖွင့်ရန်',
adminHint:'Server က shared ADMIN_PASSWORD ကို စစ်ဆေးပါသည် (မသတ်မှတ်ထားလျှင် fail-closed)။ Offline demo mode တွင် စကားဝှက်: demo-admin',
apiLog:'API JSON log',frontendLog:'Frontend',serverLog:'Server',all:'အားလုံး',errors:'အမှားများ',searchLogs:'Log ရှာရန်…',
export:'Export',clear:'ရှင်းလင်းရန်',logHint:'စကားဝှက်၊ token၊ ကတ်နံပါတ်နှင့် CVV များကို ဖျောက်ထားပြီး ဘယ်တော့မှ log မလုပ်ပါ။ Server log အတွက် admin စကားဝှက် လိုအပ်ပါသည် (Admin tab)။',
footerNote:'Changi Air သည် စိတ်ကူးယဉ် demo ဖြစ်သည်။ Changi Airport Group သို့မဟုတ် Singapore Airlines နှင့် မသက်ဆိုင်ပါ။ Demo ကတ် ငွေပေးချေမှု သို့မဟုတ် Stripe TEST checkout; အတည်ပြု email ကို သတ်မှတ်ထားမှသာ Resend ဖြင့် ပို့ပြီး မသတ်မှတ်ရသေးလျှင် queue ထဲ သိမ်းထားသည်။ ငွေအစစ်၊ လက်မှတ်၊ SMS မရှိပါ။ QR ပုံစံကုဒ်များသည် အလှဆင်ပုံစံသာဖြစ်ပြီး scan မရပါ။',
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
bagAdvance:'Status ရှေ့တိုးရန် (demo)',bagAutoNote:'Demo: status သည် flight အချိန်အလိုက် အလိုအလျောက်လည်း ရွေ့ပါသည် — မထွက်မီ ၁ နာရီအလို တင်ပြီး၊ ထွက်ချိန်တွင် လမ်းခရီး၊ ဆင်းပြီးနောက် ရောက်ရှိ၊ မိနစ် ၃၀ ခန့်အကြာ belt ပေါ်။ အခုရွေ့ချင်ရင် Status ရှေ့တိုးရန် ကို နှိပ်ပါ၊ သိမ်းထားပေးပါမည်။',bagFinal:'Belt ပေါ်တွင် — နောက်ဆုံးအဆင့် (demo)။',bagAdvanced:'အိတ် status ရှေ့တိုးပြီးပြီ (demo)။',
bagRealNote:'အမှန်အတိုင်း ပြောရရင်: flight API များ (OpenSky, Aviationstack, AirLabs) သည် လေယာဉ်/flight data ကိုသာ ပေးပါသည် — အိတ် scan data မပေးပါ။ အိတ်ခြေရာခံမှု အစစ်သည် လေကြောင်းလိုင်း/လေဆိပ်၏ baggage system (check-in, တင်ခြင်း, ရောက်ရှိ, ပြန်ယူခြင်းတို့တွင် bag-tag scan များ) မှ လာပြီး ဤ demo တွင် မရနိုင်ပါ။ ထို့ကြောင့် flight data အစစ် ဖြစ်နေသော်လည်း ဤအိတ် timeline သည် သရုပ်ပြသာ ဖြစ်သည်။',
bagAutoMode:'Auto mode (demo timer)',bagAutoHint:'ဖွင့်ထားလျှင် ဤ page ဖွင့်ထားစဉ် စက္ကန့် ၂၀ တိုင်း status တစ်ဆင့် ရွေ့ပြီး အဆင့်တိုင်းကို သိမ်းထားပေးပါသည်။ ဤသည်မှာ demo timer သာဖြစ်ပြီး အိတ် scan အစစ် မဟုတ်ပါ။',
bagAutoNext:'နောက် auto အဆင့်',bagAutoTo:'→',bagAutoOn:'Auto mode ဖွင့်ထားသည် — စက္ကန့် ၂၀ တိုင်း ရွေ့ပါသည် (demo)။',bagAutoOff:'Auto mode ပိတ်ထားသည်။',bagAutoDone:'Auto mode ပြီးပြီ — အိတ် belt ပေါ်တွင် (demo)။',secondsShort:' စက္ကန့်အတွင်း',
copy:'Copy',copied:'Copy ပြီးပြီ',serverLogNeedsAdmin:'Admin tab တွင် admin စကားဝှက် အရင်ထည့်ပြီး Server log ဖွင့်ပါ။',
offlineAdminNote:'Offline demo admin: data သည် ဤ browser တွင်သာ ဖြစ်သည်။',changeSeatHint:'ပထမ leg တွင် ခရီးသည် ၁ ခုံ ပြောင်းရန် လွတ်သောခုံကို နှိပ်ပါ (ရွေးချယ်နိုင်)၊ ထို့နောက် check in လုပ်ပါ။',
checkinDone:'Check-in ပြီးဆုံးပြီ (demo)',cancelConfirm:'ဤ demo booking ကို ပယ်ဖျက်မလား? ပြန်အမ်းငွေကို demo fare စည်းမျဉ်းဖြင့် တွက်ပါသည်။',
invalidCard:'Demo ကတ်နံပါတ်၊ သက်တမ်းနှင့် CVV ကို စစ်ဆေးပါ။',fillRequired:'လိုအပ်သော အကွက်များကို ဖြည့်ပါ။',
loginFirst:'အကောင့် booking နှင့် miles ကြည့်ရန် log in ဝင်ပါ။',registered:'အကောင့် ဖန်တီးပြီး — ကြိုဆိုပါသည် (demo)။',
loggedIn:'Log in ဝင်ပြီး။',loggedOut:'Log out ထွက်ပြီး။',reviewAdded:'Review ထည့်ပြီး။ ကျေးဇူးတင်ပါသည်!',searchFirst:'Leg တိုင်းအတွက် flight ရှာပြီး ရွေးပါ။',
navExtras:'အပိုဝန်ဆောင်မှု',extrasTitle:'အပိုဝန်ဆောင်မှုများ (demo)',
extrasHint:'Live flight map၊ upgrade bidding၊ bundle များ၊ အာမခံ၊ visa စစ်ဆေးမှု၊ ရာသီဥတု၊ group booking၊ gift card၊ price alert၊ chat support၊ entertainment၊ carbon၊ transfer နှင့် အခြားများ — အားလုံး demo။',
liveMap:'Live flight map',mapSimulated:'သရုပ်ပြ',mapReal:'OpenSky (free)',keyNeeded:'free key လိုသည်',keyReady:'key အဆင်သင့်',sourceNotConfigured:'မသတ်မှတ်ရသေးပါ — free API key ရယူရန်',providerFallback:'live data မရပါ — သရုပ်ပြ flight များ ပြထားပါသည်။',providerNote:'Flight data အစစ် · အရင်းအမြစ်:',cachedNote:'free quota အတွက် cache သိမ်းထား',openskyNote:'Singapore အနီး လေယာဉ်အစစ် live data · အရင်းအမြစ်: OpenSky Network · စက္ကန့် ၆၀ တိုင်း refresh',openskyFallback:'OpenSky live data မရပါ — သရုပ်ပြ flight များ ပြထားပါသည်။',openskyEmpty:'ယခု Singapore အနီးတွင် ပျံသန်းနေသော လေယာဉ် မတွေ့ပါ (OpenSky Network)။',liveAircraft:'စီး Singapore အနီး ပျံသန်းနေသည်',liveAircraftWorldwide:'စီး ကမ္ဘာအနှံ့ ပျံသန်းနေသည်',mapFlightPlaceholder:'ဥပမာ CA106 သို့မဟုတ် SQ322 (ဒီ flight ပဲပြမည်)',mapFlightFound:'ဒီ flight ပဲ ပြထားသည်',mapFlightNotFound:'live နှင့် demo data တွင် မတွေ့ပါ',mapFlightDemo:'live data တွင် မတွေ့ပါ — ဒီ flight အတွက် demo (သရုပ်ပြ) data ပဲ ပြထားသည်',upgradeBidding:'Upgrade bidding',bidAmount:'Bid ပမာဏ (SGD)',placeBid:'Bid တင်ရန်',myBids:'ကျွန်ုပ်၏ bid များ',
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
searchEntertainment:'Entertainment ရှာရန်…',allTypes:'အမျိုးအစားအားလုံး',
tripPlanner:'AI ခရီးစဉ် စီစဉ်မှု (rule-based demo)',tripDays:'ရက်များ',tripBudget:'ဘတ်ဂျက် (SGD, ရွေးချယ်နိုင်)',interests:'စိတ်ဝင်စားမှုများ',
planTrip:'ခရီးစဉ် စီစဉ်ရန်',estimatedTotal:'ခန့်မှန်း စုစုပေါင်း',emptySeat:'ဘေးခုံအလွတ် ဝယ်ရန်',emptySeatNote:'ရနိုင်မှသာ — demo၊ မရရင် ပြန်အမ်းမည်။',
dutyFree:'Duty-free ဈေးဝယ် (demo)',dutyCategory:'အမျိုးအစား',addToCart:'Cart ထဲ ထည့်ရန်',cart:'Cart',checkoutDemo:'Checkout (demo)',
loungeBooking:'Lounge booking (သီးသန့် demo)',bookLounge:'Lounge မှာယူရန်',guests:'ဧည့်သည်များ',visitTime:'လာရောက်ချိန်',
simulator:'လေယာဉ်မောင်း mini-game',simHint:'လေယာဉ်ဆင်းပါ: ↑/↓ သို့မဟုတ် W/S (သို့ touch ခလုတ်) ဖြင့် အဆင်းကို ထိန်းပါ။ Runway ပေါ် ညင်သာစွာ ဆင်းပါ!',
simStart:'ဆင်းသက်မှု စတင်ရန်',simScore:'အမှတ်',crewView:'Crew / pilot မြင်ကွင်း (admin)',maintenance:'Maintenance စောင့်ကြည့်မှု (admin)',
revenueMgmt:'Revenue management (admin)',priceByDate:'ရက်အလိုက် ပျမ်းမျှ economy စျေး (နောက် 14 ရက်)',priceByRoute:'Route အလိုက် စျေး',
loadFactorSim:'သရုပ်ပြ load factor',checksDue:'စစ်ဆေးရန် ကျန်များ',roster:'Roster',duty:'Duty',rest:'မတိုင်မီ အနားယူချိန်',
paymentMethod:'ငွေပေးချေမှု နည်းလမ်း',payDemoCard:'Demo ကတ်',payStripeTest:'Stripe test checkout',
stripeReadyNote:'Stripe TEST mode သတ်မှတ်ထားပြီး: Stripe Checkout သို့ ပို့ပေးပါမည်။ Test ကတ် 4242 4242 4242 4242 သုံးပါ — ငွေအစစ် မဟုတ်၊ လက်မှတ်အစစ် မဟုတ်ပါ။',
stripeNotReadyNote:'Stripe မသတ်မှတ်ရသေးပါ (server တွင် STRIPE_SECRET_KEY မရှိသေး)၊ ထို့ကြောင့် demo ကတ် ငွေပေးချေမှုကို သုံးပါသည်။',
payWithStripe:'Stripe test checkout သို့ ဆက်ရန်',redirectingStripe:'Stripe test checkout သို့ ပို့နေသည်…',
paymentSuccess:'Stripe test ငွေပေးချေမှု စစ်ဆေးပြီး — booking အတည်ပြုပြီး။',paymentCancelledNote:'Stripe checkout ပယ်ဖျက်ပြီး — booking ပယ်ဖျက်ပြီး၊ ငွေ မယူပါ။',
paymentPendingNote:'ငွေပေးချေမှု မပြီးသေးပါ — booking သည် ငွေပေးချေရန် စောင့်နေဆဲ ဖြစ်သည်။',
statusPendingPayment:'ငွေပေးချေရန် စောင့်နေသည်',emailSentNote:'အတည်ပြု email ကို Resend ဖြင့် ပို့ပြီးပြီ။',
emailQueuedNote:'အတည်ပြု email ကို queue ထဲ သိမ်းထားသည် — mail provider မသတ်မှတ်ရသေးပါ (RESEND_API_KEY + EMAIL_FROM)။',
emailAfterPaymentNote:'Stripe ငွေပေးချေမှု ပြီးဆုံးပြီးနောက် အတည်ပြု email ပို့ပါမည်။',
integrations:'Integrations',configured:'ချိတ်ပြီး',notConfigured:'မချိတ်ရသေး',testMode:'test mode',
paymentLabel:'ငွေပေးချေမှု',emailLabel:'Email',emailQueueLabel:'Email queue',
myDutyFreeOrders:'ကျွန်ုပ်၏ duty-free order များ',myLoungeBookings:'ကျွန်ုပ်၏ lounge booking များ',
packingChecklist:'ပစ္စည်းထုပ်ပိုးရန် စာရင်း (demo)',purpose:'ရည်ရွယ်ချက်',leisure:'အပန်းဖြေ',businessTrip:'အလုပ်ခရီး',familyTrip:'မိသားစုခရီး',makeChecklist:'စာရင်း လုပ်ရန်',
baggageAllowance:'အိတ်အလေးချိန် ခွင့်ပြုချက် (demo)',fareRules:'Fare စည်းမျဉ်း နှင့် ပြန်အမ်းငွေ (demo)',tier:'Loyalty အဆင့်',extraBagsCount:'အပိုအိတ် (တစ်လုံး 25kg)',checkAllowance:'ခွင့်ပြုချက် စစ်ရန်',viewFareRules:'Fare စည်းမျဉ်း ကြည့်ရန်',
routeGuide:'လမ်းကြောင်း လမ်းညွှန် (demo, SIN hub မှတစ်ဆင့်)',fromAirport:'မှ',toAirport:'သို့',showRouteGuide:'လမ်းညွှန် ပြရန်',milesCalc:'Miles တွက်ချက်မှု (demo)',currentMiles:'လက်ရှိ miles',calculateMiles:'Miles တွက်ရန်',exportCsv:'Bookings CSV ထုတ်ရန် (admin, ခရီးသည်အချက်အလက် မပါ)',flightsPerDay:'တစ်နေ့ flight',demoFareRange:'demo ဈေးနှုန်း အပိုင်းအခြား',milesEarnedLabel:'ရရှိသော miles',
seatRecommend:'ထိုင်ခုံ အကြံပြုချက် (demo)',seatPreference:'နှစ်သက်မှု',flightHours:'ပျံသန်းချိန် နာရီ',recommendSeat:'ထိုင်ခုံ အကြံပြုရန်',
connectionRisk:'Connection အန္တရာယ် (demo)',layoverMins:'စောင့်ရချိန် မိနစ်',sameTerminal:'Terminal တူသည်',checkedBag:'Checked bag ပါသည်',
international:'နိုင်ငံတကာ',checkConnection:'Connection စစ်ရန်',flightStatusAdmin:'Flight အခြေအနေ သတ်မှတ်ရန် (admin, demo)',
delayMins:'နောက်ကျချိန် မိနစ်',saveFlightStatus:'Flight အခြေအနေ သိမ်းရန်',jetLag:'Jet-lag စီစဉ်မှု (demo)',arrivalHour:'ရောက်ရှိချိန် နာရီ (ဒေသ)',planJetLag:'Jet lag စီစဉ်ရန်',travelBudget:'ခရီးဘတ်ဂျက် ခန့်မှန်းမှု (demo)',travelStyle:'ပုံစံ',estimateBudget:'ဘတ်ဂျက် ခန့်မှန်းရန်',departureTimeline:'ထွက်ခွာချိန် အချိန်ဇယား (demo)',showTimeline:'အချိန်ဇယား ပြရန်'},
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
const ADDON_PRICES={fastTrack:25,pet:120,unaccompaniedMinor:80,emptySeat:60};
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
const LOUNGES=[
{id:'jewel-lounge',name:'Jewel Lounge (demo)',terminal:'Jewel',priceSGD:45,desc:'Demo lounge: showers, nap pods, light bites.',amenities:['Showers','Nap pods','Wi-Fi','Light bites']},
{id:'t3-orchid',name:'Orchid Lounge T3 (demo)',terminal:'T3',priceSGD:55,desc:'Demo business lounge near demo hub gates.',amenities:['Hot food','Bar (demo)','Showers','Quiet zone']},
{id:'t1-cactus',name:'Cactus Lounge T1 (demo)',terminal:'T1',priceSGD:40,desc:'Demo pay-per-use lounge.',amenities:['Snacks','Wi-Fi','Work pods']},
{id:'t2-sunflower',name:'Sunflower Lounge T2 (demo)',terminal:'T2',priceSGD:42,desc:'Demo garden-view lounge.',amenities:['Garden view','Coffee','Showers']},
{id:'t4-petal',name:'Petal Lounge T4 (demo)',terminal:'T4',priceSGD:38,desc:'Demo automated-terminal lounge.',amenities:['Snacks','Wi-Fi','Family corner']},
{id:'first-suite',name:'First Suite (demo)',terminal:'T3',priceSGD:120,desc:'Demo premium suite with private rooms.',amenities:['Private rooms','À la carte (demo)','Spa (demo)','Chauffeur desk']}];
const TRIP_INTERESTS=['food','culture','nature','family','shopping','romantic'];
const TRIP_SPOTS={
SIN:[['Jewel Rain Vortex & Canopy Park','family',25],['Gardens by the Bay','nature',28],['National Gallery Singapore','culture',20],['Maxwell Food Centre hawker lunch','food',12],['Sentosa beach & cable car','family',35],['Chinatown heritage walk','culture',0],['Singapore Zoo','family',48],['Marina Bay evening light show','romantic',0],['Little India food trail','food',15],['Botanic Gardens','nature',0],['Orchard Road shopping','shopping',0],['Night Safari','nature',55]],
LHR:[['British Museum','culture',0],['Tower of London','culture',35],['Borough Market food crawl','food',20],['Hyde Park picnic','nature',0],['West End theatre (demo seats)','culture',60],['Camden Market','shopping',10],['Kew Gardens','nature',22],['Thames evening walk','romantic',0],['Natural History Museum','family',0],['Notting Hill stroll','shopping',0]],
RGN:[['Shwedagon Pagoda at sunset','culture',10],['Bogyoke Aung San Market','shopping',5],['Mohinga breakfast trail','food',4],['Kandawgyi Lake boardwalk','nature',3],['Yangon circular train','culture',1],['Chinatown street food','food',6],['National Museum','culture',5],['Inya Lake sunset','romantic',0],['Chaukhtatgyi reclining Buddha','culture',2],['Downtown colonial walk','culture',0]],
BKK:[['Grand Palace & Wat Pho','culture',18],['Chatuchak Weekend Market','shopping',5],['Yaowarat street food','food',12],['Chao Phraya boat ride','family',8],['Jim Thompson House','culture',10],['Lumpini Park','nature',0],['Floating market day trip','food',30],['Rooftop sunset (demo)','romantic',25],['MBK & Siam shopping','shopping',0],['Wat Arun at dusk','culture',4]],
KUL:[['Petronas Towers & KLCC Park','family',20],['Batu Caves','culture',5],['Jalan Alor food street','food',10],['Islamic Arts Museum','culture',6],['Bukit Bintang shopping','shopping',0],['Perdana Botanical Gardens','nature',0],['Chinatown Petaling Street','food',8],['KL Tower sky deck','romantic',25],['Central Market crafts','shopping',0],['Aquaria KLCC','family',18]],
HKG:[['Victoria Peak tram','family',12],['Star Ferry & Tsim Sha Tsui','romantic',2],['Dim sum breakfast','food',15],['Big Buddha & Ngong Ping','culture',25],['Temple Street night market','shopping',5],['Hong Kong Museum of History','culture',0],["Dragon's Back hike",'nature',0],['Mong Kok street food','food',10],['Sky100 observation deck','romantic',20],['Ocean Park (demo day)','family',55]],
NRT:[['Senso-ji Temple, Asakusa','culture',0],['Tsukiji outer market sushi','food',25],['Meiji Shrine & Harajuku','culture',0],['Shibuya crossing & shopping','shopping',0],['Digital art museum (demo)','family',30],['Ueno museums','culture',12],['Akihabara arcades','shopping',15],['Shinjuku Gyoen picnic','nature',1],['Ramen street dinner','food',14],['Tokyo Skytree','romantic',22]],
SYD:[['Sydney Opera House tour','culture',30],['Harbour Bridge walk','family',0],['Bondi to Coogee coastal walk','nature',0],['The Rocks markets','shopping',5],['Taronga Zoo ferry day','family',45],['Fish Market lunch','food',20],['Royal Botanic Garden','nature',0],['Darling Harbour evening','romantic',0],['Blue Mountains day trip','nature',60],['Newtown food & vintage','food',15]],
DXB:[['Burj Khalifa At The Top','family',45],['Dubai Mall & fountain show','shopping',0],['Old Dubai abra & souks','culture',5],['Desert safari (demo)','nature',70],['Al Fahidi heritage district','culture',3],['Jumeirah beach','nature',0],['Global Village (seasonal demo)','family',8],['Marina evening cruise','romantic',40],['Spice & gold souks','shopping',0],['Arabic breakfast trail','food',12]]};
function tripPlanLocal(input){
  const dest=String(input.dest||'SIN').toUpperCase();
  if(!AIRPORTS[dest])throw errWith('Unknown destination code',400);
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
  const itinerary=[];let actTotal=0;
  for(let d=0;d<days;d++){const picks=[0,1,2].map(k=>pool[(d*3+k)%pool.length]);
    const actCost=picks.reduce((sum,x)=>sum+x.costSGD,0);actTotal+=actCost;
    itinerary.push({day:d+1,theme:picks[0].interest,activities:[
      {time:'09:00',name:picks[0].name,interest:picks[0].interest,costSGD:picks[0].costSGD},
      {time:'13:00',name:picks[1].name,interest:picks[1].interest,costSGD:picks[1].costSGD},
      {time:'18:30',name:picks[2].name,interest:picks[2].interest,costSGD:picks[2].costSGD}],
      estimatedCostSGD:actCost+dailyFood+dailyStay});}
  const estimatedTotalSGD=actTotal+(dailyFood+dailyStay)*days;
  return{destination:dest,city:AIRPORTS[dest],days,budgetSGD:budget||null,interests,itinerary,
    estimatedTotalSGD,withinBudget:budget?estimatedTotalSGD<=budget:null,
    budgetNote:budget?(estimatedTotalSGD<=budget?'Within your demo budget.':'Over your demo budget — trim paid activities or stay options.'):'No budget given — mid-range demo estimate.',
    tips:['Rule-based demo planner — check opening hours, weather and official sources before travel.','Demo costs in SGD, excluding flights.'],
    demo:true,note:'AI trip planner (rule-based demo, not a live AI model).'};}
const CREW_NAMES=['Capt. Aisha Rahman','FO Daniel Tan','Capt. Mei Ling Koh','FO Arjun Nair','Capt. Sarah Lim','FO Min Thu Aung','Capt. Grace Ong','FO Ken Watanabe','CSM Priya Devi','CSM Lucas Meyer','Crew Nurul Huda','Crew Thiri Nanda','Crew Emily Chen','Crew Raj Kumar','Crew Sofia Rossi','Crew Htet Myat'];
function crewRosterLocal(dateStr,flights){
  const date=/^\d{4}-\d{2}-\d{2}$/.test(dateStr||'')?dateStr:new Date().toISOString().slice(0,10);
  const roster=flights.filter(f=>f.active!==false).slice(0,12).map((f,i)=>{
    const h=hashStr(f.flight_no+'|'+date+'|crew');
    return{flightNo:f.flight_no,origin:f.origin,dest:f.dest,date,depTime:f.dep_time,arrTime:f.arr_time,
      aircraft:f.aircraft,reportTime:addMin(f.dep_time,-90),dutyEndTime:addMin(f.arr_time,45),
      restHoursBefore:12+(h%10),status:['confirmed','confirmed','standby'][h%3],
      crew:[{name:CREW_NAMES[(h+i)%CREW_NAMES.length],role:'Captain'},
        {name:CREW_NAMES[(h+i+5)%CREW_NAMES.length],role:'First Officer'},
        {name:CREW_NAMES[(h+i+9)%CREW_NAMES.length],role:'Cabin Service Manager'},
        {name:CREW_NAMES[(h+i+12)%CREW_NAMES.length],role:'Cabin Crew'}],demo:true};});
  return{date,roster,demo:true,note:'Demo crew roster — fictional crew, simulated duty times.'};}
function maintenanceLocal(flights){
  const types=[...new Set(flights.map(f=>f.aircraft).filter(Boolean))];
  const tails=['9V-CAA','9V-CAB','9V-CAC','9V-CAD','9V-CAE','9V-CAF','9V-CAG','9V-CAH'];
  const today=new Date(new Date().toISOString().slice(0,10)+'T00:00:00Z');
  const aircraft=tails.map((tail,i)=>{const h=hashStr(tail+'|maint');
    const mk=(label,maxDays)=>{const inDays=(h%(maxDays*2))-Math.floor(maxDays/3);
      return{check:label,dueDate:new Date(today.getTime()+inDays*86400000).toISOString().slice(0,10),
        dueInDays:inDays,status:inDays<0?'overdue':inDays<=7?'due-soon':'ok'};};
    const checks=[mk('A-check',60),mk('B-check',180),mk('C-check',540)];
    const worst=checks.some(c=>c.status==='overdue')?'overdue':checks.some(c=>c.status==='due-soon')?'due-soon':'ok';
    return{tail,aircraft:types[i%types.length]||'Airbus A350-900',status:worst,
      hoursFlown:12000+(h%28000),cycles:1800+(h%4200),checks,
      nextCheck:checks.slice().sort((a,b)=>a.dueInDays-b.dueInDays)[0],demo:true};});
  return{aircraft,demo:true,note:'Demo maintenance tracking — fictional tails/checks, not airworthiness data.'};}
function revenueLocal(flights,bookings){
  const list=flights.filter(f=>f.active!==false);const priceByDate=[];
  for(let d=0;d<14;d++){const date=new Date(Date.now()+d*86400000).toISOString().slice(0,10);
    const econ=list.map(f=>priceFor(f,date,'economy'));const biz=list.map(f=>priceFor(f,date,'business'));
    const avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):0;
    priceByDate.push({date,avgEconSGD:avg(econ),minEconSGD:econ.length?Math.min(...econ):0,
      maxEconSGD:econ.length?Math.max(...econ):0,avgBizSGD:avg(biz),
      simulatedLoadFactorPct:Math.round((55+(hashStr(date+'|load')%38))*10)/10});}
  const routes={};list.forEach(f=>{const key=f.origin+'-'+f.dest;
    routes[key]=routes[key]||{route:key,flights:0,baseEconSGD:0};routes[key].flights++;routes[key].baseEconSGD+=Number(f.base_econ||0);});
  const priceByRoute=Object.values(routes).map(r=>({...r,avgBaseEconSGD:Math.round(r.baseEconSGD/Math.max(1,r.flights)),
    next7AvgEconSGD:Math.round(list.filter(f=>f.origin+'-'+f.dest===r.route)
      .reduce((s,f)=>s+priceByDate.slice(0,7).reduce((x,p)=>x+priceFor(f,p.date,'economy'),0)/7,0)/Math.max(1,r.flights))}))
    .sort((a,b)=>b.next7AvgEconSGD-a.next7AvgEconSGD);
  const bk=bookings||[];const pax=bk.reduce((s,b)=>s+((b.passengers||[]).length||1),0);
  return{priceByDate,priceByRoute,bookings:bk.length,
    revenueSGD:bk.reduce((s,b)=>s+Number(b.totalSGD||0),0),
    actualLoadFactorPct:Math.min(100,Math.round(pax/Math.max(1,list.length*172)*1000)/10),
    simulatedAvgLoadFactorPct:Math.round(priceByDate.reduce((s,x)=>s+x.simulatedLoadFactorPct,0)/priceByDate.length*10)/10,
    demo:true,note:'Demo revenue management — deterministic demo pricing, simulated load factors.'};}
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
  const emptySeatCount=Math.max(0,Math.min(paxCount,Number(addons.emptySeatCount)||0));
  if(emptySeatCount)addAddon('emptySeat','Empty seat beside you × '+emptySeatCount+' (subject to availability, demo)',ADDON_PRICES.emptySeat*emptySeatCount);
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
    addonsTotal,addonDetail,addons:{...addons,emptySeatCount},groupDiscountPct,groupDiscount,carbon,giftCardUsed,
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
const BAG_STEPS=['checked-in','loaded','in-transit','arrived','on-belt'];
function bagTimeline(tag,booking,storedStatus){const now=new Date();const first=(booking.legs||[])[0]||{};
  const dep=first.date?new Date(first.date+'T'+(first.depTime||'08:00')+':00Z'):now;
  const arr=new Date(dep.getTime()+((first.durationMin||180)+35)*60000);
  const steps=BAG_STEPS;let idx=0;
  if(now>=new Date(dep.getTime()-3600000))idx=1;if(now>=dep)idx=2;if(now>=arr)idx=3;
  if(now>=new Date(arr.getTime()+1800000))idx=4;
  const storedIdx=steps.indexOf(storedStatus);if(storedIdx>idx)idx=storedIdx;
  return{tag,bookingRef:booking.ref,status:steps[idx],statusIndex:idx,
    nextStatus:idx<steps.length-1?steps[idx+1]:null,canAdvance:idx<steps.length-1,
    steps:steps.map((s,i)=>({step:s,done:i<=idx})),autoAdvance:true,simulated:true};}

/* ================= State / storage ================= */
const $=id=>document.getElementById(id);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const prefs=Object.assign({lang:'en',theme:'light',currency:'SGD'},store.get('ca_prefs',{}));
const state={offline:false,view:'search',tripType:'oneway',user:null,token:store.get('ca_token',null),
  results:[],selected:{},seats:{},activePax:0,quote:null,booking:null,ciBooking:null,ciSeatChange:null,
  adminPass:'',logTab:'frontend',serverLogs:[],statusTimer:null,lastEmail:store.get('ca_last_email',''),
  integrations:{stripeConfigured:false,stripeTestMode:false,resendConfigured:false,emailFromConfigured:false,emailConfigured:false}};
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
const SECRET_RE=/pass(word)?|token|card|cvv|cvc|authorization|secret|session|passport|admin|api_?key|access_?key|stripe|resend|checkout_?url/i;
function redact(v,depth){depth=depth||0;if(depth>6)return'[truncated]';
  if(Array.isArray(v))return v.slice(0,50).map(x=>redact(x,depth+1));
  if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v))
    o[k]=(SECRET_RE.test(k)&&!(typeof v[k]==='boolean'&&/Configured$|TestMode$/.test(k)))?'[redacted]':redact(v[k],depth+1);return o;}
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
function localBookedSeats(){const out=[];localBookings().filter(b=>b.status==='confirmed'||b.status==='pending_payment')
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
      const booking={ref,status:'confirmed',checkedIn:false,paymentStatus:'demo_paid',paymentProvider:'demo',emailStatus:'queued',class:quote.class,tripType:input.tripType||'oneway',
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
      /* Offline mode has no server, so Stripe/Resend cannot run: demo payment + queued email. */
      return{ok:true,booking,quote,baggageTags:booking.passengers.map(p=>p.baggageTag),demoPayment:true,
        stripe:{configured:false,note:'Stripe not configured (offline demo) — demo payment used.'},
        email:{configured:false,queued:true,sent:false,note:'queued — no mail provider configured (offline demo)'}};}
    case 'stripe_return':
    case 'stripeReturn':{
      const b=localBookings().find(x=>x.ref===String(input.bookingRef||input.booking||input.ref||'').toUpperCase());
      if(!b)throw errWith('Booking not found',404);
      return{ok:true,paid:b.status==='confirmed',cancelled:b.status==='cancelled',booking:b,
        note:'Offline demo — Stripe return cannot be verified without the server.'};}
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
      if(b.status==='pending_payment')throw errWith('Booking is pending payment',409);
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
    case 'baggage':{const tag=String(input.tag||'').trim().toUpperCase();
      const saved=store.get('ca_bag_status',{});
      for(const b of localBookings()){const p=b.passengers.find(x=>x.baggageTag===tag);
        if(p)return{ok:true,baggage:{...bagTimeline(tag,b,saved[tag]),passenger:p.name}};}
      throw errWith('Baggage tag not found',404);}
    case 'baggage_advance':{const tag=String(input.tag||'').trim().toUpperCase();
      const saved=store.get('ca_bag_status',{});
      for(const b of localBookings()){const p=b.passengers.find(x=>x.baggageTag===tag);
        if(p){const cur=bagTimeline(tag,b,saved[tag]);
          if(!cur.canAdvance)return{ok:true,advanced:false,baggage:{...cur,passenger:p.name}};
          const next=BAG_STEPS[cur.statusIndex+1];saved[tag]=next;store.set('ca_bag_status',saved);
          return{ok:true,advanced:true,baggage:{...bagTimeline(tag,b,next),passenger:p.name}};}}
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

    case 'extras_catalog':return{ok:true,hotels:HOTELS,cars:CARS,insurance:INSURANCE,transfers:TRANSFERS,stopovers:STOPOVERS,nationalities:NATIONALITIES,dutyFree:DUTY_FREE,lounges:LOUNGES,tripInterests:TRIP_INTERESTS,demo:true};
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
    case 'packing_checklist':{const dest=String(input.dest||'SIN').toUpperCase();
      const days=Math.max(1,Math.min(30,Number(input.days)||3));
      return{ok:true,checklist:{dest,city:AIRPORTS[dest]||dest,days,purpose:input.purpose||'leisure',demo:true,
        sections:[{title:'Documents',items:['Passport (6+ months validity — check official rules)','Booking reference / e-ticket','Visa / entry approval if required','Travel insurance details']},
        {title:'Clothing ('+days+' days)',items:[Math.min(days,7)+' days of clothes','Rain jacket / umbrella','Comfortable walking shoes','Sleepwear']},
        {title:'Cabin bag',items:['Phone + charger + power bank (cabin only)','Medicines','Change of clothes','Liquids 100ml or less']}],
        note:'DEMO packing checklist (offline) — general guidance only.'}};}
    case 'baggage_allowance':{const biz=input.class==='business';
      const tierBonusKg=input.tier==='gold'?10:input.tier==='silver'?5:0;
      const extraBags=Math.max(0,Math.min(5,Number(input.extraBags)||0));
      const pieces=biz?2:1,kg=biz?32:25;
      return{ok:true,allowance:{class:biz?'business':'economy',tier:input.tier||'member',checkedPieces:pieces,kgPerPiece:kg,
        tierBonusKg,totalCheckedKg:pieces*kg+tierBonusKg+extraBags*25,cabinKg:biz?10:7,cabinPieces:biz?2:1,
        extraBags,extraBagsCostSGD:extraBags*35,demo:true,note:'DEMO baggage allowance (offline). Extra bag +25kg = S$35 (demo).'}};}
    case 'seat_recommendation':{const zones={window:'Forward window (rows 8-14, A/K)',aisle:'Mid-cabin aisle (rows 15-24, C/D/G/H)',legroom:'Exit-row / extra-legroom (demo fee in economy)',quiet:'Forward cabin, away from galley/toilets (rows 8-12)',family:'Rear centre block near toilets (rows 30-36)'};
      const pref=zones[input.preference]?input.preference:'window';
      return{ok:true,recommendation:{preference:pref,recommendedZone:zones[pref],demo:true,
        note:'DEMO seat guidance (offline) — not a real seat map or reservation.'}};}
    case 'connection_risk':{const layover=Math.max(0,Math.min(1440,parseInt(input.layoverMins,10)||90));
      const minRecommended=45+(input.sameTerminal===false?30:0)+(input.checkedBag?15:0)+(input.international?30:0);
      const buffer=layover-minRecommended;
      return{ok:true,connection:{layoverMins:layover,minRecommendedMins:minRecommended,bufferMins:buffer,
        level:buffer<0?'high risk':buffer<30?'tight':buffer<90?'comfortable':'relaxed',demo:true,
        note:'DEMO connection guidance (offline) — check official minimum connect times.'}};}
    case 'jet_lag_planner':{const TZ={SIN:8,LHR:0,RGN:6.5,BKK:7,KUL:8,HKG:8,NRT:9,SYD:10,DXB:4};
      const origin=String(input.origin||'SIN').toUpperCase(),dest=String(input.dest||'LHR').toUpperCase();
      if(TZ[origin]==null||TZ[dest]==null)throw errWith('Unknown airport code',400);
      let shift=TZ[dest]-TZ[origin];if(shift>12)shift-=24;if(shift<-12)shift+=24;
      return{ok:true,plan:{origin,dest,tzShiftHours:shift,direction:shift>0?'eastbound':shift<0?'westbound':'same time zone',
        estimatedAdjustmentDays:shift===0?0:Math.ceil(Math.abs(shift)/(shift>0?0.75:1)),
        tips:['Shift sleep toward destination time before departure.','Daylight + water on arrival day; avoid alcohol as a sleep aid.'],
        demo:true,note:'DEMO jet-lag guide (offline, standard-time offsets). General guidance only.'}};}
    case 'travel_budget':{const B={SIN:[180,60,15,40],LHR:[230,85,25,55],RGN:[70,25,10,20],BKK:[90,35,12,30],KUL:[85,32,12,28],HKG:[200,70,18,45],NRT:[190,75,22,50],SYD:[210,80,24,52],DXB:[220,85,25,60]};
      const dest=String(input.dest||'RGN').toUpperCase();if(!B[dest])throw errWith('Unknown airport code',400);
      const days=Math.max(1,Math.min(30,parseInt(input.days,10)||3)),travellers=Math.max(1,Math.min(10,parseInt(input.travellers,10)||1));
      const style=['backpacker','comfort','luxury'].includes(input.style)?input.style:'comfort';
      const mult={backpacker:0.55,comfort:1,luxury:1.9}[style],rooms=Math.ceil(travellers/2),b=B[dest];
      const perDay={hotel:Math.round(b[0]*mult*rooms),food:Math.round(b[1]*mult*travellers),transport:Math.round(b[2]*mult*travellers),activities:Math.round(b[3]*mult*travellers)};
      const perDayTotalSGD=perDay.hotel+perDay.food+perDay.transport+perDay.activities;
      const contingencySGD=Math.round(perDayTotalSGD*days*0.1),totalSGD=perDayTotalSGD*days+contingencySGD;
      return{ok:true,budget:{dest,city:AIRPORTS[dest]||dest,days,travellers,style,perDaySGD:perDay,perDayTotalSGD,contingencySGD,totalSGD,perPersonSGD:Math.round(totalSGD/travellers),demo:true,note:'DEMO budget (offline), excludes flights.'}};}
    case 'departure_timeline':{const TZ={SIN:8,LHR:0,RGN:6.5,BKK:7,KUL:8,HKG:8,NRT:9,SYD:10,DXB:4};
      const origin=String(input.origin||'SIN').toUpperCase(),dest=String(input.dest||'RGN').toUpperCase();
      const f=flights.find(x=>x.active!==false&&x.origin===origin&&x.dest===dest);
      if(!f)throw errWith('Changi Air demo flies via SIN hub only — try '+origin+'→SIN or SIN→'+dest,400);
      const depTime=/^\d{2}:\d{2}$/.test(input.depTime||'')?input.depTime:'09:00';
      const depMin=Number(depTime.slice(0,2))*60+Number(depTime.slice(3,5));
      const fmt=m=>{const x=((m%1440)+1440)%1440;return pad(Math.floor(x/60))+':'+pad(x%60);};
      const arr=depMin+Number(f.duration_min)+(TZ[dest]-TZ[origin])*60;
      const step=(label,mins)=>({label,time:fmt(mins),dayOffset:Math.floor(mins/1440)});
      return{ok:true,timeline:{origin,dest,date:input.date||null,depTimeLocal:depTime,arrivalTimeLocal:fmt(arr),arrivalDayOffset:Math.floor(arr/1440),
        steps:[step('Arrive at airport',depMin-180),step('Check-in / bag drop closes',depMin-60),step('Boarding starts',depMin-45),step('Gate closes',depMin-15),step('Departure',depMin),step('Arrival',arr)],
        demo:true,note:'DEMO timeline (offline). Follow your real ticket.'}};}
    case 'fare_rules':{const biz=input.class==='business';
      return{ok:true,rules:{class:biz?'business':'economy',demo:true,changeFeeSGD:biz?0:50,
        refundTable:[{when:'More than 72h before departure',refundPctOfFareAndTaxes:biz?90:70,extras:'fully refunded'},
        {when:'24-72h before departure',refundPctOfFareAndTaxes:biz?70:40,extras:'fully refunded'},
        {when:'Under 24h before departure',refundPctOfFareAndTaxes:biz?40:10,extras:'non-refundable'},
        {when:'After departure / no-show',refundPctOfFareAndTaxes:0,extras:'non-refundable'}],
        note:'DEMO fare rules (offline). No real tickets, no real refunds.'}};}
    case 'route_guide':case 'miles_calculator':{
      const origin=String(input.origin||'SIN').toUpperCase(),dest=String(input.dest||'RGN').toUpperCase();
      const fs=flights.filter(f=>f.active!==false&&f.origin===origin&&f.dest===dest);
      if(!AIRPORTS[origin]||!AIRPORTS[dest]||!fs.length)
        throw errWith('Changi Air demo flies via SIN hub only — try '+origin+'→SIN or SIN→'+dest,400);
      const km=Number(fs[0].distance_km),dur=Number(fs[0].duration_min);
      if(action==='miles_calculator'){
        const cls=input.class==='business'?'business':'economy';
        const legs=input.roundTrip?2:1;
        let earned=Math.round(km*legs*(cls==='business'?1.5:1));
        if(String(input.promo||'').toUpperCase()==='MILES2X')earned*=2;
        const cur=Math.max(0,parseInt(input.currentMiles,10)||0),after=cur+earned;
        const tier=m=>m>=50000?'Gold':m>=15000?'Silver':'Member';
        return{ok:true,miles:{origin,dest,class:cls,roundTrip:!!input.roundTrip,distanceKm:km*legs,
          milesEarned:earned,valueSGD:Math.round(earned/100),currentMiles:cur,milesAfter:after,
          tierNow:tier(cur),tierAfter:tier(after),demo:true,
          note:'DEMO miles (offline). 100 miles = S$1 off up to 30% of fare. Silver 15,000 / Gold 50,000.'}};}
      const date=new Date(Date.now()+14*864e5).toISOString().slice(0,10);
      const econ=fs.map(f=>priceFor(f,date,'economy')),biz=fs.map(f=>priceFor(f,date,'business'));
      return{ok:true,guide:{origin,dest,originCity:AIRPORTS[origin],destCity:AIRPORTS[dest],
        distanceKm:km,durationMin:dur,durationLabel:Math.floor(dur/60)+'h '+String(dur%60).padStart(2,'0')+'m',
        flightsPerDay:fs.length,flights:fs.map(f=>({flightNo:f.flight_no,depTime:f.dep_time,arrTime:f.arr_time,aircraft:f.aircraft})),
        sampleDate:date,demoFareRangeSGD:{economy:[Math.min(...econ),Math.max(...econ)],business:[Math.min(...biz),Math.max(...biz)]},
        milesEconomy:km,milesBusiness:Math.round(km*1.5),demo:true,
        note:'DEMO route guide (offline) for the fictional Changi Air (SIN hub).'}};}
    case 'admin_export_csv':{
      if(state.adminPass!=='demo-admin')throw errWith('Admin authentication required (offline demo: demo-admin)',401);
      const cell=v=>{const x=String(v??'');return /[",\n]/.test(x)?'"'+x.replace(/"/g,'""')+'"':x;};
      const rows=localBookings();
      const csv=['ref,created_at,status,class,trip_type,route,first_date,fare_sgd,taxes_sgd,extras_sgd,total_sgd,promo,miles_earned,checked_in']
        .concat(rows.map(b=>[b.ref,b.createdAt||'',b.status||'',b.class||'',b.tripType||'',
          (b.legs||[]).map(l=>l.origin+'-'+l.dest).join(' '),(b.legs&&b.legs[0]&&b.legs[0].date)||'',
          b.fareSGD||0,b.taxesSGD||0,b.extrasSGD||0,b.totalSGD||0,b.promo||'',b.milesEarned||0,
          b.checkedIn?'yes':'no'].map(cell).join(','))).join('\n')+'\n';
      return{ok:true,demo:true,filename:'changi-air-bookings.csv',rows:rows.length,csv,
        note:'Admin export (offline). Contact/passenger details are excluded.'};}
    case 'live_aviationstack':case 'live_airlabs':throw errWith('Live provider data needs the online server (offline demo mode).',502);
    case 'live_opensky':throw errWith('OpenSky live data needs the online server (offline demo mode).',502);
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

    case 'trip_plan':return{ok:true,plan:tripPlanLocal(input)};
    case 'duty_free':{let items=DUTY_FREE.slice();
      if(input.category)items=items.filter(x=>x.category===String(input.category).toLowerCase());
      if(input.q){const q=String(input.q).toLowerCase();items=items.filter(x=>(x.name+' '+x.category+' '+x.desc).toLowerCase().includes(q));}
      return{ok:true,items,count:items.length,categories:[...new Set(DUTY_FREE.map(x=>x.category))],demo:true,
        note:'Demo duty-free catalogue — no real goods or payment. Customs/age rules apply in real life.'};}
    case 'lounges':return{ok:true,lounges:LOUNGES,demo:true,note:'Demo lounge catalogue — standalone booking is demo only.'};
    case 'duty_free_order':{const email=String(input.email||'').toLowerCase();
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw errWith('Valid email required',400);
      const wanted=Array.isArray(input.items)?input.items:[];
      if(!wanted.length||wanted.length>20)throw errWith('1-20 duty-free items required',400);
      const items=wanted.map(w=>{const item=DUTY_FREE.find(x=>x.id===w.id);
        if(!item)throw errWith('Unknown duty-free item '+(w&&w.id),400);
        const qty=Math.max(1,Math.min(10,Number(w.qty)||1));
        return{id:item.id,name:item.name,category:item.category,priceSGD:item.priceSGD,qty,lineTotalSGD:item.priceSGD*qty};});
      const total=items.reduce((sum,x)=>sum+x.lineTotalSGD,0);
      const ref='DF-'+Math.random().toString(36).slice(2,8).toUpperCase();
      const order={ref,email,name:input.name||null,items,totalSGD:total,status:'confirmed',createdAt:new Date().toISOString()};
      const all=store.get('ca_dutyfree_orders',[]);all.unshift(order);store.set('ca_dutyfree_orders',all);
      localNotify({type:'duty_free_order',email,title:'Duty-free order (demo) '+ref,
        body:'Demo duty-free order '+ref+' total '+money(total)+'. No real goods or payment.'});
      return{ok:true,order,demo:true,note:'Demo duty-free order — no real payment, goods or customs declaration.'};}
    case 'duty_free_orders':{const email=(localUserFromToken()||{}).email||String(input.email||state.lastEmail||'').toLowerCase();
      if(!email)throw errWith('Login or email required',401);
      return{ok:true,orders:store.get('ca_dutyfree_orders',[]).filter(o=>o.email===email)};}
    case 'lounge_book':{const lounge=LOUNGES.find(x=>x.id===input.loungeId);
      if(!lounge)throw errWith('Unknown lounge',400);
      const email=String(input.email||'').toLowerCase();
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw errWith('Valid email required',400);
      if(!/^\d{4}-\d{2}-\d{2}$/.test(String(input.date||'')))throw errWith('Valid visit date required',400);
      const guests=Math.max(1,Math.min(10,Number(input.guests)||1));
      const total=lounge.priceSGD*guests;
      const ref='LG-'+Math.random().toString(36).slice(2,8).toUpperCase();
      const booking={ref,lounge,email,name:input.name||null,date:input.date,time:input.time||'10:00',
        guests,totalSGD:total,status:'confirmed',createdAt:new Date().toISOString()};
      const all=store.get('ca_lounge_bookings',[]);all.unshift(booking);store.set('ca_lounge_bookings',all);
      localNotify({type:'lounge_booking',email,title:'Lounge booking (demo) '+ref,
        body:lounge.name+' on '+input.date+' for '+guests+' guest(s), '+money(total)+' (demo). No real payment.'});
      return{ok:true,booking,demo:true,note:'Demo lounge booking — no real payment or access.'};}
    case 'lounge_bookings':{const email=(localUserFromToken()||{}).email||String(input.email||state.lastEmail||'').toLowerCase();
      if(!email)throw errWith('Login or email required',401);
      return{ok:true,bookings:store.get('ca_lounge_bookings',[]).filter(b=>b.email===email)};}
    case 'admin_crew':return{ok:true,...crewRosterLocal(input.date,flights)};
    case 'admin_maintenance':return{ok:true,...maintenanceLocal(flights)};
    case 'admin_revenue':return{ok:true,revenue:revenueLocal(flights,localBookings())};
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
  const emptySeatCount=inputEl('number',0);emptySeatCount.min=0;emptySeatCount.max=paxCount;
  const addGrid=h('div','form-grid');
  addGrid.append(field(t('hotelCar')+' · '+t('hotel'),hotelSel),field(t('nights'),hotelNights),
    field(t('car'),carSel),field(t('days'),carDays),field(t('insurance'),insSel),
    field(t('airportTransfer'),transferSel),field(t('stopoverTours'),stopoverSel),
    field(t('specialAssistance')+' ('+t('free')+')',assistSel),field(t('assistanceNotes'),assistNotes),
    field(t('petTravel')+' (+'+money(ADDON_PRICES.pet)+')',petCount),
    field(t('unaccompaniedMinor')+' (+'+money(ADDON_PRICES.unaccompaniedMinor)+')',umCount),
    field(t('emptySeat')+' (+'+money(ADDON_PRICES.emptySeat)+') — '+t('emptySeatNote'),emptySeatCount));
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
    fastTrack:fastTrack.checked,carbonOffset:carbonOffset.checked,emptySeatCount:Number(emptySeatCount.value)||0});
  [hotelSel,hotelNights,carSel,carDays,insSel,transferSel,stopoverSel,petCount,umCount,fastTrack,carbonOffset,emptySeatCount]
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
  /* Payment method: existing demo card vs Stripe TEST checkout (when configured). */
  const stripeReady=!!state.integrations.stripeConfigured&&!state.offline;
  const payDemoRadio=inputEl('radio');payDemoRadio.name='caPayMethod';payDemoRadio.value='demo';payDemoRadio.checked=true;
  const payStripeRadio=inputEl('radio');payStripeRadio.name='caPayMethod';payStripeRadio.value='stripe';
  payStripeRadio.disabled=!stripeReady;
  const payMethodRow=h('div','row-gap');
  const demoLbl=h('label');demoLbl.append(payDemoRadio,h('span',null,' '+t('payDemoCard')));
  const stripeLbl=h('label');stripeLbl.append(payStripeRadio,
    h('span',null,' '+t('payStripeTest')+(stripeReady?' ('+t('testMode')+')':'')));
  payMethodRow.append(h('strong',null,t('paymentMethod')+':'),demoLbl,stripeLbl);
  const stripeNote=h('p','hint',stripeReady?t('stripeReadyNote'):t('stripeNotReadyNote'));
  pay.append(payMethodRow,stripeNote);
  const cardName=inputEl('text');const cardNum=inputEl('text','','4242 4242 4242 4242');
  cardNum.autocomplete='cc-number';const expiry=inputEl('text','','12/28');const cvv=inputEl('password','','123');
  const grid3=h('div','form-grid');
  grid3.append(field(t('nameOnCard'),cardName),field(t('cardNumber'),cardNum),field(t('expiry'),expiry),field(t('cvv'),cvv));
  const demoNote=h('p','hint',t('demoPaymentNote'));
  pay.append(grid3,demoNote);
  const payBtn=btn(t('payDemo'),'btn gold big',async()=>{
    const passengers=collectPassengers();
    if(passengers.some(p=>!p.name)||!contactName.value.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)){
      toast(t('fillRequired'));return;}
    const useStripe=payStripeRadio.checked&&stripeReady;
    if(!useStripe&&!validCard(cardNum.value,expiry.value,cvv.value)){toast(t('invalidCard'));return;}
    payBtn.disabled=true;
    try{
      const res=await api('book',{body:{legs:state.results.map((_,li)=>({
          flightNo:state.selected[li].flightNo,date:state.selected[li].date})),
        class:$('cabinClass').value,tripType:state.tripType,passengers,
        contactName:contactName.value.trim(),email:email.value.trim(),phone:phone.value.trim(),
        promo:promo.value.trim().toUpperCase(),milesUsed:Number(miles.value)||0,addons:collectAddons(),
        giftCardCode:giftCard.value.trim().toUpperCase()||null,
        paymentMethod:useStripe?'stripe':'demo',origin:window.location.origin}});
      /* Card fields are cleared and were never sent to the API. */
      cardNum.value='';cvv.value='';expiry.value='';
      state.booking=res.booking;state.lastEmail=email.value.trim();store.set('ca_last_email',state.lastEmail);
      if(res.stripe&&res.stripe.checkoutUrl){
        store.set('ca_pending_payment',{ref:res.booking.ref,lastName:lastNameOf(contactName.value.trim())});
        toast(t('redirectingStripe'));
        window.location.href=res.stripe.checkoutUrl;
        return;
      }
      if(state.user)refreshMe();
      renderTicket(res.booking,flow,res.email);toast(t('bookingConfirmed')+' · '+res.booking.ref);
      loadNotifications(true);
    }catch(e){toast(e.message);payBtn.disabled=false;}
  });
  const applyPayMethod=()=>{
    const useStripe=payStripeRadio.checked&&stripeReady;
    grid3.classList.toggle('hidden',useStripe);
    demoNote.classList.toggle('hidden',useStripe);
    payBtn.textContent=useStripe?t('payWithStripe'):t('payDemo');
  };
  payDemoRadio.addEventListener('change',applyPayMethod);
  payStripeRadio.addEventListener('change',applyPayMethod);
  applyPayMethod();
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
  const pill=h('span','pill '+(b.status==='cancelled'?'cancelled':b.status==='pending_payment'?'pending_payment':'confirmed'),
    b.status==='cancelled'?t('statusCancelled')
    :b.status==='pending_payment'?t('statusPendingPayment'):t('statusConfirmed'));
  left.append(pill);
  if(b.paymentProvider||b.paymentStatus)
    left.append(h('p','muted','💳 '+t('paymentLabel')+': '+(b.paymentProvider||'demo')+' / '+(b.paymentStatus||'demo_paid')));
  if(b.emailStatus)
    left.append(h('p','muted','📧 '+t('emailLabel')+': '+(b.emailStatus==='sent'?t('emailSentNote'):t('emailQueuedNote'))));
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
function emailNoteText(email){
  if(!email)return null;
  if(email.sent)return t('emailSentNote');
  if(email.queued)return t('emailQueuedNote');
  return t('emailAfterPaymentNote');
}
function renderTicket(booking,container,email){
  const title=booking.status==='cancelled'?t('statusCancelled')
    :booking.status==='pending_payment'?t('statusPendingPayment'):t('bookingConfirmed');
  container.replaceChildren(h('h2',null,title),bookingCard(booking,{
    onChange:b=>renderTicket(b,container)}));
  const note=emailNoteText(email);
  if(note)container.append(h('p','hint','📧 '+note));
  container.scrollIntoView({behavior:'smooth'});
}
/* Stripe Checkout return: ?payment=success|cancel&booking=REF&session_id=cs_…
   The server re-verifies the session (paid + amount + booking ref) before confirming. */
async function handleStripeReturn(){
  const params=new URLSearchParams(window.location.search);
  const payment=params.get('payment');const ref=params.get('booking');
  if(!payment||!ref)return;
  const sessionId=params.get('session_id')||'';
  window.history.replaceState({},'',window.location.pathname);
  try{
    const res=await api('stripe_return',{body:{bookingRef:ref,result:payment,sessionId}});
    store.set('ca_pending_payment',null);
    state.booking=res.booking;
    if(res.booking&&res.booking.email){state.lastEmail=res.booking.email;store.set('ca_last_email',state.lastEmail);}
    /* Round-3: seat recommendation + connection risk + admin flight status (demo/free, no provider calls) */
  const srBtn=$('srBtn');
  if(srBtn)srBtn.addEventListener('click',async()=>{
    try{const res=await api('seat_recommendation',{body:{preference:$('srPref').value,
        flightHours:Number($('srHours').value)||4}});
      const r=res.recommendation;
      $('srResult').textContent='💺 '+r.recommendedZone+(r.why?' — '+r.why:'')+' · demo';
    }catch(e){$('srResult').textContent='⛔ '+e.message;}
  });
  const crBtn=$('crBtn');
  if(crBtn)crBtn.addEventListener('click',async()=>{
    try{const res=await api('connection_risk',{body:{layoverMins:Number($('crMins').value)||90,
        sameTerminal:$('crSame').checked,checkedBag:$('crBag').checked,international:$('crIntl').checked}});
      const c=res.connection;
      $('crResult').textContent='🔀 '+c.level+' · '+c.layoverMins+' min (min '+c.minRecommendedMins
        +', buffer '+c.bufferMins+')'+(c.advice?' — '+c.advice:'')+' · demo';
    }catch(e){$('crResult').textContent='⛔ '+e.message;}
  });
  const fsBtn=$('fsBtn');
  if(fsBtn)fsBtn.addEventListener('click',async()=>{
    state.adminPass=$('adminPass').value;
    try{const res=await api('admin_flight_status',{admin:true,body:{
        flightNo:$('fsFlightNo').value.trim(),statusOverride:$('fsStatus').value||null,
        gate:$('fsGate').value.trim()||null,
        delayMin:$('fsDelay').value===''?null:Number($('fsDelay').value)}});
      const u=res.updated||{};
      $('fsResult').textContent='✅ '+(u.flight_no||$('fsFlightNo').value)+' · '
        +(u.status_override||'override cleared')+' · gate '+(u.gate||'—')+' · demo';
    }catch(e){$('fsResult').textContent='⛔ '+e.message;}
  });
  showView('search');
    renderTicket(res.booking,$('flowBox'),res.email);
    toast(res.cancelled?t('paymentCancelledNote')
      :res.paid?t('paymentSuccess')+' · '+ref:t('paymentPendingNote'));
    if(state.user)refreshMe();
    loadNotifications(true);
  }catch(e){toast(e.message);}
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
const BAG_AUTO_SECS=20;
const bagAuto={on:store.get('ca_bag_auto',false),tag:null,secs:BAG_AUTO_SECS,tick:null,busy:false,current:null};
function bagCanAdvance(b){return !!b&&b.canAdvance!==false&&b.status!=='on-belt';}
function stopBagAutoTimer(){if(bagAuto.tick){clearInterval(bagAuto.tick);bagAuto.tick=null;}}
function bagAutoCountdownText(b){
  if(!bagAuto.on)return t('bagAutoOff');
  if(!bagCanAdvance(b))return t('bagAutoDone');
  return t('bagAutoNext')+' '+bagAuto.secs+t('secondsShort')+' '+t('bagAutoTo')+' '+
    t(BAG_LABELS[b.nextStatus]||b.nextStatus||'');
}
function startBagAutoTimer(b){
  stopBagAutoTimer();
  if(!bagAuto.on||!bagCanAdvance(b))return;
  bagAuto.tag=b.tag;bagAuto.secs=BAG_AUTO_SECS;
  bagAuto.tick=setInterval(async()=>{
    if(bagAuto.busy)return;
    bagAuto.secs-=1;
    const el=$('bagAutoCountdown');
    if(bagAuto.secs>0){if(el)el.textContent=bagAutoCountdownText(bagAuto.current);return;}
    bagAuto.busy=true;stopBagAutoTimer();
    try{
      const res=await api('baggage_advance',{body:{tag:bagAuto.tag}});
      renderBag(res.baggage);
      toast(res.advanced===false?t('bagFinal'):t('bagAdvanced'));
      loadNotifications(true);
    }catch(e){
      toast(e.message);
      if(bagAuto.current)renderBag(bagAuto.current);
    }finally{bagAuto.busy=false;}
  },1000);
}
function renderBag(b){
  stopBagAutoTimer();
  bagAuto.current=b;bagAuto.tag=b.tag;
  const box=$('bagResult');
  box.replaceChildren(h('h3',null,b.tag+' · '+b.passenger+' · '+b.bookingRef));
  const tl=h('div','timeline');
  b.steps.forEach(s=>tl.append(h('div','tl-step'+(s.done?' done':''),t(BAG_LABELS[s.step]||s.step))));
  box.append(tl,h('p','muted',t('status')+': '+t(BAG_LABELS[b.status]||b.status)+' (simulated)'),
    h('p','hint',t('bagRealNote')),
    h('p','hint',t('bagAutoNote')));
  if(bagCanAdvance(b)){
    const adv=btn(t('bagAdvance')+(b.nextStatus?' → '+t(BAG_LABELS[b.nextStatus]||b.nextStatus):''),'btn primary',async()=>{
      adv.disabled=true;adv.textContent=t('loading');stopBagAutoTimer();
      try{
        const res=await api('baggage_advance',{body:{tag:b.tag}});
        renderBag(res.baggage);
        toast(res.advanced===false?t('bagFinal'):t('bagAdvanced'));
        loadNotifications(true);
      }catch(e){toast(e.message);renderBag(b);}
    });
    box.append(adv);
    const autoRow=h('div','bag-auto-row');
    const autoLabel=h('label','bag-auto-toggle');
    const autoToggle=inputEl('checkbox');autoToggle.checked=!!bagAuto.on;
    autoToggle.setAttribute('aria-label',t('bagAutoMode'));
    autoToggle.addEventListener('change',()=>{
      bagAuto.on=autoToggle.checked;store.set('ca_bag_auto',bagAuto.on);
      toast(bagAuto.on?t('bagAutoOn'):t('bagAutoOff'));
      renderBag(b);
    });
    autoLabel.append(autoToggle,h('span',null,t('bagAutoMode')));
    const countdown=h('p','hint bag-auto-countdown',bagAutoCountdownText(b));
    countdown.id='bagAutoCountdown';
    autoRow.append(autoLabel,countdown,h('p','hint',t('bagAutoHint')));
    box.append(autoRow);
    startBagAutoTimer(b);
    const cd=$('bagAutoCountdown');if(cd)cd.textContent=bagAutoCountdownText(b);
  }else{
    box.append(h('p','muted',t('bagFinal')));
    if(bagAuto.on)box.append(h('p','hint',t('bagAutoDone')));
  }
}
async function trackBag(){
  stopBagAutoTimer();
  const box=$('bagResult');box.replaceChildren(h('p','muted',t('loading')));
  try{
    const res=await api('baggage',{body:{tag:$('bagTagInput').value.trim().toUpperCase()}});
    renderBag(res.baggage);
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
    const [analyticsRes,flightsRes,bookingsRes,bidsRes,chatsRes,crewRes,maintRes,revenueRes]=await Promise.all([
      api('admin_analytics',{body:{},admin:true}),
      api('admin_flights',{body:{},admin:true}),
      api('admin_bookings',{body:{},admin:true}),
      api('admin_bids',{body:{},admin:true}).catch(()=>({bids:[]})),
      api('admin_chats',{body:{},admin:true}).catch(()=>({threads:[]})),
      api('admin_crew',{body:{},admin:true}).catch(()=>({roster:[]})),
      api('admin_maintenance',{body:{},admin:true}).catch(()=>({aircraft:[]})),
      api('admin_revenue',{body:{},admin:true}).catch(()=>({revenue:null}))]);
    if(bookingsRes.integrations)state.integrations=bookingsRes.integrations;
    renderAdmin(box,analyticsRes.analytics,flightsRes.flights,bookingsRes.bookings,bidsRes.bids,chatsRes.threads,
      crewRes,maintRes,revenueRes.revenue,bookingsRes.emailQueue||[]);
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
function renderAdmin(box,a,flights,bookings,bids,threads,crewData,maintData,revenueData,emailQueue){
  box.replaceChildren();
  if(state.offline)box.append(h('p','hint',t('offlineAdminNote')));
  /* Integrations (booleans only — keys are never shown) + email queue */
  const integ=state.integrations||{};
  const yn=v=>v?'✅ '+t('configured'):'⚠️ '+t('notConfigured');
  box.append(h('h3',null,t('integrations')));
  const iGrid=h('div','stat-grid');
  const istat=(num,label)=>{const s=h('div','stat');s.append(h('div','num',num),h('div','muted',label));return s;};
  iGrid.append(
    istat(yn(integ.stripeConfigured),'Stripe'+(integ.stripeTestMode?' ('+t('testMode')+')':'')),
    istat(yn(integ.resendConfigured),'Resend email'),
    istat(yn(integ.emailFromConfigured),'EMAIL_FROM'),
    istat(String((emailQueue||[]).filter(e=>e.status==='queued').length)+' / '+String((emailQueue||[]).length),
      t('emailQueueLabel')+' (queued / recent)'));
  box.append(iGrid);
  (emailQueue||[]).slice(0,10).forEach(e=>{
    box.append(h('p','muted','📧 '+(e.bookingRef||'')+' · '+(e.toEmail||'')+' · '+e.status+' · '+(e.detail||'')));
  });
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
        ' · '+money(b.totalSGD)+' · '+b.status+
        (b.paymentProvider?' · 💳 '+b.paymentProvider+'/'+(b.paymentStatus||''):'')+
        (b.emailStatus?' · 📧 '+b.emailStatus:'')));
    const statusSel=selectEl([{value:'pending_payment',label:t('statusPendingPayment')},
      {value:'confirmed',label:t('statusConfirmed')},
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

  /* Crew / pilot view (admin, demo roster) */
  box.append(h('h3',null,'👨‍✈️ '+t('crewView')));
  if(crewData&&crewData.note)box.append(h('p','hint',crewData.note));
  const roster=(crewData&&crewData.roster)||[];
  if(!roster.length)box.append(h('p','muted','—'));
  roster.forEach(r=>{
    const row=h('div','flight-card');const main=h('div','flight-main');
    main.append(h('strong',null,r.flightNo+' '+r.origin+'→'+r.dest+' · '+r.depTime+'–'+r.arrTime+' · '+r.status),
      h('div','flight-meta',t('roster')+': '+r.crew.map(c=>c.name+' ('+c.role+')').join(' · ')),
      h('div','flight-meta',t('duty')+': report '+r.reportTime+' → '+r.dutyEndTime+' · '+t('rest')+': '+r.restHoursBefore+'h · '+r.aircraft));
    row.append(main);box.append(row);
  });

  /* Maintenance tracking (admin, demo) */
  box.append(h('h3',null,'🔧 '+t('maintenance')));
  if(maintData&&maintData.note)box.append(h('p','hint',maintData.note));
  const fleet=(maintData&&maintData.aircraft)||[];
  if(!fleet.length)box.append(h('p','muted','—'));
  fleet.forEach(ac=>{
    const row=h('div','flight-card');const main=h('div','flight-main');
    main.append(h('strong',null,ac.tail+' · '+ac.aircraft+' · '+ac.status),
      h('div','flight-meta',ac.hoursFlown.toLocaleString()+'h · '+ac.cycles.toLocaleString()+' cycles · '+
        t('checksDue')+': '+ac.checks.map(c=>c.check+' '+c.dueDate+' ('+c.status+')').join(' · ')));
    row.append(main);box.append(row);
  });

  /* Revenue management (admin, demo charts) */
  box.append(h('h3',null,'📈 '+t('revenueMgmt')));
  if(revenueData){
    if(revenueData.note)box.append(h('p','hint',revenueData.note));
    const rGrid=h('div','stat-grid');
    rGrid.append(stat(money(revenueData.revenueSGD),t('revenue')),
      stat(String(revenueData.bookings),t('bookingsAdmin')),
      stat(revenueData.actualLoadFactorPct+'%',t('loadFactor')),
      stat(revenueData.simulatedAvgLoadFactorPct+'%',t('loadFactorSim')));
    box.append(rGrid,
      barChart(t('priceByDate'),revenueData.priceByDate,'date','avgEconSGD',
        r=>money(r.avgEconSGD)+' · '+r.simulatedLoadFactorPct+'%'),
      barChart(t('priceByRoute'),revenueData.priceByRoute,'route','next7AvgEconSGD',
        r=>money(r.next7AvgEconSGD)+' · '+r.flights+'✈'));
  }else box.append(h('p','muted','—'));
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
let leafletMap=null,leafletMarkers=[],leafletMapEl=null,leafletTileLayer=null,leafletLoadPromise=null;
async function renderExtras(){
  const box=$('extrasBox');if(!box)return;box.replaceChildren(h('p','muted',t('loading')));
  let catalog={hotels:HOTELS,cars:CARS,insurance:INSURANCE,transfers:TRANSFERS,stopovers:STOPOVERS,nationalities:NATIONALITIES};
  try{catalog=await api('extras_catalog',{body:{}});}catch(e){}
  box.replaceChildren();

  /* 1 Live flight map — Simulated / OpenSky (free) / Aviationstack / AirLabs */
  const mapCard=extraCard('🗺 '+t('liveMap'));
  const mapFlight=inputEl('text','',t('mapFlightPlaceholder'));
  /* Flight field filters: empty = all aircraft for the source; a flight
     number = ONLY that flight (markers + list). Load all aircraft first and
     filter client-side (never send it to a provider as a filter, to respect
     free quotas / cached worldwide data). A demo flight (e.g. CA106) is
     absent from live data, so on a live source with no match we fall back to
     that flight's simulated/demo data only, clearly labelled demo. */
  const canonFlightId=x=>String(x||'').toUpperCase().replace(/[^A-Z0-9]/g,'')
    .replace(/^([A-Z]+)0+(\d)/,'$1$2');
  const mapQuery=()=>canonFlightId(mapFlight.value);
  const flightMatches=(f,q)=>!!q&&[f.flightNo,f.flightIata,f.callsign,f.icao24]
    .some(id=>id&&canonFlightId(id)===q);
  const mapNote=(q,matched,demo)=>q?h('p','hint','🔎 '+q+' — '+
    t(demo?'mapFlightDemo':matched.length?'mapFlightFound':'mapFlightNotFound')):null;
  const onlyFlight=(flights,q)=>q?flights.filter(f=>flightMatches(f,q)):flights;
  const mapDate=inputEl('date',new Date().toISOString().slice(0,10));
  const mapWrap=h('div','flight-map-wrap');
  const mapDiv=h('div','flight-map');mapDiv.id='flightMap';
  const mapOverlay=h('div','flight-map-overlay',t('loading'));
  mapWrap.append(mapDiv,mapOverlay);
  const mapInfo=h('div','muted');
  const mapList=h('div','flight-list');mapList.setAttribute('aria-live','polite');
  mapList.append(h('p','muted',t('loading')));
  let mapMode=['simulated','opensky','aviationstack','airlabs'].includes(state.mapMode)?state.mapMode:'simulated';
  let lastOpenskyLoad=0;
  const sourceBtns={};
  const paintToggle=()=>{for(const k of Object.keys(sourceBtns))
    sourceBtns[k].className='btn '+(mapMode===k?'primary':'ghost');};
  const providerLabel=(name,configured)=>name+' · '+(configured?'✓ '+t('keyReady'):t('keyNeeded'));
  sourceBtns.simulated=btn(t('mapSimulated'),'btn',()=>setMapMode('simulated'));
  sourceBtns.opensky=btn(t('mapReal'),'btn',()=>setMapMode('opensky'));
  sourceBtns.aviationstack=btn(providerLabel('Aviationstack',state.aviationstackConfigured),'btn',()=>setMapMode('aviationstack'));
  sourceBtns.airlabs=btn(providerLabel('AirLabs',state.airlabsConfigured),'btn',()=>setMapMode('airlabs'));
  /* Leaflet must be (re)created for THIS render's container: renderExtras()
     builds a fresh #flightMap div every time, so a map bound to a previous
     render's detached div leaves the new one grey/blank. Also only init once
     the container has real layout size (Extras visible), retrying via
     timers + Intersection/ResizeObserver until it does. */
  const mapHasLayout=()=>mapDiv.isConnected&&mapDiv.clientWidth>0&&mapDiv.clientHeight>0&&
    getComputedStyle(mapDiv).display!=='none'&&getComputedStyle(mapDiv).visibility!=='hidden';
  const destroyStaleLeaflet=()=>{
    if(leafletMap&&leafletMapEl!==mapDiv){
      try{leafletMap.remove();}catch(e){}
      leafletMap=null;leafletMapEl=null;leafletMarkers=[];leafletTileLayer=null;}};
  const invalidateLeafletSoon=()=>{
    const fix=()=>{if(leafletMap&&leafletMapEl===mapDiv&&mapHasLayout()){
      try{leafletMap.invalidateSize({pan:false});}catch(e){}}};
    requestAnimationFrame(fix);[60,200,500].forEach(ms=>setTimeout(fix,ms));};
  const addTileLayer=()=>{
    let tileErrors=0,usedFallback=false;
    const showOverlay=(msg)=>{mapOverlay.textContent=msg;mapOverlay.classList.remove('hidden');};
    const hideOverlay=()=>mapOverlay.classList.add('hidden');
    const makeLayer=(url,attribution)=>L.tileLayer(url,{attribution,maxZoom:12});
    leafletTileLayer=makeLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      '© OpenStreetMap contributors');
    leafletTileLayer.on('tileload',hideOverlay);
    leafletTileLayer.on('tileerror',()=>{
      tileErrors++;
      if(!usedFallback&&tileErrors>=3&&leafletMap){
        usedFallback=true;tileErrors=0;
        try{leafletMap.removeLayer(leafletTileLayer);}catch(e){}
        leafletTileLayer=makeLayer(
          'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
          '© OpenStreetMap contributors © CARTO');
        leafletTileLayer.on('tileload',hideOverlay);
        leafletTileLayer.on('tileerror',()=>{
          if(++tileErrors>=3)showOverlay('Map tiles could not load — flights are listed below.');});
        leafletTileLayer.addTo(leafletMap);invalidateLeafletSoon();
      }});
    leafletTileLayer.addTo(leafletMap);};
  const ensureLeaflet=(center,zoom)=>{
    destroyStaleLeaflet();
    if(!window.L||!mapHasLayout())return false;
    if(!leafletMap){
      mapOverlay.textContent=t('loading');mapOverlay.classList.remove('hidden');
      leafletMap=L.map(mapDiv,{scrollWheelZoom:true}).setView(center,zoom);
      leafletMapEl=mapDiv;addTileLayer();
    }else leafletMap.setView(center,zoom);
    leafletMarkers.forEach(m=>{try{m.remove();}catch(e){}});leafletMarkers=[];
    invalidateLeafletSoon();
    return true;};
  const loadLeafletFallback=()=>{
    if(window.L)return Promise.resolve(true);
    if(leafletLoadPromise)return leafletLoadPromise;
    leafletLoadPromise=new Promise(resolve=>{
      const css=document.createElement('link');css.rel='stylesheet';
      css.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
      document.head.append(css);
      const js=document.createElement('script');
      js.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
      js.onload=()=>resolve(!!window.L);js.onerror=()=>resolve(false);
      document.head.append(js);});
    return leafletLoadPromise;};
  let mapDrawSeq=0;
  const scheduleMapDraw=(draw)=>{
    const seq=++mapDrawSeq;let done=false;
    const attempt=()=>{
      if(done||seq!==mapDrawSeq||!mapDiv.isConnected)return;
      if(state.view!=='extras')return; // observer retries when Extras is shown again
      if(!window.L){loadLeafletFallback().then(ok=>{
        if(seq!==mapDrawSeq||done)return;
        if(!ok){done=true;
          mapOverlay.textContent='Map library unavailable — flights are listed below.';
          mapOverlay.classList.remove('hidden');return;}
        attempt();});return;}
      if(draw()){done=true;invalidateLeafletSoon();}};
    requestAnimationFrame(attempt);
    [50,150,400,1000,2000].forEach(ms=>setTimeout(attempt,ms));
    if(window.IntersectionObserver){
      const io=new IntersectionObserver(entries=>{
        if(entries.some(e=>e.isIntersecting)){attempt();if(done)io.disconnect();}},
        {threshold:0.01});
      io.observe(mapDiv);setTimeout(()=>io.disconnect(),30000);}
    if(window.ResizeObserver){
      const ro=new ResizeObserver(()=>{attempt();invalidateLeafletSoon();
        if(done&&mapHasLayout())ro.disconnect();});
      ro.observe(mapDiv);setTimeout(()=>ro.disconnect(),30000);}};
  const loadSimulated=async()=>{
    const res=await api('live_map',{body:{date:mapDate.value}});
    const flights=res.flights||[];const q=mapQuery();
    const matched=flights.filter(f=>flightMatches(f,q));
    const shown=onlyFlight(flights,q);
    mapInfo.replaceChildren(h('p','hint','🛰 Simulated positions · '+shown.length+' flights'));
    const note=mapNote(q,matched);if(note)mapInfo.append(note);
    mapList.replaceChildren();
    if(!shown.length)mapList.append(h('p','muted',q?'🔎 '+q+' — '+t('mapFlightNotFound'):t('openskyEmpty')));
    shown.slice(0,12).forEach(f=>mapList.append(
      h('div','flight-list-item'+(flightMatches(f,q)?' highlighted':''),
      '✈ '+f.flightNo+' '+f.origin+'→'+f.dest+' · '+f.status+' · '+f.progressPct+'% · '+
      f.altitudeFt.toLocaleString()+' ft · '+f.speedKmh+' km/h (simulated)')));
    scheduleMapDraw(()=>{
      const c=q&&shown.length?[shown[0].lat,shown[0].lng]:[20,95];
      if(!ensureLeaflet(c,q&&shown.length?5:3))return false;
      shown.forEach(f=>{
        const hit=flightMatches(f,q);
        leafletMarkers.push(L.polyline([[f.originLat,f.originLng],[f.lat,f.lng],[f.destLat,f.destLng]],
          hit?{color:'#b00020',weight:3,opacity:.95}
             :{color:'#c9a227',weight:1.5,opacity:.45,dashArray:'6 6'}).addTo(leafletMap));
        const icon=L.divIcon({className:'plane-icon'+(hit?' plane-icon-highlight':''),
          html:'<span>✈</span>',iconSize:hit?[32,32]:[24,24],iconAnchor:hit?[16,16]:[12,12]});
        const pop=h('div',null,f.flightNo+' '+f.origin+'→'+f.dest+' · '+f.progressPct+'% (simulated)');
        leafletMarkers.push(L.marker([f.lat,f.lng],{icon,zIndexOffset:hit?1000:0})
          .addTo(leafletMap).bindPopup(pop));
      });
      return true;});
  };
  const renderDemoOnly=async(q,attribution)=>{
    let demo=[];
    try{const r=await api('live_map',{body:{date:mapDate.value,flightNo:q}});
      demo=(r.flights||[]).filter(f=>flightMatches(f,q));}catch(e){}
    mapInfo.replaceChildren(
      h('p','hint','🛰 '+t('providerNote')+' '+attribution),
      h('p',null,'✈ '+demo.length+' '+t('liveAircraft')));
    const note=mapNote(q,demo,!!demo.length);if(note)mapInfo.append(note);
    mapList.replaceChildren();
    if(!demo.length)mapList.append(h('p','muted','🔎 '+q+' — '+t('mapFlightNotFound')));
    demo.forEach(f=>mapList.append(
      h('div','flight-list-item highlighted',
      '✈ '+f.flightNo+' '+f.origin+'→'+f.dest+' · '+f.status+' · '+f.progressPct+'% · '+
      f.altitudeFt.toLocaleString()+' ft · '+f.speedKmh+' km/h (demo / simulated)')));
    scheduleMapDraw(()=>{
      const c=demo.length?[demo[0].lat,demo[0].lng]:[20,10];
      if(!ensureLeaflet(c,demo.length?5:2))return false;
      demo.forEach(f=>{
        leafletMarkers.push(L.polyline([[f.originLat,f.originLng],[f.lat,f.lng],[f.destLat,f.destLng]],
          {color:'#b00020',weight:3,opacity:.95}).addTo(leafletMap));
        const icon=L.divIcon({className:'plane-icon plane-icon-highlight',
          html:'<span>✈</span>',iconSize:[32,32],iconAnchor:[16,16]});
        const pop=h('div',null,f.flightNo+' '+f.origin+'→'+f.dest+' · '+f.progressPct+'% (demo / simulated)');
        leafletMarkers.push(L.marker([f.lat,f.lng],{icon,zIndexOffset:1000})
          .addTo(leafletMap).bindPopup(pop));
      });
      return true;});
  };
  const renderLive=async(res,attribution)=>{
    const flights=res.flights||[];const q=mapQuery();
    const matched=flights.filter(f=>flightMatches(f,q));
    if(q&&!matched.length){await renderDemoOnly(q,attribution);return;}
    const shown=onlyFlight(flights,q);
    const positioned=shown.filter(f=>typeof f.lat==='number'&&typeof f.lng==='number');
    mapInfo.replaceChildren(
      h('p','hint','🛰 '+t('providerNote')+' '+attribution+(res.cached?' · '+t('cachedNote'):'')),
      h('p',null,'✈ '+shown.length+' '+t(res.query&&res.query.scope==='worldwide'?'liveAircraftWorldwide':'liveAircraft')));
    const note=mapNote(q,matched);if(note)mapInfo.append(note);
    mapList.replaceChildren();
    if(!shown.length)mapList.append(h('p','muted',t('openskyEmpty')));
    shown.slice(0,12).forEach(f=>mapList.append(
      h('div','flight-list-item'+(flightMatches(f,q)?' highlighted':''),
      '✈ '+(f.callsign||f.icao24||'—')+' · '+(f.airline||f.origin_country||'')+
      (f.dep?' · '+f.dep+'→'+(f.arr||''):'')+(f.status?' · '+f.status:'')+' · '+
      (f.altitudeFt!=null?f.altitudeFt.toLocaleString()+' ft':'—')+' · '+
      (f.velocityKmh!=null?f.velocityKmh+' km/h':'—')+' · '+
      (f.heading!=null?Math.round(f.heading)+'°':'—'))));
    scheduleMapDraw(()=>{
      const single=q&&positioned.length?[positioned[0].lat,positioned[0].lng]:null;
      if(!ensureLeaflet(single||(res.query&&res.query.scope==='worldwide'?[20,10]:[1.35,103.99]),single?5:(res.query&&res.query.scope==='worldwide'?2:6)))return false;
      positioned.forEach(f=>{
        const hit=flightMatches(f,q);
        const icon=L.divIcon({className:'plane-icon'+(hit?' plane-icon-highlight':''),
          html:'<span style="transform:rotate('+((f.heading||0)-90)+'deg)">✈</span>',
          iconSize:hit?[32,32]:[24,24],iconAnchor:hit?[16,16]:[12,12]});
        const pop=h('div');pop.append(
          h('strong',null,f.callsign||f.icao24||'—'),
          h('p',null,(f.airline||f.origin_country||'')+(f.dep?' · '+f.dep+'→'+(f.arr||''):'')+(f.status?' · '+f.status:'')),
          h('p',null,(f.altitudeFt!=null?f.altitudeFt.toLocaleString()+' ft':'—')+' · '+
            (f.velocityKmh!=null?f.velocityKmh+' km/h':'—')+' · '+
            (f.heading!=null?Math.round(f.heading)+'°':'—')),
          h('p','muted',attribution));
        leafletMarkers.push(L.marker([f.lat,f.lng],{icon,zIndexOffset:hit?1000:0})
          .addTo(leafletMap).bindPopup(pop));
      });
      return true;});
  };
  const loadProvider=async(mode)=>{
    if(mode==='opensky'){lastOpenskyLoad=Date.now();
      await renderLive(await api('live_opensky',{body:{}}),'OpenSky Network');return;}
    const res=await api(mode==='aviationstack'?'live_aviationstack':'live_airlabs',
      {body:{}}); // load all aircraft, filter to the flight client-side (see mapQuery)
    if(res.configured===false){
      const label=mode==='aviationstack'?'Aviationstack':'AirLabs';
      throw new Error(label+' '+t('sourceNotConfigured')+' '+res.signupUrl+' ('+res.freeQuota+')');
    }
    if(mode==='aviationstack')state.aviationstackConfigured=true;else state.airlabsConfigured=true;
    await renderLive(res,mode==='aviationstack'?'Aviationstack':'AirLabs');
  };
  const loadMap=async()=>{
    if(mapMode==='simulated'){
      try{await loadSimulated();}
      catch(e){mapInfo.replaceChildren(h('p','muted',e.message));mapList.replaceChildren(h('p','muted',e.message));}
      return;
    }
    try{await loadProvider(mapMode);}
    catch(e){
      const failed=mapMode;mapMode='simulated';state.mapMode='simulated';paintToggle();
      try{await loadSimulated();}catch(e2){}
      mapInfo.prepend(h('p','hint','⚠ '+(failed==='opensky'?t('openskyFallback'):t('providerFallback'))+' ('+e.message+')'));
    }
  };
  const setMapMode=(mode)=>{mapMode=mode;state.mapMode=mode;paintToggle();loadMap();};
  let mapInputTimer=null;
  mapFlight.addEventListener('input',()=>{clearTimeout(mapInputTimer);
    mapInputTimer=setTimeout(loadMap,600);});
  paintToggle();
  const mapGrid=h('div','form-grid');
  mapGrid.append(field(t('flight'),mapFlight),field(t('date'),mapDate));
  const toggleRow=h('div','row-gap');
  toggleRow.append(sourceBtns.simulated,sourceBtns.opensky,sourceBtns.aviationstack,sourceBtns.airlabs,
    btn(t('refresh'),'btn ghost',loadMap));
  mapCard.append(toggleRow,mapGrid,mapWrap,mapInfo,mapList);
  box.append(mapCard);loadMap();
  if(state.mapTimer)clearInterval(state.mapTimer);
  state.mapTimer=setInterval(()=>{if(state.view!=='extras')return;
    if(mapMode==='aviationstack'||mapMode==='airlabs')return; // free quotas: no auto-refresh
    if(mapMode==='opensky'&&Date.now()-lastOpenskyLoad<60000)return; // OpenSky: every 60s
    loadMap();},30000);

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

  /* 19 AI trip planner (rule-based demo) */
  const tripCard=extraCard('🤖 '+t('tripPlanner'));
  const tripDest=selectEl(airportOptions(),'SIN');
  const tripDays=inputEl('number',3);tripDays.min=1;tripDays.max=14;
  const tripBudget=inputEl('number','');tripBudget.min=0;tripBudget.placeholder='800';
  const tripOut=h('div');
  const interestBoxes=TRIP_INTERESTS.map(name=>{
    const cb=inputEl('checkbox');cb.value=name;
    const l=h('label');l.append(cb,h('span',null,' '+name));return{cb,label:l};});
  const tripGrid=h('div','form-grid');
  tripGrid.append(field(t('to'),tripDest),field(t('tripDays'),tripDays),field(t('tripBudget'),tripBudget));
  const interestRow=h('div','row-gap');interestRow.append(h('span','muted',t('interests')+':'));
  interestBoxes.forEach(x=>interestRow.append(x.label));
  tripCard.append(tripGrid,interestRow,btn(t('planTrip'),'btn primary',async()=>{
    try{const r=await api('trip_plan',{body:{dest:tripDest.value,days:Number(tripDays.value)||3,
        budgetSGD:Number(tripBudget.value)||undefined,
        interests:interestBoxes.filter(x=>x.cb.checked).map(x=>x.cb.value)}});
      const plan=r.plan;tripOut.replaceChildren(
        h('p',null,'🗓 '+plan.city+' · '+plan.days+' '+t('days')+' · '+t('estimatedTotal')+': '+money(plan.estimatedTotalSGD)+' (demo)'),
        h('p','hint',plan.budgetNote+' '+plan.note));
      plan.itinerary.forEach(d=>{
        const dayBox=h('div','guide-card');
        dayBox.append(h('strong',null,'Day '+d.day+' · '+d.theme+' · '+money(d.estimatedCostSGD)));
        d.activities.forEach(a=>dayBox.append(h('p','muted',a.time+' · '+a.name+' · '+
          (a.costSGD?money(a.costSGD):t('free')))));
        tripOut.append(dayBox);});
      plan.tips.forEach(tip=>tripOut.append(h('p','hint','• '+tip)));
    }catch(e){toast(e.message);}}),tripOut);
  box.append(tripCard);

  /* 20 Duty-free shopping (demo catalogue + cart + order) */
  const dfCard=extraCard('🛍 '+t('dutyFree'));
  const dfCat=selectEl([{value:'',label:t('allTypes')}].concat(
    ['beauty','food','spirits','electronics','fashion','kids'].map(c=>({value:c,label:c}))));
  const dfQ=inputEl('text','',t('searchEntertainment'));
  const dfOut=h('div','guide-grid');const dfCartOut=h('div');
  const dfEmail=inputEl('email',state.user?state.user.email:state.lastEmail);
  const dfName=inputEl('text',state.user?state.user.name:'');
  const dfCart=new Map();
  const renderDfCart=()=>{
    dfCartOut.replaceChildren(h('h4',null,t('cart')+' (demo)'));
    if(!dfCart.size){dfCartOut.append(h('p','muted','—'));return;}
    let total=0;
    dfCart.forEach((qty,id)=>{const item=DUTY_FREE.find(x=>x.id===id);if(!item)return;
      total+=item.priceSGD*qty;
      const row=h('div','row-gap');
      row.append(h('span',null,item.name+' × '+qty+' · '+money(item.priceSGD*qty)),
        btn('−','btn ghost',()=>{const n=qty-1;if(n<=0)dfCart.delete(id);else dfCart.set(id,n);renderDfCart();}),
        btn('+','btn ghost',()=>{dfCart.set(id,Math.min(10,qty+1));renderDfCart();}));
      dfCartOut.append(row);});
    dfCartOut.append(h('p',null,t('total')+': '+money(total)+' (demo)'));
  };
  const loadDutyFree=async()=>{
    try{const r=await api('duty_free',{body:{category:dfCat.value||undefined,q:dfQ.value.trim()||undefined}});
      dfOut.replaceChildren();
      r.items.forEach(x=>{const d=h('div','guide-card');
        d.append(h('strong',null,x.name),h('p','muted',x.category+' · '+x.desc),
          h('p',null,money(x.priceSGD)+' (demo)'),
          btn(t('addToCart'),'btn ghost',()=>{dfCart.set(x.id,Math.min(10,(dfCart.get(x.id)||0)+1));renderDfCart();}));
        dfOut.append(d);});
      if(!r.items.length)dfOut.append(h('p','muted','—'));
    }catch(e){dfOut.replaceChildren(h('p','muted',e.message));}};
  const dfGrid=h('div','form-grid');
  dfGrid.append(field(t('dutyCategory'),dfCat),field(t('searchEntertainment'),dfQ),
    field(t('fullName'),dfName),field(t('email'),dfEmail));
  dfCard.append(dfGrid,h('div','row-gap'));
  dfCard.lastChild.append(btn(t('searchFlights'),'btn ghost',loadDutyFree),
    btn(t('checkoutDemo'),'btn primary',async()=>{
      if(!dfCart.size){toast(t('cart')+': —');return;}
      try{const r=await api('duty_free_order',{body:{name:dfName.value.trim(),email:dfEmail.value.trim(),
          items:[...dfCart.entries()].map(([id,qty])=>({id,qty}))}});
        dfCart.clear();renderDfCart();
        dfCartOut.append(h('p',null,'✓ '+r.order.ref+' · '+money(r.order.totalSGD)+' (demo) — '+r.note));
        state.lastEmail=dfEmail.value.trim();store.set('ca_last_email',state.lastEmail);
        loadNotifications(true);}catch(e){toast(e.message);}}),
    btn(t('myDutyFreeOrders'),'btn ghost',async()=>{
      try{const r=await api('duty_free_orders',{body:{email:dfEmail.value.trim()}});
        dfCartOut.replaceChildren(h('h4',null,t('myDutyFreeOrders')));
        if(!r.orders.length)dfCartOut.append(h('p','muted','—'));
        r.orders.forEach(o=>dfCartOut.append(h('p',null,o.ref+' · '+money(o.totalSGD)+' · '+o.status+' · '+
          o.items.map(i=>i.name+' ×'+i.qty).join(', '))));
      }catch(e){toast(e.message);}}));
  dfCard.append(dfOut,dfCartOut);box.append(dfCard);loadDutyFree();renderDfCart();

  /* 21 Lounge booking (standalone demo) */
  const loungeCard=extraCard('🛋 '+t('loungeBooking'));
  const loungeSel=selectEl(LOUNGES.map(x=>({value:x.id,label:x.name+' · '+x.terminal+' · '+money(x.priceSGD)})));
  const loungeDate=inputEl('date',todayPlus(7));const loungeTime=inputEl('time','10:00');
  const loungeGuests=inputEl('number',1);loungeGuests.min=1;loungeGuests.max=10;
  const loungeName=inputEl('text',state.user?state.user.name:'');
  const loungeEmail=inputEl('email',state.user?state.user.email:state.lastEmail);
  const loungeOut=h('div');
  const loungeInfo=h('div','guide-grid');
  LOUNGES.forEach(x=>{const d=h('div','guide-card');
    d.append(h('strong',null,x.name),h('p','muted',x.terminal+' · '+x.desc),
      h('p','muted',(x.amenities||[]).join(' · ')),h('p',null,money(x.priceSGD)+' / '+t('guests')+' (demo)'));
    loungeInfo.append(d);});
  const loungeGrid=h('div','form-grid');
  loungeGrid.append(field(t('loungeBooking'),loungeSel),field(t('date'),loungeDate),
    field(t('visitTime'),loungeTime),field(t('guests'),loungeGuests),
    field(t('fullName'),loungeName),field(t('email'),loungeEmail));
  loungeCard.append(loungeInfo,loungeGrid,h('div','row-gap'));
  loungeCard.lastChild.append(
    btn(t('bookLounge'),'btn primary',async()=>{
      try{const r=await api('lounge_book',{body:{loungeId:loungeSel.value,date:loungeDate.value,
          time:loungeTime.value,guests:Number(loungeGuests.value)||1,
          name:loungeName.value.trim(),email:loungeEmail.value.trim()}});
        loungeOut.replaceChildren(h('p',null,'✓ '+r.booking.ref+' · '+r.booking.lounge.name+' · '+
          r.booking.date+' '+r.booking.time+' · '+r.booking.guests+' · '+money(r.booking.totalSGD)+' (demo)'));
        state.lastEmail=loungeEmail.value.trim();store.set('ca_last_email',state.lastEmail);
        loadNotifications(true);}catch(e){toast(e.message);}}),
    btn(t('myLoungeBookings'),'btn ghost',async()=>{
      try{const r=await api('lounge_bookings',{body:{email:loungeEmail.value.trim()}});
        loungeOut.replaceChildren(h('h4',null,t('myLoungeBookings')));
        if(!r.bookings.length)loungeOut.append(h('p','muted','—'));
        r.bookings.forEach(b=>loungeOut.append(h('p',null,b.ref+' · '+(b.lounge?b.lounge.name:b.loungeId)+
          ' · '+b.date+' '+b.time+' · '+money(b.totalSGD)+' · '+b.status)));
      }catch(e){toast(e.message);}}));
  loungeCard.append(loungeOut);box.append(loungeCard);

  /* 22 Flight simulator mini-game (canvas landing) */
  const simCard=extraCard('🕹 '+t('simulator'));
  const simCanvas=document.createElement('canvas');
  simCanvas.className='sim-canvas';simCanvas.width=640;simCanvas.height=320;
  simCanvas.setAttribute('aria-label',t('simulator'));
  const simOut=h('p','muted',t('simHint'));
  const sim={running:false,x:40,y:50,vy:0,score:0,best:store.get('ca_sim_best',0),raf:null,keys:{}};
  const drawSim=()=>{
    const ctx=simCanvas.getContext('2d');const W=simCanvas.width,H=simCanvas.height;
    const sky=ctx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0b3b7a');sky.addColorStop(1,'#bfe3ff');
    ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
    ctx.fillStyle='#f7c948';ctx.beginPath();ctx.arc(W-70,48,24,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.85)';
    [[90,60],[240,42],[430,74]].forEach(([cx,cy])=>{ctx.beginPath();
      ctx.ellipse(cx,cy,42,13,0,0,Math.PI*2);ctx.fill();});
    ctx.fillStyle='#2e7d32';ctx.fillRect(0,H-42,W,42);
    ctx.fillStyle='#374151';ctx.fillRect(W-260,H-34,240,18);
    ctx.strokeStyle='#facc15';ctx.setLineDash([16,12]);ctx.lineWidth=3;
    ctx.beginPath();ctx.moveTo(W-255,H-25);ctx.lineTo(W-25,H-25);ctx.stroke();ctx.setLineDash([]);
    ctx.save();ctx.translate(sim.x,sim.y);ctx.rotate(Math.max(-0.25,Math.min(0.35,sim.vy*0.04)));
    ctx.font='34px serif';ctx.textAlign='center';ctx.fillText('✈️',0,10);ctx.restore();
    ctx.fillStyle='#062a5e';ctx.font='bold 15px sans-serif';ctx.textAlign='left';
    ctx.fillText(t('simScore')+': '+sim.score+' · Best: '+sim.best,12,22);
  };
  const endSim=(ok,msg)=>{
    sim.running=false;if(sim.raf)cancelAnimationFrame(sim.raf);
    if(ok){sim.score=Math.max(0,1000-Math.round(Math.abs(sim.vy)*120)-Math.round(Math.abs((simCanvas.width-140)-sim.x)));
      if(sim.score>sim.best){sim.best=sim.score;store.set('ca_sim_best',sim.best);}}
    simOut.textContent=msg+' '+t('simScore')+': '+sim.score+' · Best: '+sim.best+' (demo game)';
    drawSim();
  };
  const stepSim=()=>{
    if(!sim.running)return;
    if(sim.keys.up)sim.vy-=0.14;
    if(sim.keys.down)sim.vy+=0.14;
    sim.vy+=0.045;sim.vy=Math.max(-3.2,Math.min(4.2,sim.vy));
    sim.x+=2.4;sim.y+=sim.vy;
    const groundY=simCanvas.height-58;
    if(sim.y>=groundY){
      sim.y=groundY;
      const onRunway=sim.x>simCanvas.width-270&&sim.x<simCanvas.width-20;
      if(onRunway&&sim.vy<2.1)endSim(true,'🛬 Smooth landing!');
      else if(onRunway)endSim(false,'💥 Too hard — flare earlier (↑).');
      else endSim(false,'🌿 Landed off the runway — aim for the grey strip.');
      return;
    }
    if(sim.y<24){sim.y=24;sim.vy=Math.max(sim.vy,0);}
    if(sim.x>simCanvas.width-10){endSim(false,'🛫 Overshot the runway — descend earlier (↓).');return;}
    drawSim();sim.raf=requestAnimationFrame(stepSim);
  };
  const startSim=()=>{sim.x=40;sim.y=50;sim.vy=0.4;sim.score=0;sim.running=true;
    simOut.textContent=t('simHint');drawSim();stepSim();};
  const holdBtn=(label,key)=>{
    const b=btn(label,'btn ghost');
    const on=e=>{e.preventDefault();sim.keys[key]=true;};
    const off=()=>{sim.keys[key]=false;};
    b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);
    b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off);
    return b;};
  simCanvas.tabIndex=0;
  simCanvas.addEventListener('keydown',e=>{
    if(e.key==='ArrowUp'||e.key==='w'||e.key==='W'){sim.keys.up=true;e.preventDefault();}
    if(e.key==='ArrowDown'||e.key==='s'||e.key==='S'){sim.keys.down=true;e.preventDefault();}});
  simCanvas.addEventListener('keyup',e=>{
    if(e.key==='ArrowUp'||e.key==='w'||e.key==='W')sim.keys.up=false;
    if(e.key==='ArrowDown'||e.key==='s'||e.key==='S')sim.keys.down=false;});
  const simRow=h('div','row-gap');
  simRow.append(btn('▶ '+t('simStart'),'btn primary',()=>{startSim();simCanvas.focus();}),
    holdBtn('⬆','up'),holdBtn('⬇','down'));
  simCard.append(h('p','hint',t('simHint')),simCanvas,simRow,simOut);
  /* Packing checklist + baggage allowance + fare rules (demo, pure) */
  const packCard=extraCard('🧳 '+t('packingChecklist'));
  const packDest=selectEl(airportOptions(),'LHR');
  const packDays=inputEl('number','5');packDays.min='1';packDays.max='30';
  const packPurpose=selectEl([{value:'leisure',label:t('leisure')},{value:'business',label:t('businessTrip')},{value:'family',label:t('familyTrip')}],'leisure');
  const packOut=h('div');const packGrid=h('div','form-grid');
  packGrid.append(field(t('to'),packDest),field(t('tripDays'),packDays),field(t('purpose'),packPurpose));
  packCard.append(packGrid,btn(t('makeChecklist'),'btn primary',async()=>{
    try{const r=await api('packing_checklist',{body:{dest:packDest.value,days:Number(packDays.value)||3,purpose:packPurpose.value}});
      const c=r.checklist;packOut.replaceChildren(h('p',null,c.city+' ('+c.dest+') · '+c.days+' '+t('days')+' · '+c.purpose+(c.climate?' · '+c.climate:'')));
      (c.sections||[]).forEach(sec=>{packOut.append(h('h4',null,sec.title));
        const ul=h('ul');(sec.items||[]).forEach(it=>{const li=h('li');const cb=inputEl('checkbox');li.append(cb,' '+it);ul.append(li);});packOut.append(ul);});
      packOut.append(h('p','hint',c.note));
    }catch(e){toast(e.message);}}),packOut);
  box.append(packCard);

  const bagCard=extraCard('🎒 '+t('baggageAllowance')+' · '+t('fareRules'));
  const bagClass=selectEl([{value:'economy',label:t('economy')},{value:'business',label:t('business')}],'economy');
  const bagTier=selectEl([{value:'member',label:'Member'},{value:'silver',label:'Silver'},{value:'gold',label:'Gold'}],'member');
  const bagExtra=inputEl('number','0');bagExtra.min='0';bagExtra.max='5';
  const bagOut=h('div');const bagGrid=h('div','form-grid');
  bagGrid.append(field(t('cabinClass'),bagClass),field(t('tier'),bagTier),field(t('extraBagsCount'),bagExtra));
  const bagRow=h('div','row-gap');
  bagRow.append(btn(t('checkAllowance'),'btn primary',async()=>{
    try{const r=await api('baggage_allowance',{body:{class:bagClass.value,tier:bagTier.value,extraBags:Number(bagExtra.value)||0}});
      const a=r.allowance;bagOut.replaceChildren(
        h('p',null,a.class+' · '+a.checkedPieces+' × '+a.kgPerPiece+'kg'+(a.tierBonusKg?' + '+a.tierBonusKg+'kg tier bonus':'')+' = '+a.totalCheckedKg+'kg checked · cabin '+a.cabinKg+'kg × '+a.cabinPieces),
        h('p','muted',(a.extraBags?'Extra bags: '+a.extraBags+' · S$'+a.extraBagsCostSGD+' (demo) · ':'')+a.note));
    }catch(e){toast(e.message);}}),
    btn(t('viewFareRules'),'btn ghost',async()=>{
    try{const r=await api('fare_rules',{body:{class:bagClass.value}});const ru=r.rules;
      bagOut.replaceChildren(h('p',null,ru.class+' · '+t('fareRules')+' · change fee S$'+ru.changeFeeSGD+' (demo)'));
      (ru.refundTable||[]).forEach(x=>bagOut.append(h('p','muted',x.when+': '+x.refundPctOfFareAndTaxes+'% · extras '+x.extras)));
      bagOut.append(h('p','hint',ru.note));
    }catch(e){toast(e.message);}}));
  bagCard.append(bagGrid,bagRow,bagOut);
  box.append(bagCard);

  box.append(simCard);drawSim();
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
  /* Round-2: route guide + miles calculator + admin CSV export (demo, free) */
  const rgBtn=$('rgBtn');
  if(rgBtn)rgBtn.addEventListener('click',async()=>{
    const box=$('rgResult');
    try{const res=await api('route_guide',{body:{origin:$('rgOrigin').value,dest:$('rgDest').value}});
      const g=res.guide;
      box.textContent='✈ '+g.origin+' '+g.originCity+' → '+g.dest+' '+g.destCity+' · '
        +g.distanceKm.toLocaleString()+' km · '+g.durationLabel+' · '+g.flightsPerDay+' '+t('flightsPerDay')
        +' ('+g.flights.map(f=>f.flightNo+' '+f.depTime).join(', ')+') · '+t('demoFareRange')+' '
        +g.sampleDate+': Economy S$'+g.demoFareRangeSGD.economy.join('–')+', Business S$'+g.demoFareRangeSGD.business.join('–')
        +' · '+g.milesEconomy.toLocaleString()+'/'+g.milesBusiness.toLocaleString()+' miles · demo';
    }catch(e){box.textContent='⛔ '+e.message;}
  });
  const mcBtn=$('mcBtn');
  if(mcBtn)mcBtn.addEventListener('click',async()=>{
    const box=$('mcResult');
    try{const res=await api('miles_calculator',{body:{origin:$('rgOrigin').value,dest:$('rgDest').value,
        class:$('mcClass').value,roundTrip:$('mcRound').checked,
        promo:$('mcPromo').checked?'MILES2X':null,currentMiles:Number($('mcCurrent').value)||0}});
      const m=res.miles;
      box.textContent='⭐ '+m.origin+'→'+m.dest+(m.roundTrip?' ↩':'')+' '+m.class+' · '
        +m.milesEarned.toLocaleString()+' '+t('milesEarnedLabel')+' (≈S$'+m.valueSGD+') · '
        +m.currentMiles.toLocaleString()+' → '+m.milesAfter.toLocaleString()+' ('+m.tierNow+' → '+m.tierAfter+') · demo';
    }catch(e){box.textContent='⛔ '+e.message;}
  });
  const csvBtn=$('exportCsvBtn');
  if(csvBtn)csvBtn.addEventListener('click',async()=>{
    state.adminPass=$('adminPass').value;
    try{const res=await api('admin_export_csv',{body:{},admin:true});
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([res.csv],{type:'text/csv'}));
      a.download=res.filename||'changi-air-bookings.csv';a.click();
      URL.revokeObjectURL(a.href);toast('⬇️ CSV '+(res.rows||0));
    }catch(e){toast('⛔ '+e.message);}
  });
  /* Round-4: jet-lag planner + travel budget + departure timeline (demo/free) */
  const jlBtn=$('jlBtn');
  if(jlBtn)jlBtn.addEventListener('click',async()=>{
    try{const res=await api('jet_lag_planner',{body:{origin:$('jlOrigin').value,dest:$('jlDest').value,arrivalHour:Number($('jlHour').value)}});
      const j=res.plan;$('jlResult').textContent='🌙 '+j.origin+'→'+j.dest+' · '+(j.tzShiftHours>0?'+':'')+j.tzShiftHours+'h · '+j.direction+' · ~'+j.estimatedAdjustmentDays+' day(s) to adjust · '+j.tips.join(' ')+' · demo';
    }catch(e){$('jlResult').textContent='⛔ '+e.message;}
  });
  const tbBtn=$('tbBtn');
  if(tbBtn)tbBtn.addEventListener('click',async()=>{
    try{const res=await api('travel_budget',{body:{dest:$('tbDest').value,days:Number($('tbDays').value),style:$('tbStyle').value,travellers:Number($('tbTrav').value)}});
      const b=res.budget;$('tbResult').textContent='💰 '+b.dest+' '+b.days+'d · '+b.style+' · S$'+b.perDayTotalSGD+'/day (hotel S$'+b.perDaySGD.hotel+', food S$'+b.perDaySGD.food+', transport S$'+b.perDaySGD.transport+', activities S$'+b.perDaySGD.activities+') · total S$'+b.totalSGD+' (S$'+b.perPersonSGD+'/person, excl. flights) · demo';
    }catch(e){$('tbResult').textContent='⛔ '+e.message;}
  });
  const dtBtn=$('dtBtn');
  if(dtBtn)dtBtn.addEventListener('click',async()=>{
    try{const res=await api('departure_timeline',{body:{origin:$('dtOrigin').value,dest:$('dtDest').value,date:$('dtDate').value||undefined,depTime:$('dtTime').value||'09:00'}});
      const tl=res.timeline;$('dtResult').textContent='⏰ '+tl.steps.map(s=>s.label+' '+s.time+(s.dayOffset?s.dayOffset>0?' (+'+s.dayOffset+'d)':' ('+s.dayOffset+'d)':'')).join(' → ')+' · demo';
    }catch(e){$('dtResult').textContent='⛔ '+e.message;}
  });
  showView('search');
  /* Detect DB configuration  /* Detect DB configuration; fall back to offline demo data when unset/unreachable. */
  api('status').then(res=>{state.aviationstackConfigured=!!res.aviationstackConfigured;state.airlabsConfigured=!!res.airlabsConfigured;
      if(res.integrations)state.integrations=res.integrations;
      setOffline(!res.configured);refreshMe();loadNotifications(true);handleStripeReturn();})
    .catch(()=>{setOffline(true);refreshMe();loadNotifications(true);handleStripeReturn();});
}
document.addEventListener('DOMContentLoaded',init);
