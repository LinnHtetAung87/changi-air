'use strict';
/* Stripe webhook: POST /api/stripe-webhook
   Point a Stripe webhook endpoint (test mode: dashboard.stripe.com/test/
   webhooks) at this URL subscribed to checkout.session.completed, and set
   its signing secret as STRIPE_WEBHOOK_SECRET. The raw body is verified
   (HMAC-SHA256, timing-safe, 5-minute timestamp tolerance) before any JSON
   is trusted; the secret is never returned or logged. When the secret is
   unset this returns 503 {configured:false} and nothing is confirmed.
   A paid session confirms its pending_payment booking exactly once
   (conditional UPDATE): repeats/concurrent deliveries and the browser
   stripe_return path cannot double-award miles or double-send email.
   Non-matching events are acked 200 so Stripe does not retry them for days. */
const A = require('./_airline');
const airlineApi = require('./airline'); // queueOrSendEmail (confirmation email)

function send(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(obj));
}

function createHandler(deps) {
  deps = deps || {};
  return async (req, res) => {
    try {
      if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return send(res, 405, { ok: false, error: 'Method not allowed' });
      }
      const raw = await A.readRawBody(req);
      const verified = A.verifyStripeWebhook(raw,
        req.headers && req.headers['stripe-signature'],
        { env: deps.env, toleranceSec: deps.toleranceSec, nowSec: deps.nowSec });
      if (!verified.configured)
        return send(res, 503, { ok: false, configured: false, error: verified.note });
      const event = verified.event;
      if (!event || event.type !== 'checkout.session.completed')
        return send(res, 200, { ok: true, received: true, ignored: true, type: (event && event.type) || null });
      const session = (event.data && event.data.object) || {};
      if (session.payment_status !== 'paid')
        return send(res, 200, { ok: true, received: true, confirmed: false, reason: 'payment_status is not paid' });

      let p = deps.db || null;
      if (!p) {
        if (!A.dbConfigured())
          return send(res, 503, { ok: false, configured: false, error: 'Database not configured (DATABASE_URL unset)' });
        p = await A.ensureDb();
      }

      const ref = String((session.metadata && session.metadata.booking_ref)
        || session.client_reference_id || '').toUpperCase();
      let row = null;
      if (ref) row = (await p.query('SELECT * FROM bookings WHERE ref=$1', [ref])).rows[0] || null;
      if (!row && session.id)
        row = (await p.query('SELECT * FROM bookings WHERE stripe_session_id=$1', [session.id])).rows[0] || null;
      if (!row)
        return send(res, 200, { ok: true, received: true, confirmed: false, reason: 'booking not found' });
      if (row.status === 'confirmed' && row.payment_status === 'paid')
        return send(res, 200, { ok: true, received: true, confirmed: true, alreadyConfirmed: true, bookingRef: row.ref });
      if (row.status !== 'pending_payment')
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingRef: row.ref, reason: 'booking is ' + row.status });
      if (row.stripe_session_id && session.id && row.stripe_session_id !== session.id)
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingRef: row.ref, reason: 'Stripe session does not match this booking' });
      if (session.currency && session.currency !== 'sgd')
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingRef: row.ref, reason: 'Stripe currency does not match booking currency' });
      if (session.amount_total != null && session.amount_total !== Math.round(Number(row.total_sgd) * 100))
        return send(res, 200, { ok: true, received: true, confirmed: false, bookingRef: row.ref, reason: 'Stripe amount does not match booking total' });

      // Only the first delivery (or browser return) wins this transition.
      const upd = (await p.query(
        `UPDATE bookings SET status='confirmed',payment_status='paid',
           stripe_session_id=$1,miles_awarded=TRUE WHERE ref=$2 AND status='pending_payment' RETURNING *`,
        [session.id || row.stripe_session_id, row.ref])).rows[0];
      if (!upd)
        return send(res, 200, { ok: true, received: true, confirmed: true, alreadyConfirmed: true, bookingRef: row.ref });

      if (row.user_id && !row.miles_awarded && row.miles_earned > 0)
        await p.query('UPDATE users SET miles=miles+$1 WHERE id=$2', [row.miles_earned, row.user_id]);
      const testMode = session.livemode === false;
      await A.notify(p, {
        userId: row.user_id, email: row.email, bookingRef: row.ref, type: 'booking_confirmed',
        title: 'Booking confirmed (demo) ' + row.ref,
        body: 'Your Changi Air demo booking ' + row.ref + ' is confirmed. Total S$' + Number(row.total_sgd) + '. '
          + (testMode ? 'Stripe TEST payment completed — no real money was taken.' : 'Stripe payment completed.'),
      });
      const booking = await A.getBookingFull(p, row.ref);
      const email = await airlineApi.queueOrSendEmail(p, {
        booking, env: deps.env,
        paymentNote: testMode ? 'Stripe TEST payment completed — no real money was taken.' : 'Stripe payment completed.',
      });
      if (!deps.db) A.logApi({
        action: 'stripe_webhook', method: 'POST', status: 200, durationMs: 0,
        req: { type: event.type, bookingRef: row.ref }, res: { confirmed: true, bookingRef: row.ref },
      });
      return send(res, 200, {
        ok: true, received: true, confirmed: true, bookingRef: row.ref,
        email: { sent: !!email.sent, queued: !!email.queued },
      });
    } catch (e) {
      return send(res, e.status || 500, { ok: false, error: A.stripSecrets(e.message, deps.env) });
    }
  };
}

module.exports = createHandler();
module.exports.createHandler = createHandler; // test hook: inject db/env
/* Web-standard handler: Vercel routes named method exports with a Web
   Request, whose arrayBuffer() yields the exact signed bytes. (The legacy
   Node handler above remains for tests/local use; on Vercel its req.body
   is pre-parsed JSON, which cannot verify the Stripe signature.) */
async function webHandler(request) {
  const raw = request.method === 'POST'
    ? Buffer.from(await request.arrayBuffer()) : Buffer.alloc(0);
  const headers = {};
  request.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
  let status = 500;
  let payload = '{"ok":false,"error":"Internal error"}';
  const res = {
    statusCode: 200,
    setHeader() {},
    end(body) { status = this.statusCode; payload = body; },
  };
  await module.exports({ method: request.method, headers, body: raw }, res);
  return new Response(payload, {
    status, headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
module.exports.POST = webHandler;
module.exports.GET = webHandler;
module.exports.config = { api: { bodyParser: false } }; // raw body for signature verification
