/* ============================================================
   pages/node.js — one flowchart node, open, do it, finish it
   POC p20 node spec: big card, one primary material, transcript toggle,
   5 vocab, shadow 3 sentences, a timer, a checkbox, resume state.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core, P = window.Plan;
  window.Pages = window.Pages || {};

  let timer = null, left = 0, running = false;

  function parseQuery() {
    const raw = (location.hash || '').split('?')[1] || '';
    const out = {};
    raw.split('&').forEach(kv => {
      const [k, v] = kv.split('=');
      if (k) out[k] = decodeURIComponent(v || '');
    });
    return out;
  }

  window.Pages.node = {
    title: 'Step',
    render() { return `<div id="ndRoot"></div>`; },
    mount(root) {
      const q = parseQuery();
      const date = q.date || C.today();
      const day = P.flowDay(date);
      const node = day.nodes.find(n => n.id === q.id) || day.nodes[0];
      if (!node) { C.$('#ndRoot').innerHTML = '<p>Nothing here.</p>'; return; }
      paint(node, date);
    }
  };

  function paint(node, date) {
    const host = C.$('#ndRoot');
    if (!host) return;
    const cw = P.courseWeekNow();
    const wk = P.weekByNumber(cw);
    const done = P.isNodeDone(date, node.id);
    const material = pickMaterial(node, wk);
    const shadow = shadowLines(node, wk);
    const vocab = pickVocab(node, wk);
    const quiz = pickQuiz(node);
    timer = null; running = false; left = node.minutes * 60;

    host.innerHTML = `
      <div class="exam-bar">
        <a class="btn sm ghost" href="#/home" data-link>← Today</a>
        <span class="badge teal">${C.SKILLS[node.skill] ? C.SKILLS[node.skill].short : node.skill}</span>
        <span class="badge">${node.minutes} min</span>
        <span class="spacer"></span>
        <span class="badge">${new Date(date + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
      </div>

      <div class="page-head">
        <span class="kicker">Step ${node.n} of ${P.flowDay(date).nodes.length}${node.slot ? ' · ' + C.esc(node.slot) : ''}</span>
        <h1>${C.esc(node.title)}</h1>
        <p class="lede">${node.kind === 'listen' ? 'Ears first. Watch or listen once straight through, then once more repeating every phrase out loud. Never start with English subtitles.' :
          node.kind === 'speak' ? 'Mouth second. Say it aloud — not in your head. Record yourself and listen back once.' :
          node.kind === 'write' ? 'Then produce it. Write, count the words, read it aloud, then fix what the analyser flags.' :
          node.kind === 'vocab' ? 'Spaced repetition, ten minutes, due cards first.' :
          node.kind === 'quiz' ? 'Then prove it. Ten questions, instant explanation, wrong answers go to your mistake log.' :
          'Do it, tick it, move on.'}</p>
      </div>

      <div class="grid g-side">
        <div>
          ${material ? materialCard(material, node) : ''}
          ${shadow.length ? shadowCard(shadow) : ''}
          ${vocab.length ? vocabCard(vocab) : ''}
          ${quiz ? quizCard(quiz, node) : ''}
          <div class="card flat">
            <div class="row between top" style="flex-wrap:wrap;gap:.6rem">
              <div>
                <h3 style="margin:0">When this is finished</h3>
                <p class="muted small" style="margin:.2rem 0 0">Tick it and the next step unlocks. The day, the week, the streak and your estimated NCLC all move.</p>
              </div>
              <button class="btn ${done ? 'outline' : 'primary'} lg" id="nodeDone">${done ? 'Done ✓ — mark undone' : 'Done — next step →'}</button>
            </div>
          </div>
        </div>

        <div>
          <div class="card">
            <h3>This block</h3>
            <div class="row" style="gap:.7rem;align-items:center;margin:.5rem 0">
              <div class="big-clock" id="ndClock" style="font-size:1.9rem">${C.fmtMMSS(left)}</div>
              <div class="stack">
                <button class="btn sm primary" id="ndStart">Start</button>
                <button class="btn sm ghost" id="ndReset">Reset</button>
              </div>
            </div>
            <p class="hint">${node.minutes} minutes. The timer is a guide, not a gate — finish early if you finish.</p>
          </div>
          <div class="card flat">
            <h3>Today's other steps</h3>
            <div class="stack mt-1">
              ${P.flowDay(date).nodes.map(n => `
                <a href="#/node?date=${date}&id=${encodeURIComponent(n.id)}" data-link class="row" style="text-decoration:none;color:inherit;padding:.3rem 0;font-size:.84rem">
                  <span class="badge ${n.status === 'done' ? 'green' : ''}">${n.status === 'done' ? '✓' : n.n}</span>
                  <span style="flex:1">${C.esc(n.title.slice(0, 46))}${n.title.length > 46 ? '…' : ''}</span>
                </a>`).join('')}
            </div>
          </div>
        </div>
      </div>`;

    wire(node, date);
  }

  /* ---------- material choice ---------- */
  function pickMaterial(node, wk) {
    if (node.kind === 'listen') {
      const v = wk.materials.find(m => m.ty === 'video');
      if (v) return { ty: 'video', id: v.id, t: v.t, min: node.minutes, note: v.note };
      const l = wk.materials.find(m => m.ty === 'link');
      if (l) return { ty: 'link', url: l.url, t: l.t, note: l.note };
    }
    if (node.kind === 'study') {
      const l = wk.materials.find(m => m.ty === 'link') || wk.materials.find(m => m.ty === 'video');
      if (l) return l.ty === 'video' ? { ty: 'video', id: l.id, t: l.t, note: l.note } : { ty: 'link', url: l.url, t: l.t, note: l.note };
    }
    if (node.kind === 'speak') {
      return { ty: 'app', t: 'Open the Speaking studio — Tâche ' + (node.skill === 'speaking' ? '1, 2 or 3' : '3') + ', 4 min 30, recorded', href: '#/speaking', note: 'Voice memo on your phone is also fine. The record-correct-redo loop is the point.' };
    }
    if (node.kind === 'write') {
      return { ty: 'app', t: 'Open the Writing studio — pick the task that matches today', href: '#/writing', note: 'Word count is not optional. 60–120 / 120–150 / 120–180.' };
    }
    return null;
  }

  function materialCard(m, node) {
    if (m.ty === 'video') {
      return `<div class="card accent">
        <div class="card-h"><h3>Primary material — one thing, not forty</h3><span class="badge teal">${node.minutes} min</span></div>
        <p style="font-size:1rem;margin-bottom:.4rem"><b>${C.esc(m.t)}</b></p>
        <p class="muted small">${C.esc(m.note || '')}</p>
        <div class="row" style="gap:.5rem;flex-wrap:wrap;margin-top:.4rem">
          <a class="btn primary" href="https://www.youtube.com/watch?v=${m.id}" target="_blank" rel="noopener">▶ Watch on YouTube ↗</a>
          <button class="btn outline sm" data-copy="https://www.youtube.com/watch?v=${m.id}">Copy link</button>
        </div>
        <p class="hint" style="margin-top:.4rem;user-select:all"><code>https://www.youtube.com/watch?v=${m.id}</code></p>
        <p class="hint">If the button does not open (some previews block it), copy the link into your browser.</p>
      </div>`;
    }
    if (m.ty === 'link') {
      return `<div class="card accent">
        <div class="card-h"><h3>Primary material</h3><span class="badge teal">${node.minutes} min</span></div>
        <p style="font-size:1rem;margin-bottom:.4rem"><b>${C.esc(m.t)}</b></p>
        <p class="muted small">${C.esc(m.note || '')}</p>
        <div class="row" style="gap:.5rem;flex-wrap:wrap;margin-top:.4rem">
          <a class="btn primary" href="${m.url}" target="_blank" rel="noopener">Open ↗</a>
          <button class="btn outline sm" data-copy="${C.esc(m.url)}">Copy link</button>
        </div>
        <p class="hint" style="user-select:all"><code>${C.esc(m.url)}</code></p>
      </div>`;
    }
    return `<div class="card accent">
      <div class="card-h"><h3>Do it in the app</h3><span class="badge teal">${node.minutes} min</span></div>
      <p style="font-size:1rem;margin-bottom:.4rem"><b>${C.esc(m.t)}</b></p>
      <p class="muted small">${C.esc(m.note || '')}</p>
      <a class="btn primary mt-1" href="${m.href}" data-link>Open ↗</a>
    </div>`;
  }

  function shadowLines(node, wk) {
    if (!['listen', 'speak', 'study', 'zero'].includes(node.kind)) return [];
    const ex = [];
    if (window.DATA_ZERO && window.DATA_ZERO.PHRASES) {
      const p = window.DATA_ZERO.PHRASES[Math.floor(Math.random() * 20)];
      ex.push({ fr: p.fr, say: p.say, en: p.en });
    }
    (wk.learn || []).slice(0, 2).forEach(l => ex.push({ fr: l, say: '', en: '' }));
    return ex.slice(0, 3);
  }

  function shadowCard(lines) {
    return `<div class="card">
      <div class="card-h"><h3>Shadow — repeat aloud 3 times</h3><span class="badge">5–10 min</span></div>
      <p class="muted small">Play the audio, pause after each sentence, say it out loud — once slowly, once at normal speed, once looking away.</p>
      ${lines.map(l => `<div class="row between" style="padding:.45rem 0;border-bottom:1px solid var(--line-2);gap:.6rem;flex-wrap:wrap">
        <div><b style="font-family:var(--serif)">${C.esc(l.fr)}</b>${l.say ? ` <span class="badge teal" style="font-family:var(--mono)">${C.esc(l.say)}</span>` : ''}${l.en ? `<div class="muted small">${C.esc(l.en)}</div>` : ''}</div>
        <button class="btn sm outline" data-say="${C.esc(l.fr)}">🔊 Hear it</button>
      </div>`).join('')}
    </div>`;
  }

  function pickVocab(node, wk) {
    if (!C.state.srs) return [];
    const due = C.dueCards().slice(0, 5);
    return due.map(id => {
      const parts = id.split(':');
      if (parts[0] === 'own') {
        const own = (C.state.ownCards || []).find(o => 'own:' + o.id === id);
        return own ? { fr: own.fr, en: own.en } : null;
      }
      const deck = window.DATA_VOCAB.find(d => d.id === parts[0]);
      const card = deck && deck.cards[Number(parts[1])];
      return card ? { fr: card.fr, en: card.en, say: card.say } : null;
    }).filter(Boolean);
  }

  function vocabCard(vocab) {
    if (!vocab.length) return '';
    return `<div class="card">
      <div class="card-h"><h3>Today's five words</h3><a class="btn ghost sm" href="#/flashcards" data-link>Review all →</a></div>
      ${vocab.map(v => `<div class="row between" style="padding:.4rem 0;border-bottom:1px solid var(--line-2)">
        <div><b style="font-family:var(--serif)">${C.esc(v.fr)}</b>${v.say ? ` <span class="badge teal" style="font-family:var(--mono)">${C.esc(v.say)}</span>` : ''} <span class="muted">— ${C.esc(v.en)}</span></div>
      </div>`).join('')}
    </div>`;
  }

  function pickQuiz(node) {
    if (node.kind !== 'quiz' && node.kind !== 'test') return null;
    return (window.DATA_QUIZ.ITEMS || []).slice(0, 10);
  }

  function quizCard(items, node) {
    const count = node.count || 10;
    return `<div class="card">
      <div class="card-h"><h3>Quick quiz — ${count} questions</h3><span class="badge">${node.minutes} min</span></div>
      <p class="muted small">Instant explanation in plain English. Wrong answers go straight to your mistake log and into tomorrow's flowchart.</p>
      <a class="btn primary mt-1" href="#/quiz?n=${count}" data-link>Start the quiz →</a>
    </div>`;
  }

  /* ---------- wiring ---------- */
  function wire(node, date) {
    const host = C.$('#ndRoot');
    C.$$('[data-copy]', host).forEach(b => b.addEventListener('click', async () => {
      const url = b.dataset.copy;
      try { await navigator.clipboard.writeText(url); C.toast('Link copied'); return; } catch (e) {}
      const ta = document.createElement('textarea');
      ta.value = url; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); C.toast('Link copied'); } catch (e2) { C.toast('Copy failed — select the link text'); }
      document.body.removeChild(ta);
    }));

    C.$$('[data-say]', host).forEach(b => b.addEventListener('click', () => {
      if (window.Speech && window.Speech.available()) window.Speech.speak(b.dataset.say, 0.85);
      else C.toast('Speech is not available in this browser');
    }));

    const clock = C.$('#ndClock', host), btn = C.$('#ndStart', host);
    function tick() {
      left--;
      if (clock) {
        clock.textContent = C.fmtMMSS(left);
        clock.className = 'big-clock' + (left <= 60 ? ' warn' : '');
      }
      if (left <= 0) {
        clearInterval(timer); timer = null; running = false;
        if (btn) btn.textContent = 'Start';
        C.toast('Time is up — finish the step and tick it');
      }
    }
    btn?.addEventListener('click', () => {
      if (running) { clearInterval(timer); timer = null; running = false; btn.textContent = 'Resume'; return; }
      running = true; btn.textContent = 'Pause';
      timer = setInterval(tick, 1000);
    });
    C.$('#ndReset', host)?.addEventListener('click', () => {
      if (timer) clearInterval(timer);
      timer = null; running = false; left = node.minutes * 60;
      if (clock) { clock.textContent = C.fmtMMSS(left); clock.className = 'big-clock'; }
      if (btn) btn.textContent = 'Start';
    });

    C.$('#nodeDone', host)?.addEventListener('click', () => {
      const wasDone = P.isNodeDone(date, node.id);
      if (wasDone) {
        P.markNode(date, node.id, 'undone', 0);
        C.toast('Marked undone');
        window.App.reload();
        return;
      }
      P.markNode(date, node.id, 'done', node.minutes, node.zeroType ? { day: node.zeroDay, task: node.zeroTask } : null);
      C.logSession({ skill: node.skill === 'quiz' ? 'study' : node.skill, kind: node.kind, minutes: node.minutes, detail: node.title.slice(0, 80) });
      if (node.zeroType === 'video' && node.videoId) {
        // an on-ramp video node also adds 5 words' worth of vocab to keep the day moving
      }
      C.toast('Done — ' + node.minutes + ' min logged');
      const day = P.flowDay(date);
      const next = day.nodes.find(n => !P.isNodeDone(date, n.id));
      if (next) location.hash = '#/node?date=' + date + '&id=' + encodeURIComponent(next.id);
      else location.hash = '#/home';
    });
  }
})();
