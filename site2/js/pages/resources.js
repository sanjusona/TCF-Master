/* ============================================================
   pages/resources.js — the curated stack + free mocks (POC p12–14)
   Filter by skill / level / free-paid. Each card: what it is, when
   in the flowchart, minutes, link, last-checked date.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.resources = {
    title: 'Resources',
    render() { return `<div id="rsRoot"></div>`; },
    mount(root) {
      if (!st) st = { skill: 'all', price: 'all' };
      paint();
    }
  };

  function paint() {
    const host = C.$('#rsRoot');
    if (!host) return;
    const E = window.DATA_EVIDENCE;
    const skills = ['all', 'grammar', 'listening', 'reading', 'speaking', 'writing', 'vocab', 'exam', 'youtube'];
    const LABEL = { all: 'Everything', grammar: 'Grammar & concepts', listening: 'Listening', reading: 'Reading', speaking: 'Speaking', writing: 'Writing', vocab: 'Vocabulary', exam: 'Exam & mocks', youtube: 'YouTube channels' };
    const list = E.RESOURCES.filter(r => (st.skill === 'all' || r.skill === st.skill) && (st.price === 'all' || r.price === st.price));

    host.innerHTML = `
      <div class="page-head">
        <span class="kicker">Less is more · one core resource per skill</span>
        <h1>The stack, not the library.</h1>
        <p class="lede">The clearest lesson from people who passed quickly: one core resource per skill, not forty tabs. Every card below says what it is, when it appears in your flowchart, and how long it takes. Paid resources are labelled.</p>
      </div>

      <div class="note info" style="margin-bottom:.9rem;font-size:.85rem">
        <b>Copyright rule for this site:</b> official and YouTube content is linked, never copied. No FEI exam papers. All practice items are original and written in TCF style — TCF topics are confidential.
      </div>

      <div class="chips">
        ${skills.map(s => `<button class="chip ${st.skill === s ? 'on' : ''}" data-skill="${s}">${LABEL[s] || s}</button>`).join('')}
      </div>
      <div class="chips">
        <button class="chip ${st.price === 'all' ? 'on' : ''}" data-price="all">Free and paid</button>
        <button class="chip ${st.price === 'free' ? 'on' : ''}" data-price="free">Free only</button>
        <button class="chip ${st.price === 'paid' ? 'on' : ''}" data-price="paid">Paid (optional)</button>
      </div>

      <div class="grid g-2">
        ${list.map(r => `
          <div class="card">
            <div class="card-h">
              <div><span class="eyebrow">${C.esc(LABEL[r.skill] || r.skill)} · ${C.esc(r.level)}</span>
                <h3 style="margin:.15rem 0 0">${C.esc(r.name)}</h3></div>
              <span class="badge ${r.price === 'free' ? 'green' : 'gold'}">${r.price === 'free' ? 'Free' : 'Paid'}</span>
            </div>
            <p class="muted small" style="margin:.2rem 0 .5rem">${C.esc(r.what)}</p>
            <div class="row" style="gap:.4rem;flex-wrap:wrap;margin-bottom:.5rem">
              <span class="badge">${C.esc(r.when)}</span>
              <span class="badge">${C.esc(r.min)}</span>
            </div>
            ${r.caveat ? `<p class="note-line"><b>Limit:</b> ${C.esc(r.caveat)}</p>` : ''}
            <div class="row mt-1" style="gap:.5rem;flex-wrap:wrap">
              <a class="btn primary sm" href="${r.url}" target="_blank" rel="noopener">Open ↗</a>
              <button class="btn outline sm" data-copy="${C.esc(r.url)}">Copy link</button>
            </div>
          </div>`).join('')}
      </div>

      <div class="card mt-2">
        <h3>Free mocks — what is really free</h3>
        <div class="table-wrap mt-1">
          <table>
            <thead><tr><th>Resource</th><th>Free offer</th><th>Limit</th></tr></thead>
            <tbody>
              <tr><td><b>FEI official</b></td><td>Format, candidate handbook, 14 sample items, writing and speaking topics</td><td>Samples only, no timed test</td></tr>
              <tr><td><b>TV5MONDE</b></td><td>600+ questions, 17 series, 90-minute simulator</td><td>TCF tout public format (includes structures — skip it); no writing or speaking</td></tr>
              <tr><td><b>RFI Français facile</b></td><td>12–13 TCF listening sets × 16 questions, transcripts, daily news</td><td>Listening only; accept cookies or the exercises hide</td></tr>
              <tr><td><b>TCF Leap / NCLC Prep</b></td><td>Free 39-question listening and reading mocks</td><td>Unofficial; estimates only</td></tr>
              <tr><td><b>Reussir TCF Canada</b></td><td>3 free tests, then paid plans</td><td>Paid after 3 — the most-cited by people who passed</td></tr>
              <tr><td><b>PrepMyFuture / GlobalExam</b></td><td>Full mock platforms</td><td>Paid</td></tr>
            </tbody>
          </table>
        </div>
        <p class="note-line">No free site grades writing or speaking like an examiner. This site says so and routes you to a tutor or a rubric review.</p>
      </div>

      <div class="card flat mt-2">
        <h3>Where to ask and what to read (last checked December 2026)</h3>
        <div class="stack mt-1">
          ${E.COMMUNITIES.map(c => `<div class="row between" style="gap:.6rem;flex-wrap:wrap;padding:.35rem 0;border-bottom:1px solid var(--line-2)">
            <div><b>${C.esc(c.name)}</b><div class="muted small">${C.esc(c.what)}</div></div>
            <a class="btn sm outline" href="${c.url}" target="_blank" rel="noopener">Open ↗</a>
          </div>`).join('')}
        </div>
        <p class="note-line">Exact Reddit thread URLs are not invented here. FrenchPathCanada collected 408 threads (Sep–Nov 2026) and 802 TCF/TEF posts — the best secondary source if you want raw community data.</p>
      </div>

      <div class="card flat mt-2">
        <h3>Red flags to recognise</h3>
        <ul class="bullets tight small">${E.RED_FLAGS.map(f => `<li>${C.esc(f)}</li>`).join('')}</ul>
      </div>`;

    wire(host);
  }

  function wire(host) {
    C.$$('[data-skill]', host).forEach(b => b.addEventListener('click', () => { st.skill = b.dataset.skill; paint(); }));
    C.$$('[data-price]', host).forEach(b => b.addEventListener('click', () => { st.price = b.dataset.price; paint(); }));
    C.$$('[data-copy]', host).forEach(b => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); C.toast('Link copied'); }
      catch (e) { C.toast(b.dataset.copy); }
    }));
  }
})();
