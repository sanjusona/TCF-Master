/* ============================================================
   pages/tests.js — the test hub + the daily quiz
   POC p22: daily quiz 10q, listening single-play, reading timed,
   every test on one page, every wrong answer to the mistake log.
   "You are here" vs the CLB 7 line after every test.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  /* ================= the test hub ================= */
  window.Pages.tests = {
    title: 'Tests',
    render() {
      const st = C.state;
      const nclc = P.nclcNow();
      const target = st.profile.target || 7;
      const lis = window.DATA_LISTENING.sets, rea = window.DATA_READING.sets;
      const last = st.attempts.slice(-6).reverse();

      return `
        <div class="page-head">
          <span class="kicker">Quizzes, skill tests, full mock</span>
          <h1>Prove it. Then repair it.</h1>
          <p class="lede">Every test you sit here writes its wrong answers into your mistake log and reshapes tomorrow's flowchart. Answer everything — there is no penalty for a wrong answer, only for a blank.</p>
        </div>

        <div class="grid g-4" style="margin-bottom:1rem">
          ${C.SKILL_ORDER.map(k => {
            const v = nclc ? nclc[k] : null;
            const cls = v == null ? '' : v >= target ? 'good' : 'weak';
            return `<div class="stat ${cls}"><div class="k">${C.SKILLS[k].short} · estimated</div>
              <div class="v">${v == null ? '—' : 'CLB ' + v}</div>
              <div class="s">${v == null ? 'not tested yet' : (v >= target ? 'at target' : (target - v) + ' band(s) to CLB ' + target)}</div></div>`;
          }).join('')}
        </div>

        <div class="grid g-side">
          <div>
            <div class="card accent">
              <div class="card-h"><h3>Daily quiz — 10 mixed questions</h3><span class="badge teal">10 min</span></div>
              <p class="muted small">Listening, reading, grammar and vocabulary mixed. Instant explanation in plain English. This is the "prove it" step of your flowchart.</p>
              <a class="btn primary" href="#/quiz?n=10" data-link>Start the daily quiz →</a>
            </div>

            <h3 style="margin:1.2rem 0 .5rem">Listening tests <span class="muted small" style="font-weight:400">· single-play, question after the audio</span></h3>
            <div class="stack">
              ${lis.map(s => {
                const best = st.attempts.filter(a => a.kind === 'listening' && a.setId === s.id).sort((a, b) => b.correct - a.correct)[0];
                return `<div class="card tight">
                  <div class="row between top" style="flex-wrap:wrap;gap:.5rem">
                    <div style="flex:1;min-width:220px">
                      <div class="row" style="gap:.4rem;margin-bottom:.2rem"><span class="badge blue">${C.esc(s.level)}</span><span class="badge">${s.items.length} items</span>${best ? `<span class="badge green">best ${best.correct}/${best.total}${best.score699 ? ' · ' + best.score699 + '/699' : ''}</span>` : ''}</div>
                      <b>${C.esc(s.title)}</b>
                      <p class="muted small" style="margin:.2rem 0 0">${C.esc(s.blurb || '')}</p>
                    </div>
                    <div class="row" style="gap:.4rem;flex-wrap:wrap">
                      <a class="btn sm" href="#/listening?set=${s.id}&mode=practice" data-link>Practice</a>
                      <a class="btn sm primary" href="#/listening?set=${s.id}&mode=test" data-link>Timed set →</a>
                    </div>
                  </div>
                </div>`;
              }).join('')}
            </div>

            <h3 style="margin:1.2rem 0 .5rem">Reading tests <span class="muted small" style="font-weight:400">· 90 seconds a question</span></h3>
            <div class="stack">
              ${rea.map(s => {
                const best = st.attempts.filter(a => a.kind === 'reading' && a.setId === s.id).sort((a, b) => b.correct - a.correct)[0];
                return `<div class="card tight">
                  <div class="row between top" style="flex-wrap:wrap;gap:.5rem">
                    <div style="flex:1;min-width:220px">
                      <div class="row" style="gap:.4rem;margin-bottom:.2rem"><span class="badge gold">${C.esc(s.level)}</span><span class="badge">${s.items.length} items</span>${best ? `<span class="badge green">best ${best.correct}/${best.total}${best.score699 ? ' · ' + best.score699 + '/699' : ''}</span>` : ''}</div>
                      <b>${C.esc(s.title)}</b>
                      <p class="muted small" style="margin:.2rem 0 0">${C.esc(s.blurb || '')}</p>
                    </div>
                    <div class="row" style="gap:.4rem;flex-wrap:wrap">
                      <a class="btn sm" href="#/reading?set=${s.id}&mode=practice" data-link>Practice</a>
                      <a class="btn sm primary" href="#/reading?set=${s.id}&mode=test" data-link>Timed set →</a>
                    </div>
                  </div>
                </div>`;
              }).join('')}
            </div>
          </div>

          <div>
            <div class="card gold">
              <div class="card-h"><h3>The full mock</h3><span class="badge gold">2 h 47</span></div>
              <p class="muted small">Exact timing: listening 35 min · reading 60 min · writing 60 min · speaking 12 min. No pause, single play. Ends with the NCLC estimate, the weak points, and the booking-readiness check.</p>
              <a class="btn primary" href="#/mock" data-link>Start the full mock →</a>
              <p class="note-line">${C.state.mocks.length} mock${C.state.mocks.length === 1 ? '' : 's'} on record · booking needs two at CLB ${target}+ in all four skills.</p>
            </div>

            <div class="card" style="margin-top:.9rem">
              <h3>Recent attempts</h3>
              ${last.length ? last.map(a => `<div class="row between" style="padding:.35rem 0;border-bottom:1px solid var(--line-2);font-size:.82rem;gap:.5rem">
                  <span><b>${C.esc(a.kind)}</b>${a.setId ? ' · ' + C.esc(a.setId) : ''}</span>
                  <span class="badge ${a.correct != null && a.total ? (a.correct / a.total >= 0.6 ? 'green' : '') : ''}">${a.correct != null ? a.correct + '/' + a.total : '·'}${a.score699 ? ' · ' + a.score699 : ''}</span>
                  <span class="muted">${C.fmtDate(a.ts)}</span>
                </div>`).join('') : '<p class="muted small">Nothing yet. The daily quiz is the easiest start.</p>'}
            </div>
          </div>
        </div>`;
    }
  };

  /* ================= the daily quiz ================= */
  let qState = null;

  window.Pages.quiz = {
    title: 'Daily quiz',
    render() { return `<div id="qzRoot"></div>`; },
    mount(root) { startQuiz(); }
  };

  function startQuiz() {
    const host = C.$('#qzRoot');
    if (!host) return;
    const n = Math.max(5, Math.min(20, Number((location.hash.split('n=')[1] || 10))));
    const all = window.DATA_QUIZ.ITEMS.slice();
    // deterministic-ish shuffle by date so a day's quiz is stable
    const daySeed = C.today().split('-').join('') | 0;
    all.sort((a, b) => ((a.q.length * 31 + daySeed) % 97) - ((b.q.length * 31 + daySeed) % 97));
    const items = all.slice(0, n);
    qState = { items, idx: 0, correct: 0, misses: [], answered: false, chosen: null };
    paintQuestion(host);
  }

  function paintQuestion(host) {
    const q = qState.items[qState.idx];
    if (!q) return paintResult(host);
    host.innerHTML = `
      <div class="exam-bar">
        <a class="btn sm ghost" href="#/tests" data-link>← Tests</a>
        <span class="badge teal">Daily quiz</span>
        <span class="badge">${qState.idx + 1} / ${qState.items.length}</span>
        <span class="badge">${C.esc(q.level)}</span>
        <span class="spacer"></span>
        <span class="badge ${qState.correct >= qState.idx * 0.6 ? 'green' : ''}">${qState.correct} correct</span>
      </div>
      <div class="card">
        <div class="bar" style="margin-bottom:.9rem"><i style="width:${(qState.idx / qState.items.length) * 100}%"></i></div>
        <span class="eyebrow">${C.esc(q.skill)} · ${C.esc(q.theme)}</span>
        <p style="font-family:var(--serif);font-size:1.12rem;margin:.4rem 0 .9rem">${C.esc(q.q)}</p>
        ${q.opts.map((o, i) => `<button class="opt ${qState.answered ? (i === q.a ? 'correct' : i === qState.chosen ? 'wrong' : 'dim') : ''}" data-a="${i}" ${qState.answered ? 'disabled' : ''}>
          <span class="key">${'ABCD'[i]}</span><span class="txt">${C.esc(o)}</span></button>`).join('')}
        ${qState.answered ? `<div class="explain ${qState.chosen === q.a ? 'ok' : 'no'}">
            <b>${qState.chosen === q.a ? 'Correct.' : 'Not this time.'}</b> ${C.esc(q.why)}
          </div>
          <div class="row mt-2"><button class="btn primary" id="nextQ">${qState.idx + 1 >= qState.items.length ? 'See the result →' : 'Next question →'}</button></div>` : ''}
      </div>`;
    wireQuestion(host);
  }

  function wireQuestion(host) {
    C.$$('.opt', host).forEach(b => b.addEventListener('click', () => {
      if (qState.answered) return;
      const q = qState.items[qState.idx];
      qState.chosen = Number(b.dataset.a);
      qState.answered = true;
      if (qState.chosen === q.a) qState.correct++;
      else {
        qState.misses.push({ q: q.q, why: q.why, tag: q.trap, level: q.level });
        C.addError(q.q, q.why, 'quiz', q.trap);
      }
      paintQuestion(host);
    }));
    C.$('#nextQ', host)?.addEventListener('click', () => {
      qState.idx++; qState.answered = false; qState.chosen = null;
      paintQuestion(host);
    });
  }

  function paintResult(host) {
    const total = qState.items.length;
    const pct = Math.round(qState.correct / total * 100);
    const band = pct >= 80 ? 'Strong' : pct >= 60 ? 'Solid' : pct >= 40 ? 'Getting there' : 'Foundation week';
    C.state.attempts.push({ id: C.uid(), ts: Date.now(), kind: 'quiz', correct: qState.correct, total, pct, misses: qState.misses.length });
    C.save();
    C.logSession({ skill: 'study', kind: 'quiz', minutes: 10, detail: 'Daily quiz ' + qState.correct + '/' + total });
    C.syncBadges();

    host.innerHTML = `
      <div class="page-head"><span class="kicker">Daily quiz · result</span><h1>${qState.correct} / ${total} <span style="color:var(--muted);font-weight:400">· ${band}</span></h1></div>
      <div class="grid g-3" style="margin-bottom:1rem">
        <div class="stat ${pct >= 60 ? 'good' : 'weak'}"><div class="k">Score</div><div class="v">${pct}%</div><div class="s">${qState.correct} of ${total}</div></div>
        <div class="stat"><div class="k">To repair</div><div class="v">${qState.misses.length}<small> items</small></div><div class="s">added to your mistake log</div></div>
        <div class="stat"><div class="k">Next</div><div class="v" style="font-size:1.05rem">${qState.misses.length ? 'Repair the misses' : 'Move on'}</div><div class="s">they return in tomorrow's quiz</div></div>
      </div>
      ${qState.misses.length ? `<div class="card">
        <h3>Three things to repair tomorrow</h3>
        ${qState.misses.slice(0, 3).map(m => `<div class="row between top" style="padding:.5rem 0;border-bottom:1px solid var(--line-2);gap:.6rem">
            <div style="flex:1"><b style="font-size:.92rem">${C.esc(m.q.slice(0, 110))}${m.q.length > 110 ? '…' : ''}</b>
            <div class="muted small">${C.esc(m.why)}</div></div>
            <span class="badge coral">${C.esc(m.tag)}</span>
          </div>`).join('')}
      </div>` : ''}
      <div class="row" style="gap:.5rem;flex-wrap:wrap">
        <a class="btn primary" href="#/home" data-link>Back to today's flowchart →</a>
        <a class="btn outline" href="#/tests" data-link>All tests</a>
        <a class="btn ghost" href="#/progress" data-link>Progress &amp; mistake log</a>
      </div>`;
  }
})();

/* ============================================================
   Tests hub — supplemental "Same page, no hunting" block
   (POC p31: daily quiz, listening, reading, writing, speaking,
   full mock, progress all reachable from one screen.)
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  const orig = window.Pages.tests && window.Pages.tests.render;
  if (!orig) return;
  window.Pages.tests.render = function () {
    const html = orig.apply(this, arguments);
    const extra = `
      <div class="card flat" style="margin-top:1rem">
        <div class="card-h"><h3>Everything on one page</h3><span class="badge">no hunting</span></div>
        <div class="grid g-3" style="margin-top:.6rem">
          <a class="btn outline" href="#/writing" data-link>✎ Writing — 3 tasks, 60 min →</a>
          <a class="btn outline" href="#/speaking" data-link>🎙 Speaking — 3 tasks, 12 min →</a>
          <a class="btn outline" href="#/flashcards" data-link>📇 SRS flashcards →</a>
          <a class="btn outline" href="#/mock" data-link>⏱ Full mock — 35/60/60/12 →</a>
          <a class="btn outline" href="#/progress?tab=converter" data-link>🔁 NCLC converter →</a>
          <a class="btn outline" href="#/progress?tab=mistakes" data-link>🩹 Mistake log →</a>
        </div>
        <p class="hint" style="margin-top:.6rem">Every route above returns you to the dashboard flowchart when you press back — nothing traps you in a sub-app.</p>
      </div>`;
    return html.replace(/<\/div>\s*$/, extra + '</div>');
  };
})();
