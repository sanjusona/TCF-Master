/* ============================================================
   pages/learn.js — "Say it French": from the alphabet to reading.
   8 levels, each one with a video, listen buttons and a
   repeat-aloud-3× tracker. Self-marked (honest: no mic check).
   Shadowing drill included. Progress persists in state.learnProgress.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  const D = window.DATA_LEARN;
  let st = null;

  const TABS = [
    { id: 'alphabet',  label: 'Alphabet',  level: 1, cap: 'say every letter after her — twice', vids: ['PaOVHdpRAK8', 'OGkbK9-_BRE'] },
    { id: 'accents',   label: 'Accents',   level: 2, cap: 'é · è · ê · ç · ë/ï · ô',          vids: ['7VOhQ2V4E14', 'Q9jE16C_V7U'] },
    { id: 'sounds',    label: 'Sounds',    level: 3, cap: 'the sounds that do not exist in English', vids: ['0mC2zRtx8h8', 'MrjMJ_PAlB8', '81_IUit_LLA'] },
    { id: 'words',     label: 'Words',     level: 4, cap: '5 banks × 10 words — with respelling', vids: ['__Cu2nwgAjA'] },
    { id: 'phrases',   label: 'Phrases',   level: 5, cap: '16 phrases — the most-used of all', vids: ['dFrRfyMhH1k'] },
    { id: 'sentences', label: 'Sentences', level: 6, cap: '12 short sentences, original', vids: ['dFrRfyMhH1k'] },
    { id: 'reading',   label: 'Reading',   level: 7, cap: '4 graded passages, read aloud', vids: ['_IURwE_NDyc', 'bg4XDq1_j4s', 'BFjAUG6zc_g'] },
    { id: 'shadow',    label: 'Shadowing', level: 8, cap: 'speak along, 1–2 seconds behind', vids: ['dFrRfyMhH1k'] }
  ];

  function yt(id) { return 'https://www.youtube.com/watch?v=' + id; }

  /* ---------- progress (persistent) ---------- */
  function count(id) { return (C.state.learnProgress && C.state.learnProgress[id]) || 0; }
  function setCount(id, n) {
    C.state.learnProgress = C.state.learnProgress || {};
    const v = Math.max(0, Math.min(3, n));
    if (v === 0) delete C.state.learnProgress[id];
    else C.state.learnProgress[id] = v;
    C.save();
    return v;
  }

  /* ---------- totals ---------- */
  function allItems() {
    const items = [];
    D.ALPHABET.forEach((x, i) => items.push({ id: 'L-' + i, fr: x.say, en: 'letter ' + x.l }));
    D.ACCENTS.forEach((x, i) => items.push({ id: 'A-' + i, fr: x.ex, en: x.name }));
    D.SOUNDS.forEach((x, i) => items.push({ id: 'S-' + x.id, fr: x.name, en: x.mouth }));
    D.WORD_BANKS.forEach((bank, b) => bank.words.forEach((w, i) => items.push({ id: 'W-' + b + '-' + i, fr: w.fr, en: w.en })));
    D.PHRASES.forEach((x, i) => items.push({ id: 'P-' + i, fr: x.fr, en: x.en }));
    D.SENTENCES.forEach((x, i) => items.push({ id: 'N-' + i, fr: x.fr, en: x.en }));
    D.PASSAGES.forEach((x, i) => items.push({ id: 'X-' + x.id, fr: x.title, en: x.level + ' passage' }));
    D.SHADOW.forEach((x, i) => items.push({ id: 'H-' + i, fr: x.fr, en: x.en }));
    return items;
  }

  function totals() {
    const items = allItems();
    const done = items.filter(it => count(it.id) >= 3).length;
    return { total: items.length, done, pct: Math.round(done / items.length * 100) };
  }

  function levelDone(ids) {
    if (!ids.length) return { total: 0, done: 0 };
    const done = ids.filter(id => count(id) >= 3).length;
    return { total: ids.length, done };
  }

  function idsFor(tab) {
    if (tab === 'alphabet') return D.ALPHABET.map((_, i) => 'L-' + i);
    if (tab === 'accents') return D.ACCENTS.map((_, i) => 'A-' + i);
    if (tab === 'sounds') return D.SOUNDS.map(x => 'S-' + x.id);
    if (tab === 'words') { const out = []; D.WORD_BANKS.forEach((b, bi) => b.words.forEach((_, i) => out.push('W-' + bi + '-' + i))); return out; }
    if (tab === 'phrases') return D.PHRASES.map((_, i) => 'P-' + i);
    if (tab === 'sentences') return D.SENTENCES.map((_, i) => 'N-' + i);
    if (tab === 'reading') return D.PASSAGES.map(x => 'X-' + x.id);
    if (tab === 'shadow') return D.SHADOW.map((_, i) => 'H-' + i);
    return [];
  }

  /* ---------- wiring ---------- */
  window.Pages.learn = {
    title: 'Say it French',
    render() { return `<div id="lnRoot"></div>`; },
    mount(root) {
      st = { tab: 'alphabet', quiz: {} };
      paint();
    }
  };

  function paint() {
    const host = C.$('#lnRoot');
    if (!host) return;
    const t = totals();
    host.innerHTML = `
      <div class="page-head">
        <span class="kicker">From the French alphabet to reading · 8 levels</span>
        <h1>Say it French.</h1>
        <p class="lede">Everything the plan tells you to do, as a practice ladder: alphabet → accents → sounds → words → phrases → sentences → passages → shadowing. Press the 🔊 button to hear the French aloud, then say it yourself — three times — and tick the box. This is self-marked (there is no microphone check), so be honest with yourself.</p>
      </div>

      <div class="card accent" style="margin-bottom:1rem">
        <div class="row between top" style="gap:.6rem">
          <div style="flex:1">
            <div class="row" style="gap:.5rem;margin-bottom:.35rem"><span class="badge teal">Your ladder</span><span class="badge ${t.done >= t.total ? 'green' : ''}">${t.done} / ${t.total} steps at 3×</span></div>
            <div class="bar lg"><i class="green" style="width:${t.pct}%"></i></div>
            <p class="muted small" style="margin:.45rem 0 0">${t.done === 0 ? 'Start with level 1 — the alphabet. Ten minutes and you can spell your own name in French.' : t.done >= t.total ? 'Ladder finished. Move to the 60-day plan — the on-ramp — and the 26-week plan.' : 'Keep at it. One level at a time — never skip the alphabet.'}</p>
          </div>
        </div>
      </div>

      <div class="note warn" style="margin-bottom:1rem;font-size:.85rem">
        <b>How to use these buttons:</b> 🔊 plays the phrase in your browser's French voice (Chrome/Safari — it works offline and free). « Repeat » is a checkbox you tick yourself — it does NOT listen to you. Repeating out loud is the point, not the button.
      </div>

      <div class="tabs" role="tablist">
        ${TABS.map(t2 => { const ids = idsFor(t2.id); const d2 = levelDone(ids); return `<button class="tab" role="tab" aria-selected="${st.tab === t2.id}" data-tab="${t2.id}">L${t2.level} · ${t2.label} <span class="muted" style="font-weight:400;font-size:.75rem">${d2.done}/${d2.total}</span></button>`; }).join('')}
      </div>

      <div id="lnBody">${tabBody()}</div>`;
    wire();
  }

  function videosRow(ids) {
    const vids = ids.map(id => D.VIDEOS.find(v => v.id === id)).filter(Boolean);
    return `
      <div class="card flat" style="margin-bottom:0">
        <span class="eyebrow">Videos for this level</span>
        <div class="stack" style="margin-top:.45rem;gap:.45rem">
          ${vids.map(v => `
            <a class="btn sm outline" href="${yt(v.id)}" target="_blank" rel="noopener">▶ ${C.esc(v.title)} ↗ <span class="badge" style="margin-left:.35rem;font-size:.7rem">${v.min} min</span></a>
            <p class="muted small" style="margin:0;font-size:.78rem">${C.esc(v.note)}</p>`).join('')}
        </div>
      </div>`;
  }

  function sideHead() {
    const t = TABS.find(t2 => t2.id === st.tab);
    const ids = idsFor(t.id);
    const d2 = levelDone(ids);
    return `
      <div class="card">
        <span class="eyebrow">Level ${t.level} · ${t.label}</span>
        <h3 style="margin:.2rem 0 .3rem">${C.esc(t.cap)}</h3>
        <div class="row" style="gap:.5rem;align-items:center;margin-top:.35rem">
          <div class="bar" style="flex:1"><i style="width:${d2.total ? Math.round(d2.done / d2.total * 100) : 0}%"></i></div>
          <span class="badge ${d2.done === d2.total && d2.total ? 'green' : ''}">${d2.done}/${d2.total}</span>
        </div>
      </div>
      ${videosRow(t.vids)}
      <div class="card flat" style="margin-top:.8rem">
        <span class="eyebrow">Level up</span>
        <p class="small" style="margin:.3rem 0 .5rem">Done with this level? Move to the timed tests.</p>
        <div class="stack" style="gap:.35rem">
          <a class="btn sm outline" href="#/tests" data-link>Tests: listening · reading →</a>
          <a class="btn sm outline" href="#/zero" data-link>60-day on-ramp →</a>
        </div>
      </div>
      <div class="card flat">
        <span class="eyebrow">The rule</span>
        <ol class="bullets tight small" style="margin:.35rem 0 0;padding-left:1.15rem">
          <li>Listen once.</li>
          <li>Repeat aloud — three times, out loud, not in your head.</li>
          <li>Mark it done — the streak is the accountability.</li>
        </ol>
      </div>`;
  }

  function repButton(id, state, fr) {
    const n = state || 0;
    const done = n >= 3;
    return `
      <div class="row" style="gap:.4rem;flex:0 0 auto;align-items:center">
        <span class="badge ${done ? 'green' : ''}" style="font-variant-numeric:tabular-nums">${done ? '✓ done' : n + ' / 3'}</span>
        <button class="btn sm outline" data-rep="${C.esc(id)}" ${n >= 3 ? 'disabled' : ''}>Repeat ⤴</button>
        ${n > 0 ? `<button class="btn ghost sm" data-reset="${C.esc(id)}" title="Reset this item" style="padding:.15rem .45rem">↶</button>` : ''}
      </div>`;
  }

  function itemCard(id, fr, say, en, opts) {
    const n = count(id);
    const done = n >= 3;
    return `
      <div class="card flat tight" style="${done ? 'border-color:rgba(23,122,76,.35);background:linear-gradient(180deg,#F7FCF9,#fff)' : ''}">
        <div class="row between top" style="gap:.6rem">
          <div style="flex:1;min-width:0">
            <div class="row" style="gap:.5rem;align-items:baseline;flex-wrap:wrap">
              <strong style="font-family:var(--serif);font-size:clamp(1rem,2vw,1.18rem)">${C.esc(fr)}</strong>
              ${opts && opts.say ? `<button class="btn ghost sm" data-say="${C.esc(fr)}" data-rate="0.85" title="Hear it" style="padding:.1rem .35rem">🔊</button>` : ''}
            </div>
            ${say ? `<span class="badge blue" style="font-family:var(--mono);letter-spacing:.03em;display:inline-block;margin:.3rem 0">${C.esc(say)}</span>` : ''}
            ${en ? `<div class="muted small" style="margin-top:.15rem">${C.esc(en)}</div>` : ''}
            ${opts && opts.tip ? `<p class="small" style="margin:.4rem 0 0;color:var(--muted)"><b>Mouth:</b> ${C.esc(opts.tip)}</p>` : ''}
          </div>
          ${repButton(id, n, fr)}
        </div>
      </div>`;
  }

  function tabBody() {
    if (st.tab === 'alphabet') return alphabetView();
    if (st.tab === 'accents') return accentsView();
    if (st.tab === 'sounds') return soundsView();
    if (st.tab === 'words') return wordsView();
    if (st.tab === 'phrases') return phrasesView();
    if (st.tab === 'sentences') return sentencesView();
    if (st.tab === 'reading') return readingView();
    if (st.tab === 'shadow') return shadowView();
    return '';
  }

  function layout(main) {
    return `<div class="grid g-side"><div>${main}</div><div>${sideHead()}</div></div>`;
  }

  /* ---------- L1 alphabet ---------- */
  function alphabetView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Say every letter out loud after her</b> — not 26 times, twice total. Spell your own name, French style: « O-men-o-n » is not « Aménoclon » — spell it letter by letter.
      </div>
      <div class="grid g-2">
        ${D.ALPHABET.map((x, i) => itemCard('L-' + i, x.l, x.say, 'letter ' + x.l, { say: true })).join('')}
      </div>`);
  }

  /* ---------- L2 accents ---------- */
  function accentsView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>The accent is not decoration.</b> It changes the sound — and in French that changes the word.
      </div>
      <div class="stack">
        ${D.ACCENTS.map((a, i) => `
          <div class="card flat tight" style="${count('A-' + i) >= 3 ? 'border-color:rgba(23,122,76,.35);background:linear-gradient(180deg,#F7FCF9,#fff)' : ''}">
            <div class="row between top" style="gap:.6rem">
              <div style="flex:1">
                <div class="row" style="gap:.6rem;align-items:baseline;flex-wrap:wrap">
                  <strong style="font-family:var(--serif);font-size:1.5rem">${C.esc(a.a)}</strong>
                  <span class="badge blue" style="font-family:var(--mono)">${C.esc(a.say)}</span>
                  <span class="muted" style="font-size:.8rem">${C.esc(a.name)}</span>
                </div>
                <p class="small" style="margin:.35rem 0 .2rem"><b>${C.esc(a.ex)}</b> <span class="muted">· ${C.esc(a.exSay)}</span></p>
                <p class="muted small" style="margin:0">${C.esc(a.note)}</p>
              </div>
              ${repButton('A-' + i, count('A-' + i))}
            </div>
          </div>`).join('')}
      </div>`);
  }

  /* ---------- L3 sounds ---------- */
  function soundsView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Eight sounds.</b> Each one changes the whole French rhythm. Listen, then repeat three times. The 🔊 button plays the examples — not the rule — so watch the mouth.
      </div>
      <div class="stack">
        ${D.SOUNDS.map((s, i) => `
          <div class="card flat tight" style="${count('S-' + s.id) >= 3 ? 'border-color:rgba(23,122,76,.35);background:linear-gradient(180deg,#F7FCF9,#fff)' : ''}">
            <div class="row between top" style="gap:.6rem">
              <div style="flex:1">
                <span class="eyebrow">${String(i + 1).padStart(2, '0')} · ${C.esc(s.name)}</span>
                <p class="small" style="margin:.35rem 0 .2rem"><b>Mouth:</b> ${C.esc(s.mouth)}</p>
                <div class="row" style="gap:.4rem;flex-wrap:wrap;margin-top:.3rem">
                  ${s.ex.map(x => `<span class="badge" style="font-size:.82rem">${C.esc(x.fr)} <span class="muted" style="font-weight:400">· ${C.esc(x.say)}</span></span>`).join('')}
                </div>
                <p class="muted small" style="margin:.35rem 0 0">${C.esc(s.note)}</p>
                <div class="row" style="gap:.4rem;margin-top:.45rem;flex-wrap:wrap">
                  ${s.ex.map(x => `<button class="btn ghost sm" data-say="${C.esc(x.fr)}" data-rate="0.80" style="padding:.15rem .45rem">🔊 ${C.esc(x.fr)}</button>`).join('')}
                  <a class="btn ghost sm" href="${yt(s.video)}" target="_blank" rel="noopener" style="padding:.15rem .45rem">▶ video ↗</a>
                </div>
              </div>
              ${repButton('S-' + s.id, count('S-' + s.id))}
            </div>
          </div>`).join('')}
      </div>`);
  }

  /* ---------- L4 words ---------- */
  function wordsView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Fifty words.</b> Ten per bank. Each one has the respelling, so your brain can decode it before you hear the accent. Say each one twice, then mark 3×.
      </div>
      ${D.WORD_BANKS.map((bank, bi) => {
        const ids = bank.words.map((_, i) => 'W-' + bi + '-' + i);
        const d2 = levelDone(ids);
        return `
        <div class="card" style="margin-bottom:1rem">
          <div class="card-h">
            <div><span class="eyebrow">Bank ${bi + 1} · ${bank.level}</span><h3 style="margin:.15rem 0 0">${C.esc(bank.name)}</h3><p class="muted small" style="margin:.25rem 0 0">${C.esc(bank.blurb)}</p></div>
            <span class="badge ${d2.done === d2.total ? 'green' : ''}">${d2.done}/${d2.total}</span>
          </div>
          <div class="stack" style="margin-top:.5rem">
            ${bank.words.map((w, i) => itemCard('W-' + bi + '-' + i, w.fr, w.say, w.en, { say: true })).join('')}
          </div>
        </div>`;
      }).join('')}`);
  }

  /* ---------- L5 phrases ---------- */
  function phrasesView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Sixteen phrases.</b> These get you through a conversation on day one — greetings, introductions, asking for slow French, and saying what you need.
      </div>
      <div class="stack">
        ${D.PHRASES.map((p, i) => itemCard('P-' + i, p.fr, p.say, p.en, { say: true })).join('')}
      </div>`);
  }

  /* ---------- L6 sentences ---------- */
  function sentencesView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Twelve sentences.</b> Original text, original register — the sentences you will actually say at the pharmacy, the bus stop, or in a job interview.
      </div>
      <div class="stack">
        ${D.SENTENCES.map((s, i) => itemCard('N-' + i, s.fr, s.say, s.en, { say: true })).join('')}
      </div>`);
  }

  /* ---------- L7 passages ---------- */
  function readingView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Four graded passages.</b> Read each one out loud with the 🔊 button hearing it first, then alone — three times. Do not read silently: the exam tests your mouth.
      </div>
      <div class="stack">
        ${D.PASSAGES.map((p, i) => {
          const id = 'X-' + p.id;
          const n = count(id);
          const done = n >= 3;
          return `
          <div class="card" style="${done ? 'border-color:rgba(23,122,76,.4);background:linear-gradient(180deg,#F7FCF9,#fff)' : ''}">
            <div class="card-h">
              <div><span class="eyebrow">Passage ${i + 1} · ${p.level} · ~${p.words} words</span><h3 style="margin:.15rem 0 0">${C.esc(p.title)}</h3></div>
              ${repButton(id, n)}
            </div>
            <div class="row" style="gap:.4rem;margin:.3rem 0 .6rem;flex-wrap:wrap">
              <button class="btn sm primary" data-say="${C.esc(p.text.replace(/\n/g, ' '))}" data-rate="0.75">▶ Read it aloud</button>
              <span class="badge">Level ${p.level}</span>
            </div>
            <div class="transcript" style="white-space:pre-line;font-family:var(--serif);font-size:1.05rem;line-height:1.75;padding:.9rem 1rem">${C.esc(p.text)}</div>
            <p class="muted small" style="margin:.6rem 0 0"><b>English:</b> ${C.esc(p.gloss)}</p>
            <div class="card flat tight" style="margin-top:.7rem;margin-bottom:0">
              <span class="eyebrow">Did you hear it right?</span>
              ${p.qs.map((q, qi) => `
                <div style="margin-top:.5rem">
                  <div class="small" style="font-weight:600">${qi + 1}. ${C.esc(q.q)}</div>
                  <div class="row" style="gap:.35rem;flex-wrap:wrap;margin-top:.3rem">
                    ${q.opts.map((o, oi) => `<button class="opt ${st.quiz[id] && st.quiz[id][qi] != null ? (oi === q.a ? 'correct' : oi === st.quiz[id][qi] ? 'wrong' : 'dim') : ''}" data-q="${C.esc(id)}" data-qi="${qi}" data-a="${oi}" ${st.quiz[id] && st.quiz[id][qi] != null ? 'disabled' : ''} style="padding:.3rem .55rem;font-size:.8rem"><span class="key" style="min-width:20px">${'ABC'[oi]}</span><span class="txt">${C.esc(o)}</span></button>`).join('')}
                  </div>
                  ${st.quiz[id] && st.quiz[id][qi] != null ? `<div class="explain ${st.quiz[id][qi] === q.a ? 'ok' : 'no'}" style="margin-top:.35rem;padding:.4rem .55rem;font-size:.78rem">${st.quiz[id][qi] === q.a ? 'Correct — the ear is learning.' : 'Not quite — read the passage once more and try again.'}</div>` : ''}
                </div>`).join('')}
              <p class="hint" style="margin:.45rem 0 0;font-size:.74rem">Self-check — the answers are in the passage. No score is kept.</p>
            </div>
          </div>`;
        }).join('')}
      </div>`);
  }

  /* ---------- L8 shadowing ---------- */
  function shadowView() {
    return layout(`
      <div class="note info" style="margin-bottom:.8rem;font-size:.85rem">
        <b>Shadowing.</b> Press 🔊 to hear each line at half speed. Then say it along with the audio, one second behind. Do three rounds — that is the whole method. The 🔊 button plays, you repeat. Listening is passive; shadowing is not.
      </div>
      <div class="grid g-2">
        ${D.SHADOW.map((s, i) => {
          const id = 'H-' + i;
          const n = count(id);
          const done = n >= 3;
          return `
          <div class="card flat tight" style="${done ? 'border-color:rgba(23,122,76,.4);background:linear-gradient(180deg,#F7FCF9,#fff)' : ''}">
            <div class="row between top" style="gap:.5rem">
              <div style="flex:1;min-width:0">
                <div class="row" style="gap:.45rem;align-items:baseline;flex-wrap:wrap">
                  <strong style="font-family:var(--serif);font-size:1rem">${C.esc(s.fr)}</strong>
                  <button class="btn ghost sm" data-say="${C.esc(s.fr)}" data-rate="0.5" title="Hear it slowly" style="padding:.1rem .4rem">▶</button>
                </div>
                <span class="badge blue" style="font-family:var(--mono);display:inline-block;margin:.3rem 0">${C.esc(s.say)}</span>
                <div class="muted small">${C.esc(s.en)}</div>
              </div>
              ${repButton(id, n)}
            </div>
          </div>`;
        }).join('')}
      </div>`);
  }

  /* ---------- wiring ---------- */
  function wire() {
    const host = C.$('#lnRoot');
    if (!host) return;
    C.$$('[data-tab]', host).forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; paint(); }));

    C.$$('[data-say]', host).forEach(b => b.addEventListener('click', async () => {
      const rate = Number(b.dataset.rate || 0.85);
      if (window.Speech && window.Speech.available()) { await window.Speech.speak(b.dataset.say, rate); }
      else C.toast('Speech not available in this browser — the French text is right there');
    }));

    C.$$('[data-rep]', host).forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.rep;
      const v = setCount(id, count(id) + 1);
      if (v >= 3) {
        const label = b.dataset.rep;
        C.logSession({ skill: 'speaking', kind: 'say-it', minutes: 2, detail: 'Say it French — ' + label });
        C.toast('✓ Done — that is one step of the ladder');
      }
      paint();
    }));

    C.$$('[data-reset]', host).forEach(b => b.addEventListener('click', () => { setCount(b.dataset.reset, Math.max(0, count(b.dataset.reset) - 1)); paint(); }));

    C.$$('[data-q]', host).forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.q, qi = Number(b.dataset.qi), a = Number(b.dataset.a);
      if (!st.quiz[id]) st.quiz[id] = {};
      if (st.quiz[id][qi] != null) return;
      st.quiz[id][qi] = a;
      paint();
    }));
  }
})();
