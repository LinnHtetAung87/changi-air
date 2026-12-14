'use strict';
/* Changi Air DEMO API. Demo payment only — card data is never sent here or stored. */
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
      payload={ok:true,app:'Changi Air (DEMO)',demo:true,configured:A.dbConfigured(),
        adminConfigured:!!process.env.ADMIN_PASSWORD,
        note:'Demo airline — not affiliated with Changi Airport or Singapore Airlines. Demo payment, simulated statuses, demo rates.'};
      return finish();
    }
    if(action==='guide'){payload={ok:true,guide:A.GUIDE,airports:A.AIRPORTS,demo:true};return finish();}
    if(action==='rates'){payload={ok:true,base:'SGD',rates:A.RATES,demo:true,note:'Demo exchange rates'};return finish();}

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
        payload={ok:true,quote:A.computeQuote({...input,availableMiles:user?user.miles:0},byNo)};break;}
      case 'book':{
        const legs=input.legs||[];const passengers=input.passengers||[];
        if(!legs.length||legs.length>4)throw A.err('Select at least one flight leg',400);
        if(!passengers.length||passengers.length>9)throw A.err('1-9 passengers required',400);
        for(const ps of passengers){
          if(!str(ps.name,80))throw A.err('Passenger name required',400);
          if(ps.dob&&!A.validDate(ps.dob))throw A.err('Invalid passenger DOB',400);
          if(ps.meal&&!A.MEALS.includes(ps.meal))throw A.err('Invalid meal',400);
        }
        const email=str(input.email,120),contactName=str(input.contactName,80)||str(passengers[0].name,80);
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email))throw A.err('Valid contact email required',400);
        const flights=await A.allFlights(p);const byNo={};flights.forEach(f=>byNo[f.flight_no]=f);
        const quote=A.computeQuote({...input,passengerCount:passengers.length,availableMiles:user?user.miles:0},byNo);
        if(quote.milesUsed>0&&!user)throw A.err('Login required to redeem miles',401);
        // seat conflict check
        const taken=new Set((await A.bookedSeats(p)).map(s=>s.flightNo+'|'+s.date+'|'+s.seat));
        for(const ps of passengers)for(const s of (ps.seats||[])){
          if(taken.has(s.flightNo+'|'+s.date+'|'+s.seat))throw A.err('Seat '+s.seat+' on '+s.flightNo+' just taken',409);
          const sm=A.seatMap(s.flightNo,s.date,quote.class,[]);
          const found=sm.rows.flatMap(r=>r.seats).find(x=>x.seat===s.seat);
          if(found&&found.taken)throw A.err('Seat '+s.seat+' on '+s.flightNo+' is taken',409);
        }
        let ref=A.bookingRef();
        for(let i=0;i<5;i++){const c=await p.query('SELECT 1 FROM bookings WHERE ref=$1',[ref]);if(!c.rows[0])break;ref=A.bookingRef();}
        const ins=await p.query(`INSERT INTO bookings(ref,user_id,contact_name,email,phone,trip_type,class,legs,
          fare_sgd,taxes_sgd,extras_sgd,total_sgd,promo,miles_used,miles_earned,status)
          VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,'confirmed') RETURNING id`,
          [ref,user?user.id:null,contactName,email,str(input.phone,30),str(input.tripType,20)||'oneway',quote.class,
           JSON.stringify(quote.legs),quote.fare,quote.taxes,quote.seatFees+quote.extrasTotal,quote.totalSGD,
           quote.promo,quote.milesUsed,quote.milesEarned]);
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
        if(user){
          await p.query('UPDATE users SET miles=GREATEST(0,miles-$1)+$2 WHERE id=$3',[quote.milesUsed,quote.milesEarned,user.id]);
        }
        await A.notify(p,{userId:user?user.id:null,email,bookingRef:ref,type:'booking_confirmed',
          title:'Booking confirmed (demo) '+ref,body:'Your Changi Air demo booking '+ref+' is confirmed. Total S$'+quote.totalSGD+'. Demo payment — no real charge.'});
        const booking=await A.getBookingFull(p,ref);
        payload={ok:true,booking,quote,baggageTags:tags,demo:true};break;}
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
        const refund=A.refundCalc({...booking,fare_sgd:booking.fareSGD,taxes_sgd:booking.taxesSGD,
          extras_sgd:booking.extrasSGD,total_sgd:booking.totalSGD});
        await p.query("UPDATE bookings SET status='cancelled',refund_sgd=$1 WHERE ref=$2",[refund.refundSGD,booking.ref]);
        const owner=await p.query('SELECT user_id,miles_earned,miles_used FROM bookings WHERE ref=$1',[booking.ref]);
        if(owner.rows[0]&&owner.rows[0].user_id){
          await p.query('UPDATE users SET miles=GREATEST(0,miles-$1)+$2 WHERE id=$3',
            [owner.rows[0].miles_earned,owner.rows[0].miles_used,owner.rows[0].user_id]);
        }
        await A.notify(p,{email:booking.email,bookingRef:booking.ref,type:'booking_cancelled',
          title:'Booking cancelled (demo) '+booking.ref,body:'Demo refund S$'+refund.refundSGD+' ('+refund.reason+') No real money moves.'});
        payload={ok:true,booking:await A.getBookingFull(p,booking.ref),refund,demo:true};break;}
      case 'checkin':{
        const booking=await A.getBookingFull(p,input.ref);
        if(!booking||!A.bookingMatchesName(booking,input.lastName))throw A.err('Booking not found',404);
        if(booking.status==='cancelled')throw A.err('Booking is cancelled',409);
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
        payload={ok:true,baggage:{...A.baggageTimeline(tag,booking),passenger:r.rows[0].passenger_name}};break;}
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
        payload={ok:true,bookings};break;}
      case 'admin_booking_status':{
        requireAdmin(req);
        const st=str(input.status,20);
        if(!['confirmed','cancelled','completed'].includes(st))throw A.err('Invalid status',400);
        await p.query('UPDATE bookings SET status=$1 WHERE ref=$2',[st,str(input.ref,10).toUpperCase()]);
        payload={ok:true,booking:await A.getBookingFull(p,input.ref)};break;}
      case 'admin_flight_status':{
        requireAdmin(req);
        await p.query(`UPDATE flights SET status_override=$1,gate=COALESCE($2,gate),delay_min=$3 WHERE flight_no=$4`,
          [input.statusOverride||null,input.gate||null,input.delayMin==null?null:Number(input.delayMin),str(input.flightNo,10)]);
        payload={ok:true,flights:await A.allFlights(p)};break;}
      case 'admin_analytics':{
        requireAdmin(req);payload={ok:true,analytics:await A.analytics(p)};break;}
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
