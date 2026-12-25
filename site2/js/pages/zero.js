/* ============================================================
   pages/zero.js — "Start from Zero": the 60-day on-ramp
   Tabs: the 60 days · phrasebook (with pronunciation) · sounds & rules
   Every video link was verified from the channel's own playlist feed.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  const D = window.DATA_ZERO;
  let st = null;

  function yt(id) { return 'https://www.youtube.com/watch?v=' + id; }

  window.Pages.zero = {
    title: 'Start from Zero',
    render() { return `<div id="zRoot"></div>`; },
    mount(root) {
      if (!st) st = { tab: 'course', day: 1, filter: 'all' };
      paint();
    }
  };

  function paint() {
    const host = C.$('#zRoot');
    if (!host) return;
    const doneDays = C.state.zeroProgress || (C.state.zeroProgress = {});
    const doneCount = Object.keys(doneDays).filter(k => doneDays[k].done).length;

    host.innerHTML = `
      <div class="page-head">
        <span class="kicker">${D.meta.title} · ${D.meta.days} days · ~${D.meta.hoursTotal} hours</span>
        <h1>You know nothing in French. Here is exactly what to do today.</h1>
        <p class="lede">${C.esc(D.meta.blurb)}</p>
      </div>

      <div class="card accent" style="margin-bottom:1rem">
        <div class="row between top">
          <div style="flex:1">
            <div class="row" style="gap:.5rem;margin-bottom:.4rem">
              <span class="badge blue">Progress</span>
              <span class="badge ${doneCount >= 60 ? 'green' : ''}">${doneCount} / 60 days done</span>
            </div>
            <div class="bar lg"><i class="green" style="width:${doneCount / 60 * 100}%"></i></div>
            <p class="muted" style="font-size:.82rem;margin:.5rem 0 0">${doneCount === 0 ? 'Start with day 1 — it is 50 minutes and you will speak French within the first ten.' : doneCount >= 60 ? 'You finished the on-ramp. Run the Diagnostic and start your 26-week plan.' : 'Keep going. One day, one video, one recording.'}</p>
          </div>
          <div class="row" style="gap:.4rem;flex:0 0 auto">
            <a class="btn sm primary" href="#/zero-day/1" data-link>Day 1 →</a>
          </div>
        </div>
      </div>

      <div class="tabs" role="tablist">
        <button role="tab" aria-selected="${st.tab === 'course'}" data-tab="course">The 60 days</button>
        <button role="tab" aria-selected="${st.tab === 'phrase'}" data-tab="phrase">Phrasebook + pronunciation</button>
        <button role="tab" aria-selected="${st.tab === 'sound'}" data-tab="sound">Sounds &amp; rules</button>
        <button role="tab" aria-selected="${st.tab === 'rules'}" data-tab="rules">How to use these videos</button>
      </div>

      <div id="zBody">${tabBody()}</div>`;
    wire();
  }

  function tabBody() {
    return st.tab === 'course' ? courseView() : st.tab === 'phrase' ? phraseView() : st.tab === 'sound' ? soundView() : rulesView();
  }

  /* ---------- the 60 days ---------- */
  function weekOf(day) { return Math.ceil(day / 7); }

  function courseView() {
    const weeks = {};
    D.DAYS.forEach(d => { const w = weekOf(d.d); (weeks[w] = weeks[w] || []).push(d); });
    const prog = C.state.zeroProgress || {};

    return `
      <div class="note info" style="margin-bottom:1rem">
        <strong>One day = one video + speaking + a little writing.</strong> Budget 30–45 minutes, and the honest number: the 60 days add up to about 31 hours of guided work plus whatever you spend rewatching. Do them in order — each day assumes the day before. Every video opens on YouTube in a new tab; the app stays where it is.
      </div>
      ${Object.keys(weeks).map(w => `
        <div style="margin-bottom:1.6rem">
          <div class="row between" style="margin-bottom:.6rem">
            <h2 style="margin:0;font-size:1.15rem">Week ${w} <span class="muted" style="font-weight:400;font-size:.85rem">· days ${weeks[w][0].d}–${weeks[w][weeks[w].length - 1].d}</span></h2>
          </div>
          <div class="stack">
            ${weeks[w].map(d => {
              const p = prog[d.d] || {};
              return `<div class="card tight" style="${p.done ? 'border-color:rgba(23,122,76,.35);background:linear-gradient(180deg,#F7FCF9,#fff)' : ''}">
                <div class="row between top">
                  <div style="flex:1">
                    <div class="row" style="gap:.45rem;margin-bottom:.2rem">
                      <span class="badge ${p.done ? 'green' : 'blue'}">Day ${d.d}</span>
                      <span class="badge">${d.minutes} min</span>
                      ${p.done ? '<span class="badge green">done ✓</span>' : ''}
                    </div>
                    <strong style="font-size:.98rem">${C.esc(d.title)}</strong>
                    <p class="muted" style="font-size:.85rem;margin:.2rem 0 0">${C.esc(d.focus)} — by the end you can: <em>${C.esc(d.can)}</em></p>
                  </div>
                  <div class="row" style="gap:.35rem;flex:0 0 auto">
                    <a class="btn sm primary" href="#/zero-day/${d.d}" data-link>Open day ${d.d} →</a>
                  </div>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>`).join('')}`;
  }

  /* ---------- phrasebook ---------- */
  function phraseView() {
    const cats = [];
    D.PHRASES.forEach(p => { if (!cats.includes(p.cat)) cats.push(p.cat); });
    return `
      <div class="note info" style="margin-bottom:1rem">
        <strong>Press 🔊 on any phrase to hear it.</strong> The pronunciation column is written so an English speaker's brain can read it — the CAPITALS are the stressed syllable. It is a guide, not a perfect transcription: listen and copy the sound, don't read it like English.
      </div>
      <div class="chips" style="margin-bottom:1rem">
        <button class="chip ${st.filter === 'all' ? 'on' : ''}" data-cat="all">All (${D.PHRASES.length})</button>
        ${cats.map(c => `<button class="chip ${st.filter === c ? 'on' : ''}" data-cat="${C.esc(c)}">${C.esc(c)}</button>`).join('')}
      </div>
      <div class="grid g-2">
        ${D.PHRASES.filter(p => st.filter === 'all' || p.cat === st.filter).map((p, i) => `
          <div class="card tight">
            <div class="row between top">
              <div style="flex:1">
                <div class="row" style="gap:.5rem;align-items:baseline">
                  <strong style="font-family:var(--serif);font-size:1.1rem">${C.esc(p.fr)}</strong>
                  <button class="btn ghost sm" data-say="${C.esc(p.fr)}" title="Hear it" style="padding:.15rem .4rem">🔊</button>
                </div>
                <div class="badge blue" style="margin:.25rem 0;font-family:var(--mono);letter-spacing:.02em">${C.esc(p.say)}</div>
                <div style="font-size:.9rem">${C.esc(p.en)}</div>
                <p class="muted" style="font-size:.8rem;margin:.35rem 0 0">${C.esc(p.note)}</p>
              </div>
            </div>
          </div>`).join('')}
      </div>
      <div class="card mt-2">
        <h3>Days of the week</h3>
        <div class="grid g-2 mt-1">
          ${D.WEEKDAYS.map(d => `
            <div class="row between" style="padding:.4rem 0;border-bottom:1px solid var(--line-2)">
              <div>
                <strong style="font-family:var(--serif)">${C.esc(d.d)}</strong>
                <span class="badge blue" style="margin-left:.4rem;font-family:var(--mono)">${C.esc(d.say)}</span>
              </div>
              <div class="row" style="gap:.4rem">
                <span class="muted" style="font-size:.85rem">${C.esc(d.en)}</span>
                <button class="btn ghost sm" data-say="${C.esc(d.d)}" style="padding:.15rem .4rem">🔊</button>
              </div>
            </div>`).join('')}
        </div>
      </div>`;
  }

  /* ---------- sounds & rules ---------- */
  function soundView() {
    return `
      <div class="card accent" style="margin-bottom:1rem;border-left-color:var(--teal)">
        <div class="row between top" style="gap:.6rem;flex-wrap:wrap">
          <div style="flex:1;min-width:220px">
            <span class="eyebrow">Practice ladder · from the alphabet to reading</span>
            <h3 style="margin:.2rem 0 0">Open the Sound Studio</h3>
            <p class="muted small" style="margin:.3rem 0 0">Alphabet · accents · sounds · words · phrases · sentences · passages · shadowing — with listen buttons, repeat-3× tickers and verified YouTube videos from Learn French With Alexa.</p>
          </div>
          <a class="btn primary" href="#/learn" data-link>Sound Studio →</a>
        </div>
      </div>
      <div class="note warn" style="margin-bottom:1rem">
        <strong>Read this page once on day 1, and again on day 14.</strong> French pronunciation is not random — it has far more rules than English, and most of them are consistent. Learn these ten and you can pronounce almost any word you read.
      </div>
      <div class="stack">
        ${D.SOUND_RULES.map((r, i) => `
          <div class="card">
            <div class="row top" style="gap:.8rem">
              <span class="badge blue" style="flex:0 0 auto;min-width:34px;justify-content:center">${String(i + 1).padStart(2, '0')}</span>
              <div style="flex:1">
                <h3 style="margin:0 0 .35rem;font-size:1.05rem">${C.esc(r.r)}</h3>
                <div class="transcript" style="font-size:.95rem;margin-bottom:.5rem">${C.esc(r.ex)}</div>
                <p class="muted" style="font-size:.88rem;margin:0">${C.esc(r.note)}</p>
              </div>
            </div>
          </div>`).join('')}
      </div>
      <div class="card mt-2">
        <h3>The five accents — and why they are not decoration</h3>
        <div class="table-wrap">
          <table style="margin-top:.5rem">
            <thead><tr><th>Accent</th><th>Name</th><th>Says</th><th>Examples</th></tr></thead>
            <tbody>
              ${D.ACCENTS.map(a => `<tr>
                <td><strong style="font-size:1.2rem">${C.esc(a.a)}</strong></td>
                <td class="muted">${C.esc(a.name)}</td>
                <td><span class="badge blue" style="font-family:var(--mono)">${C.esc(a.say)}</span></td>
                <td style="font-size:.88rem">${C.esc(a.ex)}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="note info mt-2" style="font-size:.85rem">
          In the exam you write on a <strong>computer with a QWERTY keyboard</strong>. You must produce é è ê ç yourself. Practise on the accent keys in the Writing lab — it takes an hour to make it automatic and would otherwise cost you every writing task.
        </div>
      </div>
      <div class="card mt-2">
        <h3>The sounds that don't exist in English</h3>
        <div class="grid g-2">
          <div class="card flat tight">
            <span class="eyebrow">u — as in « tu »</span>
            <p style="font-size:.88rem;margin:.3rem 0 0">Say "ee" with your lips pursed forward as if whistling. Practise: <em>tu, rue, vu, plus, une, je suis</em>.</p>
            <button class="btn sm outline mt-1" data-say="tu, rue, vu, plus, une">🔊 Hear it</button>
          </div>
          <div class="card flat tight">
            <span class="eyebrow">nasal — on / an / in / un</span>
            <p style="font-size:.88rem;margin:.3rem 0 0">Air goes out through your nose and you stop before closing the n. « bon » is not "bonn". Practise: <em>bon, blanc, vin, un, comment</em>.</p>
            <button class="btn sm outline mt-1" data-say="bon, blanc, vin, un, comment">🔊 Hear it</button>
          </div>
          <div class="card flat tight">
            <span class="eyebrow">r — from the throat</span>
            <p style="font-size:.88rem;margin:.3rem 0 0">A light gargle, like clearing your throat softly. Never an English r. Practise: <em>merci, Paris, trois, bonjour</em>.</p>
            <button class="btn sm outline mt-1" data-say="merci, Paris, trois, bonjour">🔊 Hear it</button>
          </div>
          <div class="card flat tight">
            <span class="eyebrow">liaison — words linking</span>
            <p style="font-size:.88rem;margin:.3rem 0 0">A silent final consonant wakes up as a z or n sound before a vowel. <em>les amis → lay-zamee</em>. Practise: <em>les amis, vous avez, un enfant</em>.</p>
            <button class="btn sm outline mt-1" data-say="les amis, vous avez, un enfant">🔊 Hear it</button>
          </div>
        </div>
      </div>`;
  }

  /* ---------- how to use ---------- */
  function rulesView() {
    return `
      <div class="grid g-2">
        ${D.RULES.map((r, i) => `
          <div class="card">
            <div class="row top" style="gap:.7rem">
              <span class="badge red" style="flex:0 0 auto;min-width:30px;justify-content:center">${i + 1}</span>
              <div><strong style="font-size:.96rem">${C.esc(r.t)}</strong>
                <p class="muted" style="font-size:.88rem;margin:.3rem 0 0">${C.esc(r.d)}</p></div>
            </div>
          </div>`).join('')}
      </div>
      <div class="card accent mt-2">
        <h3>Which YouTube channels you need — and which you don't</h3>
        <p style="font-size:.9rem">The research is consistent: <strong>one main channel and one listening channel</strong>. People who switch channels every week never finish a course.</p>
        <div class="grid g-2 mt-1">
          <div class="card flat tight">
            <span class="eyebrow">Your main teacher, days 1–60</span>
            <ul class="bullets tight" style="font-size:.86rem;margin-top:.4rem">
              <li><strong>Learn French With Alexa</strong> — explained in English, slow, ordered playlists. Everything a total beginner needs first.</li>
              <li><strong>Français avec Pierre</strong> — days 46+; teaches in French with a whiteboard, and is your bridge out of English.</li>
            </ul>
          </div>
          <div class="card flat tight">
            <span class="eyebrow">Your listening channel, every week</span>
            <ul class="bullets tight" style="font-size:.86rem;margin-top:.4rem">
              <li><strong>Easy French</strong> — "Super Easy" videos: slow French, dual subtitles, real people.</li>
              <li><strong>Alice Ayel</strong> — stories with drawings and no translation, when you want a break from lessons.</li>
              <li><strong>innerFrench</strong> — from week 7, for the step up to natural speed.</li>
            </ul>
          </div>
        </div>
        <div class="note warn mt-2" style="font-size:.85rem">
          <strong>The honest limit of YouTube:</strong> it will train your ear and your vocabulary brilliantly, and your mouth not at all. That is why every day here has a speaking task. A video cannot hear your mistakes.
        </div>
      </div>`;
  }

  /* ---------- wiring ---------- */
  function wire() {
    const host = C.$('#zRoot');
    C.$$('[data-tab]', host).forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; paint(); }));
    C.$$('[data-cat]', host).forEach(b => b.addEventListener('click', () => { st.filter = b.dataset.cat; paint(); }));
    C.$$('[data-say]', host).forEach(b => b.addEventListener('click', () => {
      const txt = b.dataset.say;
      if (window.Speech && window.Speech.available()) window.Speech.speak(txt, 0.85);
      else C.toast('Speech not available in this browser');
    }));
  }

  /* ============================================================
     DAY VIEW  (#/zero-day/N)
     ============================================================ */
  window.Pages['zero-day'] = {
    get title() {
      const n = currentDayFromHash();
      const d = D.DAYS.find(x => x.d === n);
      return d ? 'Day ' + n + ' — ' + d.title : 'Day ' + n;
    },
    render() { return `<div id="zdRoot"></div>`; },
    mount(root) { paintDay(); }
  };

  function currentDayFromHash() {
    const m = (location.hash || '').match(/zero-day\/(\d+)/);
    return C.clamp(+(m ? m[1] : 1), 1, 60);
  }

  function taskRow(d, t, i) {
    const key = 'zd' + d + '-t' + i;
    const prog = C.state.zeroProgress || {};
    const done = prog[d] && prog[d].tasks && prog[d].tasks[key];
    const icon = { video: '▶', say: '🗣', app: '→', write: '✎', words: '📇', listen: '🎧', rule: '★' }[t.ty] || '•';
    const label = { video: 'Watch', say: 'Say it out loud', app: 'Do it in the app', write: 'Write', words: 'Add to vocab', listen: 'Listen', rule: 'Rule to remember' }[t.ty] || '';
    const color = { video: 'red', say: 'green', app: 'blue', write: 'gold', words: '', listen: '', rule: 'amber' }[t.ty] || '';

    let body = '';
    if (t.ty === 'video') {
      body = `<div class="row" style="gap:.5rem;align-items:flex-start">
          <a class="btn sm primary" href="${yt(t.id)}" target="_blank" rel="noopener">▶ ${C.esc(t.t)} ↗</a>
          <span class="badge">${t.min} min</span>
        </div>
        <p class="muted" style="font-size:.86rem;margin:.5rem 0 0">${C.esc(t.note || '')}</p>
        <div class="row" style="gap:.5rem;margin-top:.45rem;align-items:center;flex-wrap:wrap">
          <code style="font-size:.74rem;user-select:all;background:#F3F5FA;border:1px solid var(--line);border-radius:6px;padding:.2rem .45rem">https://www.youtube.com/watch?v=${t.id}</code>
          <button class="btn ghost sm" data-copy="https://www.youtube.com/watch?v=${t.id}" style="padding:.15rem .5rem;font-size:.75rem">Copy link</button>
        </div>
        <p class="hint" style="margin:.3rem 0 0;font-size:.74rem">If the button does not open YouTube (some previews block it), copy the link into your browser.</p>`;
    } else if (t.ty === 'say') {
      body = `<div class="row" style="gap:.5rem;align-items:center">
          <strong style="font-family:var(--serif);font-size:1.02rem;flex:1">${C.esc(t.t)}</strong>
          <button class="btn sm outline" data-say="${C.esc(t.t.replace(/ — .*/, ''))}">🔊 Hear it</button>
        </div>
        <p class="muted" style="font-size:.86rem;margin:.4rem 0 0">${C.esc(t.note || '')}</p>`;
    } else if (t.ty === 'app') {
      body = `<a class="btn sm primary" href="${t.href}" data-link>${C.esc(t.t)} ↗</a>`;
    } else if (t.ty === 'rule') {
      body = `<p style="font-size:.92rem;margin:0">${C.esc(t.t)}</p>`;
    } else {
      body = `<p style="font-size:.92rem;margin:0">${C.esc(t.t)}</p>`;
    }

    return `<div class="card flat tight" style="${done ? 'border-color:rgba(23,122,76,.3);background:#F8FCFA' : ''}">
      <div class="row top" style="gap:.7rem">
        <input type="checkbox" data-task="${key}" data-day="${d}" ${done ? 'checked' : ''} style="margin-top:.35rem;accent-color:var(--blue);flex:0 0 auto">
        <div style="flex:1">
          <div class="row" style="gap:.4rem;margin-bottom:.45rem">
            <span class="badge ${color}">${icon} ${label}</span>
          </div>
          ${body}
        </div>
      </div>
    </div>`;
  }

  function paintDay() {
    const host = C.$('#zdRoot');
    if (!host) return;
    const n = currentDayFromHash();
    const d = D.DAYS.find(x => x.d === n);
    if (!d) { host.innerHTML = '<p>Day not found.</p>'; return; }
    const prog = C.state.zeroProgress || {};
    const p = prog[n] || {};
    const total = d.tasks.length;
    const doneN = d.tasks.filter((t, i) => p.tasks && p.tasks['zd' + n + '-t' + i]).length;

    host.innerHTML = `
      <div class="exam-bar">
        <a class="btn sm ghost" href="#/zero" data-link>← All 60 days</a>
        <span class="badge blue">Day ${n} of 60</span>
        <span class="badge">Week ${weekOf(n)}</span>
        <span class="badge">${d.minutes} min</span>
        <span class="spacer"></span>
        <span class="badge ${doneN === total ? 'green' : ''}">${doneN} / ${total} done</span>
      </div>

      <div class="card accent" style="margin-bottom:1rem">
        <div class="row between top">
          <div style="flex:1">
            <span class="eyebrow">Day ${n} · ${C.esc(d.focus)}</span>
            <h1 style="margin:.2rem 0 .5rem;font-size:clamp(1.5rem,3vw,2.1rem)">${C.esc(d.title)}</h1>
            <div class="note ok" style="font-size:.88rem"><strong>By the end of today you can:</strong> ${C.esc(d.can)}</div>
          </div>
          ${doneN === total ? `<span class="badge green lg">Day complete ✓</span>` : ''}
        </div>
      </div>

      <div class="grid g-side">
        <div>
          <h3>Do these in order</h3>
          <div class="stack" style="margin-top:.6rem">
            ${d.tasks.map((t, i) => taskRow(n, t, i)).join('')}
          </div>
          <div class="row mt-2">
            ${n > 1 ? `<a class="btn outline" href="#/zero-day/${n - 1}" data-link>← Day ${n - 1}</a>` : ''}
            <span class="spacer"></span>
            <button class="btn primary" id="completeDay">Mark day ${n} complete</button>
            ${n < 60 ? `<a class="btn primary" href="#/zero-day/${n + 1}" data-link>Day ${n + 1} →</a>` : `<a class="btn primary" href="#/onboarding?redo=1" data-link>Run the Diagnostic →</a>`}
          </div>
        </div>
        <div>
          <div class="card">
            <h3>Timer</h3>
            <div class="row" style="gap:.8rem;align-items:center;margin-top:.4rem">
              <div class="big-clock" id="dayClock" style="font-size:2.4rem">${d.minutes}:00</div>
              <div class="stack">
                <button class="btn sm primary" id="dayTimerBtn">Start</button>
                <button class="btn sm ghost" id="dayTimerReset">Reset</button>
              </div>
            </div>
            <p class="hint">${d.minutes} minutes is the whole day. Do not extend it — consistency beats marathons.</p>
          </div>
          <div class="card flat mt-2">
            <h3>The daily loop</h3>
            <ol class="bullets tight" style="font-size:.86rem">
              <li><strong>Watch</strong> the video, once straight through.</li>
              <li><strong>Repeat</strong> every phrase out loud — twice.</li>
              <li><strong>Say</strong> the day's phrases without looking.</li>
              <li><strong>Write</strong> the day's sentences by hand, then type them.</li>
              <li><strong>Log</strong> it — the checkbox is the accountability.</li>
            </ol>
          </div>
          ${n >= 57 ? `<div class="card flat mt-2">
            <h3>You are at the exam tasks</h3>
            <p style="font-size:.88rem">Days 57–60 put you into the real TCF Canada formats. Do not be discouraged by the score — this is a starting point, not a verdict. Run the Diagnostic on day 60 and the 26-week plan will take over.</p>
          </div>` : ''}
        </div>
      </div>`;

    /* wiring */
    /* keep the home flowchart's ✓ in step with the day's checklist */
    function syncFlowNode(day, taskIdx, done) {
      try {
        const date = C.today();
        const fd = window.Plan.flowDay(date);
        const node = fd.nodes.find(x => x.zeroDay === day && x.zeroTask === taskIdx);
        if (!node) return;
        window.Plan.markNode(date, node.id, done ? 'done' : 'undone', done ? node.minutes : 0, null);
      } catch (e) { /* not the current ramp day — nothing to sync */ }
    }

    C.$$('[data-task]', host).forEach(chk => chk.addEventListener('change', () => {
      const z = C.state.zeroProgress || (C.state.zeroProgress = {});
      const day = +chk.dataset.day;
      z[day] = z[day] || { tasks: {} };
      z[day].tasks = z[day].tasks || {};
      z[day].tasks[chk.dataset.task] = chk.checked;
      const all = d.tasks.every((t, i) => z[day].tasks['zd' + day + '-t' + i]);
      if (all) z[day].done = true;
      C.save();
      syncFlowNode(day, Number(String(chk.dataset.task).split('-t')[1]), chk.checked);
      if (chk.checked) C.logSession({ skill: 'study', kind: 'zero-day', minutes: Math.round(d.minutes / d.tasks.length), detail: 'Zero day ' + day + ': ' + d.title });
      paintDay();
    }));

    C.$$('[data-say]', host).forEach(b => b.addEventListener('click', () => {
      if (window.Speech && window.Speech.available()) window.Speech.speak(b.dataset.say, 0.85);
    }));

    C.$$('[data-copy]', host).forEach(b => b.addEventListener('click', async () => {
      const url = b.dataset.copy;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(url); C.toast('Link copied'); return; }
      } catch (e) { /* fall through */ }
      const ta = document.createElement('textarea');
      ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); C.toast('Link copied'); } catch (e2) { C.toast('Copy failed — select the link text above'); }
      document.body.removeChild(ta);
    }));

    C.$('#completeDay', host)?.addEventListener('click', () => {
      const z = C.state.zeroProgress || (C.state.zeroProgress = {});
      z[n] = z[n] || { tasks: {} };
      z[n].tasks = z[n].tasks || {};
      d.tasks.forEach((t, i) => { z[n].tasks['zd' + n + '-t' + i] = true; });
      z[n].done = true;
      C.save();
      d.tasks.forEach((t, i) => syncFlowNode(n, i, true));
      C.logSession({ skill: 'study', kind: 'zero-day', minutes: d.minutes, detail: 'Zero day ' + n + ': ' + d.title });
      C.toast('Day ' + n + ' complete');
      if (n < 60) window.App.go('#/zero-day/' + (n + 1)); else window.App.go('#/roadmap');
    });

    /* timer */
    let left = d.minutes * 60, timer = null;
    const clock = C.$('#dayClock', host), btn = C.$('#dayTimerBtn', host);
    btn?.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; btn.textContent = 'Start'; return; }
      btn.textContent = 'Pause';
      timer = setInterval(() => {
        left--;
        clock.textContent = C.fmtMMSS(left);
        clock.className = 'big-clock' + (left <= 60 ? ' danger' : left <= 300 ? ' warn' : '');
        if (left <= 0) { clearInterval(timer); timer = null; btn.textContent = 'Start'; C.toast('Time is up for today — good.'); }
      }, 1000);
    });
    C.$('#dayTimerReset', host)?.addEventListener('click', () => {
      if (timer) { clearInterval(timer); timer = null; }
      left = d.minutes * 60; clock.textContent = C.fmtMMSS(left); clock.className = 'big-clock'; btn.textContent = 'Start';
    });
  }
})();
