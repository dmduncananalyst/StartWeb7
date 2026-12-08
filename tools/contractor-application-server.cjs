'use strict';

const { createServer } = require('node:http');
const { createHmac, randomBytes } = require('node:crypto');

const endpoint = '/api/contractor-application';
const hubSpotUrl = 'https://api.hsforms.com/submissions/v3/integration/secure/submit/247103073/4ca05a38-a366-4b9b-b12c-5ba1dc040332';
const turnstileUrl = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const action = 'contractor_application';
const consent = 'I agree that StartWeb7 may contact me regarding my application.';
const roles = new Map([
  ['sales', ['Cold Caller & Appointment Setter', 'contractor-cold-caller-appointment-setter.html']],
  ['marketing', ['Instagram & Meta Ads Specialist', 'contractor-instagram-meta-ads-specialist.html']]
]);
const fields = [
  ['firstName','First Name',80], ['lastName','Last Name',80], ['email','Email Address',254],
  ['telephone','Telephone Number',32], ['city','City',100], ['state','State',40],
  ['years','Years of Relevant Experience',5], ['availability','Availability',1000],
  ['experience','Describe Your Relevant Experience and Qualifications',2500]
];
const maxBody = 16384;

function parseApplication(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body) || body.website !== '' || body.consent !== 'on') return null;
  const role = roles.get(body.position);
  if (!role || typeof body.token !== 'string' || !body.token || body.token.length > 2048) return null;
  const entries = fields.map(([key,label,limit]) => {
    if (typeof body[key] !== 'string') return null;
    const value = body[key].trim().normalize('NFC').replace(/\r\n?/g, '\n');
    if (!value || value.length > limit || /[<>\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value)) return null;
    if (!['experience','availability'].includes(key) && /[\n\t]/.test(value)) return null;
    return [key,label,value];
  });
  if (entries.some(entry => entry === null)) return null;
  const data = Object.fromEntries(entries.map(([key,,value]) => [key,value]));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
      !/^[+\d(). -]{7,32}$/.test(data.telephone) || data.telephone.replace(/\D/g,'').length < 7 ||
      !/^(?:CA|California)$/i.test(data.state) || !/^\d+(?:\.[05])?$/.test(data.years) || Number(data.years) > 80) return null;
  const message = [
    'Position: ' + role[0],
    ...entries.map(([,label,value]) => label + ': ' + value.replaceAll('\n','\n  ')),
    'Application contact consent: ' + consent
  ].join('\n');
  return { role, message, token: body.token };
}

async function readBody(request) {
  let bytes = 0;
  const chunks = [];
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes > maxBody) throw new RangeError('Request body too large');
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function createApplicationHandler({ origin, siteKey, turnstileSecret, hubSpotToken }, send = fetch) {
  const url = new URL(origin);
  if (url.origin !== origin || url.protocol !== 'https:' || !siteKey || !turnstileSecret || !hubSpotToken) {
    throw new Error('A configured HTTPS origin and server-side application credentials are required.');
  }
  const recent = new Map();
  const attempts = new Map();
  const hmacSecret = randomBytes(32);
  const fingerprint = value => createHmac('sha256',hmacSecret).update(value).digest('hex');
  const reply = (res,status,body) => {
    res.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(JSON.stringify(body));
  };

  return async (req,res) => {
    if (req.url !== endpoint) return reply(res,404,{});
    if (req.method === 'GET') return reply(res,200,{siteKey});
    if (req.method !== 'POST') return reply(res,405,{});
    if (req.headers.origin !== origin || req.headers['sec-fetch-site'] === 'cross-site') return reply(res,403,{});
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return reply(res,415,{});
    if (Number(req.headers['content-length']) > maxBody) return reply(res,413,{});

    const time = Date.now();
    for (const [key,value] of attempts) if (value.expires <= time) attempts.delete(key);
    for (const [key,value] of recent) if (value.expires <= time) recent.delete(key);
    const peer = fingerprint(req.socket.remoteAddress || 'unknown');
    const quota = attempts.get(peer) || {count:0,expires:time+60000};
    if (quota.count >= 20 || (!attempts.has(peer)&&attempts.size >= 2048)) return reply(res,429,{});
    quota.count++;
    attempts.set(peer,quota);

    let application;
    try { application = parseApplication(await readBody(req)); }
    catch (error) { return reply(res,error instanceof RangeError?413:400,{}); }
    if (!application) return reply(res,422,{});
    const key = fingerprint(application.message);
    const previous = recent.get(key);
    if (previous?.received) return reply(res,200,{received:true});
    if (previous || recent.size >= 2048) return reply(res,429,{});
    const record = {expires:time+15*60000,received:false};
    recent.set(key,record);

    let dispatchStarted = false;
    try {
      const verified = await send(turnstileUrl, {
        method:'POST', redirect:'error', signal:AbortSignal.timeout(5000),
        body:new URLSearchParams({secret:turnstileSecret,response:application.token})
      });
      if (!verified.ok) { recent.delete(key); return reply(res,503,{}); }
      const challenge = await verified.json();
      if (challenge.success !== true || challenge.hostname !== url.hostname || challenge.action !== action) {
        recent.delete(key);
        return reply(res,403,{});
      }
      dispatchStarted = true;
      const hubSpot = await send(hubSpotUrl,{
        method:'POST', redirect:'error', signal:AbortSignal.timeout(10000),
        headers:{Authorization:'Bearer '+hubSpotToken,'Content-Type':'application/json'},
        body:JSON.stringify({
          fields:[{objectTypeId:'0-1',name:'message',value:application.message}],
          context:{pageUri:new URL(application.role[1],origin).href,pageName:application.role[0]}
        })
      });
      if (!hubSpot.ok) {
        // A definite rejection can be retried. A network or upstream failure may be ambiguous.
        if (hubSpot.status >= 400 && hubSpot.status < 500) recent.delete(key);
        return reply(res,502,{});
      }
      record.received = true;
      return reply(res,200,{received:true});
    } catch {
      if (!dispatchStarted) recent.delete(key);
      return reply(res,502,{});
    }
  };
}

module.exports = { createApplicationHandler };

if (require.main === module) {
  const handler = createApplicationHandler({
    origin:process.env.CONTRACTOR_APPLICATION_ORIGIN,
    siteKey:process.env.TURNSTILE_SITE_KEY,
    turnstileSecret:process.env.TURNSTILE_SECRET_KEY,
    hubSpotToken:process.env.CONTRACTOR_HUBSPOT_TOKEN
  });
  createServer(handler).listen(8788,'127.0.0.1');
}
