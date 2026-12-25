/* ============================================================
   pages/home.js — Today. The flowchart is the product.
   POC p20: Listen → Shadow → Learn → Produce → Quiz/Test → Done
   Every node is one big tappable card with minutes, material and a checkbox.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  const ICON = { listen: '🎧', speak: '🎙️', study: '📖', write: '✍️', vocab: '🃏', quiz: '⚡', test: '⏱️', zero: '🎬' };

  window.Pages.home = {
    title: 'Today',
    render() {
      const st = C.state;
      if (!st.profile.set) return welcome();

      const date = C.today();
      const day = P.flowDay(date);
      const prog = P.dayProgress(date);
      const diag = st.diag;
      const nclc = P.nclcNow();
      const target = st.profile.target || 7;
      const weak = P.weakestSkill();
      const mins = C.minutesToday();
      const daysToExam = st.profile.examDate ? Math.ceil((new Date(st.profile.examDate + 'T12:00:00') - Date.now()) / 86400000) : null;
      const week = P.planWeekNow();
      const cw = P.courseWeekNow();
      const phase = P.phaseOf(cw);
      const wk = P.weekByNumber(cw);
      const ramp = P.onRamp();

      return `
        <div class="page-head">
          <span class="kicker">${ramp ? 'On-ramp · day ' + P.rampDay() + ' of 60' : 'Week ' + week + ' of ' + P.totalWeeks() + ' · ' + phase.name}</span>
          <h1>${st.profile.name ? 'Bonjour, ' + C.esc(st.profile.name) + '.' : 'Bonjour.'} <span style="color:var(--muted);font-weight:400">Here is today.</span></h1>
          <p class="lede">${ramp
            ? 'You are still building the foundation. One day, one video, one spoken answer — the roadmap takes over on day 60.'
            : C.esc(wk.title) + ' · ' + C.esc(wk.exam)}</p>
        </div>

        <div class="grid g-4" style="margin-bottom:1rem">
          <div class="stat"><div class="k">Streak</div><div class="v">${st.streak.count || 0}<small> days</small></div><div class="s">${mins ? mins + ' min logged today' : 'Nothing logged yet today'}</div></div>
          <div class="stat"><div class="k">Today</div><div class="v">${prog.done}<small> / ${day.nodes.length} nodes</small></div><div class="s">${day.total} minutes planned</div></div>
          <div class="stat"><div class="k">This week</div><div class="v">${C.fmtHours(C.minutesLast7())}</div><div class="s">Target ${C.fmtHours(Math.round((st.profile.hoursPerDay || 2) * 6 * 60))}</div></div>
          ${daysToExam != null
            ? `<div class="stat"><div class="k">Days to exam</div><div class="v">${daysToExam}</div><div class="s">${new Date(st.profile.examDate + 'T12:00:00').toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</div></div>`
            : `<div class="stat weak"><div class="k">Exam date</div><div class="v">—</div><div class="s">Book only after two mocks at target</div></div>`}
        </div>

        <div class="grid g-side">
          <div>
            <div class="card-h" style="margin-bottom:.5rem">
              <h2 style="margin:0">Today's flowchart</h2>
              <span class="badge ${day.isMini ? 'gold' : 'teal'}">${day.isMini ? '20-minute mode' : day.total + ' min'}</span>
            </div>
            <div class="steps-legend" style="margin-bottom:.6rem">
              <span>1 LISTEN</span><span class="sep">→</span><span>2 SHADOW</span><span class="sep">→</span><span>3 LEARN</span><span class="sep">→</span><span>4 PRODUCE</span><span class="sep">→</span><span>5 QUIZ / TEST</span><span class="sep">→</span><span>DONE</span>
            </div>
            ${day.isMini ? `<div class="note warn" style="margin-bottom:.7rem">${C.esc(day.miniNote)}</div>` : ''}
            <div class="flow">
              ${day.nodes.map((n, i) => nodeCard(n, i, day)).join('')}
            </div>

            <div class="row mt-2" style="flex-wrap:wrap;gap:.5rem">
              ${prog.done < day.nodes.length
                ? `<button class="btn primary big-tap" id="doneAll">Mark all done — ${day.total} min</button>`
                : `<div class="note ok" style="flex:1"><b>Day complete.</b> Streak ${st.streak.count || 0} · ${mins} min logged. Come back tomorrow — the plan slides if you miss one.</div>`}
              <button class="btn outline" id="miniMode">${day.isMini ? 'Full day instead' : '20-minute bad day'}</button>
            </div>
            <p class="hint">Missed a day? The flowchart slides — it never doubles tomorrow's homework.</p>
          </div>

          <div>
            ${!diag ? `
              <div class="card accent" style="margin-bottom:.9rem">
                <div class="card-h"><h3>First: your real baseline</h3><span class="badge teal">15 min</span></div>
                <p class="muted small">The plan can only weight your weakest skill once it knows which one that is. Take the timed placement + diagnostic.</p>
                <a class="btn primary" href="#/onboarding?redo=1" data-link>Run the diagnostic →</a>
              </div>` : ''}

            <div class="card" style="margin-bottom:.9rem">
              <div class="card-h"><h3>Your levels</h3><a class="btn ghost sm" href="#/progress" data-link>Details</a></div>
              <div class="dials">
                ${C.SKILL_ORDER.map(k => {
                  const v = nclc ? nclc[k] : null;
                  const cls = v == null ? '' : v >= target ? 'at' : 'below';
                  return `<div class="dial ${cls}">
                    <div class="v">${v == null ? '—' : v}</div>
                    <div class="k">${C.SKILLS[k].short}</div>
                    <div class="s">${v == null ? 'no data yet' : (v >= target ? 'at CLB ' + v : 'gap: ' + (target - v) + ' to CLB ' + target)}</div>
                  </div>`;
                }).join('')}
              </div>
              <p class="note-line">${weak ? 'Weakest skill: <b>' + C.SKILLS[weak].short + '</b> — it now gets about half of your time.' : 'Run the diagnostic to find your weakest skill.'}</p>
            </div>

            <div class="card flat">
              <h3>Quick actions</h3>
              <div class="stack mt-1">
                <a class="btn outline sm" href="#/tests" data-link>Daily quiz &amp; skill tests →</a>
                <a class="btn outline sm" href="#/writing" data-link>Writing studio →</a>
                <a class="btn outline sm" href="#/speaking" data-link>Speaking studio →</a>
                <a class="btn outline sm" href="#/flashcards" data-link>Flashcards (${C.dueCards().length} due) →</a>
                <a class="btn outline sm" href="#/learn" data-link>Say it French — alphabet to reading →</a>
              </div>
            </div>
          </div>
        </div>`;
    },
    mount(root) {
      const date = C.today();
      const day = P.flowDay(date);

      C.$$('.flow-step', root).forEach(el => {
        el.addEventListener('click', () => {
          const id = el.dataset.node;
          const n = day.nodes.find(x => x.id === id);
          if (!n) return;
          if (n.kind === 'zero' || n.zeroDay) { location.hash = '#/zero-day/' + n.zeroDay; return; }
          if (n.kind === 'quiz' || /quiz/i.test(n.title || '')) { location.hash = '#/quiz?n=10'; return; }
          if (n.kind === 'test' || /mock|timed set/i.test(n.title || '')) { location.hash = '#/tests'; return; }
          if (n.kind === 'vocab') { location.hash = '#/flashcards'; return; }
          if (n.kind === 'speak') { location.hash = '#/speaking'; return; }
          if (n.kind === 'write') { location.hash = '#/writing'; return; }
          if (/listen/i.test(n.title || '') && n.skill === 'listening') { location.hash = '#/listening?set=lis-a&mode=practice'; return; }
          if (/read/i.test(n.title || '') && n.skill === 'reading') { location.hash = '#/reading?set=rea-a&mode=practice'; return; }
          location.hash = '#/node?date=' + date + '&id=' + encodeURIComponent(id);
        });
      });

      C.$('#doneAll', root)?.addEventListener('click', () => {
        /* pass the zero-task mapping so "Mark all done" also advances the
           60-day on-ramp (markNode syncs zeroProgress when zero is given) */
        day.nodes.forEach(n => P.markNode(date, n.id, 'done', n.minutes,
          n.zeroDay != null ? { day: n.zeroDay, task: n.zeroTask } : null));
        C.logSession({ skill: 'study', kind: 'day', minutes: day.total, detail: 'Day complete — ' + day.nodes.length + ' nodes' });
        C.toast('Day complete — ' + C.minutesToday() + ' min today');
        window.App.reload();
      });

      C.$('#miniMode', root)?.addEventListener('click', () => {
        P.setDayMode(date, day.isMini ? 'full' : 'mini');
        C.toast(day.isMini ? 'Full day again' : '20-minute mode — streak preserved');
        window.App.reload();
      });
    }
  };

  function nodeCard(n, i, day) {
    const done = n.status === 'done';
    return `<button class="flow-step ${done ? 'done' : ''}" data-node="${C.esc(n.id)}">
      <span class="num">${done ? '✓' : i + 1}</span>
      <span class="body">
        <span class="title">${C.esc(n.title)}</span>
        <span class="meta">
          <span class="badge">${ICON[n.kind] || '•'} ${C.SKILLS[n.skill] ? C.SKILLS[n.skill].short : n.skill === 'quiz' ? 'Quiz' : n.skill === 'vocab' ? 'Vocab' : n.skill === 'test' ? 'Test' : n.kind === 'zero' ? 'On-ramp' : 'Do'}</span>
          <span class="badge">${n.minutes} min</span>
          ${n.slot ? `<span class="slot">${C.esc(n.slot)}</span>` : ''}
        </span>
      </span>
      <span class="go">${done ? '✓ done' : 'Open →'}</span>
    </button>`;
  }

  /* ---------- first run ---------- */
  function welcome() {
    return `
      <div class="page-head">
        <span class="kicker">One-place destination · ABCD to CLB 7–8</span>
        <h1>From your first French sound to a CLB 7–8 mock.</h1>
        <p class="lede">One dashboard, one daily flowchart, four skills. It starts with ears and it ends with two full timed mocks at your target. No hunting, no 40 tabs, no guaranteed-CLB-7 claims.</p>
      </div>

      <div class="grid g-3" style="margin-bottom:1.2rem">
        <div class="card"><span class="brand-mark" style="border-radius:12px;margin-bottom:.6rem">4</span>
          <h3>Four skills, one dashboard</h3><p class="muted small">Listening, reading, writing, speaking — every score on the same page, per skill, against the CLB 7 line.</p></div>
        <div class="card"><span class="brand-mark" style="border-radius:12px;margin-bottom:.6rem;background:var(--coral)">600h</span>
          <h3>Honest zero-to-CLB-7 math</h3><p class="muted small">Hours decide the timeline, not wishlisting. Pick your hours; the engine shows the level they actually reach.</p></div>
        <div class="card"><span class="brand-mark" style="border-radius:12px;margin-bottom:.6rem;background:var(--gold)">1 tap</span>
          <h3>Today's flowchart</h3><p class="muted small">Open the site, see today's steps, tap each one, finish, tick it. That is the whole interaction.</p></div>
      </div>

      <div class="card accent">
        <div class="row between top" style="flex-wrap:wrap;gap:.8rem">
          <div style="flex:1;min-width:240px">
            <h2 style="margin-bottom:.25rem">Answer five quick questions and your plan starts today.</h2>
            <p class="muted small" style="margin:0">Your level · hours per day · target CLB · deadline · home setup. That is enough to generate the whole course and today's first flowchart.</p>
          </div>
          <div class="row" style="gap:.5rem;flex-wrap:wrap">
            <a class="btn primary lg" href="#/onboarding" data-link>Start →</a>
            <a class="btn outline lg" href="#/plans" data-link>See the six plans</a>
          </div>
        </div>
      </div>

      <div class="grid g-2">
        <div class="card flat">
          <h3>What is TCF Canada?</h3>
          <ul class="bullets small">
            <li>Four compulsory tests, 2 h 47 in total, run by France Éducation international and accepted by IRCC for Express Entry.</li>
            <li>Listening 39 MCQs / 35 min /699 — audio plays once, the question comes <em>after</em>.</li>
            <li>Reading 39 MCQs / 60 min /699 — difficulty rises A1 to C2, no penalty, answer everything.</li>
            <li>Writing 3 tasks / 60 min /20 — 60–120, 120–150, 120–180 words.</li>
            <li>Speaking 3 tasks / 12 min /20 — 2 min, 2 min prep + 3 min 30, 4 min 30.</li>
            <li><b>No grammar section.</b> That belongs to TCF tout public. This site does not build one.</li>
          </ul>
        </div>
        <div class="card flat">
          <h3>The lines that matter</h3>
          <div class="table-wrap" style="margin-top:.5rem">
            <table>
              <thead><tr><th>NCLC</th><th class="num">Listening</th><th class="num">Reading</th><th class="num">Writing</th><th class="num">Speaking</th></tr></thead>
              <tbody>
                <tr><td><b>7</b> target</td><td class="num">458–502</td><td class="num">453–498</td><td class="num">10–11</td><td class="num">10–11</td></tr>
                <tr><td><b>8</b> stretch</td><td class="num">503–522</td><td class="num">499–523</td><td class="num">12–13</td><td class="num">12–13</td></tr>
              </tbody>
            </table>
          </div>
          <p class="note-line">One skill below the line = the whole attempt is below it. The classic trap: speaking 9/20 = CLB 6, one point short.</p>
        </div>
      </div>`;
  }
})();
