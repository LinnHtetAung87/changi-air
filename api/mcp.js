'use strict';
/* Changi Air DEMO MCP endpoint (JSON-RPC). Demo data only; no secrets in responses. */
const A=require('./_airline');

const TOOLS=[
  {name:'search_flights',description:'Search Changi Air demo flights for legs [{origin,dest,date}] and class economy|business.',
   inputSchema:{type:'object',properties:{legs:{type:'array'},class:{type:'string'}},required:['legs']}},
  {name:'get_flight_status',description:'Simulated flight status board for a date (YYYY-MM-DD, default today).',
   inputSchema:{type:'object',properties:{date:{type:'string'}}}},
  {name:'get_booking',description:'Get a demo booking by ref + last name.',
   inputSchema:{type:'object',properties:{ref:{type:'string'},lastName:{type:'string'}},required:['ref','lastName']}},
  {name:'list_bookings',description:'List demo bookings (admin password required via x-admin-password header or adminPassword arg).',
   inputSchema:{type:'object',properties:{adminPassword:{type:'string'}}}},
  {name:'get_airport_guide',description:'Changi terminals/Jewel general-info demo guide.',
   inputSchema:{type:'object',properties:{}}},
  {name:'get_analytics',description:'Demo analytics: bookings, revenue, load factor (admin required).',
   inputSchema:{type:'object',properties:{adminPassword:{type:'string'}}}},
  {name:'check_in',description:'Check in a demo booking by ref + last name; returns boarding passes.',
   inputSchema:{type:'object',properties:{ref:{type:'string'},lastName:{type:'string'}},required:['ref','lastName']}},
  {name:'get_loyalty',description:'Loyalty account by email (admin required). No password data returned.',
   inputSchema:{type:'object',properties:{email:{type:'string'},adminPassword:{type:'string'}},required:['email']}},
  {name:'get_weather_destination',description:'Weather at a destination airport code (SIN,LHR,RGN,BKK,KUL,HKG,NRT,SYD,DXB) via Open-Meteo, demo fallback.',
   inputSchema:{type:'object',properties:{dest:{type:'string'}},required:['dest']}},
  {name:'get_visa_info',description:'DEMO visa checker by nationality + destination airport code. Not immigration advice.',
   inputSchema:{type:'object',properties:{nationality:{type:'string'},dest:{type:'string'}},required:['nationality','dest']}},
  {name:'get_entertainment',description:'Demo in-flight entertainment catalogue; optional type movie|tv|music|game and search q.',
   inputSchema:{type:'object',properties:{type:{type:'string'},q:{type:'string'}}}},
  {name:'get_trip_plan',description:'Rule-based demo AI trip planner: destination code, days 1-14, optional budgetSGD and interests (food,culture,nature,family,shopping,romantic).',
   inputSchema:{type:'object',properties:{dest:{type:'string'},days:{type:'number'},budgetSGD:{type:'number'},interests:{type:'array',items:{type:'string'}}},required:['dest']}},
  {name:'get_duty_free',description:'Demo duty-free catalogue; optional category beauty|food|spirits|electronics|fashion|kids and search q.',
   inputSchema:{type:'object',properties:{category:{type:'string'},q:{type:'string'}}}},
  {name:'get_live_flights_opensky',description:'REAL live flights near Singapore (bbox lat 0-5, lng 100-108) from OpenSky Network (OAuth2 client credentials when OPENSKY_CLIENT_ID/OPENSKY_CLIENT_SECRET are set, otherwise anonymous), cached 60s. Top 100 airborne with callsign, position, altitude, velocity, heading.',
   inputSchema:{type:'object',properties:{}}},
  {name:'get_live_aviationstack',description:'Real flights departing SIN (or by flightNo e.g. SQ322) via Aviationstack. Needs AVIATIONSTACK_API_KEY env (free key: 100 req/month); returns configured:false + signup hint when missing. Cached 6h.',
   inputSchema:{type:'object',properties:{flightNo:{type:'string'}}}},
  {name:'get_live_airlabs',description:'Real worldwide flights from 10 major hubs (SIN,LHR,DXB,NRT,SYD,LAX,JFK,FRA,HKG,BKK, merged/deduped, cap 500; or by flightNo e.g. SQ322) via AirLabs. Needs AIRLABS_API_KEY env (free key: 1,000 req/month); returns configured:false + signup hint when missing. Cached 1h.',
   inputSchema:{type:'object',properties:{flightNo:{type:'string'}}}},
  {name:'get_integrations',description:'Stripe TEST checkout + Resend email integration status as configured booleans only (stripeConfigured, stripeTestMode, resendConfigured, emailFromConfigured, emailConfigured). No keys or secrets are returned.',
   inputSchema:{type:'object',properties:{}}},
  {name:'get_packing_checklist',description:'DEMO packing checklist by destination code, days 1-30, purpose leisure|business|family. General guidance only.',
   inputSchema:{type:'object',properties:{dest:{type:'string'},days:{type:'number'},purpose:{type:'string'}},required:['dest']}},
  {name:'get_baggage_allowance',description:'DEMO baggage allowance by class economy|business, tier member|silver|gold, optional extraBags count.',
   inputSchema:{type:'object',properties:{class:{type:'string'},tier:{type:'string'},extraBags:{type:'number'}}}},
  {name:'get_route_guide',description:'DEMO route guide via SIN hub: distance, duration, flights/day, sample-date demo fare range, miles. Seed data only, no provider call.',inputSchema:{type:'object',properties:{origin:{type:'string'},dest:{type:'string'},date:{type:'string'}},required:['dest']}},
  {name:'get_miles_calculator',description:'DEMO miles calculator via SIN hub: miles earned (business x1.5, MILES2X doubles, roundTrip), S$ value, tier progress from currentMiles.',inputSchema:{type:'object',properties:{origin:{type:'string'},dest:{type:'string'},class:{type:'string'},roundTrip:{type:'boolean'},promo:{type:'string'},currentMiles:{type:'number'}},required:['dest']}},
  {name:'export_bookings_csv',description:'Export demo bookings as CSV (admin required). Contact/passenger details excluded.',inputSchema:{type:'object',properties:{adminPassword:{type:'string'}}}},
  {name:'get_fare_rules',description:'DEMO fare rules + refund table by class economy|business (matches in-app refund calculator).',
   inputSchema:{type:'object',properties:{class:{type:'string'}}}},
  {name:'get_seat_recommendation',description:'DEMO seat-zone recommendation by preference window|aisle|legroom|quiet|family, class and flightHours. No provider call.',
   inputSchema:{type:'object',properties:{preference:{type:'string'},class:{type:'string'},flightHours:{type:'number'}}}},
  {name:'get_connection_risk',description:'DEMO connection risk from layoverMins, sameTerminal, checkedBag, international. No provider call.',
   inputSchema:{type:'object',properties:{layoverMins:{type:'number'},sameTerminal:{type:'boolean'},checkedBag:{type:'boolean'},international:{type:'boolean'}}}},
  {name:'get_jet_lag_planner',description:'DEMO jet-lag planner: time-zone shift, direction, estimated adjustment days and tips between demo airports. Standard-time offsets, no provider call.',
   inputSchema:{type:'object',properties:{origin:{type:'string'},dest:{type:'string'},arrivalHour:{type:'number'}},required:['dest']}},
  {name:'get_travel_budget',description:'DEMO travel-budget estimate (SGD/day breakdown + total) by destination, days 1-30, style backpacker|comfort|luxury, travellers. Excludes flights, no provider call.',
   inputSchema:{type:'object',properties:{dest:{type:'string'},days:{type:'number'},style:{type:'string'},travellers:{type:'number'}},required:['dest']}},
  {name:'get_departure_timeline',description:'DEMO departure timeline via SIN hub: arrive-airport, bag-drop, boarding, gate-close, departure and local arrival times for a date + depTime HH:MM. No provider call.',
   inputSchema:{type:'object',properties:{origin:{type:'string'},dest:{type:'string'},date:{type:'string'},depTime:{type:'string'}},required:['dest']}},
  {name:'set_flight_status',description:'Set/clear a demo flight status override + gate/delay (admin required). statusOverride: On time|Boarding|Delayed|Departed|Arrived|Cancelled or empty to clear.',
   inputSchema:{type:'object',properties:{flightNo:{type:'string'},statusOverride:{type:'string'},gate:{type:'string'},delayMin:{type:'number'},adminPassword:{type:'string'}},required:['flightNo']}},
];
function rpcError(res,id,code,message){
  res.statusCode=200;res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify({jsonrpc:'2.0',id:id==null?null:id,error:{code,message}}));
}
function rpcOk(res,id,result){
  res.statusCode=200;res.setHeader('Content-Type','application/json');
  res.end(JSON.stringify({jsonrpc:'2.0',id:id==null?null:id,result}));
}
function textResult(obj){return{content:[{type:'text',text:JSON.stringify(A.redact(obj),null,2)}],structuredContent:A.redact(obj)};}
async function readBody(req){
  if(req.body&&typeof req.body==='object')return req.body;
  let data='';for await(const c of req)data+=c;
  return data?JSON.parse(data):{};
}
function adminOk(req,args){
  const fake={headers:{'x-admin-password':(req.headers&&req.headers['x-admin-password'])||(args&&args.adminPassword)||''}};
  return A.isAdmin(fake);
}

async function handle(req,res){
  let msg={};
  try{msg=await readBody(req);}catch(e){return rpcError(res,null,-32700,'Parse error');}
  const id=msg.id;
  if(msg.method==='tools/list')return rpcOk(res,id,{tools:TOOLS});
  if(msg.method==='initialize')return rpcOk(res,id,{protocolVersion:'2024-11-05',
    serverInfo:{name:'changi-air-demo',version:'1.7.0'},capabilities:{tools:{}}});
  if(msg.method==='ping')return rpcOk(res,id,{});
  if(msg.method!=='tools/call')return rpcError(res,id,-32601,'Method not found: '+msg.method);
  const name=msg.params&&msg.params.name;const args=(msg.params&&msg.params.arguments)||{};
  const tool=TOOLS.find(t=>t.name===name);
  if(!tool)return rpcError(res,id,-32602,'Unknown tool: '+name);
  for(const reqField of (tool.inputSchema.required||[])){
    if(args[reqField]==null||args[reqField]==='')return rpcError(res,id,-32602,'Missing required argument: '+reqField);
  }
  const needsAdmin=['list_bookings','get_analytics','get_loyalty','export_bookings_csv','set_flight_status'].includes(name);
  if(needsAdmin&&!adminOk(req,args))return rpcError(res,id,-32001,'Admin authentication required');
  if(name==='get_integrations')return rpcOk(res,id,textResult({integrations:A.integrationsStatus(),demo:true,
    note:'Booleans only — Stripe/Resend keys are never returned. Stripe is test mode when stripeTestMode is true; email sends only when emailConfigured is true, otherwise confirmation email is queued.'}));
  if(name==='get_airport_guide')return rpcOk(res,id,textResult({guide:A.GUIDE,demo:true}));
  if(name==='get_visa_info'){try{return rpcOk(res,id,textResult({visa:A.visaInfo(args.nationality,args.dest)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_packing_checklist'){try{return rpcOk(res,id,textResult({checklist:A.packingChecklist(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_baggage_allowance')return rpcOk(res,id,textResult({allowance:A.baggageAllowance(args)}));
  if(name==='get_route_guide'){try{return rpcOk(res,id,textResult({guide:A.routeGuide(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_miles_calculator'){try{return rpcOk(res,id,textResult({miles:A.milesCalculator(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_fare_rules')return rpcOk(res,id,textResult({rules:A.fareRules(args)}));
  if(name==='get_seat_recommendation')return rpcOk(res,id,textResult({recommendation:A.seatRecommendation(args)}));
  if(name==='get_connection_risk')return rpcOk(res,id,textResult({connection:A.connectionRisk(args)}));
  if(name==='get_jet_lag_planner'){try{return rpcOk(res,id,textResult({plan:A.jetLagPlanner(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_travel_budget'){try{return rpcOk(res,id,textResult({budget:A.travelBudget(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_departure_timeline'){try{return rpcOk(res,id,textResult({timeline:A.departureTimeline(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_entertainment')return rpcOk(res,id,textResult(A.entertainmentList(args.type,args.q)));
  if(name==='get_trip_plan'){try{return rpcOk(res,id,textResult({plan:A.tripPlan(args)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_duty_free')return rpcOk(res,id,textResult(A.dutyFreeList(args.category,args.q)));
  if(name==='get_weather_destination'){try{return rpcOk(res,id,textResult({weather:await A.weatherFor(args.dest)}));}
    catch(e){return rpcError(res,id,-32602,e.message);}}
  if(name==='get_live_flights_opensky'){try{return rpcOk(res,id,textResult(await A.fetchOpenSkyLive()));}
    catch(e){return rpcError(res,id,-32000,e.message||'OpenSky Network unavailable');}}
  if(name==='get_live_aviationstack'||name==='get_live_airlabs'){
    try{return rpcOk(res,id,textResult(name==='get_live_aviationstack'
      ?await A.fetchAviationstackLive({flightNo:args.flightNo})
      :await A.fetchAirLabsLive({flightNo:args.flightNo})));}
    catch(e){return rpcError(res,id,-32000,e.message||'Provider unavailable');}}
  if(!A.dbConfigured())return rpcError(res,id,-32002,'Database not configured (DATABASE_URL unset)');
  try{
    const p=await A.ensureDb();
    switch(name){
      case 'search_flights':{
        const results=await A.searchFlights(p,args.legs,args.class==='business'?'business':'economy');
        return rpcOk(res,id,textResult({results,demo:true}));}
      case 'get_flight_status':{
        const date=A.validDate(args.date)?args.date:new Date().toISOString().slice(0,10);
        const flights=await A.allFlights(p);
        return rpcOk(res,id,textResult({date,flights:flights.map(f=>A.simulatedStatus(f,date)),simulated:true}));}
      case 'get_booking':{
        const booking=await A.getBookingFull(p,args.ref);
        if(!booking||!A.bookingMatchesName(booking,args.lastName))return rpcError(res,id,-32602,'Booking not found for ref + last name');
        return rpcOk(res,id,textResult({booking}));}
      case 'list_bookings':{
        const r=await p.query('SELECT ref FROM bookings ORDER BY created_at DESC LIMIT 100');
        const bookings=[];for(const row of r.rows)bookings.push(await A.getBookingFull(p,row.ref));
        return rpcOk(res,id,textResult({bookings}));}
      case 'get_analytics':return rpcOk(res,id,textResult({analytics:await A.analytics(p)}));
      case 'export_bookings_csv':{
        const r=await p.query(`SELECT ref,created_at,status,class,trip_type,legs,fare_sgd,taxes_sgd,
          extras_sgd,total_sgd,promo,miles_earned,checked_in FROM bookings
          ORDER BY created_at DESC LIMIT 500`);
        return rpcOk(res,id,textResult({filename:'changi-air-bookings.csv',rows:r.rows.length,
          csv:A.bookingsCsv(r.rows),note:'Contact/passenger details excluded.'}));}
      case 'check_in':{
        const booking=await A.getBookingFull(p,args.ref);
        if(!booking||!A.bookingMatchesName(booking,args.lastName))return rpcError(res,id,-32602,'Booking not found for ref + last name');
        if(booking.status==='cancelled')return rpcError(res,id,-32602,'Booking is cancelled');
        if(booking.status==='pending_payment')return rpcError(res,id,-32602,'Booking is pending payment');
        await p.query('UPDATE bookings SET checked_in=TRUE WHERE ref=$1',[booking.ref]);
        const updated=await A.getBookingFull(p,booking.ref);
        return rpcOk(res,id,textResult({booking:updated,note:'Demo check-in; real window opens 48h before departure.'}));}
      case 'set_flight_status':{
        const o=A.flightStatusOverride(args);
        const upd=await p.query(`UPDATE flights SET status_override=$1,gate=COALESCE($2,gate),delay_min=$3 WHERE flight_no=$4 RETURNING flight_no`,
          [o.statusOverride,o.gate,o.delayMin,o.flightNo]);
        if(!upd.rows.length)return rpcError(res,id,-32602,'Flight not found: '+o.flightNo);
        const flights=await A.allFlights(p);
        return rpcOk(res,id,textResult({updated:flights.find(f=>f.flight_no===o.flightNo)||null,demo:true}));}
      case 'get_loyalty':{
        const r=await p.query('SELECT id,email,name,miles FROM users WHERE email=$1',[String(args.email).toLowerCase()]);
        if(!r.rows[0])return rpcError(res,id,-32602,'No loyalty account for that email');
        return rpcOk(res,id,textResult({user:A.publicUser(r.rows[0])}));}
      default:return rpcError(res,id,-32602,'Unknown tool: '+name);
    }
  }catch(e){return rpcError(res,id,-32000,e.message||'Server error');}
}
module.exports=handle;
module.exports.default=handle;
module.exports.TOOLS=TOOLS;
