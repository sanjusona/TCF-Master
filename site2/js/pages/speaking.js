/* ============================================================
   pages/speaking.js — Expression orale studio (POC p25)
   Task 1 cold interview (2m) · Task 2 interaction (2 min prep + 3m30)
   Task 3 opinion (4m30) · topic cards · record-playback · fillers ·
   intro-first drill · the 9/20 → 10/20 module.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  let st = null;
  const D = () => window.DATA_SPEAKING;

  window.Pages.speaking = {
    title: 'Speaking studio',
    render() { return `<div id="spRoot"></div>`; },
    mount(root) {
      st = { tab: 1, themeId: null, scenarioId: null, timer: 0, running: false, prep: false,
             recording: null, self: { 1: 0, 2: 0, 3: 0 }, notes: '', showModel: false, mediaRecorder: null,
             chunks: [], recUrl: null, recActive: false };
      paint();
    }
  };

  function paint() {
    const host = C.$('#spRoot');
    if (!host) return;
    host.innerHTML = view();
    wire();
  }

  function view() {
    const tasks = D().meta.tasks;
    const t = taskMeta();
    return `
      <div class="page-head">
        <span class="kicker">Expression orale · 3 tasks · 12 minutes</span>
        <h1>Material, not scripts.</h1>
        <p class="lede">The speaking test is recorded and double-marked, and a memorised text can be scored “A1 non atteint”. So prepare facts, arguments and examples — never sentences. The wall in every community is speaking 9/20. One point. That is a specific skill, and this studio trains it.</p>
      </div>

      <div class="tabs" role="tablist">
        ${tasks.map(x => `<button class="tab" role="tab" data-task="${x.id}" aria-selected="${st.tab === x.id}">${C.esc(x.label.split('·')[0])} <span class="muted" style="font-weight:400">· ${x.prep ? 'prep ' + C.fmtMMSS(x.prep) + ' + ' : ''}${C.fmtMMSS(x.speak)}</span></button>`).join('')}
      </div>

      <div class="grid g-side">
        <div>
          <div class="card accent">
            <div class="card-h"><h3>${C.esc(t.label)}</h3><span class="badge teal">${t.prep ? C.fmtMMSS(t.prep) + ' prep · ' : ''}${C.fmtMMSS(t.speak)}</span></div>
            <p class="muted small">${C.esc(t.blurb)}</p>

            <div class="row" style="gap:.5rem;flex-wrap:wrap;margin:.6rem 0">
              <button class="btn primary" id="spPrepBtn">${t.prep ? 'Start ' + C.fmtMMSS(t.prep) + ' prep (silent)' : 'Start the answer timer'}</button>
              <span class="clock" id="spClock">${C.fmtMMSS(st.timer || (t.prep ? t.prep : t.speak))}</span>
              <button class="btn sm ghost" id="spReset">Reset</button>
            </div>

            <div class="row" style="gap:.5rem;flex-wrap:wrap;margin:.4rem 0">
              <button class="btn outline" id="spRecBtn">${st.recActive ? '■ Stop recording' : '● Record yourself'}</button>
              <span class="badge ${st.recActive ? 'coral' : ''}" id="spRecStatus">${st.recActive ? 'recording…' : (st.recUrl ? 'recording ready' : 'not recording')}</span>
              ${st.recUrl ? `<audio controls src="${st.recUrl}" style="max-width:100%"></audio>` : ''}
            </div>
            <p class="hint">A phone voice memo is just as good. Record, listen once, note what went wrong, do it again. That loop is the whole method.</p>
          </div>

          <div id="spBody">${taskBody()}</div>

          <div class="card">
            <h3>Self-rubric — score yourself honestly</h3>
            <p class="muted small">The examiner scores four things. Put your own number in each box after you listen back.</p>
            <div class="grid g-2" style="margin-top:.5rem">
              ${rubricInputs()}
            </div>
            <div class="field mt-1"><label class="lbl" for="spNotes">What to fix — one line per problem</label>
              <textarea id="spNotes" placeholder="e.g. no concession on the second argument; still saying « euh » instead of a filler…">${C.esc(st.notes)}</textarea></div>
            <div class="row" style="gap:.5rem;flex-wrap:wrap">
              <button class="btn primary" id="spSave">Save this attempt</button>
              <span class="badge" id="spTotal">total ${totalSelf()}/20</span>
            </div>
          </div>
        </div>

        <div>
          ${sidePanel()}
        </div>
      </div>`;
  }

  function taskMeta() { return D().meta.tasks.find(x => x.id === st.tab); }

  function taskBody() {
    if (st.tab === 1) return factBank();
    if (st.tab === 2) return scenarioRoom();
    return themeRoom();
  }

  /* ---------- Task 1 ---------- */
  function factBank() {
    const fb = D().factBank;
    return `<div class="card">
      <div class="card-h"><h3>The fact bank</h3><span class="badge">${fb.categories.reduce((a, c) => a + c.facts.length, 0)} facts</span></div>
      <p class="muted small">${C.esc(fb.blurb)}</p>
      <div class="stack mt-1">
        ${fb.categories.map(c => `<div class="card flat tight">
          <span class="eyebrow">${C.esc(c.name)}</span>
          <ul class="bullets tight small" style="margin:.3rem 0 0">${c.facts.map(f => `<li>${C.esc(f)}</li>`).join('')}</ul>
        </div>`).join('')}
      </div>
      <div class="note info mt-2"><b>The drill:</b> pick 6 known facts and say them in a random order without stopping. Then do it again, this time adding a reason (« … parce que ») to each one. That is Task 1: an unprepared interview built from prepared material.</div>
    </div>`;
  }

  /* ---------- Task 2 ---------- */
  function scenarioRoom() {
    const list = D().scenarios;
    const sc = list.find(s => s.id === st.scenarioId) || list[0];
    return `<div class="card">
      <div class="card-h"><h3>Tâche 2 · Exercice en interaction</h3><span class="badge">${C.esc(sc.level)}</span></div>
      <div class="field">
        <label class="lbl" for="spScenario">Situation — ${list.length} role-plays</label>
        <select id="spScenario">${list.map(x => `<option value="${x.id}" ${x.id === sc.id ? 'selected' : ''}>${C.esc(x.title)} (${x.level})</option>`).join('')}</select>
      </div>
      <div class="note info">${C.esc(sc.situation)}</div>
      <div class="row" style="gap:.4rem;margin:.6rem 0;flex-wrap:wrap">
        <span class="badge teal">${C.esc(sc.register || 'register: check the role')}</span>
      </div>
      ${sc.mustAsk ? `<div class="card flat tight"><span class="eyebrow">You must cover every keyword</span>
        <ul class="bullets tight small" style="margin:.3rem 0 0">${(Array.isArray(sc.mustAsk) ? sc.mustAsk : [sc.mustAsk]).map(k => `<li>${C.esc(k)}</li>`).join('')}</ul>
        <p class="hint">Then add « etc. » to show you could keep going — that is what the examiner is listening for.</p></div>` : ''}
      ${sc.tips ? `<ul class="bullets tight small">${(Array.isArray(sc.tips) ? sc.tips : [sc.tips]).map(k => `<li>${C.esc(k)}</li>`).join('')}</ul>` : ''}
      ${sc.model ? `<div class="row" style="gap:.4rem;margin-top:.5rem"><button class="btn sm outline" id="spModelBtn">${st.showModel ? 'Hide model questions' : 'Show model questions'}</button></div>
        ${st.showModel ? `<div class="transcript" style="white-space:pre-line;margin-top:.5rem">${C.esc(sc.model)}</div>` : ''}` : ''}
      <div class="note warn mt-2"><b>2 minutes of silent prep</b> — no writing. Then you ask the questions: you drive the exchange. Use tu or vous consistently.</div>
    </div>`;
  }

  /* ---------- Task 3 ---------- */
  function themeRoom() {
    const list = D().themes;
    const th = list.find(x => x.id === st.themeId) || list[0];
    const structs = D().structures || [];
    return `<div class="card">
      <div class="card-h"><h3>Tâche 3 · Expression d'un point de vue</h3><span class="badge">4 min 30</span></div>
      <div class="field">
        <label class="lbl" for="spTheme">Topic card — ${list.length} themes</label>
        <select id="spTheme">${list.map(x => `<option value="${x.id}" ${x.id === th.id ? 'selected' : ''}>${C.esc(x.name)} — ${C.esc(x.fr || '')}</option>`).join('')}</select>
      </div>
      <div class="grid g-2">
        <div class="card flat tight"><span class="eyebrow">Arguments FOR</span>
          <ul class="bullets tight small" style="margin:.3rem 0 0">${(th['for'] || []).map(a => `<li>${C.esc(a)}</li>`).join('')}</ul></div>
        <div class="card flat tight"><span class="eyebrow">Arguments AGAINST</span>
          <ul class="bullets tight small" style="margin:.3rem 0 0">${(th.against || []).map(a => `<li>${C.esc(a)}</li>`).join('')}</ul></div>
      </div>
      ${(th.example || th.concession) ? `<div class="card flat tight" style="margin-top:.6rem">
        ${th.example ? `<span class="eyebrow">A concrete example you can use</span><p class="small" style="margin:.25rem 0 .5rem">${C.esc(th.example)}</p>` : ''}
        ${th.concession ? `<span class="eyebrow">The concession that earns the point</span><p class="small" style="margin:.25rem 0 0">${C.esc(th.concession)}</p>` : ''}
      </div>` : ''}
      ${structs.length ? `<div class="card flat tight" style="margin-top:.6rem">
        <span class="eyebrow">The structure — ${C.esc(structs[0].name)}</span>
        <ol class="bullets tight small" style="margin:.3rem 0 0;padding-left:1.15rem">${structs[0].steps.map(s => `<li>${C.esc(s)}</li>`).join('')}</ol>
      </div>` : ''}
      <div class="note warn mt-2"><b>No preparation.</b> Commit in one sentence, then argue. Candidates who never concede rarely pass — the concession is where the points are: « Certes… Cependant… »</div>
    </div>`;
  }

  function rubricInputs() {
    const r = D().meta.rubric || [];
    return r.map((x, i) => `<div class="field"><label class="lbl" for="rub${i}">${C.esc(x.c || x.name || x.label || 'Criterion ' + (i + 1))}</label>
      <input type="number" id="rub${i}" min="0" max="5" step="1" data-rub="${i}" value="${st.rub && st.rub[i] != null ? st.rub[i] : ''}" placeholder="0–5">
      ${x.d || x.desc || x.blurb ? `<p class="hint">${C.esc(x.d || x.desc || x.blurb)}</p>` : ''}</div>`).join('');
  }
  function totalSelf() {
    const vals = Object.values(st.rub || {}).map(Number).filter(n => !isNaN(n));
    if (!vals.length) return 0;
    const sum = vals.reduce((a, b) => a + b, 0);
    return Math.round(sum / (vals.length * 5) * 20);
  }

  function sidePanel() {
    const fill = D().meta.fillers || {};
    return `
      <div class="card">
        <h3>Buy time — fillers, not silence</h3>
        <div class="card flat tight" style="margin-top:.4rem"><span class="eyebrow">Use these</span>
          <ul class="bullets tight small" style="margin:.3rem 0 0">${(fill.good || []).map(f => `<li>${C.esc(f)}</li>`).join('')}</ul></div>
        <div class="card flat tight" style="margin-top:.5rem"><span class="eyebrow">Avoid</span>
          <ul class="bullets tight small" style="margin:.3rem 0 0">${(fill.bad || []).map(f => `<li>${C.esc(f)}</li>`).join('')}</ul></div>
      </div>
      <div class="card gold mt-2">
        <h3>9/20 → 10/20 · the one point</h3>
        <p class="muted small">This is the most common failing score in TCF Canada communities. It is not a fluency problem — it is four specific behaviours:</p>
        <ul class="bullets tight small">
          <li><b>Bounce and interact</b> — react to what the other person says, do not just deliver.</li>
          <li><b>Defend your position</b> — do not switch sides to agree with the examiner.</li>
          <li><b>Range of connectors</b> — certify your argument with however / therefore / nevertheless.</li>
          <li><b>A concession</b> — « Certes… Cependant » is the cheapest single point in the test.</li>
        </ul>
      </div>
      <div class="card flat mt-2">
        <h3>Where the real correction comes from</h3>
        <p class="muted small">No site grades speaking like an examiner. A tutor — even one 30-minute session a week from B1 — is the single biggest accelerator in every testimonial. No tutor? Do the record-listen-correct-redo loop with your own rubric numbers above.</p>
      </div>`;
  }

  /* ---------------- wiring ---------------- */
  let timer = null;

  function wire() {
    const host = C.$('#spRoot');
    if (!host) return;
    const t = taskMeta();

    C.$$('[data-task]', host).forEach(b => b.addEventListener('click', () => {
      st.tab = Number(b.dataset.task); st.showModel = false;
      st.timer = 0; if (timer) { clearInterval(timer); timer = null; }
      paint();
    }));

    C.$('#spScenario', host)?.addEventListener('change', e => { st.scenarioId = e.target.value; st.showModel = false; paint(); });
    C.$('#spTheme', host)?.addEventListener('change', e => { st.themeId = e.target.value; paint(); });
    C.$('#spModelBtn', host)?.addEventListener('click', () => { st.showModel = !st.showModel; paint(); });

    const clock = C.$('#spClock', host), prepBtn = C.$('#spPrepBtn', host);
    function startTimer(secs, label) {
      if (timer) clearInterval(timer);
      st.timer = secs;
      if (clock) clock.textContent = C.fmtMMSS(st.timer);
      prepBtn && (prepBtn.textContent = label || 'Pause');
      timer = setInterval(() => {
        st.timer--;
        if (clock) clock.textContent = C.fmtMMSS(Math.max(0, st.timer));
        if (st.timer <= 0) {
          clearInterval(timer); timer = null;
          if (clock) clock.className = 'clock danger';
          if (prepBtn) prepBtn.textContent = 'Start again';
        }
      }, 1000);
    }
    prepBtn?.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; prepBtn.textContent = 'Resume'; return; }
      if (clock) clock.className = 'clock';
      startTimer(st.timer > 0 ? st.timer : (t.prep ? t.prep : t.speak));
    });
    C.$('#spReset', host)?.addEventListener('click', () => {
      if (timer) clearInterval(timer);
      timer = null; st.timer = 0;
      if (clock) { clock.textContent = C.fmtMMSS(t.prep ? t.prep : t.speak); clock.className = 'clock'; }
      if (prepBtn) prepBtn.textContent = t.prep ? 'Start ' + C.fmtMMSS(t.prep) + ' prep (silent)' : 'Start the answer timer';
    });

    /* recording */
    C.$('#spRecBtn', host)?.addEventListener('click', async () => {
      if (st.recActive) { stopRec(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { C.toast('Recording is not available in this browser'); return; }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mr = new MediaRecorder(stream);
        st.chunks = [];
        mr.ondataavailable = e => st.chunks.push(e.data);
        mr.onstop = () => {
          const blob = new Blob(st.chunks, { type: 'audio/webm' });
          st.recUrl = URL.createObjectURL(blob);
          stream.getTracks().forEach(tr => tr.stop());
          st.recActive = false;
          paint();
        };
        mr.start();
        st.mediaRecorder = mr;
        st.recActive = true;
        paint();
      } catch (e) { C.toast('Microphone permission denied — use a phone voice memo'); }
    });

    C.$$('[data-rub]', host).forEach(b => b.addEventListener('input', e => {
      st.rub = st.rub || {};
      st.rub[Number(b.dataset.rub)] = Number(e.target.value) || 0;
      const tot = C.$('#spTotal', host);
      if (tot) tot.textContent = 'total ' + totalSelf() + '/20';
    }));
    C.$('#spNotes', host)?.addEventListener('input', e => { st.notes = e.target.value; });

    C.$('#spSave', host)?.addEventListener('click', () => {
      const total = totalSelf();
      C.state.speaking.push({ id: C.uid(), ts: Date.now(), taskId: st.tab, self: total, notes: st.notes, rubric: st.rub || {} });
      C.state.diag = C.state.diag || {};
      C.state.diag.nclc = C.state.diag.nclc || { listening: null, reading: null, writing: null, speaking: null };
      if (total) C.state.diag.nclc.speaking = C.toNCLC('speaking', total);
      C.save();
      C.logSession({ skill: 'speaking', kind: 'task ' + st.tab, minutes: Math.round(t.speak / 60) + 2, detail: t.label + ' — self ' + total + '/20' });
      C.syncBadges();
      C.toast('Saved — ' + total + '/20 (your own score)');
      paint();
    });
  }

  function stopRec() {
    try { st.mediaRecorder && st.mediaRecorder.stop(); } catch (e) {}
    st.recActive = false;
  }
})();
