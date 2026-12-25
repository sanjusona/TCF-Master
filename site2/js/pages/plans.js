/* ============================================================
   pages/plans.js — the six plans side by side, and the switch
   POC p7: user picks by hours + deadline + starting level; switching
   plan keeps completed nodes.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  window.Pages.plans = {
    title: 'Plans',
    render() { return `<div id="pnRoot"></div>`; },
    mount(root) { paint(); }
  };

  function paint() {
    const host = C.$('#pnRoot');
    if (!host) return;
    const prof = C.state.profile;
    const current = prof.planId || 'C';
    const assign = prof.set ? P.assignPlan(prof) : null;
    const need = P.hoursNeeded(prof);

    host.innerHTML = `
      <div class="page-head">
        <span class="kicker">Six plans · pick by hours, deadline and starting level</span>
        <h1>The same curriculum. Different slice sizes.</h1>
        <p class="lede">Curriculum order never changes — only how much you do each day and how long the whole thing takes. Switching plan keeps every completed node, so you can start Gentle and move up when life allows.</p>
      </div>

      <div class="card accent" style="margin-bottom:1rem">
        <div class="grid g-3">
          <div class="stat"><div class="k">Your hours needed</div><div class="v">${need}<small> h</small></div><div class="s">${C.esc(prof.level || 'A0')} → CLB ${prof.target || 7}${prof.romance ? ' · romance −18%' : ''}${prof.priorFrench ? ' · prior −12%' : ''}${prof.tutor ? ' · tutor −10%' : ''}</div></div>
          <div class="stat"><div class="k">Your schedule</div><div class="v">${prof.hoursPerDay || 2}<small> h/day</small></div><div class="s">${prof.deadlineMonths || 6} month deadline</div></div>
          <div class="stat ${assign && assign.shortfall ? 'weak' : 'good'}"><div class="k">Honest maths</div><div class="v" style="font-size:1.1rem">${assign ? (assign.shortfall ? 'Shortfall' : 'Fits') : '—'}</div><div class="s">${assign ? '≈ ' + assign.realMonths + ' months at this pace' : 'set up your profile'}</div></div>
        </div>
        ${assign ? `<div class="note ${assign.shortfall ? 'warn' : 'ok'}" style="margin-top:.7rem;font-size:.85rem">${C.esc(assign.message)}</div>` : ''}
        <div class="row mt-2" style="gap:.5rem;flex-wrap:wrap">
          <a class="btn primary" href="#/onboarding?redo=1" data-link>Re-run the five questions →</a>
        </div>
      </div>

      <div class="grid g-2">
        ${C.PLANS.map(pl => `
          <button class="plan-card" data-plan="${pl.id}" aria-pressed="${current === pl.id}">
            <div class="row" style="gap:.6rem;align-items:flex-start">
              <span class="letter">${pl.id}</span>
              <div style="flex:1;text-align:left">
                <div class="row between" style="gap:.5rem;flex-wrap:wrap">
                  <b style="font-size:1rem">${C.esc(pl.name)}</b>
                  <span class="badge ${current === pl.id ? 'teal' : ''}">${pl.weeks} weeks · ${pl.months} mo</span>
                </div>
                <div class="muted small" style="margin-top:.2rem">${C.esc(pl.who)}</div>
              </div>
            </div>
            <div class="note ${pl.id === 'C' ? 'info' : ''}" style="font-size:.82rem;text-align:left"><b>Realistic result:</b> ${C.esc(pl.result)}</div>
            <ul class="bullets tight small" style="text-align:left;margin:.2rem 0 0">${pl.daily.map(b => `<li>${C.esc(b.label)} — ${b.min} min${b.slot ? ' <span class="muted">(' + C.esc(b.slot) + ')</span>' : ''}</li>`).join('')}</ul>
            <div class="row between" style="margin-top:.3rem">
              <span class="muted small">${C.esc(pl.shape)}</span>
              ${current === pl.id ? '<span class="badge green">current plan</span>' : '<span class="badge">switch to this →</span>'}
            </div>
          </button>`).join('')}
      </div>

      <div class="card flat mt-2">
        <h3>How the plan engine decides</h3>
        <ul class="bullets tight small">
          <li><b>Hours first.</b> Zero to CLB 7 is about 600 guided hours (planning range 450–800). Months are just hours divided by your week.</li>
          <li><b>Multipliers:</b> a Romance language −18%, prior school French −12%, a weekly tutor −10%.</li>
          <li><b>If the hours do not reach the deadline</b> the engine says so and gives you the nearest achievable level. It never promises CLB 7 on 30 minutes a day.</li>
          <li><b>Weakest skill gets 50%</b> of the time in the final phase, from your last diagnostic or mock.</li>
          <li><b>Checkpoints every 4 weeks:</b> a mini-mock per skill and an NCLC estimate; the plan re-weights itself.</li>
        </ul>
      </div>`;

    C.$$('[data-plan]', host).forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.plan;
      if (id === current) { C.toast('You are already on plan ' + id); return; }
      C.state.profile.planId = id;
      C.save();
      C.toast('Switched to plan ' + id + ' — completed nodes kept');
      window.App.reload();
    }));
  }
})();
