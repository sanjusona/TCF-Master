/* ============================================================
   pages/lesson.js — the console: one grammar unit at a time
   POC p19: each grammar node has a 2-min explanation, French examples
   with translation, listen-shadow, drills, a writing micro-task, tags.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.lesson = {
    title: 'Grammar',
    render() { return `<div id="lsnRoot"></div>`; },
    mount(root) {
      const m = (location.hash || '').match(/lesson\/([^?]+)/);
      const id = m ? decodeURIComponent(m[1]) : null;
      if (!st || (id && st.id !== id)) st = { id: id || (window.DATA_LESSONS[0] || {}).id, idx: 0, answers: {}, checked: false, done: 0 };
      paint();
    }
  };

  function lessons() { return window.DATA_LESSONS || []; }

  function paint() {
    const host = C.$('#lsnRoot');
    if (!host) return;
    const ls = lessons();
    if (!ls.length) { host.innerHTML = '<p class="muted">The grammar console is empty.</p>'; return; }
    const lesson = ls.find(l => l.id === st.id) || ls[0];
    const prog = C.state.lessonProgress || {};
    const thisProg = prog[lesson.id] || {};

    host.innerHTML = `
      <div class="page-head">
        <span class="kicker">Grammar console · ${ls.length} units · ${C.esc(lesson.level)}</span>
        <h1>${C.esc(lesson.title)}</h1>
        <p class="lede">${C.esc(lesson.why)}</p>
      </div>

      <div class="grid g-side">
        <div>
          <div class="card accent">
            <div class="card-h"><h3>The rule, in two minutes</h3><span class="badge">${C.esc(lesson.level)}</span></div>
            ${(lesson.rule || []).map(r => `<p class="small" style="margin:0 0 .45rem">${C.esc(r)}</p>`).join('')}
          </div>

          <div class="card">
            <h3>French examples — listen, then shadow</h3>
            ${(lesson.examples || []).map(ex => `<div class="row between" style="gap:.6rem;padding:.45rem 0;border-bottom:1px solid var(--line-2);flex-wrap:wrap">
              <div style="flex:1;min-width:200px"><b style="font-family:var(--serif);font-size:.98rem">${C.esc(ex.fr)}</b>
                <div class="muted small">${C.esc(ex.en)}</div></div>
              <button class="btn sm outline" data-say="${C.esc(ex.fr)}">🔊 Hear it</button>
            </div>`).join('')}
          </div>

          ${(lesson.traps || []).length ? `<div class="card flat">
            <h3>Traps</h3>
            <ul class="bullets tight small">${lesson.traps.map(t => `<li>${C.esc(t)}</li>`).join('')}</ul>
          </div>` : ''}

          <div class="card">
            <div class="card-h"><h3>Drills</h3><span class="badge">${(lesson.drills || []).length} questions</span></div>
            ${(lesson.drills || []).map((d, i) => {
              const a = thisProg.drills && thisProg.drills[i] != null ? thisProg.drills[i] : null;
              return `<div class="card flat tight" style="margin-top:.5rem">
                <div class="row between top" style="gap:.6rem;flex-wrap:wrap">
                  <span class="small" style="flex:1"><b>${i + 1}.</b> ${C.esc(d.q)}</span>
                  ${a == null ? '' : `<span class="badge ${a ? 'green' : 'coral'}">${a ? '✓' : '✗'}</span>`}
                </div>
                <div class="row" style="gap:.4rem;margin-top:.4rem;flex-wrap:wrap">
                  <input type="text" class="dr" data-i="${i}" placeholder="your answer" value="" style="max-width:220px;min-height:38px;padding:.35rem .5rem">
                  <button class="btn sm outline" data-check="${i}">Check</button>
                  <button class="btn sm ghost" data-show="${i}">Show answer</button>
                  <span class="muted small" data-ans="${i}"></span>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>

        <div>
          <div class="card flat">
            <h3>Units</h3>
            <div class="stack mt-1">
              ${ls.map(l => `<a href="#/lesson/${encodeURIComponent(l.id)}" data-link class="row" style="gap:.45rem;text-decoration:none;color:inherit;padding:.28rem 0;font-size:.84rem">
                <span class="badge ${l.id === st.id ? 'teal' : ''}">${C.esc(l.level || '')}</span>
                <span style="flex:1">${C.esc(l.title)}</span>
                ${(prog[l.id] && prog[l.id].done) ? '<span class="badge green">done</span>' : ''}
              </a>`).join('')}
            </div>
          </div>
          <div class="card flat mt-2">
            <h3>Prove it</h3>
            <p class="muted small">Write 3 sentences using this structure in the Writing studio, then check them. Grammar that never leaves the console does not survive into speech.</p>
            <a class="btn outline sm" href="#/writing" data-link>Open the Writing studio →</a>
          </div>
        </div>
      </div>`;

    wire(host, lesson);
  }

  function norm(s) { return String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:«»"]/g, '').replace(/\s+/g, ' ').trim(); }

  function wire(host, lesson) {
    C.$$('[data-say]', host).forEach(b => b.addEventListener('click', () => {
      if (window.Speech && window.Speech.available()) window.Speech.speak(b.dataset.say, 0.85);
      else C.toast('Speech is not available in this browser');
    }));

    C.$$('[data-show]', host).forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.show);
      const d = lesson.drills[i];
      const ans = C.$('[data-ans="' + i + '"]', host);
      if (ans) ans.innerHTML = '→ <b>' + C.esc(d.a) + '</b>';
    }));

    C.$$('[data-check]', host).forEach(b => b.addEventListener('click', () => {
      const i = Number(b.dataset.check);
      const d = lesson.drills[i];
      const input = C.$('.dr[data-i="' + i + '"]', host);
      const val = input ? input.value : '';
      const ok = norm(val) === norm(d.a) || (val.trim() && norm(d.a).includes(norm(val)));
      const ans = C.$('[data-ans="' + i + '"]', host);
      if (ans) ans.innerHTML = ok ? '<span style="color:var(--green);font-weight:700">✓ correct</span>' : '→ <b>' + C.esc(d.a) + '</b>';
      const pr = C.state.lessonProgress || (C.state.lessonProgress = {});
      pr[lesson.id] = pr[lesson.id] || { drills: {} };
      pr[lesson.id].drills = pr[lesson.id].drills || {};
      pr[lesson.id].drills[i] = !!ok;
      const total = lesson.drills.length;
      const doneN = Object.keys(pr[lesson.id].drills).filter(k => pr[lesson.id].drills[k]).length;
      if (doneN >= Math.ceil(total * 0.6)) pr[lesson.id].done = true;
      C.save();
      if (ok) C.toast('Correct');
      else if (val.trim()) C.addError(d.q, d.a, 'grammar ' + lesson.id, 'grammar');
    }));
  }
})();
