/* ============================================================
   pages/roadmap.js — the 26-week roadmap + the Start-from-Zero on-ramp
   POC p21: phase bands A1/A2/B1/B2/Mock, every week clickable to its
   7 daily flowcharts, checkpoint badges.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.roadmap = {
    title: 'Roadmap',
    render() { return `<div id="rmRoot"></div>`; },
    mount(root) {
      if (!st) st = { week: P.courseWeekNow(), zeroTab: false, zeroDay: P.rampDay() };
      paint();
    }
  };

  function paint() {
    const host = C.$('#rmRoot');
    if (!host) return;
    host.innerHTML = view();
    wire(host);
  }

  function view() {
    const P2 = window.Plan;
    const cw = P2.courseWeekNow();
    const ramp = P2.onRamp();
    const rampDone = P2.rampDone();
    const wkNum = st.week;
    const wk = P2.weekByNumber(wkNum);
    const phase = P2.phaseOf(wkNum);
    const total = P2.totalWeeks();

    return `
      <div class="page-head">
        <span class="kicker">${ramp ? 'On-ramp · day ' + P2.rampDay() + ' of 60' : 'Week ' + P2.planWeekNow() + ' of ' + total + ' · ' + phase.name}</span>
        <h1>${ramp ? 'Sixty days to a first conversation.' : 'The roadmap: ' + P2.plan().name + ' · ' + total + ' weeks.'}</h1>
        <p class="lede">${ramp
          ? 'You are still building the foundation. Start-from-Zero replaces the first eight weeks of the roadmap — one video a day, pronunciation written out, speaking from day one. Day 60 hands you to the roadmap.'
          : 'Curriculum order never changes — only the size of the daily slice changes with your plan. Every week is clickable.'}</p>
      </div>

      ${ramp ? rampBlock(rampDone) : ''}

      <div class="phase-band" style="margin-bottom:1.2rem">
        ${window.Plan.PHASES.map(ph => {
          const from = Math.max(1, Math.round(ph.from * 25 + 1));
          const to = Math.max(from, Math.round(ph.to * 25));
          const isNow = wkNum >= from && wkNum <= to;
          return `<div class="phase-card ${ph.id.toLowerCase()}" style="${isNow ? 'box-shadow:var(--shadow-l);border-color:var(--teal)' : ''}">
            <span class="eyebrow">Weeks ${from}–${to}${isNow ? ' · now' : ''}</span>
            <h3 style="margin:.2rem 0 .3rem;font-size:1rem">${C.esc(ph.name)}</h3>
            <p class="muted small" style="margin:0">${C.esc(ph.blurb)}</p>
          </div>`;
        }).join('')}
      </div>

      <h2>Week by week</h2>
      <div class="week-grid" style="margin-bottom:1.2rem">
        ${P2.WEEKS.map(w => `
          <button class="wk ${w.w < cw ? 'done' : ''} ${w.w === wkNum ? 'now' : ''}" data-week="${w.w}">
            <span class="n">Week ${w.w}</span>
            <span class="t">${C.esc(w.title.length > 40 ? w.title.slice(0, 38) + '…' : w.title)}</span>
          </button>`).join('')}
      </div>

      <div class="card accent" id="weekDetail">
        <div class="card-h">
          <div><span class="eyebrow">Week ${wk.w} · ${C.esc(wk.level)} · ${C.esc(phase.name)}</span>
            <h3 style="margin:.15rem 0 0">${C.esc(wk.title)}</h3></div>
          <span class="badge teal">vocab target ~${wk.vocab} words</span>
        </div>
        <div class="grid g-2" style="margin:.7rem 0">
          <div class="card flat tight"><span class="eyebrow">Learn</span>
            <ul class="bullets tight small" style="margin:.3rem 0 0">${(wk.learn || []).map(l => `<li>${C.esc(l)}</li>`).join('')}</ul></div>
          <div class="card flat tight"><span class="eyebrow">Material — one primary per skill</span>
            <ul class="bullets tight small" style="margin:.3rem 0 0">${(wk.materials || []).map(m => `<li>${matRow(m)}</li>`).join('')}</ul></div>
        </div>
        <div class="note ok" style="font-size:.85rem"><b>Prove it:</b> ${C.esc(wk.prove)}</div>
        ${wk.exam ? `<p class="note-line">${C.esc(wk.exam)}</p>` : ''}
        <div class="week-grid" style="margin-top:.8rem;grid-template-columns:repeat(7,minmax(0,1fr))">
          ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((dn, i) => `
            <button class="wk ${wk.w < cw ? 'done' : ''}" data-day="${i}" style="min-height:56px;padding:.45rem .4rem">
              <span class="n">${dn}</span>
              <span class="t" style="font-size:.66rem">${C.esc(wk.w === 1 && i === 0 ? 'Sounds' : wk.w === 1 ? 'Greetings' : (wk.title || '').split(' ').slice(0, 2).join(' '))}</span>
            </button>`).join('')}
        </div>
        <p class="hint">Each day opens today's flowchart with that day's slice — the flowchart is the same four blocks, cut to your hours.</p>
        <div class="note info" style="font-size:.85rem;margin-top:.6rem"><b>Open this week:</b> every day of the week builds on its tasks (${(wk.tasks || []).length} listed above in the daily flowchart).</div>
        <div class="row mt-2" style="gap:.5rem;flex-wrap:wrap">
          <a class="btn primary" href="#/home" data-link>Today's flowchart →</a>
          <a class="btn outline" href="#/tests" data-link>Tests</a>
          <a class="btn outline" href="#/flashcards" data-link>Vocab for this week</a>
          <a class="btn ghost" href="#/lesson/${encodeURIComponent((wk.grammar && wk.grammar[0]) || 'g-present')}" data-link>Grammar console →</a>
        </div>
      </div>`;
  }


  /* one primary material per skill, always a real, openable link */
  function matRow(m) {
    const tag = { video: '▶', link: '↗', practice: '✎', app: '→' }[m.ty] || '•';
    let href = null;
    if (m.id) href = 'https://www.youtube.com/watch?v=' + m.id;
    else if (m.url) href = m.url;
    let btn = '';
    if (href) {
      btn = ` <a class="btn sm outline" href="${C.esc(href)}" target="_blank" rel="noopener">Open ${tag}</a>`
        + `<div class="muted small" style="font-family:var(--mono);word-break:break-all;font-size:.68rem">${C.esc(href)}</div>`;
    } else {
      /* in-app practice: point at the page that owns it */
      const inApp = m.ty === 'practice' ? '#/tests' : '#/home';
      btn = ` <a class="btn sm outline" href="${inApp}" data-link>Do it in the app →</a>`;
    }
    return `<b>${C.esc(m.t)}</b>${m.note ? ' <span class="muted">· ' + C.esc(m.note) + '</span>' : ''}${btn}`;
  }

  function rampBlock(done) {
    const D = window.DATA_ZERO;
    return `
      <div class="card">
        <div class="card-h">
          <div><span class="eyebrow">Start from Zero · ${done} / 60 days</span>
            <h3 style="margin:.15rem 0 0">${C.esc(D.meta.title)} — ${C.esc(D.meta.blurb.split('.')[0])}.</h3></div>
          <a class="btn sm primary" href="#/zero-day/${P.rampDay()}" data-link>Open day ${P.rampDay()} →</a>
        </div>
        <div class="bar lg" style="margin:.6rem 0"><i class="green" style="width:${Math.round(done / 60 * 100)}%"></i></div>
        <div class="week-grid" style="margin-top:.6rem">
          ${Array.from({ length: 60 }, (_, i) => i + 1).map(n => {
            const pr = C.state.zeroProgress[n] || {};
            return `<button class="wk ${pr.done ? 'done' : ''} ${n === P.rampDay() ? 'now' : ''}" data-zd="${n}" style="min-height:52px;padding:.45rem .55rem">
              <span class="n">Day ${n}</span>
              <span class="t" style="font-size:.7rem">${C.esc((D.DAYS[n - 1] || {}).title ? D.DAYS[n - 1].title.slice(0, 26) : '')}${(D.DAYS[n - 1] || {}).title && D.DAYS[n - 1].title.length > 26 ? '…' : ''}</span>
            </button>`;
          }).join('')}
        </div>
        <p class="hint">Every day has one verified YouTube lesson, a spoken task, a writing task, and — from day 57 — your first exam-format tasks.</p>
      </div>`;
  }

  function wire(host) {
    C.$$('[data-week]', host).forEach(b => b.addEventListener('click', () => { st.week = Number(b.dataset.week); paint(); }));
    C.$$('[data-day]', host).forEach(b => b.addEventListener('click', () => { location.hash = '#/home'; }));
    C.$$('[data-zd]', host).forEach(b => b.addEventListener('click', () => { location.hash = '#/zero-day/' + b.dataset.zd; }));
  }
})();
