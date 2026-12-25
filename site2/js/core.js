/* ============================================================
   core.js — state, storage, NCLC conversion, helpers
   TCF Canada · one-place destination · ABCD → CLB 7–8
   ============================================================ */
(function () {
  'use strict';

  /* ---------- official IRCC conversion: TCF Canada → NCLC (= CLB) ---------- */
  const NCLC_TABLE = [
    { nclc: 10, co: [549, 699], ce: [549, 699], eo: [16, 20], ee: [16, 20] },
    { nclc: 9,  co: [523, 548], ce: [524, 548], eo: [14, 15], ee: [14, 15] },
    { nclc: 8,  co: [503, 522], ce: [499, 523], eo: [12, 13], ee: [12, 13] },
    { nclc: 7,  co: [458, 502], ce: [453, 498], eo: [10, 11], ee: [10, 11] },
    { nclc: 6,  co: [398, 457], ce: [406, 452], eo: [7, 9],   ee: [7, 9] },
    { nclc: 5,  co: [369, 397], ce: [375, 405], eo: [6, 6],   ee: [6, 6] },
    { nclc: 4,  co: [331, 368], ce: [342, 374], eo: [4, 5],   ee: [4, 5] }
  ];
  const SKILL_KEY = { listening: 'co', reading: 'ce', writing: 'ee', speaking: 'eo' };
  const KEY_SKILL = { co: 'listening', ce: 'reading', ee: 'writing', eo: 'speaking' };

  function toNCLC(skill, score) {
    if (score == null || isNaN(score)) return 0;
    const key = SKILL_KEY[skill];
    if (!key) return 0;
    for (const row of NCLC_TABLE) {
      const band = row[key];
      if (!band) continue;
      if (score >= band[0] && score <= band[1]) return row.nclc;
    }
    if (score > 548 || ((key === 'eo' || key === 'ee') && score > 15)) return 10;
    return 3;
  }

  /* score needed for a target NCLC on a given skill */
  function bandFor(skill, nclc) {
    const key = SKILL_KEY[skill];
    const row = NCLC_TABLE.find(r => r.nclc === nclc);
    return row && row[key] ? row[key] : null;
  }

  /* raw correct → /699 (39 items). FEI does not publish its formula; this is the
     standard linear approximation used by practice platforms. */
  function rawTo699(correct, total) {
    total = total || 39;
    return Math.round(100 + (correct / total) * 599);
  }
  function needCorrect(score699, total) {
    total = total || 39;
    return Math.ceil(((score699 - 100) / 599) * total);
  }
  /* Conservative estimate for short seed sets (8–12 items): pad the denominator so a
     perfect score on an A1→B2 12-item set lands in B1–B2, not NCLC 10. */
  function estimate699(correct, total) {
    total = total || 39;
    const denom = total >= 30 ? total : total + 6;
    return Math.round(100 + (correct / denom) * 599);
  }

  /* ---------- the six plans (POC pages 6–7) ---------- */
  const PLANS = [
    { id: 'A', name: 'Sprint', weeks: 16, months: 4,
      who: 'You already have A2/B1, or you can give 4h+ a day from zero',
      hours: '4h+/day', result: 'CLB 7 if you start at A2/B1 · CLB 5–6 from zero',
      shape: 'Grammar sprint + daily speaking + mocks from week 3',
      daily: [
        { label: 'Grammar sprint (new console)', min: 45, icon: 'book' },
        { label: 'Listening block, transcript on', min: 45, icon: 'ear' },
        { label: 'Speaking aloud or written task', min: 45, icon: 'mic' },
        { label: 'Timed section or mock', min: 45, icon: 'clock' },
        { label: 'Flashcards', min: 20, icon: 'cards' }
      ], color: 'red' },
    { id: 'B', name: 'Intensive 6', weeks: 26, months: 6,
      who: 'Zero start, about 3 focused hours a day',
      hours: '3h/day', result: 'CLB 7 possible · CLB 8 stretch',
      shape: '90m lesson/listening + 45m speaking/writing + 45m test/review',
      daily: [
        { label: 'Listening block, transcript on', min: 45, icon: 'ear' },
        { label: 'Console lesson + vocabulary', min: 45, icon: 'book' },
        { label: 'Speaking aloud or written task', min: 45, icon: 'mic' },
        { label: 'Test or review', min: 45, icon: 'clock' }
      ], color: 'blue' },
    { id: 'C', name: 'Toddler 6', weeks: 26, months: 6,
      who: 'Zero start, about 2 focused hours + 1h life-listening — the default for a home with a small child',
      hours: '2h + 1h life', result: 'B1+ to borderline CLB 7 — the exam-ready decision is your month-5 mock',
      shape: '4 × 15m listening blocks + nap writing + after-bed speaking',
      daily: [
        { label: 'While baby plays — listening block', min: 15, icon: 'ear', slot: 'while baby plays' },
        { label: 'While baby plays — shadow aloud', min: 15, icon: 'mic', slot: 'while baby plays' },
        { label: 'Nap time — lesson / vocabulary', min: 25, icon: 'book', slot: 'nap time' },
        { label: 'Nap time — writing or quiz', min: 25, icon: 'pencil', slot: 'nap time' },
        { label: 'After bedtime — speaking or test', min: 30, icon: 'clock', slot: 'after bedtime' },
        { label: 'Life listening — commute, dishes, pram', min: 60, icon: 'ear', slot: 'anywhere' }
      ], color: 'teal' },
    { id: 'D', name: 'Steady 9', weeks: 39, months: 9,
      who: 'Zero start, about 2 hours a day',
      hours: '2h/day', result: 'CLB 7 realistic',
      shape: '60m input + 30m output + 30m quiz/flashcards',
      daily: [
        { label: 'Listening block, transcript on', min: 40, icon: 'ear' },
        { label: 'Console lesson + vocabulary', min: 20, icon: 'book' },
        { label: 'Speaking aloud or written task', min: 30, icon: 'mic' },
        { label: 'Quiz or flashcards', min: 30, icon: 'cards' }
      ], color: 'gold' },
    { id: 'E', name: 'Balanced 12', weeks: 52, months: 12,
      who: 'Zero start, 1–1.5 hours a day',
      hours: '1–1.5h/day', result: 'CLB 7 realistic, far less burnout',
      shape: '30m listening + 20m lesson + 20m speaking/quiz',
      daily: [
        { label: 'Listening block, transcript on', min: 30, icon: 'ear' },
        { label: 'Console lesson + vocabulary', min: 20, icon: 'book' },
        { label: 'Speaking aloud or written task', min: 20, icon: 'mic' },
        { label: 'Quiz or flashcards', min: 20, icon: 'cards' }
      ], color: 'green' },
    { id: 'F', name: 'Gentle', weeks: 78, months: 18,
      who: 'Zero start, 30–60 minutes a day, or a first target of CLB 5',
      hours: '30–60m/day', result: 'A2–B1 in 6 months · CLB 5 first, CLB 7 later',
      shape: '15m listening + 10m flashcards + 10m shadow/quiz',
      daily: [
        { label: 'Listening block, transcript on', min: 15, icon: 'ear' },
        { label: 'Flashcards', min: 10, icon: 'cards' },
        { label: 'Shadow aloud or tiny quiz', min: 10, icon: 'mic' }
      ], color: 'amber' }
  ];

  /* hours needed from each level to the CLB 7 line (POC p7) */
  const HOURS_TO_CLB7 = { A0: 600, A1: 500, A2: 380, B1: 200, B2: 50, C1: 20 };
  const TARGET_FACTOR = { 5: 0.55, 6: 0.78, 7: 1, 8: 1.18 };

  /* ---------- study state ---------- */
  const KEY = 'tcf.canada.studio.v2';
  const fresh = () => ({
    profile: {
      name: '', set: false,
      level: 'A0',                 // A0 C1 self-check
      hoursPerDay: 2,              // 0.5 1 2 3 4
      target: 7,                   // 5 7 8
      deadlineMonths: 6,
      toddler: false,
      romance: false,              // Spanish / Portuguese / Italian
      priorFrench: false,
      tutor: false,
      planId: 'C',
      startDate: null,
      examDate: null
    },
    diag: null,                    // placement quiz result {score, level, ts}
    days: {},                      // { 'YYYY-MM-DD': { nodes: { nodeId: { status, min, ts } }, mode: 'full'|'mini' } }
    sessions: [],                  // every logged block { id, ts, skill, kind, minutes, detail }
    attempts: [],                  // { id, ts, kind, setId, correct, total, score699, nclc:[], detail }
    mocks: [],                     // { id, ts, result:{...} }
    writing: [],                   // { id, ts, taskId, words, band, text, checks }
    speaking: [],                  // { id, ts, taskId, seconds, self, notes }
    errors: [],                    // { id, ts, text, fix, source, tag, hits, mastered, ts }
    mistakeTags: {},               // { tag: count }
    srs: {},                       // { cardId: { due, ease, interval, seen, lapses, right } }
    ownCards: [],
    zeroProgress: {},              // { dayNum: { done, tasks: {} } } — Start-from-Zero
    learnProgress: {},             // { itemId: 0..3 } — the alphabet→reading ladder
    lessonProgress: {},            // { lessonId: { drills:{}, done } }
    badges: {},                    // { badgeId: ts }
    streak: { last: null, count: 0, days: [] },
    settings: { rate: 1.0, showTranscript: true, dark: false, fontScale: 1, sound: true },
    started: Date.now()
  });

  const STATS = { sessions: 0, nodes: 0 };

  let S = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      const parsed = JSON.parse(raw);
      const base = fresh();
      base.profile = Object.assign(base.profile, parsed.profile || {});
      base.settings = Object.assign(base.settings, parsed.settings || {});
      return Object.assign(base, parsed, { profile: base.profile, settings: base.settings });
    } catch (e) { return fresh(); }
  }
  function save() {
    try { S.updatedAt = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  function reset() {
    S = fresh();
    save();
    return S;
  }

  /* ---------- SRS (SM-2 lite) ---------- */
  function dueCards(now) {
    const t = now || Date.now();
    return Object.keys(S.srs).filter(id => S.srs[id].due <= t);
  }
  function gradeCard(id, quality) { // 0 again · 1 hard · 2 good · 3 easy
    const c = S.srs[id] || (S.srs[id] = { due: 0, ease: 2.3, interval: 0, seen: 0, lapses: 0, right: 0 });
    c.seen++;
    if (quality === 0) {
      c.lapses++; c.interval = 0; c.ease = Math.max(1.3, c.ease - 0.25);
      c.due = Date.now() + 60 * 1000;
    } else {
      c.right++;
      if (c.interval === 0) c.interval = quality === 1 ? 8 : 1;
      else if (c.interval <= 1) c.interval = quality === 1 ? 12 : 3;
      else c.interval = Math.round(c.interval * (quality === 1 ? 1.5 : quality === 3 ? 2.6 : 2.2));
      c.ease = Math.min(3.2, c.ease + (quality === 3 ? 0.1 : quality === 1 ? -0.15 : 0));
      c.due = Date.now() + c.interval * 86400000;
    }
    save();
    return c;
  }

  /* ---------- logging ---------- */
  function logSession(o) {
    const s = Object.assign({ id: uid(), ts: Date.now() }, o);
    S.sessions.push(s);
    touchStreak();
    save();
    return s;
  }
  function touchStreak() {
    const today = dayKey(new Date());
    const st = S.streak;
    if (st.last === today) return;
    const y = dayKey(new Date(Date.now() - 86400000));
    st.count = st.last === y ? st.count + 1 : 1;
    st.last = today;
    if (!st.days.includes(today)) st.days.push(today);
    if (st.days.length > 400) st.days = st.days.slice(-400);
  }
  function minutesToday() {
    const today = dayKey(new Date());
    return S.sessions.filter(s => dayKey(new Date(s.ts)) === today).reduce((a, s) => a + (s.minutes || 0), 0);
  }
  function minutesLast7() {
    const cut = Date.now() - 7 * 86400000;
    return S.sessions.filter(s => s.ts >= cut).reduce((a, s) => a + (s.minutes || 0), 0);
  }
  function totalMinutes() {
    return S.sessions.reduce((a, s) => a + (s.minutes || 0), 0);
  }
  function skillMinutes(skill) {
    return S.sessions.filter(s => s.skill === skill).reduce((a, s) => a + (s.minutes || 0), 0);
  }

  /* ---------- mistake log ---------- */
  function addError(text, fix, source, tag) {
    const t = (text || '').trim();
    if (!t) return null;
    const dup = S.errors.find(e => e.text.toLowerCase() === t.toLowerCase() && !e.mastered);
    if (dup) { dup.hits = (dup.hits || 1) + 1; dup.ts = Date.now(); bumpTag(tag || dup.tag || 'other'); save(); return dup; }
    const e = { id: uid(), ts: Date.now(), text: t, fix: (fix || '').trim(), source: source || 'manual', tag: tag || 'other', hits: 1, mastered: false };
    S.errors.push(e);
    bumpTag(e.tag);
    save();
    return e;
  }
  function bumpTag(tag) { S.mistakeTags[tag] = (S.mistakeTags[tag] || 0) + 1; }

  /* ---------- badges ---------- */
  const BADGES = [
    { id: 'day1', label: 'Day 1 done', hint: 'Finish your first flowchart day', test: st => Object.keys(st.days).some(d => (st.days[d].nodes || {}) && Object.values(st.days[d].nodes).some(n => n.status === 'done')) },
    { id: 'streak3', label: '3-day streak', hint: 'Three days in a row', test: st => (st.streak.count || 0) >= 3 },
    { id: 'streak7', label: '7-day streak', hint: 'A full week', test: st => (st.streak.count || 0) >= 7 },
    { id: 'a1', label: 'A1 checkpoint', hint: 'Finish week 4 of the course', test: st => Object.keys(st.days).length >= 24 },
    { id: 'quiz10', label: 'First quiz passed', hint: 'Score 7+ on the daily quiz', test: st => st.attempts.some(a => a.kind === 'quiz' && a.correct >= 7) },
    { id: 'list1', label: 'First listening test', hint: 'Complete one listening set', test: st => st.attempts.some(a => a.skill === 'listening') },
    { id: 'read1', label: 'First reading test', hint: 'Complete one reading set', test: st => st.attempts.some(a => a.skill === 'reading') },
    { id: 'write1', label: 'First written task', hint: 'Write and analyse one task', test: st => st.writing.length > 0 },
    { id: 'speak1', label: 'First spoken task', hint: 'Record one speaking answer', test: st => st.speaking.length > 0 },
    { id: 'clb5', label: 'CLB 5 mock', hint: 'A full mock with every skill at CLB 5 or above', test: st => st.mocks.some(m => m.result && m.result.readiness >= 5) },
    { id: 'clb7', label: 'CLB 7 mock', hint: 'A full mock with every skill at CLB 7 or above', test: st => st.mocks.some(m => m.result && m.result.readiness >= 7) },
    { id: 'booked', label: 'Exam booked', hint: 'Two mocks at target, then book', test: st => st.profile.examDate },
    { id: 'zero60', label: 'On-ramp complete', hint: 'Finish all 60 Start-from-Zero days', test: st => Object.keys(st.zeroProgress).filter(k => st.zeroProgress[k].done).length >= 60 },
    { id: 'errors10', label: '80% error log', hint: 'Master 80% of your logged mistakes', test: st => st.errors.length >= 5 && st.errors.filter(e => e.mastered).length / st.errors.length >= 0.8 }
  ];
  function syncBadges() {
    let gained = [];
    BADGES.forEach(b => {
      if (!S.badges[b.id] && b.test(S)) { S.badges[b.id] = Date.now(); gained.push(b.label); }
    });
    if (gained.length) save();
    return gained;
  }

  /* ---------- test readiness ---------- */
  function readiness() {
    if (!S.mocks.length) return null;
    const m = S.mocks[S.mocks.length - 1];
    return m && m.result ? m.result : null;
  }
  function mocksAtTarget() {
    const target = S.profile.target || 7;
    return S.mocks.filter(m => m.result && m.result.readiness >= target).length;
  }
  function bookingStatus() {
    const target = S.profile.target || 7;
    const at = mocksAtTarget();
    if (at >= 2) return { ready: true, label: 'Ready to book', detail: at + ' full mocks at CLB ' + target + '+ in all four skills.' };
    if (at === 1) return { ready: false, label: 'One more mock', detail: 'One mock at CLB ' + target + '+. Do one more under exam conditions before booking.' };
    return { ready: false, label: 'Not yet', detail: 'Book only after two full timed mocks show CLB ' + target + '+ in all four skills. A retake costs the full fee, the whole exam and a waiting period.' };
  }

  /* ---------- misc utils ---------- */
  function uid() { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4); }
  function dayKey(d) { return new Date(d).toISOString().slice(0, 10); }
  function today() { return dayKey(new Date()); }
  function addDays(dateKey, n) {
    const d = new Date(dateKey + 'T12:00:00');
    d.setDate(d.getDate() + n);
    return dayKey(d);
  }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }
  function fmtMMSS(sec) {
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + String(s).padStart(2, '0');
  }
  function fmtHours(min) {
    if (min < 60) return Math.round(min) + ' min';
    return (min / 60).toFixed(1) + ' h';
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    return new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  }
  function countWords(t) {
    const s = String(t || '').trim();
    if (!s) return 0;
    return s.split(/\s+/).filter(w => /[A-Za-zÀ-ÿ0-9]/.test(w)).length;
  }
  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2800);
  }
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const SKILLS = {
    listening: { label: 'Compréhension orale', short: 'Listening', color: 'blue', max: 699, icon: 'ear', key: 'co' },
    reading:   { label: 'Compréhension écrite', short: 'Reading',  color: 'gold', max: 699, icon: 'book', key: 'ce' },
    writing:   { label: 'Expression écrite',   short: 'Writing',  color: 'red',  max: 20,  icon: 'pencil', key: 'ee' },
    speaking:  { label: 'Expression orale',    short: 'Speaking', color: 'green',max: 20,  icon: 'mic', key: 'eo' }
  };
  const SKILL_ORDER = ['listening', 'reading', 'writing', 'speaking'];

  window.Core = {
    NCLC_TABLE, SKILL_KEY, KEY_SKILL, SKILLS, SKILL_ORDER, PLANS, HOURS_TO_CLB7, TARGET_FACTOR, BADGES,
    toNCLC, bandFor, rawTo699, needCorrect, estimate699,
    get state() { return S; }, set state(v) { S = v; save(); },
    save, load, reset, fresh,
    uid, dayKey, today, addDays, clamp, esc, fmtMMSS, fmtHours, fmtDate, countWords, toast, $, $$,
    logSession, touchStreak, minutesToday, minutesLast7, totalMinutes, skillMinutes,
    addError, bumpTag, dueCards, gradeCard, syncBadges, readiness, mocksAtTarget, bookingStatus
  };
})();
