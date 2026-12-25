/* ============================================================
   cloud.js — optional Cloudflare KV sync (free tier, no tables)
   One JSON document per sync code, stored in Cloudflare KV
   through a tiny Worker. Everything works without it: this is
   an extra, not a dependency — localStorage stays the source
   of truth and the site keeps working offline.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  const CFG_KEY = 'tcf.canada.cloud.v1';

  let cfg = { endpoint: '', code: '', lastPush: 0, lastError: '' };
  let timer = null;
  let inflight = false;

  try {
    const raw = localStorage.getItem(CFG_KEY);
    if (raw) cfg = Object.assign(cfg, JSON.parse(raw));
  } catch (e) {}

  function persist() { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) {} }

  function normEndpoint(v) {
    v = (v || '').trim().replace(/\/+$/, '');
    if (!v) return '';
    if (!/^https?:\/\//i.test(v)) v = 'https://' + v;
    if (!/\/api\/state$/.test(v)) v += '/api/state';
    return v;
  }
  function validCode(v) { return /^[a-z0-9-]{12,64}$/.test((v || '').toLowerCase()); }
  function enabled() { return !!cfg.endpoint && validCode(cfg.code); }

  function genCode() {
    const chars = 'abcdefghijkmnpqrstuvwxyz23456789';
    let s = 'tcf-';
    const buf = new Uint8Array(12);
    (self.crypto || window.crypto).getRandomValues(buf);
    for (let i = 0; i < 12; i++) s += chars[buf[i] % chars.length];
    return s;
  }

  async function push() {
    if (!enabled()) return { ok: false, msg: 'not connected' };
    if (inflight) return { ok: false, msg: 'busy' };
    inflight = true;
    try {
      const body = JSON.stringify({ updatedAt: Date.now(), state: C.state });
      const res = await fetch(cfg.endpoint + '?k=' + encodeURIComponent(cfg.code.toLowerCase()), {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      cfg.lastPush = Date.now();
      cfg.lastError = '';
      persist();
      return { ok: true, msg: 'pushed ' + Math.round(body.length / 1024) + ' KB' };
    } catch (e) {
      cfg.lastError = String(e && e.message || e);
      persist();
      return { ok: false, msg: cfg.lastError };
    } finally { inflight = false; }
  }

  async function pull() {
    if (!enabled()) return null;
    const res = await fetch(cfg.endpoint + '?k=' + encodeURIComponent(cfg.code.toLowerCase()));
    if (res.status === 404) return null;
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();           // { updatedAt, state } | { error }
  }

  async function restore() {
    const remote = await pull();
    if (!remote || !remote.state) return { ok: false, msg: 'Nothing saved in the cloud yet' };
    C.state = Object.assign(C.fresh(), remote.state);
    C.save();
    return { ok: true, msg: 'Restored from cloud', remote };
  }

  /* debounced push after every Core.save() */
  function schedule() {
    if (!enabled()) return;
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => { timer = null; push(); }, 2000);
  }

  /* first run on a fresh device: if the cloud has data and this
     browser has nothing yet, restore it silently */
  async function boot() {
    if (!enabled()) return;
    try {
      const remote = await pull();
      if (!remote || !remote.state) return;
      /* localFresh alone is the guard: an empty browser has nothing to lose,
         even if an early save already stamped updatedAt on it */
      const localFresh = !C.state.profile.set && (C.state.sessions || []).length === 0;
      if (localFresh) {
        C.state = Object.assign(C.fresh(), remote.state);
        C.save();
        if (window.App) window.App.reload();
        C.toast('Progress restored from your cloud sync');
      }
    } catch (e) { /* offline or worker not up — localStorage still works */ }
  }

  /* ---------------- card UI (Progress → Data) ---------------- */
  function card() {
    const on = enabled();
    const when = cfg.lastPush ? new Date(cfg.lastPush).toLocaleString() : 'never';
    if (!on) {
      return `
      <div class="card flat" id="cloudCard">
        <span class="eyebrow">Cloud sync · Cloudflare KV</span>
        <h3>Save progress in the cloud</h3>
        <p class="muted small">Free Cloudflare KV — one JSON document per sync code, no tables. Push this browser's data, then open the site on any device with the same code and restore it. Everything keeps working without this.</p>
        <div class="grid g-2" style="gap:.6rem;margin-top:.6rem">
          <div><label class="small muted" for="cgEndpoint">Worker URL</label>
            <input id="cgEndpoint" placeholder="https://tcf-sync.your-name.workers.dev" style="width:100%;margin-top:.25rem"></div>
          <div><label class="small muted" for="cgCode">Sync code</label>
            <div class="row" style="gap:.4rem;margin-top:.25rem">
              <input id="cgCode" placeholder="tcf-… (12+ chars)" style="flex:1">
              <button class="btn outline sm" id="cgGen" type="button">New</button>
            </div></div>
        </div>
        <div class="row" style="gap:.5rem;margin-top:.7rem;flex-wrap:wrap">
          <button class="btn primary" id="cgConnect" type="button">Connect &amp; push</button>
          <span class="hint" style="margin:0">Create the Worker first — see the deploy guide.</span>
        </div>
        ${cfg.lastError ? `<p class="note bad" style="margin-top:.6rem">Last error: ${C.esc(cfg.lastError)}</p>` : ''}
      </div>`;
    }
    return `
      <div class="card flat" id="cloudCard">
        <span class="eyebrow">Cloud sync · Cloudflare KV · connected</span>
        <div class="row between" style="gap:.6rem;flex-wrap:wrap;align-items:center">
          <div style="flex:1;min-width:220px">
            <h3 style="margin-bottom:.2rem">Sync code</h3>
            <code style="user-select:all;font-size:.95rem;background:#F3F5FA;border:1px solid var(--line);border-radius:6px;padding:.25rem .55rem">${C.esc(cfg.code)}</code>
            <p class="hint" style="margin:.45rem 0 0">Last push: ${when}. Enter this code on another device to restore the same progress. Keep it private — anyone with it can read and overwrite this data.</p>
          </div>
        </div>
        <div class="row" style="gap:.5rem;margin-top:.7rem;flex-wrap:wrap">
          <button class="btn primary" id="cgPush" type="button">Push now</button>
          <button class="btn outline" id="cgPull" type="button">Check cloud &amp; restore</button>
          <button class="btn ghost sm" id="cgCopy" type="button">Copy code</button>
          <button class="btn danger-soft sm" id="cgOff" type="button">Disconnect</button>
        </div>
        ${cfg.lastError ? `<p class="note bad" style="margin-top:.6rem">Last error: ${C.esc(cfg.lastError)}</p>` : ''}
      </div>`;
  }

  function wire(host) {
    if (!host) return;
    const $ = id => C.$('#' + id, host);

    $('cgGen')?.addEventListener('click', () => {
      const el = $('cgCode');
      if (el) { el.value = genCode(); C.toast('New code generated — press Connect & push'); }
    });

    $('cgConnect')?.addEventListener('click', async () => {
      const ep = normEndpoint(($('cgEndpoint') || {}).value);
      const code = (($('cgCode') || {}).value || '').trim().toLowerCase();
      if (!ep) { C.toast('Paste the Worker URL first'); return; }
      if (!validCode(code)) { C.toast('Sync code must be 12+ letters, digits or dashes'); return; }
      cfg.endpoint = ep; cfg.code = code; persist();
      const r = await push();
      if (r.ok) { C.toast('Connected — data pushed'); window.App.reload(); }
      else { C.toast('Push failed: ' + r.msg); window.App.reload(); }
    });

    $('cgPush')?.addEventListener('click', async () => {
      const r = await push();
      C.toast(r.ok ? 'Pushed to cloud ✓' : 'Push failed: ' + r.msg);
      window.App.reload();
    });

    $('cgPull')?.addEventListener('click', async () => {
      try {
        const remote = await pull();
        if (!remote || !remote.state) { C.toast('Nothing in the cloud yet'); return; }
        const localNewer = (C.state.updatedAt || 0) > (remote.updatedAt || 0);
        if (localNewer && !confirm('This device has newer data than the cloud. Replace local with cloud anyway?')) return;
        C.state = Object.assign(C.fresh(), remote.state);
        C.save();
        C.toast('Restored from cloud ✓');
        window.App.reload();
      } catch (e) { C.toast('Cloud unreachable: ' + (e && e.message || e)); }
    });

    $('cgCopy')?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(cfg.code); C.toast('Sync code copied'); }
      catch (e) { C.toast('Select the code and copy it'); }
    });

    $('cgOff')?.addEventListener('click', () => {
      if (!confirm('Disconnect cloud sync? Local data stays in this browser.')) return;
      cfg = { endpoint: '', code: '', lastPush: 0, lastError: '' };
      persist();
      C.toast('Disconnected');
      window.App.reload();
    });
  }

  /* core.js saves from its own closure (markNode, gradeCard, …) and
     we cannot hook every call site — so poll for changes instead.
     20s interval + a push when the tab hides (user closing the site). */
  let lastSnapshot = null;
  function snapshot() { try { return JSON.stringify(C.state); } catch (e) { return null; } }
  function changedAndPush() {
    if (!enabled()) return;
    const snap = snapshot();
    if (snap != null && snap !== lastSnapshot) { lastSnapshot = snap; schedule(); }
  }
  setInterval(changedAndPush, 20000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && enabled()) {
      const snap = snapshot();
      if (snap != null && snap !== lastSnapshot) { lastSnapshot = snap; push(); }
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { lastSnapshot = snapshot(); boot(); });
  else { lastSnapshot = snapshot(); boot(); }

  window.Cloud = { enabled, card, wire, push, pull, restore, schedule, boot, code: () => cfg.code, endpoint: () => cfg.endpoint };
})();
