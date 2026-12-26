// Understanding typed text, and running a case. No page code here, so tests run it directly.
(function (g) {
  // ---------- text ----------
  const STOP = new Set(('a an the is are am was were be been do does did you your yours he his him she her i me my we our us it its this that there to of in on for at ' +
    'please can could would should will shall may have has had any some and or if with now just then so ok okay um what s t re ll ve let lets want need get got also still again ' +
    'patient sir mister guy man tell ask check take look see feel right up takes taking taken asks asking checks checking looks looking tells feels feeling does having wants').split(' '));
  const SYN = { o2: 'oxygen', pressure: 'pressure', hurts: 'pain', hurt: 'pain', hurting: 'pain', painful: 'pain', ache: 'pain', aches: 'pain', sore: 'pain', tummy: 'abdomen', belly: 'abdomen', stomach: 'abdomen',
    meds: 'medication', medicine: 'medication', medicines: 'medication', medications: 'medication', pills: 'medication', pill: 'medication', epi: 'adrenaline', epinephrine: 'adrenaline', adrenalin: 'adrenaline', epipen: 'adrenaline',
    lungs: 'lung', seline: 'saline', liters: 'liter', litres: 'liter', litre: 'liter', lpm: 'liter', colour: 'color', center: 'centre', er: 'hospital', ed: 'hospital', stabbing: 'stab', stabbed: 'stab',
    breath: 'breathe', breathing: 'breathe', breathes: 'breathe', breaths: 'breathe', breathin: 'breathe', sats: 'spo2', sat: 'spo2', saturation: 'spo2', respirations: 'respiration', respiratory: 'respiration',
    ate: 'eat', eaten: 'eat', eating: 'eat', drank: 'drink', drinking: 'drink', drunk: 'drink', bled: 'bleed', bleeding: 'bleed', bleeds: 'bleed', hemorrhage: 'bleed', haemorrhage: 'bleed', heartrate: 'hr',
    allergic: 'allergy', allergies: 'allergy', allergys: 'allergy', wounds: 'wound', stabs: 'stab', vomited: 'vomit', vomiting: 'vomit', dizziness: 'dizzy', worst: 'worse', listening: 'listen', bagvalve: 'bvm',
    tourniquets: 'tourniquet', paramedics: 'paramedic', fell: 'fall', fallen: 'fall', worsen: 'worse', transporting: 'transport', evac: 'evacuate', evacuation: 'evacuate', bandaging: 'bandage', dressing: 'dress', bleedings: 'bleed', legs: 'leg', arms: 'arm', pulses: 'pulse', took: 'medication', veins: 'vein', vains: 'vein', vain: 'vein' };
  const LOW = new Set('give put apply start use long how where when who which why go make other else more both side normal feel examine inspect measure like repeat recheck'.split(' '));
  const stem = (w) => {
    if (SYN[w]) return SYN[w];
    if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
    else if (w.length > 4 && w.endsWith('ed')) w = w.slice(0, -2);
    else if (w.length > 4 && w.endsWith('es')) w = w.slice(0, -2);
    else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
    if (w.length > 4 && w.endsWith('e')) w = w.slice(0, -1);
    return SYN[w] || w;
  };
  const clean = (s) => s.toLowerCase().replace(/[’`]/g, "'").replace(/\bshe\b/g, 'he').replace(/\b(her|hers|him)\b/g, 'his').replace(/\bherself\b/g, 'himself').replace(/blood pressure/g, 'bp').replace(/\bsp ?[o0] ?2\b/g, 'spo2').replace(/n't\b/g, ' not').replace(/'(s|re|m|ll|ve|d)\b/g, ' ').replace(/[^a-z0-9.\s]/g, ' ').replace(/\.(?!\d)/g, ' ');
  const words = (s) => clean(s).split(/\s+/).filter(Boolean);
  const toks = (s) => { const w = words(s), k = w.filter((x) => !STOP.has(x)); return [...new Set((k.length ? k : w).map(stem))]; };
  const lev = (a, b) => {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = [...Array(a.length + 1)].map((_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  };
  let IDX;
  function index() {
    if (IDX) return IDX;
    const df = {}, rows = [], forms = {};
    for (const it of g.EMT_INTENTS) {
      const seen = new Set();
      for (const p of it.phrases) { const t = toks(p); words(p).forEach((x) => { if (x.length > 3 && !STOP.has(x)) forms[x] = stem(x); }); rows.push({ id: it.id, t, raw: words(p).join(' ') }); t.forEach((x) => seen.add(x)); }
      seen.forEach((x) => (df[x] = (df[x] || 0) + 1));
    }
    const w = {};
    for (const x in df) w[x] = Math.log(1 + g.EMT_INTENTS.length / df[x]) * (LOW.has(x) ? 0.35 : 1);
    return (IDX = { rows, w, forms: Object.assign(Object.fromEntries(Object.entries(SYN).filter(([, v]) => df[v])), forms) });
  }
  const MEMO = new Map();
  function match(text) { let m = MEMO.get(text); if (!m) MEMO.set(text, (m = find(text))); return m; }
  function find(text) {
    const { rows, w, forms } = index();
    const raw = words(text).join(' ');
    const src = words(text), kept = src.filter((x) => !STOP.has(x));
    const input = [...new Set((kept.length ? kept : src).map((x) => {
      const t = stem(x);
      if (w[t] || /^\d/.test(x) || x.length < 5) return t;
      let best = null, bd = x.length >= 8 ? 2.5 : 1.5;
      for (const f in forms) { const d = lev(x, f); if (d < bd) { bd = d; best = forms[f]; } }
      return best || t;
    }))];
    const wt = (t) => w[t] ?? (/^\d/.test(t) ? 0.3 : 2.2);
    const total = input.reduce((s, t) => s + wt(t), 0) || 1;
    const top = {};
    for (const r of rows) {
      let hit = 0, all = 0;
      for (const t of r.t) { all += wt(t); if (input.includes(t)) hit += wt(t); }
      let sc = hit ? (2 * hit) / (all + total) : 0;
      if (r.raw === raw) sc = 1.2;
      if (sc > (top[r.id] || 0)) top[r.id] = sc;
    }
    const list = Object.entries(top).map(([id, score]) => ({ id, score })).sort((a, b) => b.score - a.score);
    return list;
  }
  const byId = (id) => g.EMT_INTENTS.find((i) => i.id === id);
  const OK = 0.56;
  // Word orders the scoring cannot tell apart.
  const RULES = [[/^(please )?(notify|tell|call|alert|inform|update|phone|radio|let (?:the|them))\b.*\b(hospital|trauma|cath|er)\b/i, 'do.prealert'], [/^(so )?(i (think|suspect|believe)|(my |the |final )*(diagnosis|impression)|(it|this)? ?looks like)\b(?!.*\b(should|we|need|let|go)\b)/i, 'do.think'], [/\b(did|have|has)\b.*\b(take|taken|took)\b.*\bfor (it|this|the pain)\b/i, 'ask.tried']];

  // Who is being addressed, and the request without that part.
  function address(text) {
    let who = null, s = text.trim();
    const T = [
      ['partner', /\b(?:partner|noa)\b[,:]?\s*(?:to|please|can you|could you|should|will)?\s*/i],
      ['bystander', /\b(?:(?:his|her|the|a)\s+)?(?:husband|wife|daughter|son|care ?giver|carer|neighbou?r|girlfriend|girl friend|friend|woman|girl|lady|bystanders?|witness(?:es)?)\b[,:]?\s*(?:if|whether|about)?\s*/i],
      ['police', /\b(?:the\s+)?(?:policeman|police officer|officer|cop)\b[,:]?\s*(?:if|whether|about)?\s*/i],
    ];
    for (const [n, re] of T) if (re.test(s)) { who = n; s = s.replace(re, ' '); break; }
    s = s.replace(/^\s*(?:please\s+)?(?:i\s+(?:want to|would like to|will|need to)\s+)?(?:ask\s*(?:him|her|the patient|dispatch)?|(?:tell|have|get)\s+(?:him|her|the patient))?\s*(?:if|whether|to|about)?\s+/i, ' ').trim();
    return { who, s: s || text.trim() };
  }

  // Splits "check his pulse, bp and look at his neck veins" into parts, only when the whole is not one request.
  function parse(text) {
    const { who, s } = address(text);
    const rule = RULES.find(([re]) => re.test(s)); if (rule) return [{ who, text: s, id: rule[1] }];
    const alt = s.split(/\bor\b/i).map((x) => x.trim()).filter(Boolean);
    if (alt.length > 1) { const l = alt.map((p) => match(p)[0]); if (l.every((x) => x?.score >= 0.95) && new Set(l.map((x) => x.id)).size === alt.length) return alt.map((p, i) => ({ who, text: p, id: l[i].id })); }
    const whole = match(s);
    const mk = (part, l) => {
      if (!l.length || l[0].score < OK) return { who, text: part, id: null };
      if (l[1] && l[0].score < 0.8 && l[0].score - l[1].score < 0.03) return { who, text: part, id: null, choice: [l[0].id, l[1].id] };
      return { who, text: part, id: l[0].id };
    };
    if (whole[0]?.score >= 0.95) return [mk(s, whole)];
    const parts = s.split(/[,;?!\n]+|\.(?!\d)|\band then\b|\bthen\b|\band\b|\balso\b|&|\+/i).map((x) => x.trim()).filter((x) => x && toks(x).length);
    if (parts.length > 1) {
      const got = parts.map((p) => mk(p, match(p)));
      const good = got.filter((x) => x.id);
      const ids = new Set(good.map((x) => x.id));
      if (good.length === got.length || (ids.size > 1 && good.length >= got.length / 2) || (good.length && !(whole[0]?.score >= OK))) {
        const seen = new Set();
        return got.filter((x) => x.id || x.choice || toks(x.text).length > 1).filter((x) => !x.id || (!seen.has(x.id) && seen.add(x.id)));
      }
    }
    return [mk(s, whole)];
  }

  // ---------- running a case ----------
  const rng = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  function create(kase, seed) {
    const r = rng(seed);
    const S = { seed, t: 0, p: 0, phase: 'pre', log: [], notes: [], acts: [], pending: null, partner: null, flags: {}, left: 0, dest: null, arrest: null, unknown: [], later: [], done: false,
      rnd: kase.randomise((a, b) => a + Math.floor(r() * (b - a + 1)), (arr) => arr[Math.floor(r() * arr.length)]) };
    const say = (who, text) => S.log.push({ who, text, t: S.t });
    const note = (label, value) => S.notes.push({ label, value, t: S.t });
    const act = (id, extra) => S.acts.push({ id, t: S.t, p: S.p, phase: S.phase, ...extra });
    const did = (id, from = 0) => S.acts.some((a) => a.id === id && a.t >= from);
    const E = { S, kase, did, say, note, act, later: (sec, run) => S.later.push({ at: S.t + sec, run }) };

    function tick(sec) {
      if (S.phase === 'pre') return;
      let left = sec;
      while (left > 0 && !S.done) {
        const d = Math.min(left, 5);
        left -= d; S.t += d; S.p = Math.max(kase.floor ?? -1e9, S.p + d * (S.flags.rate ?? 1));
        for (const l of S.later.filter((x) => x.at <= S.t)) { S.later.splice(S.later.indexOf(l), 1); const x = !S.arrest && l.run(E); if (x) say('scene', x); }
        if (S.partner && S.t >= S.partner.at) { const p = S.partner; S.partner = null; perform(p.id, p.who, { byPartner: true, ...p.opt }); }
        for (const ev of kase.events) if (!S.flags['ev' + ev.p] && S.p >= ev.p && !S.arrest) { S.flags['ev' + ev.p] = 1; const x = ev.run(E); if (x) say('scene', x); }
        if (!S.arrest && !S.flags.rosc && S.p >= kase.arrestAt) { S.arrest = S.t; say('scene', kase.arrestText); }
        // Help arrives, but only the learner ends the call.
        const F = S.flags, road = S.phase === 'transit';
        if (!F.here && !road && F.ambAt && S.t >= F.ambAt) { F.here = 1; F.als = !!F.alsAt; act('alsHere'); say('radio', F.als ? 'The ambulance crew is at the door, with ALS right behind them.' : 'The ambulance crew is at the door.'); }
        if (!F.here && kase.alsTakes && F.alsAt && S.t >= F.alsAt && !F.ambAt) { F.here = F.als = 1; act('alsHere'); say('radio', road ? 'ALS meets you on the road. The paramedic climbs in.' : 'ALS is at the door.'); }
        if (S.phase === 'transit') { S.left -= d; if (S.left <= 0 && !F.arrived) arrive(); }
        if (!kase.alsTakes && S.phase === 'scene' && S.arrest && S.t - S.arrest > 600) { say('scene', 'Ten minutes without a heartbeat. A second crew arrives and takes over.'); S.phase = 'handover'; S.flags.endedOnScene = 1; return; }
      }
    }
    function arrive() { S.left = 0; S.flags.arrived = 1; act('arrive'); say('scene', `You roll into ${kase.hospitals[S.dest].name}.`); if (!kase.alsTakes) S.phase = 'handover'; }

    // solo: an EMT without an ambulance. One was sent and takes over when it arrives.
    function arriveScene(solo) {
      if (S.phase !== 'pre') return;
      if (solo && kase.solo) { S.flags.solo = 1; S.flags.ambAt = S.rnd.amb * 60; say('radio', `You are first on scene. The ambulance is about ${S.rnd.amb} minutes behind you.`); }
      S.phase = 'scene'; act('arriveScene'); say('scene', kase.arrival(E));
      if (kase.firstWords) say('patient', kase.firstWords(E));
    }
    function depart(dest) {
      if (kase.move && !S.flags.moved) { S.pending = { type: 'move', dest }; return say('partner', kase.move.ask); }
      S.pending = null; S.dest = dest; act('do.go', { dest }); say('partner', kase.departText(E, dest));
      tick(90); if (S.phase !== 'scene') return;
      S.phase = 'transit'; act('leave'); S.partner = null; S.left = kase.hospitals[dest].min(S.rnd) * 60;
      say('scene', `Doors closed. Noa is driving. You are alone in the back with ${kase.P.o}.`);
    }

    // Carries out one recognised request. Time passes first, then the finding is read from the patient.
    function perform(id, who, opt = {}) {
      const it = byId(id);
      if (!opt.byPartner && it.sec) { tick(it.sec); if (S.phase === 'handover' || S.done) return; }
      const out = kase.answer(id, who, E, opt);
      if (id !== 'do.go' && id !== 'do.waitals') act(id, { by: opt.byPartner ? 'partner' : 'you', ...(out?.act || {}) });
      if (!out) return say('sys', 'Nothing special there.');
      say(out.who || (it.kind === 'ask' ? 'patient' : 'find'), (opt.byPartner && (out.who || 'find') === 'find' ? 'Noa: ' : '') + out.text);
      if (out.note) note(it.label, out.note === true ? out.text : out.note);
    }

    const HANDS = new Set(['meas.bp', 'meas.spo2', 'meas.rr', 'meas.glucose', 'meas.temp', 'exam.pulse', 'treat.oxygen', 'treat.dress', 'treat.press', 'treat.warm', 'treat.saline', 'treat.cspine', 'treat.cpr', 'treat.bvm', 'treat.aed', 'do.als', 'do.prealert', 'do.backup', 'exam.skin']);
    const DRUG = { 'treat.aspirin': 'aspirin', 'treat.adrenaline': 'adrenaline', 'treat.saline': 'saline' };

    function request(q) {
      if (S.flags.solo && q.who === 'partner') q.who = null;
      const { id, who } = q, it = byId(id);
      if (S.phase === 'pre' && !['scene', 'do', 'broad'].includes(it.kind)) return say('sys', "You're still in the ambulance. You can ask dispatch, prepare, or arrive.");
      if (S.phase === 'pre' && it.id === 'do.go') return arriveScene();
      if (it.kind === 'broad') { act(id); return say('partner', kase.broad?.[id] || BROAD[id]); }
      if (it.kind === 'out') { act(id); return say('partner', `${it.label}? That's not in our scope.`); }
      if (S.flags.here && S.phase === 'scene' && ['do.alseta', 'do.backup', 'do.waitals'].concat(S.flags.solo ? 'do.go' : []).includes(id)) return say('radio', 'The crew is with you. Press Finish when you are ready to hand over.');
      if (id === 'do.go') {
        if (S.flags.solo) return say('partner', `You have no ambulance. It gets here in about ${ambMin()} minutes.`);
        if (S.flags.arrived) return say('partner', 'We are here. Press Finish when you are ready to hand over.');
        if (S.phase === 'transit') return say('partner', `Already moving. About ${Math.max(1, Math.round(S.left / 60))} minutes to go.`);
        const d = destOf(q.text); if (d) return depart(d);
        S.pending = { type: 'dest' }; return say('partner', 'Which hospital are we going to?');
      }
      if (id === 'do.refuse' && kase.leftText && S.phase === 'scene') { S.pending = { type: 'refuse' }; return say('partner', kase.refuseAsk); }
      if (id === 'treat.oxygen' && !q.flow) {
        const f = o2(q.text); if (!f) { S.pending = { type: 'o2', who }; return say('partner', 'Which mask, and how many litres?'); }
        q.opt = { ...q.opt, ...f };
      }
      if (DRUG[id] && !q.opt?.dose) {
        const m = /(\d+(?:\.\d+)?)/.exec(q.text);
        if (!m) { S.pending = { type: 'dose', id, who }; return say('partner', `How much ${DRUG[id]}?`); }
        q.opt = { ...q.opt, dose: m[1] };
      }
      if (S.flags.solo && (id === 'do.backup' || (id === 'do.alseta' && !S.flags.alsAt))) { tick(it.sec); if (S.phase !== 'scene') return; act(id); return say('radio', `The ambulance is already on the way, about ${ambMin()} minutes out.`); }
      if (id === 'do.waitals') return waitAls();
      if (id === 'do.finish') return finish();
      if (id === 'do.think') return kase.dx ? diagnose(q.text) : perform(id, null);
      if (who === 'partner' && it.kind !== 'ask') {
        if (S.phase === 'transit') return say('partner', "I'm driving. You'll have to do that yourself.");
        if (S.phase === 'pre') return perform(id, null, q.opt);
        if (!HANDS.has(id)) return perform(id, null, q.opt);
        if (S.partner) { tick(3); if (S.partner) return say('partner', 'Give me a moment, still on the last thing.'); }
        S.partner = { id, at: S.t + 4 + it.sec * 1.2, opt: q.opt }; say('partner', 'On it.'); return tick(4);
      }
      perform(id, who, q.opt);
    }
    const ambMin = () => Math.max(1, Math.round((S.flags.ambAt - S.t) / 60));
    const destOf = (t) => Object.keys(kase.hospitals).find((k) => kase.hospitals[k].re.test(t));
    function o2(t) {
      const l = /(\d+)\s*(?:l\b|lit|lpm|$)/i.exec(t) || /(\d{1,2})/.exec(t.replace(/o2/i, ''));
      const dev = /non.?re|nrb|reserv|high.?flow/i.test(t) ? 'reservoir mask' : /nasal|cannula|prong/i.test(t) ? 'nasal cannula' : /mask/i.test(t) ? 'simple mask' : /bvm|bag/i.test(t) ? 'bag-mask' : null;
      if (!dev && !l) return null;
      return { dev: dev || (+l[1] >= 10 ? 'reservoir mask' : 'nasal cannula'), flow: l ? +l[1] : dev === 'reservoir mask' ? 15 : dev === 'nasal cannula' ? 4 : 8 };
    }
    // The learner ends the call. What happens until help arrives, or until the hospital, is worked out quietly.
    function finish() {
      const F = S.flags; if (S.phase === 'handover' || S.done) return;
      if (S.phase === 'pre') return say('partner', "We haven't even arrived.");
      S.pending = S.partner = null; F.finished = 1; let ahead = 0;
      if (S.phase === 'transit') ahead = Math.max(0, S.left);
      else if (!F.here) {
        const help = Math.min(F.ambAt ?? Infinity, F.alsAt ?? Infinity);
        if (help < Infinity) { ahead = Math.max(0, help - S.t); F.here = 1; F.als = !!F.alsAt; act('alsHere', { t: S.t + ahead }); } else { ahead = 1800; F.nobody = 1; }
      }
      S.p = Math.max(kase.floor ?? -1e9, S.p + ahead * (F.rate ?? 1));
      if (!S.arrest && !F.rosc && S.p >= kase.arrestAt) { S.arrest = S.t; F.after = 1; }
      S.phase = 'handover'; say('scene', 'You finish the call.');
    }
    // The learner names the diagnosis. Right is a stage reached; wrong costs nothing, and the call goes on.
    function diagnose(text) {
      if (S.phase === 'pre') return say('partner', "We haven't even seen the patient.");
      if (!text?.trim()) { S.pending = { type: 'dx' }; return say('sys', 'What do you think it is?'); }
      if (S.flags.dx) return say('sys', 'You already have the right diagnosis.');
      const j = g.EMT_DX.judge(text, kase.dx);
      if (j.is === 'many') return say('sys', 'Decide on one diagnosis.');
      if (j.is === 'unclear') return say('sys', 'I do not know that diagnosis. Name one condition, in other words. The call goes on.');
      act('do.think', { text: text.trim(), right: j.is === 'right', near: j.is === 'near' });
      if (j.is === 'right') { S.flags.dx = { t: S.t, tries: S.acts.filter((a) => a.id === 'do.think').length }; return say('right', `Correct: ${kase.dx.name}. Now finish the treatment.`); }
      say('wrong', j.is === 'near' ? j.text : 'That is not it. The call goes on.');
    }
    function guess(text) { if (S.phase === 'handover' || S.done || !text.trim()) return; S.pending = null; say('you', 'My diagnosis: ' + text.trim()); diagnose(text); }
    function waitAls() {
      if (S.phase !== 'scene') return say('partner', "We're already on the way.");
      if (!S.flags.alsAt && !S.flags.ambAt) return say('partner', 'Nobody has called ALS.');
      act('do.waitals'); say('partner', S.flags.solo ? 'You stay with the patient and wait.' : 'OK. We wait.');
      if (kase.alsTakes) { const a = S.arrest, n = S.t; while (S.phase === 'scene' && !S.flags.here && S.arrest === a && S.t - n < 3600) tick(5); return; }
      const d = S.flags.alsAt - S.t; if (d > 0) tick(d); if (S.phase !== 'scene') return;
      say('radio', 'ALS arrives. The paramedic takes one look at him: "Why is he still here? Load him, trauma centre, now."'); S.flags.alsTook = 1; depart('trauma');
    }

    function input(text) {
      text = text.trim(); if (!text || S.phase === 'handover' || S.done) return;
      say('you', text);
      const P = S.pending;
      if (P) {
        if (/^\s*(no|cancel|never ?mind|forget it|stop|skip)\b/i.test(text)) { S.pending = null; return say('partner', 'OK, leaving it.'); }
        if (P.type === 'dest') { const d = destOf(text); if (d) return depart(d); }
        if (P.type === 'move') { const m = kase.move.options.find((o) => o.re.test(text)); if (m) { S.pending = null; S.flags.moved = m.id; act(m.id); tick(m.sec); if (S.phase !== 'scene') return; say(m.who, m.run(E)); return depart(P.dest); } }
        if (P.type === 'refuse') { S.pending = null; if (/^\s*(yes|sure|ok|leave|i am|yep)/i.test(text)) { act('leftHome'); S.phase = 'handover'; return say('scene', kase.leftText); } }
        if (P.type === 'dx') { S.pending = null; return diagnose(text); }
        if (P.type === 'o2') { const f = o2(text); if (f) { S.pending = null; return request({ id: 'treat.oxygen', who: P.who, text, flow: 1, opt: f }); } }
        if (P.type === 'dose') { const m = /(\d+(?:\.\d+)?)/.exec(text); if (m && toks(text).length < 5) { S.pending = null; return request({ id: P.id, who: P.who, text, opt: { dose: m[1] } }); } }
        if (P.type === 'choice') { const m = match(text)[0]; if (m && m.score >= 0.4 && P.ids.includes(m.id)) { S.pending = null; return request({ id: m.id, who: P.who, text: P.text }); } S.pending = null; }
      }
      for (const q of parse(text)) {
        if (S.phase === 'handover') return;
        if (q.id) request(q);
        else if (q.choice) { S.pending = { type: 'choice', ids: q.choice, who: q.who, text: q.text }; say('sys', `Did you mean "${byId(q.choice[0]).label}" or "${byId(q.choice[1]).label}"? Say it again more exactly.`); }
        else { S.unknown.push(q.text); S.log.push({ who: 'sys', t: S.t, text: `I didn't understand "${q.text}". Say it another way, or use the list. No time has passed.` }); }
      }
    }
    function choose(id) { const P = S.pending; if (P?.type !== 'choice') return; S.pending = null; request({ id, who: P.who, text: P.text }); }
    function pick(id, who) { if (S.phase === 'handover' || S.done) return; S.pending = null; say('you', (who === 'partner' ? 'Partner: ' : who === 'bystander' ? 'Ask family: ' : '') + kase.say(byId(id).label)); request({ id, who, text: '' }); }
    function skipToHospital() { if (S.phase === 'transit') { act('skip'); const a = S.arrest; while (S.phase === 'transit' && !S.flags.arrived && S.arrest === a) tick(5); } }
    function hint() { act('hint'); say('partner', kase.hint(E)); }
    const BROAD = {
      'broad.vitals': 'Which ones? Tell me what you want measured.', 'broad.abc': 'Go on, one at a time. What are you checking first?',
      'broad.exam': 'Where do you want to look, and what for?', 'broad.sample': 'Ask real questions, one at a time. What do you want to know?',
      'broad.reassess': 'Sure. What do you want to check again?', 'broad.treat': 'With what?',
    };
    say('radio', kase.dispatch);
    return Object.assign(E, { input, choose, pick, arriveScene, skipToHospital, finish, guess, hint, tick });
  }

  // ---------- result ----------
  function evaluate(E, handover) {
    const { S, kase } = E, areas = {};
    const rows = kase.expected.map((x) => {
      const ids = [].concat(x.do);
      let hit = x.test ? x.test(E) : S.acts.find((a) => ids.includes(a.id) && (!x.ok || x.ok(a)));
      const state = !hit ? 'missed' : x.by && hit.t > x.by ? 'late' : 'done';
      const a = (areas[x.area] ||= { got: 0, all: 0 });
      a.all += x.w; a.got += state === 'done' ? x.w : state === 'late' ? x.w / 2 : 0;
      return { ...x, state, at: hit?.t };
    });
    const ho = kase.handover.items.map((i) => ({ label: i.label, ok: i.re.test(handover || '') }));
    areas.Handover = { got: ho.filter((h) => h.ok).length, all: ho.length };
    const harm = kase.harmful.map((h) => ({ ...h, hit: S.acts.find((a) => a.id === h.do && (!h.ok || h.ok(a, E))) })).filter((h) => h.hit);
    const critical = kase.critical.filter((c) => c.test(E) && !(S.flags.nobody && /^Too long/.test(c.name)) && !(S.flags.after && /^No CPR/.test(c.name)));
    if (S.flags.nobody) critical.push({ name: 'Nobody takes over the patient', why: 'You finished without calling ALS and without going to a hospital.' });
    let score = 0; const table = Object.entries(kase.weights).map(([n, w]) => { const a = areas[n], v = a ? (w * a.got) / a.all : w; score += v; return { name: n, got: Math.round(v), max: w }; });
    score = Math.max(0, Math.round(score - harm.reduce((n, h) => n + (h.cost || 4), 0)));
    return { rows, table, score, harm, critical, ho, passed: score >= 75 && !critical.length };
  }
  function outcome(E) {
    const O = E.kase.outcome(E);
    return E.S.flags.nobody && O.alive ? { alive: true, title: 'Nobody came', text: 'You finished, but no ALS and no hospital was on its way. The family had to call again, and lost an hour.' } : O;
  }
  g.EMT = { create, evaluate, outcome, parse, match, mmss, byId, lev };
})(typeof window !== 'undefined' ? window : globalThis);
