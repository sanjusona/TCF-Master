/* ============================================================
   speech.js — French text-to-speech helper (browser voice, offline)
   Used for listening exercises, shadowing, vocabulary and flashcards.
   If no French voice exists (e.g. sandboxed preview), it resolves to false
   so the UI can show a quiet note rather than break.
   ============================================================ */
(function () {
  'use strict';

  let voices = [];
  function refresh() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
  }
  if ('speechSynthesis' in window) {
    refresh();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = refresh;
    }
  }

  function pickVoice() {
    if (!voices.length) refresh();
    if (!voices.length) return null;
    return voices.find(v => /^fr[-_]CA/i.test(v.lang))
      || voices.find(v => /^fr[-_]FR/i.test(v.lang))
      || voices.find(v => /^fr/i.test(v.lang))
      || null;
  }

  function speak(text, rate) {
    return new Promise(resolve => {
      if (!('speechSynthesis' in window)) { resolve(false); return; }
      try { window.speechSynthesis.cancel(); } catch (e) {}
      const u = new SpeechSynthesisUtterance(String(text));
      const v = pickVoice();
      if (v) u.voice = v;
      u.lang = (v && v.lang) || 'fr-CA';
      u.rate = rate || (window.Core && window.Core.state && window.Core.state.settings ? window.Core.state.settings.rate : 1) || 1;
      let done = false;
      const finish = ok => { if (!done) { done = true; resolve(ok); } };
      u.onend = () => finish(true);
      u.onerror = () => finish(false);
      setTimeout(() => finish(true), Math.max(2500, String(text).length * 95));
      try { window.speechSynthesis.speak(u); } catch (e) { finish(false); }
    });
  }

  window.Speech = {
    speak, pickVoice, refresh,
    available: () => ('speechSynthesis' in window) && !!pickVoice()
  };
})();
