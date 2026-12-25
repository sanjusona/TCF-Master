/* ============================================================
   pages/flashcards.js — SRS decks, due queue, own cards (POC p26)
   Core words, verb conjugations, connectors, theme decks.
   Sentence cards with audio. Due cards appear as a flowchart node daily.
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;
  window.Pages = window.Pages || {};

  let st = null;

  window.Pages.flashcards = {
    title: 'Flashcards',
    render() { return `<div id="fcRoot"></div>`; },
    mount(root) {
      st = { deck: null, queue: [], current: null, revealed: false, done: 0 };
      paint();
    }
  };

  function allCards() {
    const out = [];
    (window.DATA_VOCAB || []).forEach(deck => deck.cards.forEach((c, i) =>
      out.push(Object.assign({ id: deck.id + ':' + i, deck: deck.id, deckName: deck.name, deckBlurb: deck.blurb, deckLevel: deck.level }, c))));
    (C.state.ownCards || []).forEach(o => out.push({ id: 'own:' + o.id, deck: 'own', deckName: 'My own words', fr: o.fr, en: o.en, ex: o.ex || '', level: 'own' }));
    return out;
  }
  function decks() {
    const list = (window.DATA_VOCAB || []).map(d => ({ id: d.id, name: d.name, blurb: d.blurb, level: d.level }));
    list.push({ id: 'own', name: 'My own words', blurb: 'Anything you looked up or got wrong elsewhere.', level: 'own' });
    return list;
  }
  function stats(deckId) {
    const cards = allCards().filter(c => c.deck === deckId);
    const seen = cards.filter(c => C.state.srs[c.id]);
    const due = cards.filter(c => C.state.srs[c.id] && C.state.srs[c.id].due <= Date.now());
    return { total: cards.length, seen: seen.length, due: due.length, fresh: cards.length - seen.length };
  }

  function paint() {
    const host = C.$('#fcRoot');
    if (!host) return;
    if (!st.deck) { host.innerHTML = menuView(); wireMenu(host); return; }
    if (!st.queue.length) { host.innerHTML = doneView(); wireDone(host); return; }
    host.innerHTML = studyView();
    wireStudy(host);
  }

  function menuView() {
    const due = C.dueCards().length;
    const total = allCards().length;
    const seen = Object.keys(C.state.srs).length;
    return `
      <div class="page-head">
        <span class="kicker">Spaced repetition · ${total} cards · ${due} due now</span>
        <h1>Words come back just before you forget them.</h1>
        <p class="lede">A word from a list is worth little; a word from your own error is worth a lot. The decks are the high-frequency sets for each phase, and anything you get wrong elsewhere can be added here.</p>
      </div>
      <div class="grid g-4" style="margin-bottom:1rem">
        <div class="stat"><div class="k">Due now</div><div class="v">${due}</div><div class="s">cards to review</div></div>
        <div class="stat"><div class="k">Seen</div><div class="v">${seen}<small> / ${total}</small></div><div class="s">in the schedule</div></div>
        <div class="stat"><div class="k">Daily target</div><div class="v">10<small> min</small></div><div class="s">the flowchart's vocab node</div></div>
        <div class="stat"><div class="k">Own words</div><div class="v">${(C.state.ownCards || []).length}</div><div class="s">added by you</div></div>
      </div>
      <div class="grid g-2">
        ${decks().map(d => {
          const s = stats(d.id);
          return `<div class="card">
            <div class="card-h">
              <div><span class="eyebrow">${C.esc(d.level)}</span><h3 style="margin:.15rem 0 0">${C.esc(d.name)}</h3></div>
              <span class="badge teal">${s.total} cards</span>
            </div>
            <p class="muted small">${C.esc(d.blurb || '')}</p>
            <div class="bar" style="margin:.5rem 0"><i style="width:${s.total ? Math.round(s.seen / s.total * 100) : 0}%"></i></div>
            <div class="row" style="gap:.4rem;flex-wrap:wrap">
              <button class="btn sm primary" data-deck="${d.id}" data-fresh="1">Review →</button>
              ${s.due ? `<button class="btn sm outline" data-deck="${d.id}" data-fresh="0">Due only (${s.due})</button>` : ''}
              <span class="muted small">${s.seen}/${s.total} seen${s.due ? ' · ' + s.due + ' due' : ''}</span>
            </div>
          </div>`;
        }).join('')}
      </div>
      <div class="card flat mt-2">
        <h3>Add your own word</h3>
        <div class="grid g-2" style="margin-top:.5rem">
          <div class="field"><label class="lbl" for="ownFr">French</label><input type="text" id="ownFr" placeholder="le logement"></div>
          <div class="field"><label class="lbl" for="ownEn">English</label><input type="text" id="ownEn" placeholder="housing"></div>
        </div>
        <button class="btn primary sm" id="addOwn">Add card</button>
        <p class="hint">Use the word you actually met — with its article (le / la / un / une). Gender is graded.</p>
      </div>`;
  }

  function wireMenu(host) {
    C.$$('[data-deck]', host).forEach(b => b.addEventListener('click', () => {
      st.deck = b.dataset.deck;
      st.queue = buildQueue(st.deck, b.dataset.fresh === '1');
      st.current = st.queue[0] || null;
      st.revealed = false; st.done = 0;
      paint();
    }));
    C.$('#addOwn', host)?.addEventListener('click', () => {
      const fr = (C.$('#ownFr') || {}).value || '';
      const en = (C.$('#ownEn') || {}).value || '';
      if (!fr.trim()) { C.toast('Write the French word first'); return; }
      const card = { id: C.uid(), fr: fr.trim(), en: en.trim(), ts: Date.now() };
      C.state.ownCards.push(card);
      C.save();
      C.toast('Card added');
      paint();
    });
  }

  function buildQueue(deckId, includeFresh) {
    const now = Date.now();
    const cards = allCards().filter(c => c.deck === deckId);
    const due = cards.filter(c => C.state.srs[c.id] && C.state.srs[c.id].due <= now);
    const fresh = includeFresh ? cards.filter(c => !C.state.srs[c.id]) : [];
    return due.concat(fresh).map(c => c.id).slice(0, 20);
  }

  function cardById(id) { return allCards().find(c => c.id === id); }

  function studyView() {
    const c = cardById(st.current);
    if (!c) return '';
    const srs = C.state.srs[c.id];
    return `
      <div class="exam-bar">
        <button class="btn sm ghost" id="exitDeck">← Decks</button>
        <span class="badge teal">${C.esc(c.deckName)}</span>
        <span class="spacer"></span>
        <span class="badge">${st.queue.length} left</span>
        <span class="badge">${st.done} reviewed</span>
      </div>
      <div class="flash ${st.revealed ? 'revealed' : ''}" id="flashCard" style="max-width:680px;margin:1rem auto">
        <div>
          <div class="eyebrow" style="margin-bottom:.5rem">${C.esc(c.level || '')}${c.say ? ' · ' + C.esc(c.say) : ''}</div>
          <div class="q">${C.esc(c.fr)}</div>
          <div class="say">
            <button class="btn sm outline" data-say="${C.esc(c.fr)}">🔊 Hear it</button>
          </div>
          ${st.revealed ? `<div class="a">
            <div class="fr">${C.esc(c.en)}</div>
            ${c.ex ? `<div class="muted" style="font-size:.9rem;margin-top:.4rem">${C.esc(c.ex)}</div>` : ''}
            ${srs ? `<div class="muted" style="font-size:.76rem;margin-top:.5rem">Seen ${srs.seen}× · ${srs.right || 0} right · ${srs.lapses || 0} lapses</div>` : ''}
          </div>` : `<div class="muted" style="font-size:.83rem;margin-top:.9rem">Say it out loud, then flip</div>`}
        </div>
      </div>
      <div class="row" style="justify-content:center;gap:.5rem;flex-wrap:wrap;margin-top:1rem">
        ${st.revealed
          ? `<button class="btn sm danger-soft" data-grade="0">Again</button>
             <button class="btn sm" data-grade="1">Hard</button>
             <button class="btn sm primary" data-grade="2">Good</button>
             <button class="btn sm outline" data-grade="3">Easy</button>`
          : `<button class="btn primary lg" id="flipBtn">Flip card <span class="muted" style="color:#fff;opacity:.7;font-weight:400;font-size:.8rem">(space)</span></button>`}
      </div>`;
  }

  function wireStudy(host) {
    C.$('#exitDeck', host)?.addEventListener('click', () => { st.deck = null; st.queue = []; st.current = null; paint(); });
    C.$('#flipBtn', host)?.addEventListener('click', () => { st.revealed = true; paint(); });
    C.$('#flashCard', host)?.addEventListener('click', () => { if (!st.revealed) { st.revealed = true; paint(); } });
    C.$$('[data-say]', host).forEach(b => b.addEventListener('click', e => {
      e.stopPropagation();
      if (window.Speech && window.Speech.available()) window.Speech.speak(b.dataset.say, 0.85);
      else C.toast('Speech not available');
    }));
    C.$$('[data-grade]', host).forEach(b => b.addEventListener('click', () => {
      const q = Number(b.dataset.grade);
      C.gradeCard(st.current, q);
      if (q === 0) st.queue.push(st.current);
      st.queue = st.queue.filter((id, i) => !(i === 0));
      st.current = st.queue[0] || null;
      st.revealed = false;
      st.done++;
      if (st.done % 8 === 0) C.logSession({ skill: 'vocab', kind: 'review', minutes: 8, detail: 'SRS block (' + st.done + ' cards)' });
      paint();
    }));
    document.onkeydown = e => {
      if (!C.$('#fcRoot')) { document.onkeydown = null; return; }
      if (e.code === 'Space' && !st.revealed) { e.preventDefault(); st.revealed = true; paint(); }
      else if (st.revealed && ['1', '2', '3', '4'].includes(e.key)) {
        const map = { '1': 0, '2': 1, '3': 2, '4': 3 };
        const btn = C.$('[data-grade="' + map[e.key] + '"]', C.$('#fcRoot'));
        if (btn) btn.click();
      }
    };
  }

  function doneView() {
    return `
      <div class="page-head"><span class="kicker">Deck finished</span><h1>${st.done} cards reviewed.</h1>
        <p class="lede">The scheduler will bring them back just before you would forget them. Come back tomorrow — ten minutes is the whole commitment.</p></div>
      <div class="row" style="gap:.5rem;flex-wrap:wrap">
        <button class="btn primary" id="backDecks">← All decks</button>
        <a class="btn outline" href="#/home" data-link>Today's flowchart →</a>
      </div>`;
  }
  function wireDone(host) {
    C.$('#backDecks', host)?.addEventListener('click', () => { st.deck = null; paint(); });
  }
})();
