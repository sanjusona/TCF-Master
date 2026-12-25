/* ============================================================
   pages/writing.js — Expression écrite studio (POC p24)
   Three task rooms: prompt bank, template skeleton, phrase bank,
   timer, word-range bar (60–120 / 120–150 / 120–180), draft saving,
   pre-submit checklist, model B2 answer, correction route.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.writing = {
    title: 'Writing studio',
    render() { return `<div id="wrRoot"></div>`; },
    mount(root) {
      st = { task: 1, promptId: null, text: '', timer: 15 * 60, running: false, report: null, showModel: false, showTemplate: false };
      paint();
    }
  };

  const D = () => window.DATA_WRITING;
  const taskMeta = id => D().meta.tasks.find(t => t.id === id);
  const promptsFor = id => D().prompts.filter(p => p.task === id);

  function paint() {
    const host = C.$('#wrRoot');
    if (!host) return;
    host.innerHTML = view();
    wire();
  }

  function currentPrompt() {
    const list = promptsFor(st.task);
    return list.find(p => p.id === st.promptId) || list[0] || null;
  }

  function view() {
    const meta = taskMeta(st.task);
    const prompt = currentPrompt();
    const words = C.countWords(st.text);
    const cls = words < meta.min ? 'under' : words > meta.max ? 'over' : 'ok';
    const pct = Math.min(100, Math.round(words / meta.max * 100));

    return `
      <div class="page-head">
        <span class="kicker">Expression écrite · 3 tasks · 60 minutes total</span>
        <h1>Write it, count it, check it, rewrite it.</h1>
        <p class="lede">Word count is not optional: FEI can mark a task “A1 non atteint” if you fall outside the range, copy the prompt, or recite a memorised text. The analyser below is a <b>rules-based reader, not an examiner</b> — it finds the things a marker notices first.</p>
      </div>

      <div class="tabs" role="tablist">
        ${D().meta.tasks.map(t => `<button class="tab" role="tab" data-task="${t.id}" aria-selected="${st.task === t.id}">${t.label} <span class="muted" style="font-weight:400">· ${t.min}–${t.max} words</span></button>`).join('')}
      </div>

      <div class="grid g-side">
        <div>
          <div class="card">
            <div class="card-h">
              <h3>${C.esc(meta.label)} — ${C.esc(meta.hint)}</h3>
              <span class="badge">${meta.minutes} min of the 60</span>
            </div>

            <div class="field">
              <label class="lbl" for="wrPrompt">Prompt bank — ${promptsFor(st.task).length} prompts for this task</label>
              <select id="wrPrompt">
                ${promptsFor(st.task).map(p => `<option value="${p.id}" ${prompt && p.id === prompt.id ? 'selected' : ''}>${C.esc(p.theme)} — ${C.esc(p.title)} (${p.level})</option>`).join('')}
              </select>
            </div>

            ${prompt ? `<div class="note info" style="margin-bottom:.7rem">
              <b>${C.esc(prompt.title)}</b>
              <div style="white-space:pre-line;margin-top:.35rem">${C.esc(prompt.prompt)}</div>
            </div>
            <div class="row" style="flex-wrap:wrap;gap:.4rem;margin-bottom:.6rem">
              <span class="badge">${C.esc(prompt.level)}</span>
              <span class="badge">${C.esc(prompt.theme)}</span>
              ${(prompt.plan || []).map(p => `<span class="badge teal">${C.esc(p)}</span>`).join('')}
            </div>` : ''}

            <div class="row" style="gap:.5rem;flex-wrap:wrap;margin-bottom:.6rem">
              <button class="btn sm outline" id="wrTimerBtn">${st.running ? 'Pause' : 'Start timer'}</button>
              <span class="clock" id="wrClock">${C.fmtMMSS(st.timer)}</span>
              <button class="btn sm ghost" id="wrResetTimer">Reset</button>
              <span class="spacer"></span>
              <button class="btn sm ghost" id="wrTemplateBtn">${st.showTemplate ? 'Hide template' : 'Template skeleton'}</button>
            </div>

            ${st.showTemplate ? templateBox(st.task, prompt) : ''}

            <div class="editor-wrap">
              <textarea class="editor" id="wrEditor" placeholder="Écrivez votre texte ici…">${C.esc(st.text)}</textarea>
              <div class="editor-foot">
                <span class="wc ${cls}" id="wrWc">${words} / ${meta.min}–${meta.max}</span>
                <div class="bar" style="flex:1;min-width:80px"><i class="${cls === 'ok' ? 'green' : cls === 'over' ? 'red' : 'gold'}" style="width:${pct}%"></i></div>
                <div class="accent-keys">
                  ${['é', 'è', 'ê', 'à', 'ç', 'ù', 'î', 'ô', '«', '»'].map(a => `<button type="button" data-acc="${a}">${a}</button>`).join('')}
                </div>
              </div>
            </div>
            <p class="hint">Accents matter: type them with the buttons above. Word count counts anything between two spaces — apostrophes count inside a word.</p>

            <div class="row mt-2" style="gap:.5rem;flex-wrap:wrap">
              <button class="btn primary lg" id="wrCheck">Check my text →</button>
              <button class="btn outline" id="wrSave">Save draft</button>
              <button class="btn ghost" id="wrClear">Clear</button>
            </div>
          </div>

          <div id="wrReport">${st.report ? reportView(st.report, prompt) : ''}</div>
        </div>

        <div>
          ${connectorBank()}
          ${prompt && prompt.model ? modelCard(prompt) : ''}
          <div class="card flat">
            <h3>Pre-submit checklist</h3>
            <ul class="checklist small">
              <li class="${(C.countWords(st.text) >= meta.min && C.countWords(st.text) <= meta.max) ? 'ok' : ''}">Word count inside ${meta.min}–${meta.max}</li>
              <li>All prompt points covered</li>
              <li>Four or more connectors used</li>
              <li>Opinion is clear and in your own words</li>
              <li>Reread the last 5 minutes for accents and agreements</li>
            </ul>
          </div>
          <div class="card flat mt-2">
            <h3>Correction route</h3>
            <ul class="bullets tight small">
              <li><b>Free:</b> this analyser + BonPatron for grammar.</li>
              <li><b>Best:</b> a tutor reads it and you rewrite it.</li>
              <li><b>Rewrite is the point</b> — three corrected pieces beat ten unread ones.</li>
            </ul>
          </div>
        </div>
      </div>`;
  }

  function templateBox(task, prompt) {
    const forms = D().forms || {};
    const form = forms['t' + task] || {};
    const SKEL = {
      1: ['Greeting — Bonjour / Cher ami / Madame, Monsieur', 'Reason for writing — Je vous écris pour…', 'Details — past (passé composé) or future (futur proche)', 'Request or closing — Merci d\'avance / Je reste à votre disposition'],
      2: ['Hook — a question or a striking fact', 'Story — an experience in passé composé + imparfait', 'Opinion — à mon avis, je pense que…', 'Recommendation — je vous conseille de…'],
      3: ['Intro — announce the theme of both documents', 'Viewpoint A — summarise document 1 (40–60 words)', 'Viewpoint B — summarise document 2', 'My opinion + a concrete example', 'Conclusion — reopen, do not just repeat']
    };
    let body = (SKEL[task] || SKEL[1]).map(x => `<li>${C.esc(x)}</li>`).join('');
    if (form.openings) body += `<li class="muted"><span class="eyebrow">Openings you can use</span> ${form.openings.map(C.esc).join(' · ')}</li>`;
    if (form.closings) body += `<li class="muted"><span class="eyebrow">Closings</span> ${form.closings.map(C.esc).join(' · ')}</li>`;
    if (form.register) body += `<li class="muted"><span class="eyebrow">Register</span> ${form.register.map(C.esc).join(' · ')}</li>`;
    return `<div class="card flat tight" style="margin-bottom:.7rem">
      <span class="eyebrow">Template skeleton</span>
      <ul class="bullets tight small" style="margin-top:.35rem">${body}</ul>
      ${prompt && prompt.plan ? `<p class="note-line">This prompt's plan: ${prompt.plan.map(C.esc).join(' → ')}</p>` : ''}
      <p class="hint">A template is a skeleton, not a script. Memorised text can be marked “A1 non atteint”.</p>
    </div>`;
  }

  function connectorBank() {
    const conn = D().connectors || {};
    const groups = Object.keys(conn).slice(0, 6);
    return `<div class="card">
      <h3>Connector bank</h3>
      ${groups.map(g => `<div style="margin-top:.5rem">
        <span class="eyebrow">${C.esc(g)}</span>
        <div class="chips" style="margin:.3rem 0 0">
          ${(conn[g] || []).slice(0, 8).map(c => `<button class="chip" data-conn="${C.esc(c)}">${C.esc(c)}</button>`).join('')}
        </div>
      </div>`).join('')}
      <p class="hint">Tap to insert at the cursor. Connectors are what an examiner can hear — four or more of them lift a writing score faster than anything else.</p>
    </div>`;
  }

  function modelCard(prompt) {
    return `<div class="card accent">
      <div class="card-h"><h3>Model ${C.esc(prompt.level)} answer</h3>
        <button class="btn sm outline" id="wrModelBtn">${st.showModel ? 'Hide' : 'Show'}</button></div>
      ${st.showModel ? `<div class="passage" style="white-space:pre-line;font-size:.95rem">${C.esc(prompt.model)}</div>
        ${prompt.notes ? `<p class="note-line"><b>Why this works:</b> ${C.esc(prompt.notes)}</p>` : ''}
        <p class="hint">Read it once, close it, then rewrite your own version. Never copy it — memorised text is penalised.</p>` : '<p class="muted small">Try your own version first. A model answer is a teaching tool, not a source to copy.</p>'}
    </div>`;
  }

  function reportView(r, prompt) {
    const meta = taskMeta(st.task);
    return `<div class="card">
      <div class="card-h"><h3>Your text, read</h3><span class="badge ${r.band && r.band.color ? C.esc(r.band.color) : 'teal'}">${C.esc(r.band ? r.band.label : '—')}</span></div>
      <div class="grid g-4" style="margin-bottom:.8rem">
        <div class="stat"><div class="k">Words</div><div class="v">${r.words}</div><div class="s">${r.inRange ? 'inside the range' : 'outside ' + meta.min + '–' + meta.max}</div></div>
        <div class="stat"><div class="k">Sentences</div><div class="v">${r.sents}</div><div class="s">avg ${r.avgSentence} words</div></div>
        <div class="stat"><div class="k">Connectors</div><div class="v">${(r.connectors || []).length}</div><div class="s">${(r.tenseCount != null ? r.tenseCount : (r.tenses || []).length)} tenses detected</div></div>
        <div class="stat"><div class="k">Checks passed</div><div class="v">${r.checks ? r.checks.filter(c => c.ok).length + '/' + r.checks.length : '—'}</div><div class="s">${r.failed ? r.failed + ' to fix' : 'clean'}</div></div>
      </div>
      ${r.checks ? `<div class="stack">${r.checks.map(c => `<div class="crit"><span class="dot ${c.ok ? 'yes' : 'no'}">${c.ok ? '✓' : '✗'}</span><div><b>${C.esc(c.label)}</b>${c.detail ? `<div class="muted small">${C.esc(c.detail)}</div>` : ''}</div></div>`).join('')}</div>` : ''}
      ${r.tips && r.tips.length ? `<div class="note info mt-2"><b>What to fix first:</b><ul class="bullets tight" style="margin-top:.35rem">${r.tips.map(t => `<li>${C.esc(t)}</li>`).join('')}</ul></div>` : ''}
      ${r.annotated ? `<div class="mt-2"><span class="eyebrow">Your text with the flagged spots</span><div class="passage" style="margin-top:.35rem;font-size:.95rem">${r.annotated}</div></div>` : ''}
      <p class="note-line">This is a rules-based estimate, not an examiner's grade. No website grades writing like an examiner — get a tutor or a rubric review before you trust it.</p>
    </div>`;
  }

  /* ---------------- wiring ---------------- */
  let timer = null;

  function wire() {
    const host = C.$('#wrRoot');
    if (!host) return;

    C.$$('[data-task]', host).forEach(b => b.addEventListener('click', () => {
      st.task = Number(b.dataset.task); st.promptId = null; st.report = null; st.showModel = false; st.showTemplate = false;
      st.timer = taskMeta(st.task).minutes * 60; st.running = false;
      paint();
    }));

    C.$('#wrPrompt', host)?.addEventListener('change', e => { st.promptId = e.target.value; st.report = null; st.showModel = false; paint(); });

    const ed = C.$('#wrEditor', host);
    if (ed) {
      ed.addEventListener('input', () => {
        st.text = ed.value;
        const meta = taskMeta(st.task);
        const w = C.countWords(ed.value);
        const wc = C.$('#wrWc', host);
        if (wc) { wc.textContent = w + ' / ' + meta.min + '–' + meta.max; wc.className = 'wc ' + (w < meta.min ? 'under' : w > meta.max ? 'over' : 'ok'); }
      });
    }

    C.$$('[data-acc]', host).forEach(b => b.addEventListener('click', () => {
      const el = C.$('#wrEditor', host);
      if (!el) return;
      const s = el.selectionStart || 0, e = el.selectionEnd || 0;
      el.value = el.value.slice(0, s) + b.dataset.acc + el.value.slice(e);
      el.selectionStart = el.selectionEnd = s + 1;
      el.focus();
      el.dispatchEvent(new Event('input'));
    }));

    C.$$('[data-conn]', host).forEach(b => b.addEventListener('click', () => {
      const el = C.$('#wrEditor', host);
      if (!el) return;
      const s = el.selectionStart || el.value.length;
      const ins = (s > 0 && !/\s$/.test(el.value.slice(0, s)) ? ' ' : '') + b.dataset.conn + ' ';
      el.value = el.value.slice(0, s) + ins + el.value.slice(s);
      el.selectionStart = el.selectionEnd = s + ins.length;
      el.focus();
      el.dispatchEvent(new Event('input'));
    }));

    /* timer */
    const clock = C.$('#wrClock', host), btn = C.$('#wrTimerBtn', host);
    function tick() {
      st.timer--;
      if (clock) clock.textContent = C.fmtMMSS(Math.max(0, st.timer));
      if (st.timer <= 0) { clearInterval(timer); timer = null; st.running = false; if (btn) btn.textContent = 'Start timer'; C.toast('Task time is up'); }
    }
    btn?.addEventListener('click', () => {
      if (st.running) { clearInterval(timer); timer = null; st.running = false; btn.textContent = 'Start timer'; return; }
      st.running = true; btn.textContent = 'Pause';
      timer = setInterval(tick, 1000);
    });
    C.$('#wrResetTimer', host)?.addEventListener('click', () => {
      if (timer) clearInterval(timer);
      timer = null; st.running = false; st.timer = taskMeta(st.task).minutes * 60;
      paint();
    });

    C.$('#wrTemplateBtn', host)?.addEventListener('click', () => { st.showTemplate = !st.showTemplate; paint(); });
    C.$('#wrModelBtn', host)?.addEventListener('click', () => { st.showModel = !st.showModel; paint(); });

    C.$('#wrClear', host)?.addEventListener('click', () => { st.text = ''; st.report = null; paint(); });

    C.$('#wrSave', host)?.addEventListener('click', () => {
      if (!st.text.trim()) { C.toast('Nothing to save'); return; }
      const meta = taskMeta(st.task);
      C.state.writing.push({ id: C.uid(), ts: Date.now(), taskId: st.task, promptId: st.promptId, words: C.countWords(st.text), text: st.text });
      C.save();
      C.toast('Draft saved (' + C.countWords(st.text) + ' words)');
    });

    C.$('#wrCheck', host)?.addEventListener('click', () => {
      const meta = taskMeta(st.task);
      const text = st.text;
      if (C.countWords(text) < 5) { C.toast('Write something first'); return; }
      const prompt = currentPrompt();
      let rep;
      if (window.Rules && window.Rules.analyze) {
        rep = window.Rules.analyze(text, { task: meta, prompt: prompt ? prompt.prompt : '', register: 'auto' });
      } else {
        rep = { words: C.countWords(text), inRange: true, sents: 0, avgSentence: 0, connectors: [], tenses: [], checks: [], band: { label: 'n/a', color: '' }, tips: [] };
      }
      // annotation: wrap sentences that contain flagged patterns
      if (window.Rules && window.Rules.annotate) {
        const ann = window.Rules.annotate(text);
        rep.annotated = ann && ann.html ? ann.html : null;
      }
      st.report = rep;
      C.state.writing.push({ id: C.uid(), ts: Date.now(), taskId: st.task, promptId: st.promptId, words: rep.words, band: rep.band ? rep.band.label : '', text });
      C.save();
      C.logSession({ skill: 'writing', kind: 'task ' + st.task, minutes: taskMeta(st.task).minutes, detail: meta.label + ' · ' + rep.words + ' words' + (rep.band ? ' · ' + rep.band.label : '') });
      C.syncBadges();
      paint();
    });
  }
})();
