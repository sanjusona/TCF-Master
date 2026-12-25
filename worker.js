/* ============================================================
   tcf-sync — Cloudflare Worker (free tier)
   KV store for TCF Canada Studio. No tables: one JSON document
   per sync code, key = "state:<code>".

   Endpoints (same origin as the site once DNS is proxied):
     GET  /api/state?k=<sync-code>   → { updatedAt, state } | 404
     PUT  /api/state?k=<sync-code>   → stores body { updatedAt, state }
   ============================================================ */

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Max-Age': '86400'
};
const JSON_HEADERS = { 'content-type': 'application/json', ...CORS };

function json(data, status) {
  return new Response(JSON.stringify(data), { status: status || 200, headers: JSON_HEADERS });
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: CORS });

    const url = new URL(request.url);
    if (url.pathname !== '/api/state') return json({ error: 'not found' }, 404);

    // sync code: lowercase letters, digits, dashes — 12..64 chars
    const k = (url.searchParams.get('k') || '').toLowerCase();
    if (!/^[a-z0-9-]{12,64}$/.test(k)) return json({ error: 'bad sync code' }, 400);
    const kvKey = 'state:' + k;

    if (request.method === 'GET') {
      const value = await env.TCF_KV.get(kvKey, 'json');
      if (!value) return json({ error: 'empty' }, 404);
      return json(value);
    }

    if (request.method === 'PUT') {
      const text = await request.text();
      if (text.length > 1_000_000) return json({ error: 'payload too large' }, 413);
      let body;
      try { body = JSON.parse(text); } catch (e) { return json({ error: 'invalid json' }, 400); }
      if (!body || typeof body !== 'object' || typeof body.state !== 'object' || body.state === null) {
        return json({ error: 'expected { updatedAt, state }' }, 400);
      }
      await env.TCF_KV.put(kvKey, JSON.stringify({ updatedAt: body.updatedAt || Date.now(), state: body.state }));
      return json({ ok: true, bytes: text.length });
    }

    return json({ error: 'method not allowed' }, 405);
  }
};
