/* ============================================================
   engine.js — the plan engine + the daily flowchart engine
   POC p6–7: hours decide the timeline, not wishes.
   POC p20: today = Listen → Shadow → Learn → Produce → Quiz/Test → Done
   ============================================================ */
(function () {
  'use strict';
  const C = window.Core;

  /* ---------- honest hours math (POC p7) ---------- */
  function hoursNeeded(profile) {
    const P = profile || C.state.profile;
    const lvl = P.level || 'A0';
    const target = P.target || 7;
    let h = C.HOURS_TO_CLB7[lvl] != null ? C.HOURS_TO_CLB7[lvl] : 600;
    h = h * (C.TARGET_FACTOR[target] || 1);
    // background multipliers — each one can cut months
    let mult = 1;
    if (P.romance) mult -= 0.18;      // Spanish / Portuguese / Italian
    if (P.priorFrench) mult -= 0.12;  // prior school French
    if (P.tutor) mult -= 0.10;        // daily tutor
    return Math.round(h * Math.max(0.5, mult));
  }

  /* ---------- assign one of the six plans from the answers ---------- */
  function assignPlan(profile) {
    const P = profile || C.state.profile;
    const hpd = P.hoursPerDay || 2;
    const months = P.deadlineMonths || 6;
    const lvl = P.level || 'A0';
    const toddler = !!P.toddler;

    let id;
    if (hpd >= 4) id = 'A';
    else if (toddler && months <= 6) id = 'C';
    else if (hpd >= 3) id = 'B';
    else if (hpd >= 2) id = (months >= 9 ? 'D' : 'C');
    else if (hpd >= 1) id = 'E';
    else id = 'F';

    // a real deadline beats the preference default
    const plan = C.PLANS.find(p => p.id === id) || C.PLANS[2];
    const need = hoursNeeded(P);
    // months realistically available on this schedule: 6 study days a week
    const perWeek = hpd * 6;
    const realWeeks = Math.max(1, Math.round(need / perWeek));
    const realMonths = +(realWeeks / 4.33).toFixed(1);
    const shortfall = realMonths > months + 0.5;

    // nearest actually-achievable level for the deadline at these hours
    const hoursByDeadline = months * 4.33 * perWeek;
    let achievable = 'A1';
    if (hoursByDeadline >= need * 1.15) achievable = 'CLB ' + Math.min(8, (P.target || 7) + 1);
    else if (hoursByDeadline >= need) achievable = 'CLB ' + (P.target || 7);
    else if (hoursByDeadline >= need * 0.78) achievable = 'CLB ' + Math.max(5, (P.target || 7) - 1);
    else if (hoursByDeadline >= need * 0.55) achievable = 'CLB 5';
    else achievable = 'A2';

    return {
      plan, need, realWeeks, realMonths, hoursByDeadline, achievable, shortfall,
      // the deadline the plan actually implies, in months
      impliedMonths: plan.months,
      message: shortfall
        ? `Honest maths: at ${hpd} h/day you have about ${Math.round(hoursByDeadline)} hours before your deadline, and ${lvl} → CLB ${P.target || 7} needs roughly ${need}. That is a ${realMonths}-month project on this schedule, not ${months}. You can (a) add hours, (b) extend the deadline, or (c) go for ${achievable} first and keep building.`
        : `Honest maths: ${need} hours needed, about ${Math.round(hoursByDeadline)} available — that fits. Plan ${plan.id} gives you ${plan.weeks} weeks.`
    };
  }

  /* ---------- the plan in force ---------- */
  function plan() {
    const P = C.state.profile;
    return C.PLANS.find(p => p.id === P.planId) || C.PLANS[2];
  }
  function totalWeeks() {
    return plan().weeks || 26;
  }
  /* where a learner starts in the 26-week course, from their level */
  const START_WEEK = { A0: 1, A1: 1, A2: 5, B1: 9, B2: 18, C1: 19 };
  function startWeek() {
    return START_WEEK[C.state.profile.level || 'A0'] || 1;
  }

  /* map a course week (1–26) onto the plan's own week number */
  function scaledWeek(courseWeek) {
    const w = totalWeeks();
    return Math.max(1, Math.min(w, Math.round((courseWeek - 1) / 25 * (w - 1)) + 1));
  }
  /* which course week are we in right now */
  function courseWeekNow() {
    const P = C.state.profile;
    const off = startWeek();
    if (!P.startDate) return off;
    const elapsedDays = Math.max(0, Math.floor((Date.now() - new Date(P.startDate + 'T12:00:00').getTime()) / 86400000));
    const span = Math.max(26, 26 - off + 1);
    const frac = C.clamp(elapsedDays / (totalWeeks() * 7), 0, 0.999);
    return Math.max(off, Math.min(26, off + Math.floor(frac * span)));
  }
  function planWeekNow() {
    const P = C.state.profile;
    if (!P.startDate) return 1;
    const elapsedDays = Math.floor((Date.now() - new Date(P.startDate + 'T12:00:00').getTime()) / 86400000);
    return Math.max(1, Math.min(totalWeeks(), Math.floor(elapsedDays / 7) + 1));
  }
  function weekByNumber(n) {
    return CURRICULUM.WEEKS.find(w => w.w === n) || CURRICULUM.WEEKS[0];
  }
  function phaseOf(courseWeek) {
    return CURRICULUM.phaseOfWeek(courseWeek, 26);
  }

  /* ---------- is the learner still on the A0 on-ramp? ---------- */
  function onRamp() {
    const P = C.state.profile;
    const zp = C.state.zeroProgress || {};
    const done = Object.keys(zp).filter(k => zp[k] && zp[k].done).length;
    if (done >= 60) return false;
    if (P.level === 'A0') return true;
    if (P.level !== 'A0') return false;
    return false;
  }
  function rampDay() {
    const zp = C.state.zeroProgress || {};
    for (let i = 1; i <= 60; i++) if (!(zp[i] && zp[i].done)) return i;
    return 60;
  }
  function rampDone() {
    const zp = C.state.zeroProgress || {};
    return Object.keys(zp).filter(k => zp[k] && zp[k].done).length;
  }

  /* ---------- weakest skill from the last diagnostic / mocks ---------- */
  function nclcNow() {
    const st = C.state;
    if (st.diag && st.diag.nclc) return st.diag.nclc;
    if (st.mocks.length) {
      const last = st.mocks[st.mocks.length - 1];
      if (last && last.result && last.result.nclc) return last.result.nclc;
    }
    return null;
  }
  function weakestSkill() {
    const n = nclcNow();
    if (!n) return null;
    const keys = C.SKILL_ORDER.filter(k => n[k] != null);
    if (!keys.length) return null;
    keys.sort((a, b) => (n[a] || 0) - (n[b] || 0));
    return keys[0];
  }
  function skillGap(skill) {
    const n = nclcNow();
    const target = C.state.profile.target || 7;
    if (!n || n[skill] == null) return null;
    return Math.max(0, target - n[skill]);
  }

  /* ---------- today's flowchart ---------- */
  /** returns { date, mode, plan, week, phase, nodes[], layout:[{slot,label,min}] } */
  function flowDay(dateStr, mode) {
    const date = dateStr || C.today();
    const P = C.state.profile;
    const pl = plan();
    const dayRec = (C.state.days[date] || {});
    const m = mode || dayRec.mode || 'full';
    const nodes = [];
    let n = 0;
    const add = (skill, title, minutes, kind, opts) => {
      n++;
      nodes.push(Object.assign({
        id: date + '#' + n, n, skill, title, minutes, kind,
        status: (dayRec.nodes && dayRec.nodes[date + '#' + n] && dayRec.nodes[date + '#' + n].status) || 'todo'
      }, opts || {}));
    };

    /* --- the on-ramp takes precedence while the learner is still at A0 --- */
    if (onRamp()) {
      const rd = rampDay();
      const day = window.DATA_ZERO.DAYS.find(d => d.d === rd);
      if (day) {
        const mapSkill = t => ({ video: 'listening', say: 'speaking', write: 'writing', words: 'vocab', listen: 'listening', rule: 'reading', app: 'reading' })[t.ty] || 'listening';
        const mapKind = t => ({ video: 'listen', say: 'speak', write: 'write', words: 'vocab', listen: 'listen', rule: 'study', app: 'study' })[t.ty] || 'study';
        const parts = day.tasks.map((t, i) => ({ t, i }));
        parts.forEach(({ t, i }) => {
          add(mapSkill(t), t.t, t.ty === 'video' ? t.min : (t.ty === 'say' ? 5 : t.ty === 'write' ? 8 : t.ty === 'listen' ? 10 : 4),
            mapKind(t), { zeroTask: i, zeroDay: rd, zeroType: t.ty, videoId: t.id || null, href: t.href || null, note: t.note || '' });
        });
        if (m === 'mini') {
          const keep = nodes.filter(n => n.zeroType === 'video' || n.zeroType === 'say').slice(0, 2);
          keep.forEach((k, i) => { k.n = i + 1; });
          keep.push({ id: date + '#mini-z', n: keep.length + 1, skill: 'vocab', title: 'Flashcards — 5 minutes of due cards', minutes: 5, kind: 'vocab', status: 'todo' });
          return {
            date, mode: 'mini', plan: pl, week: null, phase: CURRICULUM.PHASES[0],
            nodes: keep, total: 20, isMini: true, rampDay: rd,
            miniNote: 'Bad-day mode: 20 minutes, streak preserved, the plan slides one day. No guilt — nothing is lost.'
          };
        }
        return finishDay(date, m, pl, nodes, { rampDay: rd });
      }
    }

    /* --- the full exam-shaped day from the plan --- */
    const cw = courseWeekNow();
    const wk = weekByNumber(cw);
    const hpd = P.hoursPerDay || 2;
    const blocks = pl.daily.filter(b => !b.slot || b.slot !== 'anywhere');
    // scale each block to the actual hours per day
    const baseTotal = blocks.reduce((a, b) => a + b.min, 0);
    const wantTotal = Math.round(hpd * 60);

    // the weakest skill gets 50% of the day (POC p7, p29)
    const weak = weakestSkill();
    const weakBonus = weak ? 1.5 : 1;

    blocks.forEach((b, i) => {
      let min = Math.max(10, Math.round(b.min / baseTotal * wantTotal / 5) * 5);
      const isWeak = weak && b.icon === ({ listening: 'ear', reading: 'book', writing: 'pencil', speaking: 'mic' }[weak] || '');
      if (isWeak) min = Math.round(min * weakBonus / 5) * 5;
      const title = blockTitle(b, wk, weak, i);
      add(blockSkill(b.icon, weak, i), title, min, blockKind(b.icon), { slot: b.slot || null });
    });

    if (m === 'mini') return trimToMini(date, nodes, pl);
    return finishDay(date, m, pl, nodes);
  }

  function blockSkill(icon, weak, i) {
    if (icon === 'ear') return weak === 'reading' ? 'listening' : 'listening';
    if (icon === 'book') return weak === 'reading' ? 'reading' : 'reading';
    if (icon === 'mic') return 'speaking';
    if (icon === 'pencil') return 'writing';
    return i % 2 ? 'writing' : 'speaking';
  }
  function blockKind(icon) {
    return ({ ear: 'listen', book: 'study', mic: 'speak', pencil: 'write', cards: 'vocab', clock: 'test' })[icon] || 'study';
  }
  function blockTitle(b, wk, weak, i) {
    const T = {
      ear: 'Listen — ' + (wk.materials.find(m => m.ty === 'video') ? wk.materials.find(m => m.ty === 'video').t : 'a slow French clip with transcript') + (b.slot ? ' · ' + b.slot : ''),
      book: 'Learn — ' + (wk.learn[i % wk.learn.length] || 'the week\'s grammar') + (b.slot ? ' · ' + b.slot : ''),
      mic: 'Speak aloud — ' + (weak === 'speaking' ? 'your weakest skill: record and compare' : 'shadow today\'s audio, then record one answer'),
      pencil: 'Write — ' + wk.prove,
      cards: 'Flashcards — ' + (weak ? 'weak-skill deck first' : 'due cards'),
      clock: 'Test — ' + (i % 2 ? 'one timed section' : 'daily quiz and today\'s review')
    };
    return T[b.icon] || b.label;
  }

  function trimToMini(date, nodes, pl) {
    // 20-minute bad-day mode: 10m listening + 5m flashcards + 5m quiz
    const keep = [];
    const listen = nodes.find(n => n.kind === 'listen') || nodes[0];
    keep.push(Object.assign({}, listen, { minutes: 10, title: 'Listen — 10 minutes, no pressure' }));
    keep.push({ id: date + '#mini2', n: 2, skill: 'vocab', title: 'Flashcards — 5 minutes of due cards', minutes: 5, kind: 'vocab', status: 'todo' });
    keep.push({ id: date + '#mini3', n: 3, skill: 'quiz', title: 'Daily quiz — 5 questions', minutes: 5, kind: 'quiz', count: 5, status: 'todo' });
    const dayRec = C.state.days[date] || {};
    keep.forEach((k, i) => { k.n = i + 1; if (!(dayRec.nodes && dayRec.nodes[k.id])) k.status = 'todo'; });
    return {
      date, mode: 'mini', plan: pl, week: weekByNumber(courseWeekNow()), phase: phaseOf(courseWeekNow()),
      nodes: keep, total: 20, isMini: true,
      miniNote: 'Bad-day mode: 20 minutes, streak preserved, the plan slides one day. No guilt — nothing is lost.'
    };
  }

  function finishDay(date, mode, pl, nodes, extra) {
    const total = nodes.reduce((a, n) => a + n.minutes, 0);
    const cw = courseWeekNow();
    return Object.assign({
      date, mode: mode || 'full', plan: pl,
      week: onRamp() ? null : weekByNumber(cw),
      phase: onRamp() ? CURRICULUM.PHASES[0] : phaseOf(cw),
      nodes, total
    }, extra || {});
  }

  /* ---------- has the day been finished? ---------- */
  function dayProgress(date) {
    const rec = C.state.days[date] || {};
    const ids = Object.keys(rec.nodes || {});
    const done = ids.filter(k => rec.nodes[k].status === 'done').length;
    return { done, total: ids.length };
  }
  function markNode(date, nodeId, status, minutes, zero) {
    const st = C.state;
    st.days[date] = st.days[date] || { nodes: {} };
    const rec = st.days[date];
    const was = rec.nodes[nodeId] && rec.nodes[nodeId].status;
    rec.nodes[nodeId] = { status: status || 'done', ts: Date.now(), minutes: minutes || 0 };
    // keep the Start-from-Zero checklist in sync when an on-ramp node is ticked
    if (zero && status !== 'undone') {
      const { day, task } = zero;
      const zp = st.zeroProgress || (st.zeroProgress = {});
      zp[day] = zp[day] || { tasks: {} };
      zp[day].tasks = zp[day].tasks || {};
      zp[day].tasks['zd' + day + '-t' + task] = true;
      const d = window.DATA_ZERO.DAYS.find(x => x.d === day);
      if (d) {
        const all = d.tasks.every((t, i) => zp[day].tasks['zd' + day + '-t' + i]);
        if (all) zp[day].done = true;
      }
    }
    C.save();
    if (status !== 'undone' && was !== 'done') return true; // newly done
    return false;
  }
  function isNodeDone(date, nodeId) {
    const rec = C.state.days[date] || {};
    return !!(rec.nodes && rec.nodes[nodeId] && rec.nodes[nodeId].status === 'done');
  }
  function setDayMode(date, mode) {
    const st = C.state;
    st.days[date] = st.days[date] || { nodes: {} };
    st.days[date].mode = mode;
    C.save();
  }

  /* ---------- plan progress ---------- */
  function planProgress() {
    const P = C.state.profile;
    if (!P.startDate) return { days: 0, total: 0, pct: 0 };
    const elapsed = Math.max(1, Math.floor((Date.now() - new Date(P.startDate + 'T12:00:00').getTime()) / 86400000));
    const doneDays = Object.keys(C.state.days).filter(d => {
      const rec = C.state.days[d];
      const ids = Object.keys(rec.nodes || {});
      return ids.length && ids.every(k => rec.nodes[k].status === 'done');
    }).length;
    const total = totalWeeks() * 7;
    return { days: elapsed, total, pct: Math.min(100, Math.round(doneDays / total * 100)), doneDays };
  }

  window.Plan = {
    PLANS: C.PLANS, PHASES: CURRICULUM.PHASES, WEEKS: CURRICULUM.WEEKS,
    hoursNeeded, assignPlan, plan, totalWeeks, courseWeekNow, planWeekNow, weekByNumber, phaseOf, startWeek,
    onRamp, rampDay, rampDone, weakestSkill, skillGap, nclcNow,
    flowDay, dayProgress, markNode, isNodeDone, setDayMode, planProgress, scaledWeek
  };
})();
