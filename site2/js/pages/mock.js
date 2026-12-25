/* ============================================================
   pages/mock.js — the full mock, exact timing (POC p22–23)
   Listening 35 min · Reading 60 min · Writing 60 min · Speaking 12 min
   No pause in mock mode, single-play listening, word ranges enforced,
   NCLC estimate per skill + weak-points report + booking readiness.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  let M = null;

  window.Pages.mock = {
    title: 'Full mock',
    render() { return `<div id="mkRoot"></div>`; },
    mount(root) {
      M = {
        stage: 'intro', // intro | listening | reading | writing | speaking | report
        startedAt: 0, timers: {},
        lis: { idx: 0, answers: {}, played: {} },
        rea: { idx: 0, answers: {} },
        writ: { task: 1, texts: { 1: '', 2: '', 3: '' }, started: 0 },
        speak: { self: { 1: 0, 2: 0, 3: 0 }, notes: '' },
        clock: 0, clockStage: '',
        result: null
      };
      paint();
    }
  };

  function paint() {
    const host = C.$('#mkRoot');
    if (!host) return;
    switch (M.stage) {
      case 'intro': host.innerHTML = introView(); break;
      case 'listening': host.innerHTML = listeningView(); break;
      case 'reading': host.innerHTML = readingView(); break;
      case 'writing': host.innerHTML = writingView(); break;
      case 'speaking': host.innerHTML = speakingView(); break;
      case 'report': host.innerHTML = reportView(); break;
    }
    wire();
  }

  /* ---------------- intro ---------------- */
  function introView() {
    const last = C.state.mocks[C.state.mocks.length - 1];
    return `
      <div class="page-head">
        <span class="kicker">Full mock · exact exam timing</span>
        <h1>The full mock, in exam order.</h1>
        <p class="lede">Listening 35 min · reading 60 min · writing 60 min · speaking 12 min. No pause, single play, word ranges enforced. This is the only thing that tells you whether you are ready to book.</p>
      </div>
      <div class="grid g-side">
        <div class="card accent">
          <h3>What you are about to sit</h3>
          <div class="table-wrap" style="margin:.5rem 0">
            <table>
              <thead><tr><th>Section</th><th>Format</th><th class="num">Time</th></tr></thead>
              <tbody>
                <tr><td>Listening</td><td>12 seed items (single play, question after)</td><td class="num">35 min</td></tr>
                <tr><td>Reading</td><td>12 seed items (rising difficulty)</td><td class="num">60 min</td></tr>
                <tr><td>Writing</td><td>Task 1 · 2 · 3 (60–120 / 120–150 / 120–180 words)</td><td class="num">60 min</td></tr>
                <tr><td>Speaking</td><td>Task 1 · 2 · 3 (self-scored on the rubric)</td><td class="num">12 min</td></tr>
              </tbody>
            </table>
          </div>
          <p class="muted small">The last full mock you sat: ${last ? 'CLB ' + last.result.readiness + ' (' + C.fmtDate(last.ts) + ')' : 'none yet'}.</p>
          <button class="btn primary lg" id="beginMock">Begin the mock →</button>
          <p class="hint">The clock starts as soon as you begin and does not stop. Progress is saved between sections in this tab.</p>
        </div>
        <div>
          <div class="card flat">
            <h3>Why the timing is the test</h3>
            <p class="muted small">The exam is a speed test as much as a language test. Reading 39 questions in 60 minutes is 90 seconds each. Listening plays once. You will run out of time if you read the whole text first.</p>
          </div>
          <div class="card flat mt-2">
            <h3>Honesty</h3>
            <p class="muted small">This mock is seeded with 12 items per skill, so its NCLC is a <b>practice estimate</b> — conservative, and clearly labelled. Writing and speaking are self-scored against the rubric; no site grades them like an examiner.</p>
          </div>
        </div>
      </div>`;
  }

  /* ---------------- listening ---------------- */
  function listeningView() {
    const s = window.DATA_LISTENING.sets[0];
    const it = s.items[M.lis.idx];
    const played = !!M.lis.played[M.lis.idx];
    const answered = M.lis.answers[M.lis.idx] != null;
    const remaining = Math.max(0, 35 * 60 - Math.floor((Date.now() - M.startedAt) / 1000));
    return `
      <div class="exam-bar">
        <span class="badge teal">Mock · Listening</span>
        <span class="badge">${M.lis.idx + 1} / ${s.items.length}</span>
        <span class="spacer"></span>
        <span class="clock ${remaining < 300 ? 'danger' : ''}" id="mkClock">${C.fmtMMSS(remaining)}</span>
      </div>
      <div class="page-head"><span class="kicker">Compréhension orale</span><h1>Single play. Answer after the audio.</h1></div>
      <div class="card accent">
        <div class="row" style="gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem">
          <button class="btn primary" id="mkPlay" ${played ? 'disabled' : ''}>${played ? '▶ Played (one play only)' : '▶ Play the recording'}</button>
          <span class="badge">${s.items.length} items · 35 min</span>
        </div>
        ${!window.Speech || !window.Speech.available() ? '<p class="note warn">Speech is not available here — read the transcript once instead, or open the site in a browser with a French voice.</p>' : ''}
        <div class="passage" style="min-height:52px;display:flex;align-items:center;justify-content:center;color:var(--muted)">
          ${played ? 'Recording played. The question is below.' : 'Press play. The recording will play once.'}
        </div>
        ${played ? `<div style="margin-top:.8rem">
          <p style="font-family:var(--serif);font-size:1.06rem">${C.esc(it.q)}</p>
          ${it.opts.map((o, i) => `<button class="opt ${answered ? (i === it.a ? 'correct' : i === M.lis.answers[M.lis.idx] ? 'wrong' : 'dim') : ''}" data-a="${i}" ${answered ? 'disabled' : ''}>
            <span class="key">${'ABCD'[i]}</span><span class="txt">${C.esc(o)}</span></button>`).join('')}
          ${answered ? `<div class="row mt-2"><button class="btn primary" id="mkNextLis">${M.lis.idx + 1 >= s.items.length ? 'Listening done → Reading' : 'Next item →'}</button></div>` : ''}
        </div>` : ''}
      </div>`;
  }

  /* ---------------- reading ---------------- */
  function readingView() {
    const s = window.DATA_READING.sets[0];
    const it = s.items[M.rea.idx];
    const doc = it.doc || { title: '', text: '' };
    const answered = M.rea.answers[M.rea.idx] != null;
    const remaining = Math.max(0, 60 * 60 - Math.floor((Date.now() - M.readStartedAt) / 1000));
    return `
      <div class="exam-bar">
        <span class="badge gold">Mock · Reading</span>
        <span class="badge">${M.rea.idx + 1} / ${s.items.length}</span>
        <span class="spacer"></span>
        <span class="clock ${remaining < 300 ? 'danger' : ''}" id="mkClock">${C.fmtMMSS(remaining)}</span>
      </div>
      <div class="page-head"><span class="kicker">Compréhension écrite</span><h1>Evidence hunting. Never read the whole text first.</h1></div>
      <div class="card">
        <div class="card-h"><h3>${C.esc(doc.title || 'Document')}</h3><span class="badge">${C.esc(it.level)}</span></div>
        <div class="passage">${C.esc(doc.text || '').split('\n').map(p => `<p>${p}</p>`).join('')}</div>
      </div>
      <div class="card">
        <p style="font-family:var(--serif);font-size:1.06rem">${C.esc(it.q)}</p>
        ${it.opts.map((o, i) => `<button class="opt ${answered ? (i === it.a ? 'correct' : i === M.rea.answers[M.rea.idx] ? 'wrong' : 'dim') : ''}" data-a="${i}" ${answered ? 'disabled' : ''}>
          <span class="key">${'ABCD'[i]}</span><span class="txt">${C.esc(o)}</span></button>`).join('')}
        ${answered ? `<div class="row mt-2"><button class="btn primary" id="mkNextRea">${M.rea.idx + 1 >= s.items.length ? 'Reading done → Writing' : 'Next item →'}</button></div>` : ''}
      </div>`;
  }

  /* ---------------- writing ---------------- */
  function writingView() {
    const t = M.writ.task, meta = window.DATA_WRITING.meta.tasks.find(x => x.id === t);
    const txt = M.writ.texts[t] || '';
    const words = C.countWords(txt);
    const cls = words < meta.min ? 'under' : words > meta.max ? 'over' : 'ok';
    const remaining = Math.max(0, 60 * 60 - Math.floor((Date.now() - M.writStartedAt) / 1000));
    return `
      <div class="exam-bar">
        <span class="badge red">Mock · Writing</span>
        <span class="badge">Task ${t} of 3</span>
        <span class="spacer"></span>
        <span class="clock ${remaining < 300 ? 'danger' : ''}" id="mkClock">${C.fmtMMSS(remaining)}</span>
      </div>
      <div class="page-head"><span class="kicker">Expression écrite · ${meta.label}</span><h1>Task ${t}: ${meta.min}–${meta.max} words.</h1>
        <p class="lede">${C.esc(meta.hint)}</p></div>
      <div class="card">
        <div class="editor-wrap">
          <textarea class="editor" id="mkEditor" placeholder="Écrivez ici…">${C.esc(txt)}</textarea>
          <div class="editor-foot">
            <span class="wc ${cls}" id="mkWc">${words} / ${meta.min}–${meta.max}</span>
            <div class="accent-keys">
              ${['é', 'è', 'ê', 'à', 'ç', 'ù', 'î', 'ô', '«', '»'].map(a => `<button type="button" data-acc="${a}">${a}</button>`).join('')}
            </div>
            <span class="spacer"></span>
            <button class="btn sm primary" id="mkNextWrit">${t < 3 ? 'Task ' + (t + 1) + ' →' : 'Writing done → Speaking'}</button>
          </div>
        </div>
        <p class="hint">Word count is a hard rule. Below the minimum or above the maximum, FEI can mark the task “A1 non atteint”.</p>
      </div>`;
  }

  /* ---------------- speaking ---------------- */
  function speakingView() {
    const tasks = window.DATA_SPEAKING.meta.tasks;
    const remaining = Math.max(0, 12 * 60 - Math.floor((Date.now() - M.speakStartedAt) / 1000));
    return `
      <div class="exam-bar">
        <span class="badge green">Mock · Speaking</span>
        <span class="spacer"></span>
        <span class="clock ${remaining < 120 ? 'danger' : ''}" id="mkClock">${C.fmtMMSS(remaining)}</span>
      </div>
      <div class="page-head"><span class="kicker">Expression orale · 12 minutes</span><h1>Three tasks, out loud. Then score yourself honestly.</h1></div>
      <div class="card">
        ${tasks.map(t => `<div class="card flat tight">
          <div class="row between top" style="gap:.6rem;flex-wrap:wrap">
            <div><b>${C.esc(t.label)}</b><p class="muted small" style="margin:.2rem 0 0">${C.esc(t.blurb)}</p></div>
            <span class="badge">${t.prep ? 'prep ' + C.fmtMMSS(t.prep) + ' + ' : ''}${C.fmtMMSS(t.speak)}</span>
          </div>
        </div>`).join('')}
        <div class="note info"><b>Record yourself</b> — phone voice memo is fine. Then listen back once and score yourself 0–20 on each task below.</div>
        <div class="grid g-3 mt-2">
          ${[1, 2, 3].map(i => `<div class="field"><label class="lbl" for="sp${i}">Task ${i} self-score (0–20)</label>
            <input type="number" id="sp${i}" min="0" max="20" step="1" value="${M.speak.self[i] || ''}" placeholder="e.g. 10"></div>`).join('')}
        </div>
        <div class="field"><label class="lbl" for="spNotes">What went wrong — one line per problem</label>
          <textarea id="spNotes" placeholder="e.g. paused 4 seconds after Task 3 question; missed the concession on the second argument…">${C.esc(M.speak.notes)}</textarea></div>
        <button class="btn primary lg" id="mkFinish">Finish the mock → see the report</button>
      </div>`;
  }

  /* ---------------- the report ---------------- */
  function reportView() {
    const r = M.result;
    const target = C.state.profile.target || 7;
    return `
      <div class="page-head">
        <span class="kicker">Full mock · report</span>
        <h1>Readiness: CLB ${r.readiness} <span style="color:var(--muted);font-weight:400">· target CLB ${target}</span></h1>
        <p class="lede">${r.readiness >= target
          ? 'Every skill is at or above your target in this mock. If this is your second such mock, the plan says book the exam.'
          : 'At least one skill is below the target. One skill below the line = the whole attempt is below it. Fix the weakest first — it now gets half your time.'}</p>
      </div>

      <div class="grid g-4" style="margin-bottom:1rem">
        ${C.SKILL_ORDER.map(k => {
          const v = r.nclc[k];
          return `<div class="stat ${v >= target ? 'good' : 'weak'}"><div class="k">${C.SKILLS[k].short}</div>
            <div class="v">CLB ${v}</div>
            <div class="s">${v >= target ? 'at target' : 'gap: ' + (target - v) + ' band(s)'}</div></div>`;
        }).join('')}
      </div>

      <div class="grid g-side">
        <div>
          <div class="card">
            <h3>Weak points report</h3>
            <div class="table-wrap mt-1">
              <table>
                <thead><tr><th>Skill</th><th class="num">Raw</th><th class="num">Score</th><th class="num">CLB</th><th class="num">To target</th></tr></thead>
                <tbody>
                  ${C.SKILL_ORDER.map(k => `<tr>
                    <td>${C.SKILLS[k].short}</td>
                    <td class="num">${r.raw[k] != null ? r.raw[k] : '—'}</td>
                    <td class="num">${r.score[k] != null ? r.score[k] : '—'}</td>
                    <td class="num"><b>${r.nclc[k]}</b></td>
                    <td class="num">${Math.max(0, target - r.nclc[k])}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
            <p class="note-line">Practice estimates only — not an official TCF Canada result. Writing and speaking are self-scored against the rubric; get a tutor or a rubric review before you trust them.</p>
          </div>

          <div class="card">
            <h3>The next 7 days — auto-weighted to your weakest skill</h3>
            <ul class="bullets tight small">
              <li><b>${C.SKILLS[r.weakest].short}</b> gets about half your time from tomorrow.</li>
              <li>Your top error tags: ${r.topTags.length ? r.topTags.map(t => `<span class="badge coral">${C.esc(t)}</span>`).join(' ') : '<span class="muted">none logged yet</span>'}</li>
              <li>${r.todo}</li>
            </ul>
            <a class="btn primary mt-1" href="#/home" data-link>Open tomorrow's flowchart →</a>
          </div>
        </div>

        <div>
          <div class="card flat">
            <h3>Booking readiness</h3>
            <p class="small">${C.esc(C.bookingStatus().detail)}</p>
            <div class="badge ${C.bookingStatus().ready ? 'green' : 'gold'}">${C.esc(C.bookingStatus().label)}</div>
            <p class="note-line">Do not book until two full timed mocks show CLB ${target}+ in all four skills (or three at CLB ${target} and the fourth within one band with 6–8 weeks left). A retake costs the full fee, the whole exam and a waiting period.</p>
          </div>
          <div class="card flat mt-2">
            <h3>Mock history</h3>
            ${C.state.mocks.slice(-6).reverse().map(m => `<div class="row between" style="padding:.3rem 0;font-size:.82rem">
              <span>${C.fmtDate(m.ts)}</span><span class="badge ${m.result.readiness >= target ? 'green' : ''}">CLB ${m.result.readiness}</span></div>`).join('')}
          </div>
        </div>
      </div>`;
  }

  /* ---------------- wiring ---------------- */
  function wire() {
    const host = C.$('#mkRoot');
    if (!host) return;

    C.$('#beginMock', host)?.addEventListener('click', () => {
      M.stage = 'listening'; M.startedAt = Date.now(); paint();
      startClock(remainingSeconds());
    });

    /* listening */
    C.$('#mkPlay', host)?.addEventListener('click', async () => {
      const it = window.DATA_LISTENING.sets[0].items[M.lis.idx];
      M.lis.played[M.lis.idx] = true;
      if (window.Speech && window.Speech.available()) await window.Speech.speak(it.say || it.transcript, 1);
      paint();
    });
    C.$$('.opt', host).forEach(b => b.addEventListener('click', () => {
      const a = Number(b.dataset.a);
      if (M.stage === 'listening') {
        if (M.lis.played[M.lis.idx] === undefined || M.lis.answers[M.lis.idx] != null) return;
        if (!M.lis.played[M.lis.idx]) { C.toast('Play the recording first'); return; }
        M.lis.answers[M.lis.idx] = a;
        const it = window.DATA_LISTENING.sets[0].items[M.lis.idx];
        if (a !== it.a) C.addError(it.q, it.why, 'mock listening', it.type || 'detail');
        paint();
      } else if (M.stage === 'reading') {
        if (M.rea.answers[M.rea.idx] != null) return;
        M.rea.answers[M.rea.idx] = a;
        const it = window.DATA_READING.sets[0].items[M.rea.idx];
        if (a !== it.a) C.addError(it.q, it.why, 'mock reading', it.type || 'evidence');
        paint();
      }
    }));

    C.$('#mkNextLis', host)?.addEventListener('click', () => {
      if (M.lis.idx + 1 >= window.DATA_LISTENING.sets[0].items.length) {
        M.stage = 'reading'; M.readStartedAt = Date.now(); paint(); startClock(remainingSeconds());
      } else { M.lis.idx++; paint(); }
    });
    C.$('#mkNextRea', host)?.addEventListener('click', () => {
      if (M.rea.idx + 1 >= window.DATA_READING.sets[0].items.length) {
        M.stage = 'writing'; M.writStartedAt = Date.now(); paint(); startClock(remainingSeconds());
      } else { M.rea.idx++; paint(); }
    });

    /* writing */
    const ed = C.$('#mkEditor', host);
    if (ed) {
      M.writ.texts[M.writ.task] = M.writ.texts[M.writ.task] || '';
      ed.addEventListener('input', () => {
        M.writ.texts[M.writ.task] = ed.value;
        const meta = window.DATA_WRITING.meta.tasks.find(x => x.id === M.writ.task);
        const w = C.countWords(ed.value);
        const wc = C.$('#mkWc', host);
        if (wc) { wc.textContent = w + ' / ' + meta.min + '–' + meta.max; wc.className = 'wc ' + (w < meta.min ? 'under' : w > meta.max ? 'over' : 'ok'); }
      });
    }
    C.$$('[data-acc]', host).forEach(b => b.addEventListener('click', () => {
      const el = C.$('#mkEditor', host);
      if (!el) return;
      const s = el.selectionStart || 0, e = el.selectionEnd || 0;
      el.value = el.value.slice(0, s) + b.dataset.acc + el.value.slice(e);
      el.selectionStart = el.selectionEnd = s + 1;
      el.focus();
      el.dispatchEvent(new Event('input'));
    }));
    C.$('#mkNextWrit', host)?.addEventListener('click', () => {
      const meta = window.DATA_WRITING.meta.tasks.find(x => x.id === M.writ.task);
      const w = C.countWords(M.writ.texts[M.writ.task] || '');
      if (w < meta.min) { C.toast('Under the minimum (' + w + '/' + meta.min + ') — continue, but count it as a fail.'); }
      if (M.writ.task < 3) { M.writ.task++; paint(); }
      else { M.stage = 'speaking'; M.speakStartedAt = Date.now(); paint(); startClock(remainingSeconds()); }
    });

    /* speaking */
    [1, 2, 3].forEach(i => {
      C.$('#sp' + i, host)?.addEventListener('input', e => { M.speak.self[i] = Math.max(0, Math.min(20, Number(e.target.value) || 0)); });
    });
    C.$('#spNotes', host)?.addEventListener('input', e => { M.speak.notes = e.target.value; });

    C.$('#mkFinish', host)?.addEventListener('click', finishMock);
  }

  function remainingSeconds() {
    const now = Date.now();
    const start = M.stage === 'listening' ? M.startedAt : M.stage === 'reading' ? M.readStartedAt : M.stage === 'writing' ? M.writStartedAt : M.speakStartedAt;
    const limit = M.stage === 'listening' ? 35 * 60 : M.stage === 'reading' ? 60 * 60 : M.stage === 'writing' ? 60 * 60 : 12 * 60;
    return Math.max(0, limit - Math.floor((now - (start || now)) / 1000));
  }
  let clockTimer = null;
  function startClock(secs) {
    if (clockTimer) clearInterval(clockTimer);
    let left = secs;
    clockTimer = setInterval(() => {
      left--;
      const el = C.$('#mkClock');
      if (!el) { clearInterval(clockTimer); clockTimer = null; return; }
      el.textContent = C.fmtMMSS(left);
      el.className = 'clock' + (left < 300 ? ' danger' : '');
      if (left <= 0) { clearInterval(clockTimer); clockTimer = null; C.toast('Time is up on this section'); }
    }, 1000);
  }

  /* ---------------- scoring the mock ---------------- */
  function finishMock() {
    const lisSet = window.DATA_LISTENING.sets[0], reaSet = window.DATA_READING.sets[0];
    const lisCorrect = Object.keys(M.lis.answers).filter(i => M.lis.answers[i] === lisSet.items[i].a).length;
    const reaCorrect = Object.keys(M.rea.answers).filter(i => M.rea.answers[i] === reaSet.items[i].a).length;
    const lis699 = C.estimate699(lisCorrect, lisSet.items.length);
    const rea699 = C.estimate699(reaCorrect, reaSet.items.length);
    const lisN = C.toNCLC('listening', lis699), reaN = C.toNCLC('reading', rea699);

    /* writing: rubric estimate from the three texts */
    const wTasks = window.DATA_WRITING.meta.tasks;
    let wScore = 0, wRaw = [];
    [1, 2, 3].forEach(id => {
      const meta = wTasks.find(x => x.id === id);
      const txt = M.writ.texts[id] || '';
      const words = C.countWords(txt);
      let s = 0;
      if (words >= meta.min && words <= meta.max) s += 6;
      else if (words >= meta.min * 0.7) s += 3;
      const rep = window.Rules ? window.Rules.analyze(txt, { task: meta }) : null;
      if (rep) {
        s += Math.min(4, (rep.connectors ? rep.connectors.length : 0));
        s += Math.min(4, rep.tenses ? rep.tenses.length * 2 : 0);
        s += rep.failed ? Math.max(0, 4 - rep.failed) : 4;
      }
      s = Math.min(7, Math.round(s * 0.7));
      wRaw.push(s);
      wScore += s;
    });
    const w20 = Math.max(0, Math.min(20, Math.round(wScore / 3)));
    const wN = C.toNCLC('writing', w20);

    const sp = [1, 2, 3].reduce((a, i) => a + (M.speak.self[i] || 0), 0);
    const s20 = Math.round(sp / 3);
    const sN = C.toNCLC('speaking', s20);

    const nclc = { listening: lisN, reading: reaN, writing: wN, speaking: sN };
    const readiness = Math.min(...Object.values(nclc));
    const weakest = C.SKILL_ORDER.slice().sort((a, b) => nclc[a] - nclc[b])[0];
    const tags = Object.keys(C.state.mistakeTags).sort((a, b) => C.state.mistakeTags[b] - C.state.mistakeTags[a]).slice(0, 3);
    const target = C.state.profile.target || 7;

    M.result = {
      nclc, readiness, weakest,
      raw: { listening: lisCorrect + '/' + lisSet.items.length, reading: reaCorrect + '/' + reaSet.items.length, writing: wRaw.join('+') + '/21', speaking: sp + '/60' },
      score: { listening: lis699, reading: rea699, writing: w20, speaking: s20 },
      topTags: tags,
      todo: nclc[weakest] >= target
        ? 'Hold the level: one timed section a day and a mock every 1–2 weeks until exam day.'
        : 'Do the ' + C.SKILLS[weakest].short.toLowerCase() + ' drills in the flowchart for the next seven days, then sit one timed set.'
    };

    C.state.mocks.push({ id: C.uid(), ts: Date.now(), result: M.result, texts: M.writ.texts, speak: M.speak });
    C.state.diag = C.state.diag || {};
    C.state.diag.nclc = nclc;
    C.state.diag.source = 'mock';
    C.save();
    C.logSession({ skill: 'study', kind: 'mock', minutes: 167, detail: 'Full mock — readiness CLB ' + readiness });
    C.syncBadges();
    M.stage = 'report';
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    paint();
  }
})();
