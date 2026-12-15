'use strict';
/* Changi Air DEMO API. Demo-card data is never sent here or stored; Stripe TEST Checkout
   (when STRIPE_SECRET_KEY is set) is created/verified server-side, keys never returned/logged. */
const A=require('./_airline');

function send(res,status,obj){res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(obj));}
async function readBody(req){
  if(req.body&&typeof req.body==='object')return req.body;
  let data='';for await(const chunk of req){data+=chunk;if(data.length>200000)throw A.err('Body too large',413);}
  if(!data)return{};
  try{return JSON.parse(data);}catch(e){throw A.err('Invalid JSON body',400);}
}
function requireAdmin(req){
  if(!process.env.ADMIN_PASSWORD)throw A.err('Admin not configured (ADMIN_PASSWORD unset) — fail closed',503);
  if(!A.isAdmin(req))throw A.err('Admin authentication required',401);
}
const str=(v,max)=>String(v==null?'':v).trim().slice(0,max||200);

function alertOut(x){return{id:x.id,email:x.email,origin:x.origin,dest:x.dest,targetSGD:Number(x.target_sgd),
  class:x.class,active:x.active,lastCheckedPrice:x.last_checked_price==null?null:Number(x.last_checked_price),createdAt:x.created_at};}
/* Refund a deducted gift card once (Stripe cancel/failure, booking cancel). row: bookings row. */
async function refundGift(p,row){
  if(!row||!row.gift_card_code||!(Number(row.gift_card_sgd)>0)||row.gift_refunded)return;
  await p.query(`UPDATE gift_cards SET balance_sgd=balance_sgd+$1,status='active' WHERE code=$2`,
    [Number(row.gift_card_sgd),row.gift_card_code]);
  await p.query('UPDATE bookings SET gift_refunded=TRUE WHERE ref=$1',[row.ref]);
}
/* Send via Resend when configured; otherwise record a queued row in email_queue. */
async function queueOrSendEmail(p,opts){
  const email=await A.sendBookingEmail(opts);
  const status=email.sent?'sent':'queued';
  const content=A.bookingEmailContent(opts); // stored so retry_email_queue can resend verbatim
  try{
    await p.query(`INSERT INTO email_queue(booking_ref,to_email,subject,status,detail,provider_id,sent_at,body_text,body_html)
      VALUES($1,$2,$3,$4,$5,$6,CASE WHEN $4='sent' THEN now() ELSE NULL END,$7,$8)`,
      [(opts.booking||{}).ref,(opts.booking||{}).email,email.subject,status,email.note,email.providerId||null,content.text,content.html]);
    await p.query('UPDATE bookings SET email_status=$1 WHERE ref=$2',[status,(opts.booking||{}).ref]);
  }catch(e){/* email bookkeeping is best-effort; booking already confirmed */}
  return email;
}
async function chatMessages(p,threadId){
  const r=await p.query('SELECT * FROM support_messages WHERE thread_id=$1 ORDER BY id LIMIT 200',[threadId]);
  return r.rows.map(x=>({id:x.id,sender:x.sender,name:x.name,body:x.body,createdAt:x.created_at}));}
async function handle(req,res){
  const started=Date.now();
  const url=new URL(req.url,'http://localhost');
  const action=url.searchParams.get('action')||'status';
  let body={};let status=200;let payload=null;
  try{
    if(req.method==='POST')body=await readBody(req);
    const q=Object.fromEntries(url.searchParams.entries());
    const input={...q,...body};

    if(action==='status'){
      const integ=A.integrationsStatus();
      payload={ok:true,app:'Changi Air (DEMO)',demo:true,configured:A.dbConfigured(),
        adminConfigured:!!process.env.ADMIN_PASSWORD,aviationstackConfigured:A.providerConfigured('aviationstack'),airlabsConfigured:A.providerConfigured('airlabs'),openskyAuthConfigured:A.openskyAuthConfigured(),
        integrations:integ,stripeConfigured:integ.stripeConfigured,stripeTestMode:integ.stripeTestMode,
        resendConfigured:integ.resendConfigured,emailConfigured:integ.emailConfigured,
        note:'Demo airline — not affiliated with Changi Airport or Singapore Airlines. Demo-card payment or Stripe TEST checkout when configured, simulated statuses, demo rates. No real tickets.'};
      return finish();
    }
    if(action==='guide'){payload={ok:true,guide:A.GUIDE,airports:A.AIRPORTS,demo:true};return finish();}
    if(action==='rates'){payload={ok:true,base:'SGD',rates:A.RATES,demo:true,note:'Demo exchange rates'};return finish();}
    if(action==='extras_catalog'){payload={ok:true,hotels:A.HOTELS,cars:A.CARS,insurance:A.INSURANCE,
      transfers:A.TRANSFERS,stopovers:A.STOPOVERS,addonPrices:A.ADDON_PRICES,nationalities:A.NATIONALITIES,dutyFree:A.DUTY_FREE,lounges:A.LOUNGES,tripInterests:A.TRIP_INTERESTS,demo:true};return finish();}

    if(action==='trip_plan'){payload={ok:true,plan:A.tripPlan(input)};return finish();}
    if(action==='duty_free'){payload={ok:true,...A.dutyFreeList(input.category,input.q)};return finish();}
    if(action==='lounges'){payload={ok:true,lounges:A.LOUNGES,demo:true,note:'Demo lounge catalogue — standalone booking is demo only.'};return finish();}
    if(action==='visa'){payload={ok:true,visa:A.visaInfo(input.nationality,input.dest||input.destination)};return finish();}
    if(action==='packing_checklist'){payload={ok:true,checklist:A.packingChecklist(input)};return finish();}
    if(action==='baggage_allowance'){payload={ok:true,allowance:A.baggageAllowance(input)};return finish();}
    if(action==='route_guide'){payload={ok:true,guide:A.routeGuide(input)};return finish();}
    if(action==='miles_calculator'){payload={ok:true,miles:A.milesCalculator(input)};return finish();}
    if(action==='fare_rules'){payload={ok:true,rules:A.fareRules(input)};return finish();}
    if(action==='seat_recommendation'){payload={ok:true,recommendation:A.seatRecommendation(input)};return finish();}
    if(action==='connection_risk'){payload={ok:true,connection:A.connectionRisk(input)};return finish();}
    if(action==='jet_lag_planner'){payload={ok:true,plan:A.jetLagPlanner(input)};return finish();}
    if(action==='travel_budget'){payload={ok:true,budget:A.travelBudget(input)};return finish();}
    if(action==='departure_timeline'){payload={ok:true,timeline:A.departureTimeline(input)};return finish();}
    if(action==='entertainment'){payload={ok:true,...A.entertainmentList(input.type,input.q)};return finish();}
    if(action==='weather'){payload={ok:true,weather:await A.weatherFor(input.dest||input.destination||'SIN')};return finish();}
    if(action==='live_map'){
      const date=A.validDate(input.date)?input.date:new Date().toISOString().slice(0,10);
      let flights=A.SEED;
      if(A.dbConfigured()){try{flights=await A.allFlights(await A.ensureDb());}catch(e){}}
      const list=input.flightNo?flights.filter(f=>f.flight_no===String(input.flightNo).toUpperCase()):flights;
      payload={ok:true,date,flights:list.map(f=>A.flightPosition(f,date)),simulated:true,demo:true,
        note:'Simulated aircraft positions (demo), not live ADS-B.'};return finish();}
    if(action==='live_opensky'){payload=await A.fetchOpenSkyLive();return finish();}
    if(action==='live_aviationstack'){payload=await A.fetchAviationstackLive({flightNo:input.flightNo});return finish();}
    if(action==='live_airlabs'){payload=await A.fetchAirLabsLive({flightNo:input.flightNo});return finish();}
    if(action==='carbon'){const legs=(input.legs||[]).map(l=>{const f=A.SEED.find(x=>x.flight_no===l.flightNo);
      return {distanceKm:f?f.distance_km:Number(l.distanceKm)||0};});
      payload={ok:true,carbon:A.carbonForLegs(legs,input.class==='business'?'business':'economy',Number(input.passengerCount)||1)};return finish();}

    if(!A.dbConfigured())throw A.err('Database not configured (DATABASE_URL unset)',503);
    const p=await A.ensureDb();
    const user=await A.sessionUser(p,req);

    switch(action){
      case 'search':{
        const legs=input.legs||[{origin:input.origin,dest:input.dest,date:input.date}];
        if(!Array.isArray(legs)||legs.length<1||legs.length>4)throw A.err('legs must be 1-4',400);
        const cls=input.class==='business'?'business':'economy';
        payload={ok:true,results:await A.searchFlights(p,legs,cls),demo:true};break;}
      case 'calendar':{
        const {origin,dest}=input;const month=str(input.month,7);
        if(!A.AIRPORTS[origin]||!A.AIRPORTS[dest]||!/^\d{4}-\d{2}$/.test(month))throw A.err('origin, dest, month=YYYY-MM required',400);
        const flights=(await A.allFlights(p)).filter(f=>f.origin===origin&&f.dest===dest);
        const cls=input.class==='business'?'business':'economy';
        const [y,m]=month.split('-').map(Number);const days=new Date(Date.UTC(y,m,0)).getUTCDate();
        const out=[];
        for(let d=1;d<=days;d++){
          const date=month+'-'+String(d).padStart(2,'0');
          const prices=flights.map(f=>A.priceFor(f,date,cls));
          out.push({date,cheapestSGD:prices.length?Math.min(...prices):null});
        }
        payload={ok:true,origin,dest,month,days:out,demo:true};break;}
      case 'seatmap':{
        const flights=await A.allFlights(p);
        const f=flights.find(x=>x.flight_no===input.flightNo);
        if(!f)throw A.err('Flight not found',404);
        if(!A.validDate(input.date))throw A.err('Invalid date',400);
        payload={ok:true,seatmap:A.seatMap(f.flight_no,input.date,input.class==='business'?'business':'economy',await A.bookedSeats(p))};break;}
      case 'quote':{
        const flights=await A.allFlights(p);const byNo={};flights.forEach(f=>byNo[f.flight_no]=f);
        let giftBalance=0;
        if(input.giftCardCode){const g=await p.query('SELECT balance_sgd FROM gift_cards WHERE code=$1 AND status=$2',
          [str(input.giftCardCode,40).toUpperCase(),'active']);giftBalance=g.rows[0]?Number(g.rows[0].balance_sgd):0;}
        payload={ok:true,quote:A.computeQuote({...input,availableMiles:user?user.miles:0,giftCardBalance:giftBalance},byNo)};break;}
      case 'book':{
        const legs=input.legs||[];const passengers=input.passengers||[];
        if(!legs.length||legs.length>4)throw A.err('Select at least one flight leg',400);
        if(!passengers.length||passengers.length>30)throw A.err('1-30 passengers required (group booking 10+)',400);
        for(const ps of passengers){
          if(!str(ps.name,80))throw A.err('Passenger name required',400);
          if(ps.dob&&!A.validDate(ps.dob))throw A.err('Invalid passenger DOB',400);
          if(ps.meal&&!A.MEALS.includes(ps.meal))throw A.err('Invalid meal',400);
        }
        const email=str(input.email,120),contactName=str(input.contactName,80)||str(passengers[0].name,80);
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw A.err('Valid contact email required',400);
        const flights=await A.allFlights(p);const byNo={};flights.forEach(f=>byNo[f.flight_no]=f);
        let giftBalance=0;const giftCode=str(input.giftCardCode,40).toUpperCase();
        if(giftCode){const g=await p.query('SELECT balance_sgd FROM gift_cards WHERE code=$1 AND status=$2',[giftCode,'active']);
          if(!g.rows[0])throw A.err('Gift card not found or inactive',404);giftBalance=Number(g.rows[0].balance_sgd);}
        const quote=A.computeQuote({...input,passengerCount:passengers.length,availableMiles:user?user.miles:0,giftCardBalance:giftBalance},byNo);
        if(quote.milesUsed>0&&!user)throw A.err('Login required to redeem miles',401);
        // seat conflict check
        const taken=new Set((await A.bookedSeats(p)).map(s=>s.flightNo+'|'+s.date+'|'+s.seat));
        for(const ps of passengers)for(const s of (ps.seats||[])){
          if(taken.has(s.flightNo+'|'+s.date+'|'+s.seat))throw A.err('Seat '+s.seat+' on '+s.flightNo+' just taken',409);
          const sm=A.seatMap(s.flightNo,s.date,quote.class,[]);
          const found=sm.rows.flatMap(r=>r.seats).find(x=>x.seat===s.seat);
          if(found&&found.taken)throw A.err('Seat '+s.seat+' on '+s.flightNo+' is taken',409);
        }
        /* Payment: Stripe TEST Checkout when chosen + configured (booking stays
           pending_payment until the verified return); otherwise existing demo card.
           Amount is always the server-recomputed quote.totalSGD. */
        const integ=A.integrationsStatus();
        const wantStripe=input.paymentMethod==='stripe';
        const useStripe=wantStripe&&integ.stripeConfigured&&quote.totalSGD>0;
        let ref=A.bookingRef();
        for(let i=0;i<5;i++){const c=await p.query('SELECT 1 FROM bookings WHERE ref=$1',[ref]);if(!c.rows[0])break;ref=A.bookingRef();}
        const ins=await p.query(`INSERT INTO bookings(ref,user_id,contact_name,email,phone,trip_type,class,legs,
          fare_sgd,taxes_sgd,extras_sgd,total_sgd,promo,miles_used,miles_earned,status,addons,gift_card_code,gift_card_sgd,group_discount_sgd,carbon_kg,
          payment_status,payment_provider,miles_awarded)
          VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24) RETURNING id`,
          [ref,user?user.id:null,contactName,email,str(input.phone,30),str(input.tripType,20)||'oneway',quote.class,
           JSON.stringify(quote.legs),quote.fare,quote.taxes,quote.seatFees+quote.extrasTotal+quote.addonsTotal,quote.totalSGD,
           quote.promo,quote.milesUsed,quote.milesEarned,useStripe?'pending_payment':'confirmed',
           JSON.stringify({...quote.addons,addonDetail:quote.addonDetail,specialAssistance:str((input.addons||{}).specialAssistance,60)||null,
             assistanceNotes:str((input.addons||{}).assistanceNotes,300)||null}),
           giftCode||null,quote.giftCardUsed,quote.groupDiscount,quote.carbon.totalKg,
           useStripe?'pending':'demo_paid',useStripe?'stripe':'demo',!useStripe]);
        if(giftCode&&quote.giftCardUsed>0){
          await p.query(`UPDATE gift_cards SET balance_sgd=GREATEST(0,balance_sgd-$1),
            status=CASE WHEN balance_sgd-$1<=0 THEN 'redeemed' ELSE status END WHERE code=$2`,[quote.giftCardUsed,giftCode]);}
        const bookingId=ins.rows[0].id;const tags=[];
        for(let i=0;i<passengers.length;i++){
          const ps=passengers[i];const tag=A.baggageTag(ref,i);tags.push(tag);
          await p.query(`INSERT INTO passengers(booking_id,name,dob,passport,meal,seats,extra_bag,lounge,baggage_tag)
            VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
            [bookingId,str(ps.name,80),ps.dob||null,str(ps.passport,30)||null,ps.meal||'standard',
             JSON.stringify(ps.seats||[]),!!ps.extraBag,!!ps.lounge,tag]);
          await p.query('INSERT INTO baggage(tag,booking_ref,passenger_name) VALUES($1,$2,$3) ON CONFLICT(tag) DO NOTHING',
            [tag,ref,str(ps.name,80)]);
        }
        /* Redeemed miles are deducted now (also while Stripe payment is pending, so they
           cannot be double-spent); earned miles are awarded on confirmation. */
        if(user&&quote.milesUsed>0){
          await p.query('UPDATE users SET miles=GREATEST(0,miles-$1) WHERE id=$2',[quote.milesUsed,user.id]);
        }
        if(useStripe){
          try{
            const checkout=await A.createStripeCheckout({
              booking:{ref,totalSGD:quote.totalSGD,email,contactName,class:quote.class,legs:quote.legs},
              origin:input.origin});
            await p.query('UPDATE bookings SET stripe_session_id=$1 WHERE ref=$2',[checkout.sessionId,ref]);
            const booking=await A.getBookingFull(p,ref);
            payload={ok:true,booking,quote,baggageTags:tags,demo:true,demoPayment:false,
              stripe:{configured:true,testMode:checkout.testMode,sessionId:checkout.sessionId,checkoutUrl:checkout.checkoutUrl},
              email:{configured:integ.emailConfigured,queued:false,sent:false,
                note:'Confirmation email sends after Stripe payment completes.'}};
          }catch(e){
            const row=(await p.query('SELECT * FROM bookings WHERE ref=$1',[ref])).rows[0];
            await refundGift(p,row);
            if(user&&quote.milesUsed>0)
              await p.query('UPDATE users SET miles=miles+$1 WHERE id=$2',[quote.milesUsed,user.id]);
            await p.query("UPDATE bookings SET status='cancelled',payment_status='failed' WHERE ref=$1",[ref]);
            throw e;
          }
          break;
        }
        if(user&&quote.milesEarned>0){
          await p.query('UPDATE users SET miles=miles+$1 WHERE id=$2',[quote.milesEarned,user.id]);
        }
        await A.notify(p,{userId:user?user.id:null,email,bookingRef:ref,type:'booking_confirmed',
          title:'Booking confirmed (demo) '+ref,body:'Your Changi Air demo booking '+ref+' is confirmed. Total S$'+quote.totalSGD+'. Demo payment — no real charge.'});
        let booking=await A.getBookingFull(p,ref);
        const emailResult=await queueOrSendEmail(p,{booking,
          paymentNote:wantStripe&&!integ.stripeConfigured
            ?'Stripe is not configured yet, so demo payment was used — no real money was taken.'
            :wantStripe?'Nothing was left to pay, so no Stripe checkout was needed — no real money was taken.'
            :'Demo payment was used — no real money was taken.'});
        booking=await A.getBookingFull(p,ref);
        payload={ok:true,booking,quote,baggageTags:tags,demo:true,demoPayment:true,
          stripe:wantStripe?{configured:integ.stripeConfigured,
            note:integ.stripeConfigured?'Nothing to pay (total S$0) — confirmed without Stripe checkout.'
              :'Stripe not configured (STRIPE_SECRET_KEY unset) — demo payment used.'}
            :{configured:integ.stripeConfigured},
          email:emailResult};break;}
      case 'stripe_return':
      case 'stripeReturn':{
        const ref=str(input.bookingRef||input.booking||input.ref,10).toUpperCase();
        const result=str(input.result||input.payment,20);
        const row=(await p.query('SELECT * FROM bookings WHERE ref=$1',[ref])).rows[0];
        if(!row)throw A.err('Booking not found',404);
        if(result==='cancel'){
          if(row.status==='pending_payment'){
            await refundGift(p,row);
            if(row.user_id&&row.miles_used>0)
              await p.query('UPDATE users SET miles=miles+$1 WHERE id=$2',[row.miles_used,row.user_id]);
            await p.query("UPDATE bookings SET status='cancelled',payment_status='cancelled' WHERE ref=$1",[ref]);
            await A.notify(p,{userId:row.user_id,email:row.email,bookingRef:ref,type:'booking_cancelled',
              title:'Stripe checkout cancelled (demo) '+ref,
              body:'Stripe checkout was cancelled — booking '+ref+' is cancelled and no payment was taken. Gift card / redeemed miles were restored.'});
            payload={ok:true,cancelled:true,booking:await A.getBookingFull(p,ref),
              note:'Stripe checkout cancelled — booking cancelled, no payment taken.'};
          }else{
            payload={ok:true,cancelled:false,booking:await A.getBookingFull(p,ref),
              note:'Booking was not pending payment; nothing changed.'};
          }
          break;
        }
        if(row.status==='confirmed'&&row.payment_status==='paid'){
          payload={ok:true,paid:true,alreadyConfirmed:true,booking:await A.getBookingFull(p,ref)};break;
        }
        if(row.status!=='pending_payment')throw A.err('Booking is not pending payment',409);
        const sessionId=input.sessionId||input.session_id||row.stripe_session_id;
        const verified=await A.verifyStripeSession(sessionId);
        if(!verified.configured)throw A.err(verified.note,503);
        if(verified.bookingRef&&verified.bookingRef!==row.ref)
          throw A.err('Stripe session does not match this booking',400);
        if(row.stripe_session_id&&verified.sessionId!==row.stripe_session_id)
          throw A.err('Stripe session does not match this booking',400);
        if(!verified.paid){
          payload={ok:true,paid:false,booking:await A.getBookingFull(p,ref),
            stripe:{configured:true,testMode:verified.testMode,paymentStatus:verified.paymentStatus},
            note:'Stripe payment not completed yet.'};break;
        }
        if(verified.amountTotal!=null&&verified.amountTotal!==Math.round(Number(row.total_sgd)*100))
          throw A.err('Stripe amount does not match booking total',400);
        if(verified.currency&&verified.currency!=='sgd')
          throw A.err('Stripe currency does not match booking currency',400);
        const upd=await p.query(`UPDATE bookings SET status='confirmed',payment_status='paid',
          stripe_session_id=$1,miles_awarded=TRUE WHERE ref=$2 AND status='pending_payment' RETURNING *`,
          [verified.sessionId,ref]);
        if(!upd.rows[0]){ /* concurrent return already confirmed it */
          payload={ok:true,paid:true,alreadyConfirmed:true,booking:await A.getBookingFull(p,ref)};break;
        }
        if(row.user_id&&!row.miles_awarded&&row.miles_earned>0)
          await p.query('UPDATE users SET miles=miles+$1 WHERE id=$2',[row.miles_earned,row.user_id]);
        await A.notify(p,{userId:row.user_id,email:row.email,bookingRef:ref,type:'booking_confirmed',
          title:'Booking confirmed (demo) '+ref,
          body:'Your Changi Air demo booking '+ref+' is confirmed. Total S$'+Number(row.total_sgd)+'. '+
            (verified.testMode?'Stripe TEST payment completed — no real money was taken.':'Stripe payment completed.')});
        let booking=await A.getBookingFull(p,ref);
        const emailResult=await queueOrSendEmail(p,{booking,
          paymentNote:verified.testMode?'Stripe TEST payment completed — no real money was taken.'
            :'Stripe payment completed.'});
        booking=await A.getBookingFull(p,ref);
        payload={ok:true,paid:true,testMode:verified.testMode,booking,email:emailResult,demo:true};break;}
      case 'booking':{
        const booking=await A.getBookingFull(p,input.ref);
        if(!booking||!A.bookingMatchesName(booking,input.lastName))throw A.err('Booking not found for that reference + last name',404);
        payload={ok:true,booking};break;}
      case 'my_bookings':{
        if(!user)throw A.err('Login required',401);
        const r=await p.query('SELECT ref FROM bookings WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50',[user.id]);
        const bookings=[];for(const row of r.rows)bookings.push(await A.getBookingFull(p,row.ref));
        payload={ok:true,bookings};break;}
      case 'cancel':{
        const booking=await A.getBookingFull(p,input.ref);
        if(!booking||!A.bookingMatchesName(booking,input.lastName))throw A.err('Booking not found',404);
        if(booking.status==='cancelled')throw A.err('Already cancelled',409);
        const owner=(await p.query('SELECT * FROM bookings WHERE ref=$1',[booking.ref])).rows[0];
        const pending=booking.status==='pending_payment';
        const refund=pending
          ?{refundSGD:0,percent:0,reason:'Payment was not completed — no payment was taken.'}
          :A.refundCalc({...booking,fare_sgd:booking.fareSGD,taxes_sgd:booking.taxesSGD,
            extras_sgd:booking.extrasSGD,total_sgd:booking.totalSGD});
        await p.query(pending
          ?"UPDATE bookings SET status='cancelled',payment_status='cancelled',refund_sgd=$1 WHERE ref=$2"
          :"UPDATE bookings SET status='cancelled',refund_sgd=$1 WHERE ref=$2",[refund.refundSGD,booking.ref]);
        await refundGift(p,owner);
        if(owner&&owner.user_id){
          /* Earned miles are only reversed if they were actually awarded;
             redeemed miles are always restored. */
          await p.query('UPDATE users SET miles=GREATEST(0,miles-$1)+$2 WHERE id=$3',
            [owner.miles_awarded?owner.miles_earned:0,owner.miles_used,owner.user_id]);
        }
        await A.notify(p,{email:booking.email,bookingRef:booking.ref,type:'booking_cancelled',
          title:'Booking cancelled (demo) '+booking.ref,body:pending
            ?'Pending-payment booking cancelled — no payment was taken. Gift card / redeemed miles were restored.'
            :'Demo refund S$'+refund.refundSGD+' ('+refund.reason+') No real money moves.'});
        payload={ok:true,booking:await A.getBookingFull(p,booking.ref),refund,demo:true};break;}
      case 'checkin':{
        const booking=await A.getBookingFull(p,input.ref);
        if(!booking||!A.bookingMatchesName(booking,input.lastName))throw A.err('Booking not found',404);
        if(booking.status==='cancelled')throw A.err('Booking is cancelled',409);
        if(booking.status==='pending_payment')throw A.err('Booking is pending payment — complete Stripe checkout first',409);
        if(input.seatChanges&&Array.isArray(input.seatChanges)){
          const rows=await p.query('SELECT ps.id,ps.seats FROM passengers ps JOIN bookings b ON b.id=ps.booking_id WHERE b.ref=$1 ORDER BY ps.id',[booking.ref]);
          for(const ch of input.seatChanges){
            const row=rows.rows[Number(ch.passenger)||0];if(!row)continue;
            const seats=(row.seats||[]).map(s=>s.flightNo===ch.flightNo?{...s,seat:ch.seat}:s);
            await p.query('UPDATE passengers SET seats=$1 WHERE id=$2',[JSON.stringify(seats),row.id]);
          }
        }
        await p.query('UPDATE bookings SET checked_in=TRUE WHERE ref=$1',[booking.ref]);
        const updated=await A.getBookingFull(p,booking.ref);
        const flights=await A.allFlights(p);
        const passes=updated.passengers.map((ps,i)=>({passenger:ps.name,ref:updated.ref,
          legs:updated.legs.map((leg,li)=>{
            const f=flights.find(x=>x.flight_no===leg.flightNo)||{};
            const st=A.simulatedStatus({...f,flight_no:leg.flightNo,dep_time:leg.depTime,duration_min:leg.durationMin},leg.date);
            return {flightNo:leg.flightNo,origin:leg.origin,dest:leg.dest,date:leg.date,depTime:leg.depTime,
              seat:(ps.seats||[]).find(s=>s.flightNo===leg.flightNo)?.seat||'—',gate:st.gate,terminal:st.terminal,
              boardingTime:st.boardingTime,group:updated.class==='business'?1:2+(i%3),baggageTag:ps.baggageTag};
          })}));
        await A.notify(p,{email:updated.email,bookingRef:updated.ref,type:'checkin',
          title:'Checked in (demo) '+updated.ref,body:'Boarding pass ready. Check-in normally opens 48h before departure; demo allows anytime.'});
        payload={ok:true,booking:updated,boardingPasses:passes,
          note:'Demo: check-in allowed anytime. Real window opens 48h before departure.'};break;}
      case 'status_board':{
        const date=A.validDate(input.date)?input.date:new Date().toISOString().slice(0,10);
        const flights=await A.allFlights(p);
        const board=flights.map(f=>A.simulatedStatus(f,date)).sort((a,b)=>a.depTime.localeCompare(b.depTime));
        // delay alerts -> notifications for today's confirmed bookings (dedupe by title+ref today)
        for(const b of board.filter(x=>x.delayMin>=30)){
          const bk=await p.query(`SELECT ref,email,user_id FROM bookings WHERE status='confirmed'
            AND legs @> $1::jsonb`,[JSON.stringify([{flightNo:b.flightNo,date}])]).catch(()=>({rows:[]}));
          for(const row of bk.rows){
            const title='Delay alert (simulated) '+b.flightNo;
            const dup=await p.query(`SELECT 1 FROM notifications WHERE booking_ref=$1 AND title=$2
              AND created_at::date=CURRENT_DATE`,[row.ref,title]);
            if(!dup.rows[0])await A.notify(p,{userId:row.user_id,email:row.email,bookingRef:row.ref,
              type:'delay',title,body:'Flight '+b.flightNo+' is delayed by about '+b.delayMin+' min (simulated). New boarding '+b.boardingTime+', gate '+b.gate+'.'});
          }
        }
        payload={ok:true,date,flights:board,simulated:true,demo:true};break;}
      case 'baggage':{
        const tag=str(input.tag,30).toUpperCase();
        const r=await p.query('SELECT * FROM baggage WHERE tag=$1',[tag]);
        if(!r.rows[0])throw A.err('Baggage tag not found',404);
        const booking=await A.getBookingFull(p,r.rows[0].booking_ref);
        payload={ok:true,baggage:{...A.baggageTimeline(tag,booking,null,r.rows[0].status),
          passenger:r.rows[0].passenger_name}};break;}
      case 'baggage_advance':{
        // Demo control: move the bag one step forward and persist it.
        const tag=str(input.tag,30).toUpperCase();
        const r=await p.query('SELECT * FROM baggage WHERE tag=$1',[tag]);
        if(!r.rows[0])throw A.err('Baggage tag not found',404);
        const booking=await A.getBookingFull(p,r.rows[0].booking_ref);
        const cur=A.baggageTimeline(tag,booking,null,r.rows[0].status);
        if(!cur.canAdvance){
          payload={ok:true,advanced:false,baggage:{...cur,passenger:r.rows[0].passenger_name},
            note:'Already at final step (on belt).'};break;}
        const next=A.BAG_STEPS[cur.statusIndex+1];
        await p.query('UPDATE baggage SET status=$1,status_updated_at=now() WHERE tag=$2',[next,tag]);
        await A.notify(p,{email:booking&&booking.email,bookingRef:r.rows[0].booking_ref,type:'baggage',
          title:'Baggage '+tag+' '+next+' (demo)',
          body:'Demo baggage status advanced to '+next+'. Simulated — no real bag is tracked.'});
        payload={ok:true,advanced:true,
          baggage:{...A.baggageTimeline(tag,booking,null,next),passenger:r.rows[0].passenger_name}};break;}
      case 'register':{
        const email=str(input.email,120).toLowerCase(),name=str(input.name,80),password=String(input.password||'');
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw A.err('Valid email required',400);
        if(!name)throw A.err('Name required',400);
        if(password.length<8)throw A.err('Password must be at least 8 characters',400);
        const {salt,hash}=A.hashPassword(password);
        let ins;
        try{ins=await p.query('INSERT INTO users(email,name,pass_hash,salt) VALUES($1,$2,$3,$4) RETURNING *',[email,name,hash,salt]);}
        catch(e){if(e.code==='23505')throw A.err('Email already registered',409);throw e;}
        const token=A.newSessionToken();
        await p.query("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES($1,$2,now()+interval '30 days')",[A.hashToken(token),ins.rows[0].id]);
        payload={ok:true,user:A.publicUser(ins.rows[0]),token};break;}
      case 'login':{
        const email=str(input.email,120).toLowerCase();
        const r=await p.query('SELECT * FROM users WHERE email=$1',[email]);
        const u=r.rows[0];
        if(!u||!A.verifyPassword(String(input.password||''),u.salt,u.pass_hash))throw A.err('Invalid email or password',401);
        const token=A.newSessionToken();
        await p.query("INSERT INTO sessions(token_hash,user_id,expires_at) VALUES($1,$2,now()+interval '30 days')",[A.hashToken(token),u.id]);
        payload={ok:true,user:A.publicUser(u),token};break;}
      case 'logout':{
        const token=req.headers['x-session-token']||'';
        if(token)await p.query('DELETE FROM sessions WHERE token_hash=$1',[A.hashToken(token)]);
        payload={ok:true};break;}
      case 'me':{
        if(!user)throw A.err('Not logged in',401);
        payload={ok:true,user:A.publicUser(user)};break;}
      case 'reviews':{
        const route=str(input.route,20);
        const r=route?await p.query('SELECT * FROM reviews WHERE route=$1 ORDER BY created_at DESC LIMIT 100',[route])
                     :await p.query('SELECT * FROM reviews ORDER BY created_at DESC LIMIT 100');
        const avg=r.rows.length?Math.round(r.rows.reduce((s,x)=>s+x.rating,0)/r.rows.length*10)/10:null;
        payload={ok:true,reviews:r.rows.map(x=>({id:x.id,route:x.route,rating:x.rating,name:x.name,comment:x.comment,createdAt:x.created_at})),average:avg,count:r.rows.length};break;}
      case 'add_review':{
        const route=str(input.route,20),rating=Number(input.rating);
        if(!/^[A-Z]{3}-[A-Z]{3}$/.test(route))throw A.err('route like SIN-LHR required',400);
        if(!(rating>=1&&rating<=5))throw A.err('rating 1-5 required',400);
        const ins=await p.query('INSERT INTO reviews(route,rating,name,comment) VALUES($1,$2,$3,$4) RETURNING *',
          [route,Math.round(rating),str(input.name,60)||'Anonymous',str(input.comment,500)]);
        payload={ok:true,review:{id:ins.rows[0].id,route,rating:ins.rows[0].rating}};break;}
      case 'notifications':{
        let r;
        if(user)r=await p.query('SELECT * FROM notifications WHERE user_id=$1 OR email=$2 ORDER BY created_at DESC LIMIT 100',[user.id,user.email]);
        else if(input.email)r=await p.query('SELECT * FROM notifications WHERE email=$1 ORDER BY created_at DESC LIMIT 100',[str(input.email,120)]);
        else throw A.err('Login or email required',401);
        payload={ok:true,notifications:r.rows.map(x=>({id:x.id,type:x.type,title:x.title,body:x.body,
          bookingRef:x.booking_ref,isRead:x.is_read,createdAt:x.created_at}))};break;}
      case 'notifications_read':{
        if(user)await p.query('UPDATE notifications SET is_read=TRUE WHERE user_id=$1 OR email=$2',[user.id,user.email]);
        payload={ok:true};break;}
      /* ---------- Extras: bids, gift cards, price alerts, chat ---------- */
      case 'upgrade_bid_create':{
        const booking=await A.getBookingFull(p,input.ref);
        if(!booking||!A.bookingMatchesName(booking,input.lastName))throw A.err('Booking not found',404);
        if(booking.status!=='confirmed')throw A.err('Booking must be confirmed to place an upgrade bid',409);
        if(booking.class==='business')throw A.err('Booking is already business class',409);
        const amount=Math.round(Number(input.amount));
        if(!(amount>=20&&amount<=5000))throw A.err('Bid amount S$20–5000 required',400);
        const ins=await p.query('INSERT INTO upgrade_bids(booking_ref,email,amount_sgd) VALUES($1,$2,$3) RETURNING *',
          [booking.ref,booking.email,amount]);
        await A.notify(p,{email:booking.email,bookingRef:booking.ref,type:'upgrade_bid',
          title:'Upgrade bid placed (demo) '+booking.ref,body:'Your business-class upgrade bid of S$'+amount+' is pending review (demo).'});
        payload={ok:true,bid:{id:ins.rows[0].id,bookingRef:booking.ref,amountSGD:amount,status:'pending'},demo:true};break;}
      case 'upgrade_bids':{
        const booking=await A.getBookingFull(p,input.ref);
        if(!booking||!A.bookingMatchesName(booking,input.lastName))throw A.err('Booking not found',404);
        const r=await p.query('SELECT * FROM upgrade_bids WHERE booking_ref=$1 ORDER BY created_at DESC',[booking.ref]);
        payload={ok:true,bids:r.rows.map(x=>({id:x.id,bookingRef:x.booking_ref,amountSGD:Number(x.amount_sgd),status:x.status,createdAt:x.created_at}))};break;}
      case 'gift_card_buy':{
        const amount=Math.round(Number(input.amount));
        if(!(amount>=10&&amount<=1000))throw A.err('Gift card amount S$10–1000 required',400);
        const buyer=str(input.buyerEmail,120).toLowerCase(),recipient=str(input.recipientEmail,120).toLowerCase();
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(buyer))throw A.err('Valid buyer email required',400);
        let code=A.giftCardCode();
        for(let i=0;i<5;i++){const c=await p.query('SELECT 1 FROM gift_cards WHERE code=$1',[code]);if(!c.rows[0])break;code=A.giftCardCode();}
        await p.query('INSERT INTO gift_cards(code,amount_sgd,balance_sgd,buyer_email,recipient_email,message) VALUES($1,$2,$2,$3,$4,$5)',
          [code,amount,buyer,recipient||null,str(input.message,300)||null]);
        await A.notify(p,{email:recipient||buyer,type:'gift_card',title:'Gift card (demo) S$'+amount,
          body:'Demo gift card code '+code+' with S$'+amount+' balance. No real money.'});
        payload={ok:true,giftCard:{code,amountSGD:amount,balanceSGD:amount,status:'active'},demo:true,
          note:'Demo gift card — no real payment taken.'};break;}
      case 'gift_card_balance':{
        const r=await p.query('SELECT code,amount_sgd,balance_sgd,status,created_at FROM gift_cards WHERE code=$1',
          [str(input.code,40).toUpperCase()]);
        if(!r.rows[0])throw A.err('Gift card not found',404);
        const g=r.rows[0];
        payload={ok:true,giftCard:{code:g.code,amountSGD:Number(g.amount_sgd),balanceSGD:Number(g.balance_sgd),status:g.status,createdAt:g.created_at}};break;}
      case 'price_alert_create':{
        const email=(user?user.email:str(input.email,120)).toLowerCase();
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw A.err('Valid email required',400);
        if(!A.AIRPORTS[input.origin]||!A.AIRPORTS[input.dest])throw A.err('Valid origin/dest required',400);
        const target=Math.round(Number(input.targetSGD||input.target));
        if(!(target>0))throw A.err('Target price required',400);
        const ins=await p.query(`INSERT INTO price_alerts(user_id,email,origin,dest,target_sgd,class)
          VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
          [user?user.id:null,email,input.origin,input.dest,target,input.class==='business'?'business':'economy']);
        payload={ok:true,alert:alertOut(ins.rows[0]),demo:true};break;}
      case 'price_alerts':{
        const email=(user?user.email:str(input.email,120)).toLowerCase();
        if(!email)throw A.err('Login or email required',401);
        const r=await p.query('SELECT * FROM price_alerts WHERE email=$1 AND active=TRUE ORDER BY created_at DESC',[email]);
        payload={ok:true,alerts:r.rows.map(alertOut)};break;}
      case 'price_alert_delete':{
        const email=(user?user.email:str(input.email,120)).toLowerCase();
        await p.query('UPDATE price_alerts SET active=FALSE WHERE id=$1 AND email=$2',[Number(input.id),email]);
        payload={ok:true};break;}
      case 'price_alert_check':{
        const email=(user?user.email:str(input.email,120)).toLowerCase();
        if(!email)throw A.err('Login or email required',401);
        const r=await p.query('SELECT * FROM price_alerts WHERE email=$1 AND active=TRUE',[email]);
        const flights=await A.allFlights(p);const results=[];
        for(const a of r.rows){
          const route=flights.filter(f=>f.origin===a.origin&&f.dest===a.dest);let best=null;
          for(let d=1;d<=60;d++){const date=new Date(Date.now()+d*86400000).toISOString().slice(0,10);
            for(const f of route){const price=A.priceFor(f,date,a.class);
              if(!best||price<best.priceSGD)best={date,flightNo:f.flight_no,priceSGD:price};}}
          if(best)await p.query('UPDATE price_alerts SET last_checked_price=$1 WHERE id=$2',[best.priceSGD,a.id]);
          const hit=best&&best.priceSGD<=Number(a.target_sgd);
          if(hit)await A.notify(p,{userId:a.user_id,email,type:'price_alert',
            title:'Price alert hit (demo) '+a.origin+'→'+a.dest,
            body:'Cheapest demo fare S$'+best.priceSGD+' on '+best.date+' ('+best.flightNo+') is at/below your S$'+Number(a.target_sgd)+' target.'});
          results.push({...alertOut(a),cheapest:best,hit:!!hit});
        }
        payload={ok:true,results,demo:true};break;}
      case 'chat_start':{
        const name=str(input.name,80),email=str(input.email,120).toLowerCase(),body=str(input.body||input.message,1000);
        if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||!body)throw A.err('Name, valid email and message required',400);
        const threadId='CHAT-'+A.bookingRef()+A.bookingRef();
        await p.query('INSERT INTO support_messages(thread_id,sender,name,email,body) VALUES($1,$2,$3,$4,$5)',
          [threadId,'customer',name,email,body]);
        await p.query('INSERT INTO support_messages(thread_id,sender,name,body) VALUES($1,$2,$3,$4)',
          [threadId,'bot','Changi Air Bot (demo)','Thanks for contacting Changi Air demo support. A demo agent will reply here. For booking help, share your booking reference.']);
        payload={ok:true,threadId,messages:await chatMessages(p,threadId),demo:true};break;}
      case 'chat_message':{
        const threadId=str(input.threadId,40),body=str(input.body||input.message,1000);
        if(!threadId||!body)throw A.err('threadId and message required',400);
        const first=await p.query('SELECT name,email FROM support_messages WHERE thread_id=$1 ORDER BY id LIMIT 1',[threadId]);
        if(!first.rows[0])throw A.err('Chat thread not found',404);
        await p.query('INSERT INTO support_messages(thread_id,sender,name,email,body) VALUES($1,$2,$3,$4,$5)',
          [threadId,'customer',first.rows[0].name,first.rows[0].email,body]);
        payload={ok:true,threadId,messages:await chatMessages(p,threadId)};break;}
      case 'chat_messages':{
        const threadId=str(input.threadId,40);
        const messages=await chatMessages(p,threadId);
        if(!messages.length)throw A.err('Chat thread not found',404);
        payload={ok:true,threadId,messages};break;}
      case 'admin_bids':{
        requireAdmin(req);
        const r=await p.query('SELECT * FROM upgrade_bids ORDER BY created_at DESC LIMIT 200');
        payload={ok:true,bids:r.rows.map(x=>({id:x.id,bookingRef:x.booking_ref,email:x.email,amountSGD:Number(x.amount_sgd),status:x.status,createdAt:x.created_at}))};break;}
      case 'admin_bid_decide':{
        requireAdmin(req);
        const decision=str(input.decision,10);
        if(!['accepted','rejected'].includes(decision))throw A.err('decision accepted|rejected required',400);
        const r=await p.query('SELECT * FROM upgrade_bids WHERE id=$1',[Number(input.id)]);
        if(!r.rows[0])throw A.err('Bid not found',404);
        if(r.rows[0].status!=='pending')throw A.err('Bid already decided',409);
        await p.query('UPDATE upgrade_bids SET status=$1,decided_at=now() WHERE id=$2',[decision,r.rows[0].id]);
        if(decision==='accepted'){
          await p.query(`UPDATE bookings SET class='business',extras_sgd=extras_sgd+$1,total_sgd=total_sgd+$1 WHERE ref=$2`,
            [Number(r.rows[0].amount_sgd),r.rows[0].booking_ref]);}
        await A.notify(p,{email:r.rows[0].email,bookingRef:r.rows[0].booking_ref,type:'upgrade_bid_'+decision,
          title:'Upgrade bid '+decision+' (demo) '+r.rows[0].booking_ref,
          body:decision==='accepted'?'Your S$'+Number(r.rows[0].amount_sgd)+' upgrade bid was accepted — booking upgraded to business (demo).'
            :'Your upgrade bid was not accepted this time (demo). No charge.'});
        payload={ok:true,bid:{id:r.rows[0].id,bookingRef:r.rows[0].booking_ref,status:decision},
          booking:await A.getBookingFull(p,r.rows[0].booking_ref)};break;}
      case 'admin_chats':{
        requireAdmin(req);
        const r=await p.query(`SELECT thread_id,MAX(created_at) AS last_at,COUNT(*)::int AS n,
          (SELECT name FROM support_messages s2 WHERE s2.thread_id=s.thread_id ORDER BY id LIMIT 1) AS name,
          (SELECT email FROM support_messages s2 WHERE s2.thread_id=s.thread_id ORDER BY id LIMIT 1) AS email,
          (SELECT body FROM support_messages s2 WHERE s2.thread_id=s.thread_id ORDER BY id DESC LIMIT 1) AS last_body
          FROM support_messages s GROUP BY thread_id ORDER BY last_at DESC LIMIT 100`);
        payload={ok:true,threads:r.rows.map(x=>({threadId:x.thread_id,name:x.name,email:x.email,messages:x.n,lastBody:x.last_body,lastAt:x.last_at}))};break;}
      case 'admin_chat_reply':{
        requireAdmin(req);
        const threadId=str(input.threadId,40),body=str(input.body||input.message,1000);
        if(!threadId||!body)throw A.err('threadId and message required',400);
        const first=await p.query('SELECT email FROM support_messages WHERE thread_id=$1 ORDER BY id LIMIT 1',[threadId]);
        if(!first.rows[0])throw A.err('Chat thread not found',404);
        await p.query('INSERT INTO support_messages(thread_id,sender,name,body) VALUES($1,$2,$3,$4)',
          [threadId,'agent','Changi Air Support (demo)',body]);
        await A.notify(p,{email:first.rows[0].email,type:'support_reply',title:'Support reply (demo)',
          body:'Changi Air demo support replied to your chat.'});
        payload={ok:true,threadId,messages:await chatMessages(p,threadId)};break;}

      case 'duty_free_order':{
        const email=str(input.email,120).toLowerCase(),name=str(input.name,80);
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw A.err('Valid email required',400);
        const wanted=Array.isArray(input.items)?input.items:[];
        if(!wanted.length||wanted.length>20)throw A.err('1-20 duty-free items required',400);
        const items=wanted.map(w=>{const item=A.DUTY_FREE.find(x=>x.id===w.id);
          if(!item)throw A.err('Unknown duty-free item '+(w&&w.id),400);
          const qty=Math.max(1,Math.min(10,Number(w.qty)||1));
          return {id:item.id,name:item.name,category:item.category,priceSGD:item.priceSGD,qty,lineTotalSGD:item.priceSGD*qty};});
        const total=items.reduce((sum,x)=>sum+x.lineTotalSGD,0);
        let ref='DF-'+A.bookingRef();
        for(let i=0;i<5;i++){const c=await p.query('SELECT 1 FROM duty_free_orders WHERE ref=$1',[ref]);if(!c.rows[0])break;ref='DF-'+A.bookingRef();}
        await p.query('INSERT INTO duty_free_orders(ref,email,name,items,total_sgd) VALUES($1,$2,$3,$4,$5)',
          [ref,email,name||null,JSON.stringify(items),total]);
        await A.notify(p,{userId:user?user.id:null,email,type:'duty_free_order',
          title:'Duty-free order (demo) '+ref,body:'Demo duty-free order '+ref+' total S$'+total+'. Collect on board/at gate in this demo — no real goods or payment.'});
        payload={ok:true,order:{ref,email,name,items,totalSGD:total,status:'confirmed'},demo:true,
          note:'Demo duty-free order — no real payment, goods or customs declaration.'};break;}
      case 'duty_free_orders':{
        const email=(user?user.email:str(input.email,120)).toLowerCase();
        if(!email)throw A.err('Login or email required',401);
        const r=await p.query('SELECT * FROM duty_free_orders WHERE email=$1 ORDER BY created_at DESC LIMIT 50',[email]);
        payload={ok:true,orders:r.rows.map(x=>({ref:x.ref,email:x.email,name:x.name,items:x.items,
          totalSGD:Number(x.total_sgd),status:x.status,createdAt:x.created_at}))};break;}
      case 'lounge_book':{
        const lounge=A.LOUNGES.find(x=>x.id===input.loungeId);
        if(!lounge)throw A.err('Unknown lounge',400);
        const email=str(input.email,120).toLowerCase(),name=str(input.name,80);
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw A.err('Valid email required',400);
        if(!A.validDate(input.date))throw A.err('Valid visit date required',400);
        const guests=Math.max(1,Math.min(10,Number(input.guests)||1));
        const total=lounge.priceSGD*guests;
        let ref='LG-'+A.bookingRef();
        for(let i=0;i<5;i++){const c=await p.query('SELECT 1 FROM lounge_bookings WHERE ref=$1',[ref]);if(!c.rows[0])break;ref='LG-'+A.bookingRef();}
        await p.query(`INSERT INTO lounge_bookings(ref,lounge_id,email,name,visit_date,visit_time,guests,total_sgd)
          VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
          [ref,lounge.id,email,name||null,input.date,str(input.time,5)||'10:00',guests,total]);
        await A.notify(p,{userId:user?user.id:null,email,type:'lounge_booking',
          title:'Lounge booking (demo) '+ref,body:lounge.name+' on '+input.date+' for '+guests+' guest(s), S$'+total+' (demo). No real payment.'});
        payload={ok:true,booking:{ref,lounge,email,name,date:input.date,time:str(input.time,5)||'10:00',guests,totalSGD:total,status:'confirmed'},
          demo:true,note:'Demo lounge booking — no real payment or access.'};break;}
      case 'lounge_bookings':{
        const email=(user?user.email:str(input.email,120)).toLowerCase();
        if(!email)throw A.err('Login or email required',401);
        const r=await p.query('SELECT * FROM lounge_bookings WHERE email=$1 ORDER BY created_at DESC LIMIT 50',[email]);
        payload={ok:true,bookings:r.rows.map(x=>({ref:x.ref,loungeId:x.lounge_id,
          lounge:A.LOUNGES.find(l=>l.id===x.lounge_id)||null,email:x.email,name:x.name,
          date:x.visit_date,time:x.visit_time,guests:x.guests,totalSGD:Number(x.total_sgd),
          status:x.status,createdAt:x.created_at}))};break;}
      case 'admin_crew':{
        requireAdmin(req);
        payload={ok:true,...A.crewRoster(input.date,await A.allFlights(p))};break;}
      case 'admin_maintenance':{
        requireAdmin(req);
        payload={ok:true,...A.maintenanceList(await A.allFlights(p))};break;}
      case 'admin_revenue':{
        requireAdmin(req);
        const r=await p.query('SELECT ref FROM bookings ORDER BY created_at DESC LIMIT 200');
        const bookings=[];for(const row of r.rows)bookings.push(await A.getBookingFull(p,row.ref));
        payload={ok:true,revenue:A.revenueManagement(await A.allFlights(p),bookings)};break;}
      /* ---------- Admin ---------- */
      case 'admin_flights':{
        requireAdmin(req);payload={ok:true,flights:await A.allFlights(p)};break;}
      case 'admin_flight_save':{
        requireAdmin(req);const f=input.flight||input;
        const flightNo=str(f.flight_no||f.flightNo,10).toUpperCase();
        if(!flightNo||!A.AIRPORTS[f.origin]||!A.AIRPORTS[f.dest])throw A.err('flightNo, valid origin/dest required',400);
        await p.query(`INSERT INTO flights(flight_no,origin,dest,dep_time,arr_time,duration_min,aircraft,base_econ,base_biz,terminal,gate,distance_km,active)
          VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,TRUE)
          ON CONFLICT(flight_no) DO UPDATE SET origin=$2,dest=$3,dep_time=$4,arr_time=$5,duration_min=$6,
          aircraft=$7,base_econ=$8,base_biz=$9,terminal=$10,gate=$11,distance_km=$12,active=TRUE`,
          [flightNo,f.origin,f.dest,str(f.dep_time||f.depTime,5)||'08:00',str(f.arr_time||f.arrTime,5)||'12:00',
           Number(f.duration_min||f.durationMin)||180,str(f.aircraft,40)||'Airbus A350-900',
           Number(f.base_econ||f.baseEcon)||200,Number(f.base_biz||f.baseBiz)||600,
           str(f.terminal,10)||'T3',str(f.gate,10)||'A1',Number(f.distance_km||f.distanceKm)||1000]);
        payload={ok:true,flights:await A.allFlights(p)};break;}
      case 'admin_flight_delete':{
        requireAdmin(req);
        await p.query('UPDATE flights SET active=FALSE WHERE flight_no=$1',[str(input.flightNo,10)]);
        payload={ok:true,flights:await A.allFlights(p)};break;}
      case 'admin_bookings':{
        requireAdmin(req);
        const r=await p.query('SELECT ref FROM bookings ORDER BY created_at DESC LIMIT 200');
        const bookings=[];for(const row of r.rows)bookings.push(await A.getBookingFull(p,row.ref));
        const eq=await p.query(`SELECT id,booking_ref,to_email,subject,status,detail,provider_id,created_at,sent_at
          FROM email_queue ORDER BY created_at DESC LIMIT 50`).catch(()=>({rows:[]}));
        payload={ok:true,bookings,integrations:A.integrationsStatus(),
          emailQueue:eq.rows.map(x=>({id:x.id,bookingRef:x.booking_ref,toEmail:x.to_email,subject:x.subject,
            status:x.status,detail:x.detail,providerId:x.provider_id,createdAt:x.created_at,sentAt:x.sent_at}))};break;}
      case 'admin_booking_status':{
        requireAdmin(req);
        const st=str(input.status,20);
        if(!['confirmed','cancelled','completed','pending_payment'].includes(st))throw A.err('Invalid status',400);
        await p.query('UPDATE bookings SET status=$1 WHERE ref=$2',[st,str(input.ref,10).toUpperCase()]);
        payload={ok:true,booking:await A.getBookingFull(p,input.ref)};break;}
      case 'admin_flight_status':{
        requireAdmin(req);
        const o=A.flightStatusOverride(input);
        const upd=await p.query(`UPDATE flights SET status_override=$1,gate=COALESCE($2,gate),delay_min=$3 WHERE flight_no=$4 RETURNING flight_no`,
          [o.statusOverride,o.gate,o.delayMin,o.flightNo]);
        if(!upd.rows.length)throw A.err('Flight not found: '+o.flightNo,404);
        const flights=await A.allFlights(p);
        payload={ok:true,updated:flights.find(f=>f.flight_no===o.flightNo)||null,flights};break;}
      case 'admin_export_csv':{
        requireAdmin(req);
        const r=await p.query(`SELECT ref,created_at,status,class,trip_type,legs,fare_sgd,taxes_sgd,
          extras_sgd,total_sgd,promo,miles_earned,checked_in FROM bookings
          ORDER BY created_at DESC LIMIT 500`);
        payload={ok:true,demo:true,filename:'changi-air-bookings.csv',rows:r.rows.length,
          csv:A.bookingsCsv(r.rows),note:'Admin export. Contact/passenger details are excluded.'};break;}
      case 'admin_analytics':{
        requireAdmin(req);payload={ok:true,analytics:await A.analytics(p)};break;}
      case 'retry_email_queue':{
        requireAdmin(req);
        payload={ok:true,...await A.retryEmailQueue(p,{limit:input.limit})};break;}
      case 'api_log':{
        requireAdmin(req);
        const r=await p.query('SELECT * FROM api_logs ORDER BY id DESC LIMIT 200');
        payload={ok:true,logs:r.rows.map(x=>({id:x.id,ts:x.ts,action:x.action,method:x.method,status:x.status,
          durationMs:x.duration_ms,req:x.req,res:x.res}))};break;}
      case 'api_log_clear':{
        requireAdmin(req);await p.query('DELETE FROM api_logs');payload={ok:true};break;}
      default:throw A.err('Unknown action: '+action,400);
    }
  }catch(e){
    status=e.status||500;payload={ok:false,error:e.message||'Server error',demo:true};
  }
  return finish();
  function finish(){
    const durationMs=Date.now()-started;
    if(action!=='api_log')A.logApi({action,method:req.method,status,durationMs,req:body,res:payload});
    send(res,status,payload);
  }
}
module.exports=handle;
module.exports.default=handle;
module.exports.queueOrSendEmail=queueOrSendEmail; // shared with api/stripe-webhook.js
