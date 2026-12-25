/* ============================================================
   pages/progress.js — hours, mocks, mistake log, score converter,
   booking readiness (POC p23, p26, p29)
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.progress = {
    title: 'Progress',
    render() { return `<div id="pgRoot"></div>`; },
    mount(root) {
      if (!st) st = { tab: 'overview', conv: { listening: '', reading: '', writing: '', speaking: '' } };
      const m = (location.hash || '').match(/[?&]tab=(\w+)/);
      if (m && ['overview', 'converter', 'mistakes', 'mocks', 'data'].includes(m[1])) st.tab = m[1];
      paint();
    }
  };

  function paint() {
    const host = C.$('#pgRoot');
    if (!host) return;
    host.innerHTML = view();
    wire(host);
  }

  function view() {
    const S = C.state;
    const nclc = P.nclcNow();
    const target = S.profile.target || 7;
    const weak = P.weakestSkill();
    const book = C.bookingStatus();
    const prog = P.planProgress();
    const totalMin = C.totalMinutes();

    return `
      <div class="page-head">
        <span class="kicker">Progress · plan ${C.state.profile.planId} · ${P.plan().name}</span>
        <h1>${C.fmtHours(totalMin)} logged. <span style="color:var(--muted);font-weight:400">${prog.doneDays || 0} days finished.</span></h1>
        <p class="lede">Hours, mocks, the mistake log and the score converter — everything that tells you whether the next step is a drill, a mock, or a booking.</p>
      </div>

      <div class="tabs" role="tablist">
        <button class="tab" role="tab" data-tab="overview" aria-selected="${st.tab === 'overview'}">Overview</button>
        <button class="tab" role="tab" data-tab="converter" aria-selected="${st.tab === 'converter'}">Score converter</button>
        <button class="tab" role="tab" data-tab="mistakes" aria-selected="${st.tab === 'mistakes'}">Mistake log</button>
        <button class="tab" role="tab" data-tab="mocks" aria-selected="${st.tab === 'mocks'}">Mocks &amp; badges</button>
        <button class="tab" role="tab" data-tab="data" aria-selected="${st.tab === 'data'}">Your data</button>
      </div>

      <div id="pgBody">${tabBody(nclc, target, weak, book, prog, totalMin)}</div>`;
  }

  function tabBody(nclc, target, weak, book, prog, totalMin) {
    const S = C.state;
    if (st.tab === 'overview') {
      const bySkill = C.SKILL_ORDER.map(k => ({ k, min: C.skillMinutes(k) }));
      const maxMin = Math.max(1, ...bySkill.map(b => b.min));
      return `
        <div class="grid g-4" style="margin-bottom:1rem">
          <div class="stat"><div class="k">Total hours</div><div class="v">${(totalMin / 60).toFixed(1)}<small> h</small></div><div class="s">${S.sessions.length} sessions</div></div>
          <div class="stat"><div class="k">Streak</div><div class="v">${S.streak.count || 0}<small> days</small></div><div class="s">${C.minutesToday()} min today</div></div>
          <div class="stat"><div class="k">Days done</div><div class="v">${prog.doneDays || 0}</div><div class="s">of ${prog.total || 0} in this plan</div></div>
          <div class="stat"><div class="k">This week</div><div class="v">${C.fmtHours(C.minutesLast7())}</div><div class="s">target ${C.fmtHours(Math.round((S.profile.hoursPerDay || 2) * 6 * 60))}</div></div>
        </div>

        <div class="grid g-side">
          <div>
            <div class="card">
              <div class="card-h"><h3>Per-skill NCLC estimate vs the CLB ${target} line</h3><span class="badge">estimates, not official</span></div>
              <div class="dials" style="margin-top:.6rem">
                ${C.SKILL_ORDER.map(k => {
                  const v = nclc ? nclc[k] : null;
                  const cls = v == null ? '' : v >= target ? 'at' : 'below';
                  const band = C.bandFor(k, target);
                  return `<div class="dial ${cls}">
                    <div class="v">${v == null ? '—' : v}</div>
                    <div class="k">${C.SKILLS[k].short}</div>
                    <div class="s">${v == null ? 'no data' : (v >= target ? 'at target' : 'gap ' + (target - v))}</div>
                    <div class="s" style="margin-top:.2rem">CLB ${target} needs ${band ? band[0] + (C.SKILLS[k].max > 100 ? '–' + band[1] : '–' + band[1]) : '—'}</div>
                  </div>`;
                }).join('')}
              </div>
              <p class="note-line">${weak ? 'Weakest skill: <b>' + C.SKILLS[weak].short + '</b>. It gets about half of your time.' : 'Run the diagnostic (or a mock) to populate these.'}</p>
              <p class="note-line">Remember: one skill below the line = the whole attempt is below it.</p>
            </div>

            <div class="card">
              <div class="card-h"><h3>Where your minutes went</h3></div>
              ${bySkill.map(b => `<div class="row" style="gap:.6rem;padding:.25rem 0">
                <span style="width:74px;font-size:.8rem">${C.SKILLS[b.k].short}</span>
                <div class="bar" style="flex:1"><i class="${C.SKILLS[b.k].color}" style="width:${Math.round(b.min / maxMin * 100)}%"></i></div>
                <span class="muted small" style="width:64px;text-align:right">${C.fmtHours(b.min)}</span>
              </div>`).join('')}
              <p class="note-line">Total ${(totalMin / 60).toFixed(1)} h across all logs.</p>
            </div>
          </div>

          <div>
            <div class="card ${book.ready ? '' : 'flat'}">
              <h3>Booking readiness</h3>
              <div class="badge ${book.ready ? 'green' : 'gold'}">${C.esc(book.label)}</div>
              <p class="small" style="margin:.5rem 0 0">${C.esc(book.detail)}</p>
              <p class="note-line">Do not book until two full timed mocks show CLB ${target}+ in all four skills (or three at target and the fourth within one band with 6–8 weeks left). A retake costs the full fee, the whole exam and a waiting period.</p>
            </div>
            <div class="card flat mt-2">
              <h3>Checkpoint badges</h3>
              <div class="row" style="flex-wrap:wrap;gap:.35rem;margin-top:.4rem">
                ${C.BADGES.map(b => {
                  const got = !!C.state.badges[b.id];
                  return `<span class="badge ${got ? 'green' : ''}" title="${C.esc(b.hint)}">${got ? '✓ ' : '○ '}${C.esc(b.label)}</span>`;
                }).join('')}
              </div>
              <p class="hint">Badges appear as you finish the things the plan actually cares about.</p>
            </div>
            <div class="card flat mt-2">
              <h3>Hours banked</h3>
              <p class="small">${totalMin < 60 ? 'You are at the very start. The first hour is the hardest.' : 'Every hour here compounds. The 600-hour number is the whole road — you are ' + (totalMin / 60 / 6).toFixed(0) + '% of the way there.'}</p>
              <div class="bar lg"><i class="green" style="width:${Math.min(100, Math.round(totalMin / 36000 * 100))}%"></i></div>
              <p class="note-line">600 h is the honest zero-to-CLB-7 figure.</p>
            </div>
          </div>
        </div>`;
    }

    if (st.tab === 'converter') {
      return `
        <div class="card accent">
          <div class="card-h"><h3>Score converter — four inputs, instant NCLC per skill</h3><span class="badge teal">practice estimate</span></div>
          <p class="muted small">Type a score you have received or been given. This uses the official IRCC equivalency table (2026) for TCF Canada. It labels everything as an estimate and flags your weakest skill.</p>
          <div class="grid g-4" style="margin-top:.6rem">
            <div class="field"><label class="lbl" for="cvL">Listening (/699)</label><input type="number" id="cvL" min="0" max="699" value="${C.esc(st.conv.listening)}" placeholder="e.g. 470"></div>
            <div class="field"><label class="lbl" for="cvR">Reading (/699)</label><input type="number" id="cvR" min="0" max="699" value="${C.esc(st.conv.reading)}" placeholder="e.g. 460"></div>
            <div class="field"><label class="lbl" for="cvW">Writing (/20)</label><input type="number" id="cvW" min="0" max="20" value="${C.esc(st.conv.writing)}" placeholder="e.g. 11"></div>
            <div class="field"><label class="lbl" for="cvS">Speaking (/20)</label><input type="number" id="cvS" min="0" max="20" value="${C.esc(st.conv.speaking)}" placeholder="e.g. 9"></div>
          </div>
          <div id="cvOut">${converterOut()}</div>
        </div>`;
    }

    if (st.tab === 'mistakes') {
      const open = S.errors.filter(e => !e.mastered);
      const done = S.errors.filter(e => e.mastered);
      const tags = Object.keys(S.mistakeTags).sort((a, b) => S.mistakeTags[b] - S.mistakeTags[a]);
      return `
        <div class="grid g-side">
          <div>
            <div class="card">
              <div class="card-h"><h3>Mistake log — ${open.length} open, ${done.length} mastered</h3>
                <span class="badge ${open.length ? 'gold' : 'green'}">${open.length ? 'review weekly' : 'clear'}</span></div>
              <p class="muted small">Every wrong quiz or test answer lands here with its explanation and tag. Anything repeated three times earns a remedial grammar node.</p>
              ${open.length ? open.map(e => `<div class="card flat tight" style="margin-top:.5rem">
                <div class="row between top" style="gap:.6rem;flex-wrap:wrap">
                  <div style="flex:1;min-width:200px"><b style="font-size:.9rem">${C.esc(e.text)}</b>
                    ${e.fix ? `<div class="muted small" style="margin-top:.2rem">${C.esc(e.fix)}</div>` : ''}</div>
                  <div class="row" style="gap:.35rem;flex-wrap:wrap">
                    <span class="badge coral">${C.esc(window.DATA_QUIZ.TAGS[e.tag] || e.tag || 'other')}</span>
                    <span class="badge">×${e.hits || 1}</span>
                    <button class="btn sm outline" data-master="${e.id}">Mastered</button>
                  </div>
                </div>
              </div>`).join('') : '<div class="note ok">Nothing open. Sit a test and make new ones.</div>'}
              ${done.length ? `<details style="margin-top:1rem"><summary class="muted small" style="cursor:pointer">${done.length} mastered — show</summary>
                ${done.map(e => `<div class="row between" style="padding:.3rem 0;border-bottom:1px solid var(--line-2);font-size:.82rem;gap:.5rem">
                  <span style="flex:1">${C.esc(e.text.slice(0, 90))}</span>
                  <button class="btn sm ghost" data-unmaster="${e.id}">Undo</button></div>`).join('')}
              </details>` : ''}
            </div>
          </div>
          <div>
            <div class="card flat">
              <h3>Tags — your error fingerprint</h3>
              ${tags.length ? tags.map(t => `<div class="row between" style="padding:.3rem 0;border-bottom:1px solid var(--line-2);font-size:.84rem">
                <span>${C.esc(window.DATA_QUIZ.TAGS[t] || t)}</span><span class="badge coral">${S.mistakeTags[t]}</span></div>`).join('') : '<p class="muted small">Nothing logged yet.</p>'}
              <p class="note-line">Three of the same tag = a remedial node is inserted into your roadmap.</p>
            </div>
            <div class="card flat mt-2">
              <h3>Add a mistake by hand</h3>
              <div class="field mt-1"><label class="lbl" for="mkText">What went wrong</label><input type="text" id="mkText" placeholder="e.g. « je suis allé » — agreement"></div>
              <div class="field"><label class="lbl" for="mkFix">The fix</label><input type="text" id="mkFix" placeholder="e.g. être verbs agree with the subject: allée (f)"></div>
              <button class="btn primary sm" id="mkAdd">Add to log</button>
            </div>
          </div>
        </div>`;
    }

    if (st.tab === 'mocks') {
      return `
        <div class="grid g-side">
          <div>
            <div class="card">
              <div class="card-h"><h3>Mock history</h3><a class="btn sm primary" href="#/mock" data-link>New mock →</a></div>
              ${S.mocks.length ? `<div class="table-wrap mt-1"><table>
                <thead><tr><th>Date</th><th class="num">Listen</th><th class="num">Read</th><th class="num">Write</th><th class="num">Speak</th><th class="num">Readiness</th></tr></thead>
                <tbody>${S.mocks.slice().reverse().map(m => `<tr>
                  <td>${C.fmtDate(m.ts)}</td>
                  <td class="num">CLB ${m.result.nclc.listening}</td>
                  <td class="num">CLB ${m.result.nclc.reading}</td>
                  <td class="num">CLB ${m.result.nclc.writing}</td>
                  <td class="num">CLB ${m.result.nclc.speaking}</td>
                  <td class="num"><b class="${m.result.readiness >= (S.profile.target || 7) ? 'good' : ''}" style="color:${m.result.readiness >= (S.profile.target || 7) ? 'var(--green)' : 'var(--coral)'}">CLB ${m.result.readiness}</b></td>
                </tr>`).join('')}</tbody></table></div>` : '<p class="muted small">No mocks yet. The plan says sit the first one once you have finished two weeks of the roadmap.</p>'}
              <p class="note-line">Readiness = the lowest of the four NCLC bands. One skill below the line means the whole attempt is below it.</p>
            </div>
            <div class="card flat mt-2">
              <h3>Attempts — quizzes and sets</h3>
              ${S.attempts.length ? `<div class="stack mt-1">${S.attempts.slice().reverse().slice(0, 20).map(a => `<div class="row between" style="padding:.3rem 0;border-bottom:1px solid var(--line-2);font-size:.82rem;gap:.5rem">
                <span><b>${C.esc(a.kind)}</b>${a.setId ? ' · ' + C.esc(a.setId) : ''}</span>
                <span class="badge">${a.correct != null ? a.correct + '/' + a.total : '·'}${a.score699 ? ' · ' + a.score699 : ''}</span>
                <span class="muted">${C.fmtDate(a.ts)}</span></div>`).join('')}</div>` : '<p class="muted small">Nothing yet.</p>'}
            </div>
          </div>
          <div>
            <div class="card flat">
              <h3>Badges</h3>
              <div class="row" style="flex-wrap:wrap;gap:.35rem;margin-top:.4rem">
                ${C.BADGES.map(b => {
                  const got = !!S.badges[b.id];
                  return `<span class="badge ${got ? 'green' : ''}" title="${C.esc(b.hint)}">${got ? '✓ ' : '○ '}${C.esc(b.label)}</span>`;
                }).join('')}
              </div>
            </div>
            <div class="card flat mt-2">
              <h3>Plateau?</h3>
              <p class="muted small">Around week 8 many people feel zero progress, then the compounding arrives all at once. If you are there: look at hours banked, not at this week's quiz score. Do the next smallest step — the ten-minute block counts.</p>
            </div>
          </div>
        </div>`;
    }

    /* data tab */
    return `
      ${(window.Cloud && window.Cloud.card) ? window.Cloud.card() : ''}
      <div class="card accent" style="margin-top:.8rem">
        <h3>Your data</h3>
        <p class="muted small">Everything lives in this browser's local storage by default — nothing is sent anywhere unless you connect cloud sync above. Export before you clear your browser, or to move between devices.</p>
        <div class="row" style="gap:.5rem;flex-wrap:wrap">
          <button class="btn primary" id="pgExport">Export JSON</button>
          <label class="btn outline" for="pgImport">Import JSON</label>
          <input type="file" id="pgImport" accept="application/json" style="display:none">
          <button class="btn danger-soft" id="pgReset">Reset everything</button>
        </div>
        <p class="hint" id="pgDataNote">${(JSON.stringify(S).length / 1024).toFixed(1)} KB stored · ${S.sessions.length} sessions · ${S.attempts.length} attempts · ${S.errors.length} mistakes</p>
        <p class="note-line">Recordings are private by default — they never leave your device.</p>
      </div>`;
  }

  function converterOut() {
    const v = st.conv;
    const vals = { listening: v.listening, reading: v.reading, writing: v.writing, speaking: v.speaking };
    const filled = Object.keys(vals).filter(k => vals[k] !== '' && !isNaN(Number(vals[k])));
    if (!filled.length) return `<p class="muted small">Enter at least one score.</p>`;
    const target = C.state.profile.target || 7;
    const nclc = {};
    filled.forEach(k => { nclc[k] = C.toNCLC(k, Number(vals[k])); });
    const min = Math.min(...filled.map(k => nclc[k]));
    const weak = filled.slice().sort((a, b) => nclc[a] - nclc[b])[0];
    return `
      <div class="grid g-4" style="margin-top:.6rem">
        ${C.SKILL_ORDER.map(k => {
          const val = nclc[k];
          return `<div class="stat ${val == null ? '' : val >= target ? 'good' : 'weak'}">
            <div class="k">${C.SKILLS[k].short}</div>
            <div class="v">${val == null ? '—' : 'CLB ' + val}</div>
            <div class="s">${val == null ? 'no score' : (val >= target ? 'at CLB ' + target + ' ✓' : 'gap: ' + (target - val) + ' to CLB ' + target)}</div>
          </div>`;
        }).join('')}
      </div>
      <div class="note ${min >= target ? 'ok' : 'bad'}" style="margin-top:.8rem">
        <b>${min >= target ? 'Above the line in every skill you entered.' : 'Below the line.'}</b>
        ${min >= target ? 'The weakest skill sets the overall NCLC: ' + min + '.' : 'Your weakest skill is ' + C.SKILLS[weak].short + ' at CLB ' + nclc[weak] + '. One skill below the line = the whole attempt is below it, however strong the others.'}
      </div>
      <div class="card flat tight" style="margin-top:.8rem">
        <span class="eyebrow">CRS bonus estimate</span>
        <p class="small" style="margin:.3rem 0 0">${min >= 7 ? 'With all four skills at CLB ' + target + '+ you are in French-language Express Entry draw territory: <b>+50 CRS</b> with English CLB 5+ in all skills, <b>+25</b> without. Draw cutoffs have ranged around 382–435.' : 'Below CLB 7 in any skill: no French-draw eligibility and no CRS bonus for it.'}</p>
        <p class="note-line">Estimate only — IRCC rules change. Verify on the IRCC site before you rely on it.</p>
      </div>`;
  }

  /* ---------------- wiring ---------------- */
  function wire(host) {
    C.$$('[data-tab]', host).forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; paint(); }));
    if (window.Cloud && window.Cloud.wire) window.Cloud.wire(host);

    if (st.tab === 'converter') {
      const map = { cvL: 'listening', cvR: 'reading', cvW: 'writing', cvS: 'speaking' };
      Object.keys(map).forEach(id => {
        const el = C.$('#' + id, host);
        el?.addEventListener('input', () => {
          st.conv[map[id]] = el.value;
          const out = C.$('#cvOut', host);
          if (out) out.innerHTML = converterOut();
        });
      });
    }

    C.$$('[data-master]', host).forEach(b => b.addEventListener('click', () => {
      const e = C.state.errors.find(x => x.id === b.dataset.master);
      if (e) { e.mastered = true; e.ts = Date.now(); C.save(); paint(); }
    }));
    C.$$('[data-unmaster]', host).forEach(b => b.addEventListener('click', () => {
      const e = C.state.errors.find(x => x.id === b.dataset.unmaster);
      if (e) { e.mastered = false; C.save(); paint(); }
    }));
    C.$('#mkAdd', host)?.addEventListener('click', () => {
      const text = (C.$('#mkText') || {}).value || '';
      const fix = (C.$('#mkFix') || {}).value || '';
      if (!text.trim()) { C.toast('Describe the mistake first'); return; }
      C.addError(text, fix, 'manual', 'other');
      C.toast('Added to the mistake log');
      paint();
    });

    C.$('#pgExport', host)?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(C.state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tcf-canada-studio-' + C.today() + '.json';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      C.toast('Backup saved');
    });
    C.$('#pgImport', host)?.addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          const parsed = JSON.parse(r.result);
          C.state = Object.assign(C.fresh(), parsed);
          C.save();
          C.toast('Data restored');
          window.App.reload();
        } catch (err) { C.toast('That file could not be read'); }
      };
      r.readAsText(f);
    });
    C.$('#pgReset', host)?.addEventListener('click', () => {
      if (!confirm('Reset everything — profile, progress, log, decks? This cannot be undone.')) return;
      C.reset();
      C.toast('Reset done');
      location.hash = '#/home';
      window.App.reload();
    });
  }
})();
