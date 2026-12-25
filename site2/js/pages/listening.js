/* ============================================================
   pages/listening.js — listening sets, the exam's cruellest rule
   POC p22: single-play mode toggle · transcript AFTER submit ·
   speed 0.75/1/1.25 in practice, 1× in mock · explanation on every item.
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

  window.Pages.listening = {
    title: 'Listening test',
    render() { return `<div id="lsRoot"></div>`; },
    mount(root) {
      const p = q();
      st = {
        setId: p.set || window.DATA_LISTENING.sets[0].id,
        mode: p.mode === 'practice' ? 'practice' : 'test',
        idx: 0, answers: {}, revealed: false, played: {}, score: 0,
        playedAll: false, showTranscript: false, finished: false,
        rate: 1, timer: null, left: 0, limit: null, finishedAt: null
      };
      paint();
    }
  };

  function set() { return window.DATA_LISTENING.sets.find(s => s.id === st.setId) || window.DATA_LISTENING.sets[0]; }
  function item() { return set().items[st.idx]; }

  function paint() {
    const host = C.$('#lsRoot');
    if (!host) return;
    host.innerHTML = st.finished ? resultView() : questionView();
    wire();
  }

  function questionView() {
    const s = set(), it = item();
    const total = s.items.length;
    const answered = st.answers[st.idx] != null;
    const correct = answered && st.answers[st.idx] === it.a;
    const singlePlay = st.mode === 'test';

    return `
      <div class="exam-bar">
        <a class="btn sm ghost" href="#/tests" data-link>← Tests</a>
        <span class="badge blue">${C.esc(s.level)}</span>
        <span class="badge teal">${singlePlay ? 'Timed set · single play' : 'Practice · replays allowed'}</span>
        <span class="badge">${st.idx + 1} / ${total}</span>
        <span class="spacer"></span>
        ${st.left ? `<span class="clock ${st.left < 120 ? 'danger' : ''}" id="lsClock">${C.fmtMMSS(st.left)}</span>` : ''}
      </div>

      <div class="page-head">
        <span class="kicker">${C.esc(s.title)}</span>
        <h1>Listen once. Then answer.</h1>
        <p class="lede">${singlePlay
          ? 'In the real exam the recording plays once and the question appears afterwards. That is what this mode does — no replay, no pause.'
          : 'Practice mode: replay as often as you like, slow it to 0.75×, show the transcript. Use it to learn the sound, not to test yourself.'}</p>
      </div>

      <div class="grid g-side">
        <div>
          <div class="card accent">
            <div class="card-h">
              <h3>Audio item ${st.idx + 1} <span class="badge">${C.esc(it.level)} · ${C.esc(it.type || 'detail')}</span></h3>
              <span class="badge" style="font-family:var(--mono)">${it.say ? it.say.split(/\s+/).length + ' words' : ''}</span>
            </div>
            ${singlePlay && st.played[st.idx] ? '<div class="note warn" style="margin-bottom:.6rem"><b>Played.</b> One play only in this mode — the question stays available, the audio does not.</div>' : ''}
            <div class="row" style="gap:.5rem;flex-wrap:wrap;margin:.4rem 0">
              <button class="btn primary ${singlePlay && st.played[st.idx] ? 'is-used' : ''}" id="playBtn" ${singlePlay && st.played[st.idx] ? 'disabled' : ''}>
                ${st.played[st.idx] ? '▶ Played' : '▶ Play the audio'}
              </button>
              ${!singlePlay ? `
                <button class="btn sm outline" data-rate="0.75">0.75×</button>
                <button class="btn sm outline" data-rate="1">1×</button>
                <button class="btn sm outline" data-rate="1.25">1.25×</button>` : ''}
              <span class="spacer"></span>
              ${!singlePlay ? `<button class="btn sm ghost" id="transcriptBtn">${st.showTranscript ? 'Hide transcript' : 'Show transcript'}</button>` : ''}
            </div>
            ${st.showTranscript && !singlePlay ? `<div class="transcript"><b>Transcript</b><br>${C.esc(it.transcript || it.say || '')}</div>` : ''}
            ${!window.Speech || !window.Speech.available() ? `<p class="hint">Speech is not available in this browser or preview — read the transcript, or open the site in Chrome/Safari for real audio.</p>` : ''}
          </div>

          <div class="card">
            <p style="font-family:var(--serif);font-size:1.08rem;margin:.2rem 0 .8rem">${C.esc(it.q)}</p>
            ${it.opts.map((o, i) => `<button class="opt ${answered ? (i === it.a ? 'correct' : i === st.answers[st.idx] ? 'wrong' : 'dim') : ''}" data-a="${i}" ${answered ? 'disabled' : ''}>
              <span class="key">${'ABCD'[i]}</span><span class="txt">${C.esc(o)}</span></button>`).join('')}
            ${answered ? `<div class="explain ${correct ? 'ok' : 'no'}"><b>${correct ? 'Correct.' : 'Not this one.'}</b> ${C.esc(it.why)}</div>
              <div class="note info" style="margin-top:.6rem;font-size:.82rem"><b>Transcript:</b> ${C.esc(it.transcript || it.say || '')}</div>
              <div class="row mt-2"><button class="btn primary" id="nextItem">${st.idx + 1 >= total ? 'See the result →' : 'Next item →'}</button></div>` : ''}
          </div>
        </div>

        <div>
          <div class="card flat">
            <h3>How this is scored</h3>
            <p class="muted small">${s.items.length} items in this seed set. A full exam has 39 — so the score is shown both as a percentage and as a <b>practice estimate</b> on the /699 scale, computed conservatively for a short set.</p>
            <p class="note-line">Estimated only. Not an official score.</p>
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
    const host = C.$('#lsRoot');
    if (!host || st.finished) { wireResult(host); return; }
    const it = item();

    C.$('#playBtn', host)?.addEventListener('click', async () => {
      /* single-play is a rule whether or not the browser has a French voice */
      st.played[st.idx] = true;
      const btn = C.$('#playBtn', host);
      const hasVoice = !!(window.Speech && window.Speech.available());
      if (btn) { btn.disabled = true; btn.textContent = st.mode === 'test' ? '▶ Playing…' : '▶ Played'; }
      if (hasVoice) await window.Speech.speak(it.say || it.transcript, st.rate);
      else C.toast('No French voice here — the transcript is under the question once you answer');
      if (st.mode === 'test') paint(); // re-render to lock the button and show the "played" note
    });

    C.$$('[data-rate]', host).forEach(b => b.addEventListener('click', () => {
      st.rate = Number(b.dataset.rate);
      C.toast('Speed ' + b.dataset.rate + '×');
      if (window.Speech && window.Speech.available()) window.Speech.speak(it.say || it.transcript, st.rate);
    }));

    C.$('#transcriptBtn', host)?.addEventListener('click', () => { st.showTranscript = !st.showTranscript; paint(); });

    C.$$('.opt', host).forEach(b => b.addEventListener('click', () => {
      if (st.answers[st.idx] != null) return;
      const a = Number(b.dataset.a);
      st.answers[st.idx] = a;
      if (a !== it.a) {
        C.addError(it.q, it.why, 'listening ' + set().id, it.type || 'detail');
      } else st.score++;
      paint();
    }));

    C.$('#nextItem', host)?.addEventListener('click', () => {
      if (st.idx + 1 >= set().items.length) { finish(); return; }
      st.idx++; st.showTranscript = false; paint();
    });
  }

  function finish() {
    const s = set(), total = s.items.length;
    const correct = Object.keys(st.answers).filter(i => st.answers[i] === s.items[i].a).length;
    const score699 = C.estimate699(correct, total);
    const nclc = C.toNCLC('listening', score699);
    st.result = { correct, total, score699, nclc, misses: Object.keys(st.answers).filter(i => st.answers[i] !== s.items[i].a).map(i => s.items[i]) };
    st.finished = true;
    C.state.attempts.push({ id: C.uid(), ts: Date.now(), kind: 'listening', skill: 'listening', setId: s.id, correct, total, score699, nclc });
    C.state.diag = C.state.diag || {};
    C.state.diag.nclc = C.state.diag.nclc || { listening: nclc, reading: null, writing: null, speaking: null };
    C.state.diag.nclc.listening = nclc;
    C.save();
    C.logSession({ skill: 'listening', kind: 'test', minutes: 35, detail: s.title + ' — ' + correct + '/' + total });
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
      <div class="grid g-3" style="margin-bottom:1rem">
        <div class="stat ${r.nclc >= target ? 'good' : 'weak'}"><div class="k">Estimated NCLC</div><div class="v">${r.nclc}</div><div class="s">${r.nclc >= target ? 'at target' : 'gap: ' + (target - r.nclc) + ' to CLB ' + target}</div></div>
        <div class="stat"><div class="k">Practice estimate</div><div class="v">${r.score699}<small> /699</small></div><div class="s">CLB 7 line = 458–502</div></div>
        <div class="stat"><div class="k">To repair</div><div class="v">${r.misses.length}<small> items</small></div><div class="s">in your mistake log</div></div>
      </div>
      ${r.misses.length ? `<div class="card">
        <h3>What you missed — the transcripts are the lesson</h3>
        ${r.misses.map(m => `<div style="padding:.6rem 0;border-bottom:1px solid var(--line-2)">
          <div class="row" style="gap:.4rem"><span class="badge coral">${C.esc(m.level)}</span><span class="badge">${C.esc(m.type || 'detail')}</span></div>
          <div class="muted small" style="margin-top:.3rem"><b>Audio:</b> ${C.esc(m.transcript || m.say || '')}</div>
          <div class="small" style="margin-top:.2rem"><b>${C.esc(m.q)}</b> → correct answer: ${C.esc(m.opts[m.a])}</div>
          <div class="explain no" style="margin-top:.3rem">${C.esc(m.why)}</div>
        </div>`).join('')}
      </div>` : '<div class="note ok">No misses. Raise the difficulty — go to a harder set or the full mock.</div>'}
      <div class="row" style="gap:.5rem;flex-wrap:wrap">
        <a class="btn primary" href="#/home" data-link>Back to today's flowchart →</a>
        <a class="btn outline" href="#/tests" data-link>All tests</a>
        <button class="btn ghost" id="retrySet">Retry this set</button>
      </div>`;
  }

  function wireResult(host) {
    C.$('#retrySet', host)?.addEventListener('click', () => {
      st.idx = 0; st.answers = {}; st.played = {}; st.score = 0; st.finished = false;
      paint();
    });
  }
})();
