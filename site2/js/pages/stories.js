/* ============================================================
   pages/stories.js — the success-story library (POC p8–10)
   Every story carries its evidence label: testimonial · verified ·
   coach · marketing. Hours and background are stated — or "unknown".
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.stories = {
    title: 'Stories',
    render() { return `<div id="stRoot"></div>`; },
    mount(root) {
      if (!st) st = { filter: 'all' };
      paint();
    }
  };

  function paint() {
    const host = C.$('#stRoot');
    if (!host) return;
    const E = window.DATA_EVIDENCE;
    const LBL = { all: 'Everything', testimonial: 'Testimonial', verified: 'Verified practice', coach: 'Coach', marketing: 'Marketing' };
    const list = E.STORIES.filter(s => st.filter === 'all' || s.label === st.filter);

    host.innerHTML = `
      <div class="page-head">
        <span class="kicker">Success stories · evidence labels, not slogans</span>
        <h1>What people actually did — and what it cost them.</h1>
        <p class="lede">Searched December 2026. A <b>testimonial</b> is a first-person claim, scores unverified unless stated. A <b>coach</b> sells a course or tutoring: the method may be good, the timeline is advertising. <b>Marketing</b> means the hour maths fails — read the red flags on the resources page. Where hours or starting level are not public, the site says “unknown” and never guesses.</p>
      </div>

      <div class="chips">
        ${Object.keys(LBL).map(k => `<button class="chip ${st.filter === k ? 'on' : ''}" data-f="${k}">${LBL[k]} (${k === 'all' ? E.STORIES.length : E.STORIES.filter(s => s.label === k).length})</button>`).join('')}
      </div>

      <div class="grid g-2">
        ${list.map(s => `
          <div class="story">
            <div class="row between top" style="gap:.5rem;flex-wrap:wrap">
              <div>
                <span class="lbl ${s.label}">${C.esc(s.label)}</span>
                <h3 style="margin:.4rem 0 .15rem">${C.esc(s.name)}</h3>
                <div class="muted small">${C.esc(s.handle)}</div>
              </div>
              <span class="badge teal">${C.esc(s.claim)}</span>
            </div>
            <div class="card flat tight" style="margin-top:.6rem">
              <div class="row" style="gap:.4rem;flex-wrap:wrap">
                <span class="badge">Start: ${C.esc(s.start)}</span>
                <span class="badge">Hours: ${C.esc(s.hours)}</span>
              </div>
              <p class="small" style="margin:.45rem 0 0">${C.esc(s.detail)}</p>
            </div>
            ${s.method && s.method.length ? `<ul class="bullets tight small">${s.method.map(m => `<li>${C.esc(m)}</li>`).join('')}</ul>` : '<p class="muted small">Method not publicly detailed.</p>'}
            <p class="note-line"><b>Caveat:</b> ${C.esc(s.caveat)}</p>
            <p class="note-line"><b>What to copy:</b> ${C.esc(s.takeaway)}</p>
          </div>`).join('')}
      </div>

      <div class="card mt-2">
        <h3>The synthesis: 10 rules every plan shares</h3>
        <div class="grid g-2" style="margin-top:.6rem">
          <ol class="bullets tight small" style="padding-left:1.15rem">
            <li>Pronunciation first — nasal vowels, liaison, silent letters — or listening never unlocks.</li>
            <li>Grammar in exam order: core tenses deep before rare tenses.</li>
            <li>Anki daily: sentence cards + theme vocabulary, not word lists alone.</li>
            <li>Listening volume + shadowing + transcript check (never passive only).</li>
            <li>Speaking recorded daily from week 1; a tutor or rubric correction at least weekly from B1.</li>
          </ol>
          <ol class="bullets tight small" start="6" style="padding-left:1.15rem">
            <li>Writing templates + connectors, timed, word-count discipline.</li>
            <li>Weekly timed section; monthly full mock; mistake log reviewed weekly.</li>
            <li>Weakest skill gets half the time in the final phase.</li>
            <li>Book the exam only after two mocks at target in all skills.</li>
            <li>Consistency systems: tracker, streak, accountability, a plateau plan.</li>
          </ol>
        </div>
        <div class="note info mt-2" style="font-size:.85rem">
          <b>Cross-match:</b> every fast case with details had at least two of — 4–5 h/day, a career break, a daily tutor, a Romance-language background, prior French, or an exam-only strategy. No verified case shows CLB 7 from zero on 30–60 minutes a day. And remember survivorship bias: failures do not post reels.
        </div>
      </div>

      <div class="card flat mt-2">
        <h3>The honest timeline table</h3>
        <div class="table-wrap mt-1">
          <table>
            <thead><tr><th>Your week</th><th>Zero to CLB 7</th><th>In 6 months you get</th></tr></thead>
            <tbody>
              ${E.WEEKLY_TRUTH.map(w => `<tr><td><b>${C.esc(w.label)}</b> <span class="muted">(${w.week} h)</span></td><td>${C.esc(w.toCLB7)}</td><td>${C.esc(w.sixMonths)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="note-line">Zero to B2/CLB 7 is about 560–660 guided hours. Months are just hours divided by your week.</p>
      </div>`;

    C.$$('[data-f]', host).forEach(b => b.addEventListener('click', () => { st.filter = b.dataset.f; paint(); }));
  }
})();
