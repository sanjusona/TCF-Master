/* ============================================================
   pages/onboarding.js — five questions, ten placement items, one honest plan
   POC p20: 5 questions (level self-check + 10-item placement quiz,
   hours/day, target CLB, deadline, toddler/tutor/Romance background)
   → plan A–F assigned with an honest warning if the maths fails → Day 1.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.onboarding = {
    title: 'Set up',
    render() {
      if (!st) {
        st = {
          step: (location.hash.includes('redo') && C.state.profile.set) ? 'quiz' : 'who',
          name: C.state.profile.name || '',
          level: C.state.profile.level || 'A0',
          hours: C.state.profile.hoursPerDay || 2,
          target: C.state.profile.target || 7,
          months: C.state.profile.deadlineMonths || 6,
          toddler: !!C.state.profile.toddler,
          romance: !!C.state.profile.romance,
          priorFrench: !!C.state.profile.priorFrench,
          tutor: !!C.state.profile.tutor,
          qIdx: 0, qScore: 0, quizDone: false,
          result: null
        };
        if (st.step === 'quiz') st.qIdx = 0;
      }
      return `<div id="obRoot"></div>`;
    },
    mount(root) { paint(); }
  };

  function paint() {
    const host = C.$('#obRoot');
    if (!host) return;
    host.innerHTML = st.step === 'who' ? whoView() : st.step === 'quiz' ? quizView() : resultView();
    wire();
  }

  /* ---------- step 1: the five questions ---------- */
  function whoView() {
    return `
      <div class="page-head">
        <span class="kicker">Step 1 of 2 · the five questions</span>
        <h1>Tell me where you are. I will do the arithmetic.</h1>
        <p class="lede">Nothing here is a sales question. The answers decide one of six plans and the size of your daily blocks — and if the hours do not reach your target, the site says so on the next screen.</p>
      </div>

      <div class="card">
        <div class="field"><label class="lbl" for="obName">First name (optional)</label>
          <input type="text" id="obName" value="${C.esc(st.name)}" placeholder="Ana" autocomplete="given-name"></div>

        <div class="field">
          <span class="lbl">1 · Where are you starting?</span>
          <div class="choices" id="cLevel">
            ${[['A0', 'A0', 'nothing yet'], ['A1', 'A1', 'a few words'], ['A2', 'A2', 'simple situations'], ['B1', 'B1', 'a conversation'], ['B2', 'B2', 'comfortable'], ['C1', 'C1', 'fluent']].map(([v, l, d]) =>
              `<button type="button" class="choice" data-v="${v}" aria-pressed="${st.level === v}">${l}<small>${d}</small></button>`).join('')}
          </div>
        </div>

        <div class="field">
          <span class="lbl">2 · Realistically, how many hours a day can you give this?</span>
          <div class="choices" id="cHours">
            ${[['0.5', '30 min', 'gentle'], ['1', '1 hour', 'balanced'], ['2', '2 hours', 'steady'], ['3', '3 hours', 'intensive'], ['4', '4+ hours', 'sprint']].map(([v, l, d]) =>
              `<button type="button" class="choice" data-v="${v}" aria-pressed="${Number(st.hours) === Number(v)}">${l}<small>${d}</small></button>`).join('')}
          </div>
          <p class="hint">Be honest here — this is the single number the whole timeline depends on.</p>
        </div>

        <div class="field">
          <span class="lbl">3 · What is your target?</span>
          <div class="choices" id="cTarget">
            ${[['5', 'CLB 5', 'first step'], ['7', 'CLB 7', 'Express Entry'], ['8', 'CLB 8', 'extra CRS']].map(([v, l, d]) =>
              `<button type="button" class="choice" data-v="${v}" aria-pressed="${st.target === Number(v)}">${l}<small>${d}</small></button>`).join('')}
          </div>
        </div>

        <div class="field">
          <span class="lbl">4 · What is your deadline, in months?</span>
          <div class="choices" id="cMonths">
            ${[['3', '3 months'], ['4', '4 months'], ['6', '6 months'], ['9', '9 months'], ['12', '12 months'], ['18', '18 months'], ['24', '2 years']].map(([v, l]) =>
              `<button type="button" class="choice" data-v="${v}" aria-pressed="${st.months === Number(v)}">${l}<small>my real deadline</small></button>`).join('')}
          </div>
        </div>

        <div class="field">
          <span class="lbl">5 · Your home setup — each one changes the maths</span>
          <div class="switch">
            <div><div class="t">A toddler at home</div><div class="d">Short blocks, nap-time writing, after-bed speaking</div></div>
            <button type="button" class="tog" id="swToddler" aria-checked="${st.toddler}" aria-label="Toddler at home"></button>
          </div>
          <div class="switch">
            <div><div class="t">A Romance language already (Spanish / Portuguese / Italian)</div><div class="d">Cuts the hours needed by about 18%</div></div>
            <button type="button" class="tog" id="swRomance" aria-checked="${st.romance}" aria-label="Romance language"></button>
          </div>
          <div class="switch">
            <div><div class="t">Some school French in the past</div><div class="d">Cuts the hours by about 12%</div></div>
            <button type="button" class="tog" id="swPrior" aria-checked="${st.priorFrench}" aria-label="Prior French"></button>
          </div>
          <div class="switch">
            <div><div class="t">A tutor or conversation partner, weekly or more</div><div class="d">The single biggest accelerator in every testimonial</div></div>
            <button type="button" class="tog" id="swTutor" aria-checked="${st.tutor}" aria-label="Tutor"></button>
          </div>
        </div>

        <div class="row mt-2" style="gap:.5rem;flex-wrap:wrap">
          <button class="btn primary lg" id="toQuiz">Next: 10-item placement →</button>
          <a class="btn ghost" href="#/home" data-link>Cancel</a>
        </div>
      </div>`;
  }

  /* ---------- step 2: the placement quiz ---------- */
  function quizView() {
    const D = window.DATA_PLACEMENT;
    const it = D.ITEMS[st.qIdx];
    if (!it) return '';
    return `
      <div class="page-head">
        <span class="kicker">Step 2 of 2 · placement · ${st.qIdx + 1} of ${D.ITEMS.length}</span>
        <h1>Ten questions, easy to hard.</h1>
        <p class="lede">This is a placement, not an exam. It only decides the level the hours maths starts from — and you can change it later.</p>
      </div>
      <div class="card">
        <div class="bar" style="margin-bottom:.9rem"><i style="width:${(st.qIdx / D.ITEMS.length) * 100}%"></i></div>
        <p style="font-family:var(--serif);font-size:1.15rem;margin-bottom:.9rem">${C.esc(it.q)}</p>
        ${it.opts.map((o, i) => `<button class="opt" data-a="${i}"><span class="key">${'ABCD'[i]}</span><span class="txt">${C.esc(o)}</span></button>`).join('')}
        <p class="hint">No penalty for a wrong answer — guess if you do not know.</p>
      </div>`;
  }

  /* ---------- step 3: the result ---------- */
  function resultView() {
    const r = st.result;
    const plan = r.plan;
    return `
      <div class="page-head">
        <span class="kicker">Your plan</span>
        <h1>Plan ${plan.id} · ${C.esc(plan.name)} <span style="color:var(--muted);font-weight:400">— ${plan.weeks} weeks</span></h1>
      </div>

      <div class="grid g-3" style="margin-bottom:1rem">
        <div class="stat"><div class="k">Placement</div><div class="v">${st.level}</div><div class="s">${st.qScore}/10 on the placement</div></div>
        <div class="stat"><div class="k">Hours needed</div><div class="v">${r.need}<small> h</small></div><div class="s">${st.level} → CLB ${st.target}</div></div>
        <div class="stat"><div class="k">Hours available</div><div class="v">${Math.round(r.hoursByDeadline)}<small> h</small></div><div class="s">${st.months} months at ${st.hours} h/day</div></div>
      </div>

      <div class="note ${r.shortfall ? 'warn' : 'ok'}" style="margin-bottom:1rem">
        <b>${r.shortfall ? 'Honest maths warning.' : 'This fits.'}</b> ${C.esc(r.message)}
        ${r.shortfall ? `<div style="margin-top:.5rem">The nearest achievable target on these hours is <b>${r.achievable}</b>. You can raise the hours, extend the deadline, or lower the first target and keep going.</div>` : ''}
      </div>

      <div class="grid g-side">
        <div>
          <div class="card accent">
            <div class="card-h"><h3>Plan ${plan.id} — ${C.esc(plan.name)}</h3><span class="badge teal">${C.esc(plan.hours)}</span></div>
            <p class="muted small">${C.esc(plan.who)}</p>
            <div class="note" style="margin:.5rem 0"><b>Realistic result:</b> ${C.esc(plan.result)}</div>
            <p class="eyebrow">Daily shape</p>
            <ul class="bullets tight small">
              ${plan.daily.map(b => `<li>${C.esc(b.label)} — ${b.min} min${b.slot ? ' <span class="muted">(' + C.esc(b.slot) + ')</span>' : ''}</li>`).join('')}
            </ul>
            <p class="note-line">${C.esc(plan.shape)}</p>
          </div>
          <div class="card flat">
            <h3>What changes with your answers</h3>
            <ul class="bullets tight small">
              ${st.toddler ? '<li><b>Toddler mode is on.</b> Blocks are labelled while-baby-plays, nap-time and after-bedtime — plus a 20-minute bad-day button that keeps your streak.</li>' : ''}
              ${st.romance ? '<li>Romance-language background: hours needed cut by ~18%.</li>' : ''}
              ${st.priorFrench ? '<li>Prior school French: hours needed cut by ~12%.</li>' : ''}
              ${st.tutor ? '<li>Weekly tutor: hours needed cut by ~10%, and speaking is where most people are stuck at 9/20.</li>' : ''}
              ${!st.toddler && !st.romance && !st.priorFrench && !st.tutor ? '<li>No multipliers: the hours needed are the plain zero-to-CLB-7 number.</li>' : ''}
              <li>You can switch plans at any time — completed nodes are kept.</li>
            </ul>
          </div>
        </div>
        <div>
          <div class="card">
            <h3>Ready to start today?</h3>
            <p class="muted small">Your first flowchart is generated the moment you confirm. It takes about ${st.hours >= 2 ? Math.round(st.hours * 60) : Math.round(st.hours * 60)} minutes.</p>
            <div class="row" style="flex-wrap:wrap;gap:.5rem">
              <button class="btn primary lg" id="confirmPlan">Start day 1 →</button>
              <button class="btn ghost" id="backToWho">← Change answers</button>
            </div>
          </div>
          <div class="card flat">
            <h3>What the site will not do</h3>
            <ul class="bullets tight small">
              <li>Promise CLB 7 on 30 minutes a day.</li>
              <li>Build a grammar-structures section — TCF Canada has none.</li>
              <li>Call a practice score official. Estimates stay labelled.</li>
              <li>Sell you “real past papers”. FEI papers are confidential.</li>
            </ul>
          </div>
        </div>
      </div>`;
  }

  /* ---------- wiring ---------- */
  function wire() {
    const host = C.$('#obRoot');
    if (!host) return;

    const bindChoices = (sel, key, cast) => {
      C.$$(sel + ' .choice', host).forEach(b => b.addEventListener('click', () => {
        st[key] = cast(b.dataset.v);
        C.$$(sel + ' .choice', host).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      }));
    };
    bindChoices('#cLevel', 'level', v => v);
    bindChoices('#cHours', 'hours', v => Number(v));
    bindChoices('#cTarget', 'target', v => Number(v));
    bindChoices('#cMonths', 'months', v => Number(v));

    const togs = [['#swToddler', 'toddler'], ['#swRomance', 'romance'], ['#swPrior', 'priorFrench'], ['#swTutor', 'tutor']];
    togs.forEach(([sel, key]) => {
      C.$(sel, host)?.addEventListener('click', () => {
        st[key] = !st[key];
        C.$(sel, host).setAttribute('aria-checked', String(st[key]));
      });
    });

    C.$('#obName', host)?.addEventListener('input', e => { st.name = e.target.value; });

    C.$('#toQuiz', host)?.addEventListener('click', () => {
      st.step = 'quiz'; paint();
    });

    C.$('#backToWho', host)?.addEventListener('click', () => { st.step = 'who'; paint(); });

    C.$$('.opt', host).forEach(b => b.addEventListener('click', () => {
      const D = window.DATA_PLACEMENT;
      const it = D.ITEMS[st.qIdx];
      const chosen = Number(b.dataset.a);
      if (chosen === it.a) st.qScore++;
      st.qIdx++;
      if (st.qIdx >= D.ITEMS.length) {
        st.quizDone = true;
        const res = D.result(st.qScore);
        st.level = res.level;
        const profile = {
          name: st.name.trim(), set: false,
          level: st.level, hoursPerDay: Number(st.hours), target: Number(st.target),
          deadlineMonths: Number(st.months), toddler: st.toddler, romance: st.romance,
          priorFrench: st.priorFrench, tutor: st.tutor,
          planId: C.state.profile.planId || 'C',
          startDate: C.state.profile.startDate || null,
          examDate: C.state.profile.examDate || null
        };
        const assign = P.assignPlan(profile);
        st.result = assign;
        profile.planId = assign.plan.id;
        // apply now (so the plan shows in the result), but do not mark `set` until confirm
        Object.assign(C.state.profile, profile);
        C.state.diag = Object.assign({}, C.state.diag || {}, {
          level: st.level, score: st.qScore, nclc: C.state.diag && C.state.diag.nclc ? C.state.diag.nclc : null,
          ts: Date.now(), source: 'placement'
        });
        st.step = 'result';
      }
      paint();
    }));

    C.$('#confirmPlan', host)?.addEventListener('click', () => {
      const p = C.state.profile;
      p.set = true;
      p.startDate = p.startDate || C.today();
      if (!p.examDate) {
        const d = new Date();
        d.setMonth(d.getMonth() + (p.deadlineMonths || 6));
        p.examDate = d.toISOString().slice(0, 10);
      }
      C.save();
      C.toast('Plan ' + p.planId + ' is live. Here is day 1.');
      location.hash = '#/home';
    });
  }
})();
