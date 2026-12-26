// Shared behaviour of a call at a patient's home. A case file gives only what is special about its patient.
// Severity is S.p: it grows with time, and treatment can turn it back (S.flags.rate below 0, down to `floor`).
(function (g) {
  const line = (pts, x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const A = 'Safety and scene', B = 'Primary survey', C = 'History', D = 'Examination and measurements', F = 'Treatment', G = 'Decision and timing';
  const first = (E, id) => E.S.acts.find((a) => a.id === id);
  const many = (E, id) => E.S.acts.filter((a) => a.id === id && a.phase !== 'pre');

  // Default rows: area, weight, ids, latest second, name, reason. A case changes them in `rows`, or drops one with 0.
  const ROWS = {
    'scene.safe': [A, 5, 'scene.safe', 240, 'Checked the scene', 'Even at home: gas, animals, people, and the way out.'],
    'scene.ppe': [A, 3, 'scene.ppe', 60, 'Gloves', 'Every patient.'],
    'scene.bag': [A, 2, 'scene.bag', 0, 'Took the equipment in', 'Going back for the AED or the oxygen takes minutes.'],
    'exam.avpu': [B, 4, ['exam.avpu', 'ask.orient'], 150, 'Response', 'Your starting point if something changes.'],
    'exam.airway': [B, 4, 'exam.airway', 180, 'Airway', 'Decide it on purpose, even when the patient talks.'],
    'exam.breathing': [B, 5, ['exam.breathing', 'meas.rr'], 210, 'Breathing', ''],
    'exam.pulse': [B, 5, 'exam.pulse', 270, 'Pulse', ''],
    'exam.skin': [B, 5, 'exam.skin', 300, 'Skin', ''],
    'ask.events': [C, 3, ['ask.events', 'ask.chief'], 0, 'What happened', ''],
    'ask.onset': [C, 3, 'ask.onset', 0, 'When it began', ''],
    'ask.symptoms': [C, 2, 'ask.symptoms', 0, 'Signs and symptoms', ''],
    'ask.allergy': [C, 3, 'ask.allergy', 0, 'Allergies', 'You must know this before any medicine, and so must the hospital.'],
    'ask.meds': [C, 3, ['ask.meds', 'exam.id'], 0, 'Medications', ''],
    'ask.pmh': [C, 3, 'ask.pmh', 0, 'Past history', ''],
    'ask.meal': [C, 1, 'ask.meal', 0, 'Last meal', ''],
    'meas.bp': [D, 4, 'meas.bp', 420, 'Blood pressure', ''],
    again: [D, 3, 'meas.bp', 0, 'Checked again later', 'One reading is a photo. Two show where the patient is heading.', { test: (E) => { for (const id of ['meas.bp', 'meas.spo2', 'exam.pulse', 'meas.rr', 'exam.avpu', 'meas.glucose']) { const b = many(E, id); if (b.length > 1 && b[b.length - 1].t - b[0].t >= 180) return b[b.length - 1]; } } }],
    'meas.spo2': [D, 3, 'meas.spo2', 0, 'Oxygen saturation', ''],
    'meas.glucose': [D, 3, 'meas.glucose', 0, 'Blood glucose', ''],
    calm: [F, 2, ['treat.calm', 'ask.consent'], 0, 'Spoke calmly, reassured', 'Fear makes everything worse, for the patient and the family.'],
    'do.als': [G, 4, 'do.als', 420, 'Called ALS', ''],
    care: [G, 3, 'leave', 0, 'Got to the right care', 'The right hospital, or a crew taking over.', { test: (E) => (first(E, 'leave') && (!E.kase.need || E.S.dest === E.kase.need) && first(E, 'leave')) || first(E, 'alsHere') }],
    time: [G, 3, 'leave', 1200, 'In good time', 'On the way, or handed over, within 20 minutes.', { test: (E) => first(E, 'leave') || first(E, 'alsHere') }],
  };
  const CRIT = {
    aspirin: { act: 'treat.aspirin', name: 'Aspirin without a suspected heart attack', why: 'Aspirin is for suspected heart attack only.', test: (E) => E.did('treat.aspirin') },
    adrenaline: { act: 'treat.adrenaline', name: 'Adrenaline without anaphylaxis', why: 'Adrenaline is for a severe allergic reaction only.', test: (E) => E.did('treat.adrenaline') },
    left: { name: 'Left at home', why: '', test: (E) => first(E, 'leftHome') },
    cpr: { name: 'No CPR in cardiac arrest', why: 'No response and no normal breathing: compressions at once, and the AED as fast as possible.', test: (E) => (E.S.arrest || E.S.flags.hadArrest) && !E.S.acts.some((a) => a.id === 'treat.cpr' && a.t >= (E.S.arrest || E.S.flags.arrestT || 0)) },
    long: { name: 'Too long without a decision', why: 'After 30 minutes the patient was neither on the way nor handed over.', test: (E) => !first(E, 'leftHome') && !first(E, 'alsHere') && !(first(E, 'leave') && first(E, 'leave').t <= 1800) },
  };
  const HARM = {
    walk: { do: 'move.walk', name: 'Let the patient walk down the stairs', cost: 8, why: 'Too sick to walk. Carry.' },
    saline: { do: 'treat.saline', name: 'IV line and saline', why: 'Only for low blood pressure of the right kind, with the hospital more than 15 minutes away.' },
    glucogel: { do: 'treat.glucogel', name: 'Glucogel', why: 'Only for low blood sugar.' },
    cpr: { do: 'treat.cpr', name: 'Compressions on a living patient', why: 'CPR is for someone with no response and no normal breathing.', ok: (a, E) => !E.S.arrest && !E.S.flags.hadArrest },
    waitals: null,
  };

  function home(c) {
    const f = c.sex === 'f', s = f ? 'she' : 'he', S1 = f ? 'She' : 'He', o = f ? 'her' : 'him', ps = f ? 'her' : 'his', by = c.bystander;
    const pr = (x) => (f ? x.replace(/\bhis\b/g, 'her').replace(/\bhim\b/g, 'her').replace(/\bhe\b/g, 'she').replace(/\bHe\b/g, 'She') : x);
    const stage = (E) => { if (E.S.arrest) return 'arrest'; if (E.S.flags.rosc) return 'rosc'; let r = 'early'; for (const [p, n] of c.stages) if (E.S.p >= p) r = n; return r; };
    const order = [...new Set(c.stages.map((x) => x[1]))];
    const pick = (E, x) => { if (typeof x === 'string') x = { early: x }; const st = stage(E); if (st in x) return x[st]; if (st === 'arrest' || st === 'rosc') return x.early; const i = order.indexOf(st), e = order.indexOf('early'); if (i < e) { for (let k = i; k <= e; k++) if (x[order[k]]) return x[order[k]]; } for (let k = i; k >= 0; k--) if (x[order[k]]) return x[order[k]]; return x.early; };
    const vit = (E) => { const p = E.S.p, v = {}; for (const k of ['hr', 'sys', 'dia', 'rr', 'spo2']) v[k] = line(c.vitals[k], p); v.hr = Math.round(v.hr); v.sys = 2 * Math.round(v.sys / 2); v.dia = 2 * Math.round(v.dia / 2); v.rr = 2 * Math.round(v.rr / 2); v.spo2 = Math.min(99, Math.round(v.spo2 + (E.S.flags.o2 || 0))); return v; };
    const FIND = {
      'exam.airway': { early: `${S1} is talking. Mouth is clear.`, arrest: `Clear, but ${s} is not keeping it open.` },
      'exam.breathing': { early: 'Quiet and regular, full sentences.', arrest: 'Not breathing.', rosc: 'Slow breaths, unaided.' }, 'exam.avpu': { early: 'Alert.', arrest: 'No response to voice or pain.', rosc: 'Responds to voice, confused.' },
      'exam.skin': { early: 'Normal colour, warm and dry.', arrest: 'Grey-blue, cold.' }, 'exam.caprefill': { early: 'About 2 seconds.', arrest: 'No refill.' }, 'exam.bleed': 'No bleeding.', 'exam.chest': 'No injury, no scars.', 'exam.rise': { early: 'Both sides move the same.', arrest: 'No movement.' },
      'exam.air': { early: 'Air goes in on both sides. Clear.', arrest: 'No breath sounds.' }, 'exam.palp': 'Not tender.', 'exam.perc': 'The same on both sides.', 'exam.heart': { early: 'Regular.', arrest: 'Nothing.' }, 'exam.jvd': 'Nothing special.', 'exam.trachea': 'In the middle.', 'exam.back': 'Nothing special.', 'exam.abdomen': 'Soft, not tender.', 'exam.pelvis': 'Nothing special.',
      'exam.limbs': 'No injuries.', 'exam.pms': { early: 'Moves and feels all four limbs.', arrest: 'No movement.' }, 'exam.headneck': 'No wounds, not tender.', 'exam.pupils': { early: 'Equal, react to light.', arrest: 'Wide.' }, 'exam.stroke': { early: 'Smile even, both arms stay up, speech clear.', arrest: 'No response.' }, 'exam.swell': 'No rash, no swelling.', 'exam.id': 'Nothing useful.', ...c.find,
    };
    const awake = (E) => !['arrest', 'rosc'].includes(stage(E)) && !(c.out || []).includes(stage(E));
    const val = (x, E) => (typeof x === 'function' ? x(E.S.rnd, stage(E), E) : x);
    const h = { s, S1, o, ps, stage, vit, awake, first, many };

    function answer(id, who, E, opt) {
      const S = E.S, st = stage(E), v = vit(E), here = S.phase === 'scene', dead = st === 'arrest', up = awake(E), R = S.rnd;
      if (id.startsWith('ask.')) {
        if (who === 'police') return { who: 'partner', text: 'There are no police here.' };
        if (who === 'bystander' || (!up && here)) {
          if (!here) return { who: 'partner', text: `The ${by.toLowerCase()} is following by car.` };
          const x = val(c.family[id], E); return { who: 'bystander', text: x || "I don't know.", note: x || null };
        }
        if (!up) return { who: 'scene', text: `${S1} does not answer.` };
        const m = c.speech?.(E, id, h); if (m) return typeof m === 'string' ? { text: m } : m;
        const x = val(c.talk[id], E), t = x || g.EMT_DEFAULTS[id] || "I don't know.";
        return { text: t, note: ['ask.consent', 'ask.orient', 'ask.self', 'ask.weapon', 'ask.count', 'ask.preg'].includes(id) ? null : t };
      }
      const sp = c.treat?.[id]?.(E, opt || {}, h); if (sp) return sp;
      if (FIND[id]) { const t = pick(E, FIND[id]); return { text: t, note: true }; }
      const it = { who: 'scene' };
      switch (id) {
        case 'scene.look': return { text: pick(E, c.look), note: true };
        case 'scene.safe': return S.phase === 'pre' ? { who: 'radio', text: 'A private home. Nothing special reported.' } : { who: 'find', text: c.safe || 'No smell of gas or smoke, no animals, nothing in the way.', note: true };
        case 'scene.count': return S.phase === 'pre' ? { who: 'radio', text: 'One.' } : { who: 'bystander', text: c.others || `Only ${o}.` };
        case 'scene.ppe': return { who: 'partner', text: 'Gloves on.' };
        case 'scene.bag': return { who: 'partner', text: 'Bag, oxygen and AED. All here.' };
        case 'meas.bp': { const b = `${v.sys}/${v.dia}`; return { text: dead ? 'The cuff finds nothing.' : b, note: dead ? 'None' : b, act: { val: dead ? null : [v.sys, v.dia] } }; }
        case 'meas.rr': return { text: dead ? '0. Not breathing.' : `${v.rr} breaths a minute`, note: dead ? '0' : `${v.rr} / min`, act: { val: dead ? null : v.rr } };
        case 'meas.spo2': { if (dead) return { text: 'No reading.', note: 'No reading' }; const x = `${v.spo2}%${S.flags.o2 ? ' on oxygen' : ' on room air'}`; return { text: x, note: x, act: { val: v.spo2 } }; }
        case 'meas.glucose': { const n = c.glucose ? c.glucose(E, h) : R.glucose; return { text: `${n} mg/dL`, note: `${n} mg/dL`, act: { val: n } }; }
        case 'meas.temp': return { text: `${c.temp || '36.6'} °C`, note: `${c.temp || '36.6'} °C` };
        case 'exam.pulse': { const x = dead ? 'No pulse at the neck.' : `${v.hr} a minute, ${pick(E, c.pulse)}`; return { text: x, note: true, act: { val: dead ? null : v.hr } }; }
        case 'treat.oxygen': S.flags.o2 = opt.flow >= 10 && /reserv/.test(opt.dev) ? c.o2?.[1] ?? 3 : c.o2?.[0] ?? 1; return { who: 'find', text: `Oxygen on: ${opt.dev}, ${opt.flow} litres a minute.`, note: `${opt.dev}, ${opt.flow} l/min`, act: opt };
        case 'treat.aspirin': return up ? { who: 'patient', text: `(${S1} chews ${opt.dose} mg.) Bitter.`, note: `${opt.dose} mg`, act: { dose: +opt.dose } } : { who: 'partner', text: `${S1} can't swallow anything now.` };
        case 'treat.adrenaline': S.p += dead ? 0 : 200; return { who: 'scene', text: dead ? 'Adrenaline is in. Nothing changes.' : `Adrenaline is in. ${S1} trembles and ${ps} heart races. Nothing gets better.`, note: `${opt.dose} mg`, act: { dose: +opt.dose } };
        case 'treat.glucogel': return up ? { who: 'patient', text: 'Sweet. (Nothing changes.)', note: 'Given' } : { who: 'partner', text: `${S1} can't swallow. It will go into the lungs.` };
        case 'treat.saline': return { who: 'find', text: `The line took three minutes. ${opt.dose} ml of saline is running.`, note: `${opt.dose} ml running`, act: { dose: +opt.dose } };
        case 'treat.dress': case 'treat.press': case 'treat.pack': case 'treat.tq': return { who: 'partner', text: 'On what? There is no bleeding.' };
        case 'treat.sit': return up ? { who: 'scene', text: `You help ${o} into a comfortable half-sitting position.`, note: 'Half sitting' } : { who: 'scene', text: `${S1} is limp and slides down.` };
        case 'treat.flat': return { who: 'scene', text: `${S1} lies flat.`, note: 'Lying flat' };
        case 'treat.side': return dead ? { who: 'scene', text: `${S1} is not breathing. This does not help.` } : { who: 'scene', text: up ? `"I don't need that," ${s} says.` : `${S1} is on ${ps} side. The airway stays clear.`, note: up ? null : 'Recovery position' };
        case 'treat.warm': return { who: 'find', text: 'Blanket on.', note: 'Blanket' };
        case 'treat.calm': return up ? { who: 'scene', text: val(c.calm, E) || `${S1} nods and breathes out slowly.` } : { who: 'scene', text: `${S1} does not hear you. The ${by.toLowerCase()} does.` };
        case 'treat.food': return { who: 'partner', text: 'Better not. Nothing by mouth until a hospital has checked.' };
        case 'treat.cspine': case 'treat.splint': return { who: 'partner', text: 'There was no injury. What for?' };
        case 'treat.opener': return up ? { who: 'partner', text: `${S1}'s talking. It's open.` } : { who: 'find', text: 'Airway open.', note: 'Opened' };
        case 'treat.adjunct': return dead || (!up && st !== 'rosc') ? { who: 'find', text: 'Airway in.', note: 'In place' } : { who: 'scene', text: `${S1} gags and pushes your hand away.` };
        case 'treat.suction': return { who: 'find', text: 'Nothing to suction. The mouth is clear.' };
        case 'treat.bvm': return dead || !up ? { who: 'find', text: 'The chest rises with each breath you give.', note: 'Ventilating' } : { who: 'scene', text: `${S1} pushes the mask away. ${S1} is breathing without help.` };
        case 'treat.cpr': return dead ? { who: 'scene', text: `${S1} is on the floor, on ${ps} back. Compressions running, hard and fast.` } : { who: 'scene', text: `${S1} moves and pushes your hands away. ${S1} is alive.` };
        case 'treat.aed': if (!dead) return { who: 'partner', text: `${S1} has a pulse. We keep it close.` };
          if (c.shockable) { S.flags.arrestT = S.arrest; S.arrest = null; Object.assign(S.flags, { rosc: 1, hadArrest: 1, rate: 0 }); return { who: 'find', text: 'The AED analyses. "Shock advised." Everyone clear. Shock. Two minutes of compressions later there is a pulse.', note: 'One shock. Pulse back' }; }
          return { who: 'find', text: 'The AED analyses. "No shock advised. Continue CPR."', note: 'No shock advised' };
        case 'treat.choke': return { who: 'partner', text: `${S1}'s not choking.` };
        case 'do.als': if (S.flags.alsAt) return { who: 'radio', text: 'ALS is already on the way to you.' }; S.flags.alsAt = S.t + 15 * 60; return { who: 'radio', text: S.flags.solo ? 'Copy. ALS is on the way to you together with the ambulance.' : 'Copy. ALS is 15 minutes from you. If you leave first, they will meet you on the road.', note: S.flags.solo ? 'Called' : 'Called, 15 min away' };
        case 'do.alseta': return { who: 'radio', text: S.flags.alsAt ? `${Math.max(1, Math.round((S.flags.alsAt - S.t) / 60))} minutes out.` : 'You have not asked for ALS. The nearest one is 15 minutes away.' };
        case 'do.backup': return { who: 'radio', text: 'Nothing free nearby right now.' };
        case 'do.police': return { who: 'radio', text: 'For a private home? Is there a problem there?' };
        case 'do.dist': return S.phase === 'transit' ? { who: 'partner', text: `About ${Math.max(1, Math.round(S.left / 60))} minutes.` } : { who: 'radio', text: `Hillside Hospital, ${R.nearTravel} minutes, ${c.hosp.near}. City Hospital, ${R.travel} minutes, ${c.hosp.city}.`, note: `Hillside ${R.nearTravel} min (${c.hosp.near}). City ${R.travel} min (${c.hosp.city})` };
        case 'do.prealert': return { who: 'radio', text: (S.dest === 'near' ? 'Hillside' : 'City Hospital') + ' copies. We will be ready.', note: 'Hospital informed' };
        case 'do.walk': return here ? { who: 'scene', text: val(c.stand, E) || `${S1} stands, sways, and sits straight back down.` } : { who: 'partner', text: `${S1} is staying on the stretcher.` };
        case 'do.wait': return { who: 'scene', text: dead ? 'Nothing changes.' : 'A minute passes.' };
        case 'do.siren': return { who: 'partner', text: S.phase === 'transit' ? 'Going as fast as is safe.' : "We'll use them." };
        case 'do.think': return { who: 'partner', text: 'Okay. So what do you want to do about it?' };
        case 'do.refuse': return { who: 'partner', text: `I'm not leaving ${o}.` };
      }
    }

    const expected = Object.entries(ROWS).filter(([k]) => c.rows?.[k] !== 0).map(([k, [area, w, d, byT, name, why, extra]]) => ({ area, w, do: d, by: byT, name, why, ...extra, ...(c.rows?.[k] || {}) })).concat((c.more || []).map(([area, w, d, byT, name, why, extra]) => ({ area: { A, B, C, D, F, G }[area], w, do: d, by: byT, name, why, ...extra })));
    const mix = (lib) => (x) => (typeof x === 'string' ? lib[x] : x.use ? { ...lib[x.use], ...x } : x);
    const k = {
      ...c, P: { o, s: S1 }, say: pr, answer, stage, expected, alsTakes: true, solo: true,
      randomise: (n, one) => ({ travel: n(16, 20), nearTravel: n(6, 9), amb: n(11, 14), glucose: n(92, 128), ...c.randomise(n, one) }),
      hospitals: { city: { name: 'City Hospital', re: /city|cent(er|re)|unit|special/i, min: (r) => r.travel }, near: { name: 'Hillside Hospital', re: /near|clos|hill/i, min: (r) => r.nearTravel } },
      departText: (E, d) => (d === 'city' ? 'City Hospital. Lights on.' : 'Hillside. Lights on.'),
      move: { ask: c.move?.ask || 'How do we get to the ambulance?', options: [
        { id: 'move.walk', name: pr('Let him walk'), re: /walk|foot|\bself\b|himself|herself|support/i, sec: 100, who: 'scene', run: (E) => { E.S.p += c.move?.harm ?? 300; return c.move?.walk || `${S1} takes a few steps, turns grey and has to hold the wall.`; } },
        { id: 'move.chair', name: pr('Carried him'), re: /chair|carry|stretcher|lift|sheet|board/i, sec: 120, who: 'partner', run: () => 'Straps on. Moving.' }] },
      refuseAsk: 'Leave without a hospital? Are you sure?', leftText: c.leftText || 'You pack up and close the door behind you.',
      critical: c.critical.map(mix(CRIT)), harmful: c.harmful.map(mix(HARM)),
      weights: { [A]: 10, [B]: 20, [C]: 25, [D]: 15, [F]: 15, [G]: 10, Handover: 5, ...c.weights },
      sample: (id, E) => { const q = (x, w) => x && `${w || ''}"${x}"`, z = { ...E, S: { ...E.S, p: 0, arrest: null, flags: {}, acts: [] } }; if (id.startsWith('ask.')) return (!c.speech?.(z, id, h) && q(val(c.talk[id], z))) || q(val(c.family[id], z), by + ': ') || q(g.EMT_DEFAULTS[id]) || 'No answer.'; if (FIND[id]) return pick(z, FIND[id]); const v = vit(z); return { 'exam.pulse': `${v.hr} a minute, ${pick(z, c.pulse)}`, 'meas.bp': `${v.sys}/${v.dia}`, 'meas.spo2': `${v.spo2}% on room air`, 'meas.rr': `${v.rr} breaths a minute`, 'meas.temp': `${c.temp || 36.6} °C`, 'meas.glucose': `${c.glucose ? c.glucose(z, h) : E.S.rnd.glucose} mg/dL`, 'do.dist': `City Hospital ${E.S.rnd.travel} minutes, Hillside ${E.S.rnd.nearTravel}` }[id]; },
    };
    k.explain.idealSolo ||= k.explain.ideal.filter(([, x]) => !/carried|stroke unit,/i.test(x)); // no ambulance: nothing about moving the patient
    (g.EMT_CASES ||= []).push(k); return k;
  }
  g.EMT_HOME = home; g.EMT_H = { first, many };
})(typeof window !== 'undefined' ? window : globalThis);
