/* ============================================================
   pages/reading.js — reading sets with the clock
   POC p22: timer · elimination marking · words-per-minute tracker ·
   evidence sentence for every miss.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  let st = null;

  function q() {
    const raw = (location.hash || '').split('?')[1] || '';
    const out = {};
    raw.split('&').forEach(kv => { const [k, v] = kv.split('='); if (k) out[k] = decodeURIComponent(v || ''); });
    return out;
  }

  window.Pages.reading = {
    title: 'Reading test',
    render() { return `<div id="rdRoot"></div>`; },
    mount(root) {
      const p = q();
      st = {
        setId: p.set || window.DATA_READING.sets[0].id,
        mode: p.mode === 'practice' ? 'practice' : 'test',
        idx: 0, answers: {}, eliminated: {}, finished: false, result: null,
        startedAt: Date.now(), wordsSeen: 0
      };
      paint();
    }
  };

  function set() { return window.DATA_READING.sets.find(s => s.id === st.setId) || window.DATA_READING.sets[0]; }
  function item() { return set().items[st.idx]; }
  function minsLeft() {
    if (st.mode !== 'test') return null;
    const total = set().items.length * 90; // 90 s per item
    const used = Math.floor((Date.now() - st.startedAt) / 1000);
    return Math.max(0, total - used);
  }

  function paint() {
    const host = C.$('#rdRoot');
    if (!host) return;
    host.innerHTML = st.finished ? resultView() : questionView();
    wire();
  }

  function questionView() {
    const s = set(), it = item();
    const total = s.items.length;
    const answered = st.answers[st.idx] != null;
    const correct = answered && st.answers[st.idx] === it.a;
    const elim = st.eliminated[it.id] || {};
    const doc = it.doc || { title: '', text: '' };

    return `
      <div class="exam-bar">
        <a class="btn sm ghost" href="#/tests" data-link>← Tests</a>
        <span class="badge gold">${C.esc(s.level)}</span>
        <span class="badge teal">${st.mode === 'test' ? 'Timed · 90 s per item' : 'Practice'}</span>
        <span class="badge">${st.idx + 1} / ${total}</span>
        <span class="spacer"></span>
        ${st.mode === 'test' ? `<span class="clock" id="rdClock">${C.fmtMMSS(minsLeft())}</span>` : ''}
      </div>

      <div class="grid g-side">
        <div>
          <div class="card">
            <div class="card-h"><h3>${C.esc(doc.title || 'Document')}</h3><span class="badge">${C.esc(it.type || 'text')} · ${C.esc(it.level)}</span></div>
            <div class="passage">${C.esc(doc.text || '').split('\n').map(p => `<p>${p}</p>`).join('')}</div>
            <p class="hint">Read the question first, find the one sentence that answers it, then eliminate. Never read the whole text top to bottom.</p>
          </div>

          <div class="card">
            <p style="font-family:var(--serif);font-size:1.06rem;margin:.2rem 0 .8rem">${C.esc(it.q)}</p>
            ${it.opts.map((o, i) => {
              const isElim = !!elim[i] && !answered;
              const cls = answered ? (i === it.a ? 'correct' : i === st.answers[st.idx] ? 'wrong' : 'dim') : (isElim ? 'dim' : '');
              return `<button class="opt ${cls}" data-a="${i}" ${answered ? 'disabled' : ''}>
                <span class="key">${'ABCD'[i]}</span><span class="txt">${C.esc(o)}</span>
                ${!answered ? `<span class="muted" style="font-size:.7rem;margin-left:auto">${isElim ? 'eliminated' : 'tap to eliminate'}</span>` : ''}
              </button>`;
            }).join('')}
            ${answered ? `<div class="explain ${correct ? 'ok' : 'no'}"><b>${correct ? 'Correct.' : 'Not this one.'}</b> ${C.esc(it.why)}</div>
              <div class="row mt-2"><button class="btn primary" id="nextItem">${st.idx + 1 >= total ? 'See the result →' : 'Next item →'}</button></div>` : ''}
            <p class="hint">Elimination is a study habit, not the answer — tap the word “eliminated” to grey an option out.</p>
          </div>
        </div>

        <div>
          <div class="card flat">
            <h3>Method</h3>
            <ol class="bullets tight small" style="padding-left:1.1rem">
              <li>Read the question first — not the text.</li>
              <li>Scan for the one sentence that answers it.</li>
              <li>Delete options that say more than the text does.</li>
              <li>Answer everything — there is no penalty.</li>
            </ol>
            <p class="note-line">60 minutes for 39 questions = 90 seconds each.</p>
          </div>
          <div class="card flat mt-2">
            <h3>Item map</h3>
            <div class="row" style="flex-wrap:wrap;gap:.3rem;margin-top:.4rem">
              ${s.items.map((x, i) => `<span class="badge ${st.answers[i] != null ? (st.answers[i] === x.a ? 'green' : 'coral') : (i === st.idx ? 'teal' : '')}">${i + 1}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  function wire() {
    const host = C.$('#rdRoot');
    if (!host || st.finished) { wireResult(host); return; }
    const it = item();

    C.$$('.opt', host).forEach(b => b.addEventListener('click', () => {
      if (st.answers[st.idx] != null) return;
      const a = Number(b.dataset.a);
      st.answers[st.idx] = a;
      if (a !== it.a) C.addError(it.q, it.why, 'reading ' + set().id, it.type || 'evidence');
      paint();
    }));

    C.$('#nextItem', host)?.addEventListener('click', () => {
      if (st.idx + 1 >= set().items.length) { finish(); return; }
      st.idx++; paint();
    });
  }

  function finish() {
    const s = set(), total = s.items.length;
    const correct = Object.keys(st.answers).filter(i => st.answers[i] === s.items[i].a).length;
    const score699 = C.estimate699(correct, total);
    const nclc = C.toNCLC('reading', score699);
    const words = s.items.reduce((a, it) => a + ((it.doc && it.doc.text) ? it.doc.text.split(/\s+/).length : 0), 0);
    const minutes = Math.max(1, (Date.now() - st.startedAt) / 60000);
    st.result = {
      correct, total, score699, nclc, wpm: Math.round(words / minutes),
      misses: Object.keys(st.answers).filter(i => st.answers[i] !== s.items[i].a).map(i => s.items[i])
    };
    st.finished = true;
    C.state.attempts.push({ id: C.uid(), ts: Date.now(), kind: 'reading', skill: 'reading', setId: s.id, correct, total, score699, nclc });
    C.state.diag = C.state.diag || {};
    C.state.diag.nclc = C.state.diag.nclc || { listening: null, reading: null, writing: null, speaking: null };
    C.state.diag.nclc.reading = nclc;
    C.save();
    C.logSession({ skill: 'reading', kind: 'test', minutes: 60, detail: s.title + ' — ' + correct + '/' + total });
    C.syncBadges();
    paint();
  }

  function resultView() {
    const r = st.result, s = set();
    const target = C.state.profile.target || 7;
    return `
      <div class="page-head">
        <span class="kicker">${C.esc(s.title)} · result</span>
        <h1>${r.correct} / ${r.total} <span style="color:var(--muted);font-weight:400">· estimate ${r.score699}/699 · CLB ${r.nclc}</span></h1>
      </div>
      <div class="grid g-4" style="margin-bottom:1rem">
        <div class="stat ${r.nclc >= target ? 'good' : 'weak'}"><div class="k">Estimated NCLC</div><div class="v">${r.nclc}</div><div class="s">${r.nclc >= target ? 'at target' : 'gap: ' + (target - r.nclc)}</div></div>
        <div class="stat"><div class="k">Practice estimate</div><div class="v">${r.score699}<small> /699</small></div><div class="s">CLB 7 line = 453–498</div></div>
        <div class="stat"><div class="k">Reading speed</div><div class="v">${r.wpm}<small> wpm</small></div><div class="s">${r.wpm >= 120 ? 'good pace' : 'worth pushing up'}</div></div>
        <div class="stat"><div class="k">To repair</div><div class="v">${r.misses.length}<small> items</small></div><div class="s">evidence sentence for each</div></div>
      </div>
      ${r.misses.length ? `<div class="card">
        <h3>The evidence sentence is the lesson</h3>
        ${r.misses.map(m => `<div style="padding:.6rem 0;border-bottom:1px solid var(--line-2)">
          <div class="muted small"><b>${C.esc(m.q)}</b></div>
          <div class="small" style="margin-top:.25rem">Correct: ${C.esc(m.opts[m.a])}</div>
          <div class="explain no" style="margin-top:.3rem">${C.esc(m.why)}</div>
        </div>`).join('')}
      </div>` : '<div class="note ok">Clean set. Move to the full mock reading section.</div>'}
      <div class="row" style="gap:.5rem;flex-wrap:wrap">
        <a class="btn primary" href="#/home" data-link>Back to today's flowchart →</a>
        <a class="btn outline" href="#/tests" data-link>All tests</a>
        <button class="btn ghost" id="retrySet">Retry this set</button>
      </div>`;
  }

  function wireResult(host) {
    C.$('#retrySet', host)?.addEventListener('click', () => {
      st.idx = 0; st.answers = {}; st.eliminated = {}; st.finished = false; st.startedAt = Date.now();
      paint();
    });
  }
})();
