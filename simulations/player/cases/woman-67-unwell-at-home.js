// Case: woman, 67, unwell at home. Hidden diagnosis: heart attack that feels like a stomach problem.
// DRAFT: not clinically reviewed.
(function (g) {
  const line = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const V = { hr: [[0, 58], [1200, 54], [2400, 48]], sys: [[0, 112], [1200, 104], [2400, 90]], dia: [[0, 68], [1200, 62], [2400, 54]], rr: [[0, 20], [1200, 22], [2400, 26]], spo2: [[0, 96], [1200, 95], [2400, 92]] };
  const vit = (E) => { const p = E.S.p; return { hr: Math.round(line(V.hr, p)), sys: 2 * Math.round(line(V.sys, p) / 2), dia: 2 * Math.round(line(V.dia, p) / 2), rr: 2 * Math.round(line(V.rr, p) / 2), spo2: Math.min(99, Math.round(line(V.spo2, p) + (E.S.flags.o2 || 0))) }; };
  const stage = (E) => (E.S.arrest ? 'arrest' : E.S.flags.rosc ? 'rosc' : E.S.p < 1200 ? 'early' : 'worse');

  const talk = {
    'ask.consent': () => "Yes, yes, come in. I'm sorry they called you, dear. It's only my stomach.",
    'ask.name': (R) => `${R.name}. I'm sixty-seven.`,
    'ask.orient': () => "I'm at home, it's Tuesday. I'm not confused, dear, I'm just not well.",
    'ask.chief': () => "My stomach. Up here. And I have no strength at all.",
    'ask.events': (R) => `I was folding laundry after breakfast and it just came over me. I had to sit down. ${R.husband} says it's the fish from last night.`,
    'ask.onset': (R) => `After breakfast. Around ${R.hours === 2 ? 'two hours' : 'an hour and a half'} ago. It came all at once.`,
    'ask.stress': () => "Folding laundry. That's not exactly sport, is it?",
    'ask.provoke': () => "Nothing helps. Not sitting, not lying down. Pressing on it doesn't change anything. Going to the bathroom, walking, that made it worse.",
    'ask.quality': () => "It isn't sharp... It's heavy. Like a stone sitting there.",
    'ask.region': () => 'Here. (She lays her whole hand between her breasts and her belly button.)',
    'ask.radiate': () => "Not really... well, my jaw aches. I thought it was my teeth.",
    'ask.severity': () => "Oh... five? I had three children, dear. This is just unpleasant.",
    'ask.time': () => "It's there all the time. It hasn't let go since it started.",
    'ask.symptoms': () => "I'm sweating like it's August. And nauseous. And so, so tired.",
    'ask.chestpain': () => "No, no pain in the chest. Just... a weight, at the bottom of it.",
    'ask.breath': () => 'A little. I thought it was from getting up.',
    'ask.dizzy': () => 'When I stand up, yes.',
    'ask.nausea': () => 'Yes. I threw up once. It did not help.',
    'ask.cough': () => 'No.', 'ask.fever': () => 'No, no fever.',
    'ask.before': () => "Last week, on the stairs with the shopping. It passed when I stopped. I didn't make a fuss.",
    'ask.tried': () => "An antacid. It did nothing.",
    'ask.sickhome': (R) => `We both ate the fish. ${R.husband} is fine.`,
    'ask.stool': () => 'Normal. This morning. Nothing black.',
    'ask.urine': () => 'Normal.', 'ask.headache': () => 'No.', 'ask.stroke': () => 'No.',
    'ask.numb': () => 'No, I feel everything.', 'ask.neck': () => 'My back, a little. Between the shoulders.',
    'ask.loc': () => 'No. I sat down in time.', 'ask.head': () => 'No, I did not fall.', 'ask.other': () => 'No.',
    'ask.allergy': (R) => R.allergy,
    'ask.meds': () => 'Something for sugar, one for blood pressure, one for the heartbeat, and one for cholesterol. The bag is on the table.',
    'ask.medtoday': () => 'This morning, all of them, with breakfast.',
    'ask.thinners': () => "No, nothing like that. No aspirin either, the doctor never gave me.",
    'ask.bleedhist': () => 'No ulcer, no bleeding. Never.',
    'ask.drugs': () => 'Me? A glass of wine on Friday.',
    'ask.pmh': () => 'Diabetes, blood pressure, cholesterol. The usual collection.',
    'ask.surgery': () => 'Gallbladder. Twenty years ago.',
    'ask.family': () => 'My brother had a heart attack at fifty-eight.',
    'ask.smoke': () => 'I stopped ten years ago.',
    'ask.meal': () => 'Toast and coffee at eight.',
    'ask.preg': () => '(She laughs for the first time.) That would be news.',
    'ask.normal': () => 'Yesterday I was perfectly fine.', 'ask.self': () => 'No! What a question.',
    'ask.weapon': () => 'What? Nobody touched me.', 'ask.count': () => 'What? Nobody touched me.',
  };
  const hus = {
    'ask.events': "She was folding laundry and suddenly went white and sat down. I told her it's the fish.", 'ask.onset': (R) => (R.hours === 2 ? 'Two hours ago. She would not let me call.' : 'An hour and a half ago. She would not let me call.'),
    'ask.meds': 'Here, the bag: metformin, amlodipine, bisoprolol, atorvastatin.', 'ask.medtoday': 'All of them at breakfast. I put them out for her.', 'ask.thinners': 'No, none of those.', 'ask.bleedhist': 'No, never.',
    'ask.pmh': 'Diabetes, blood pressure, cholesterol.', 'ask.before': 'Last week she stopped twice on the stairs, holding her chest. She told me not to tell anyone.', 'ask.normal': 'She is never like this. She never sits down.',
    'ask.sickhome': 'I ate the same fish. I feel great.', 'ask.loc': 'No, she was awake.', 'ask.head': "No, she didn't fall.", 'ask.meal': 'Toast and coffee at eight.', 'ask.tried': 'Antacid. Nothing.', 'ask.family': 'Her brother. Heart.', 'ask.surgery': 'Gallbladder, long ago.',
    'ask.nausea': 'She threw up once.', 'ask.symptoms': "She's sweating. Look at her blouse.", 'ask.name': (R) => `${R.name}. Sixty-seven.`, 'ask.chief': "She says it's her stomach.", 'ask.allergy': (R) => (/penicillin/i.test(R.allergy) ? 'Penicillin.' : 'Not that I know.'), 'ask.breath': 'She was breathing hard when she came back from the bathroom.',
  };
  const NONOTE = new Set(['ask.consent', 'ask.orient', 'ask.preg', 'ask.self', 'ask.weapon', 'ask.count', 'ask.tetanus']);
  const pick = (E, o) => { const s = stage(E); return s === 'arrest' ? o.a || o.e : s === 'rosc' ? o.r || o.e : s === 'worse' ? o.w || o.e : o.e; };
  const find = {
    'scene.look': { e: 'She is on the sofa, leaning back, one hand on her upper belly. Grey-pale, damp forehead. A bucket next to her. The room is tidy and warm.', w: 'Paler than before. She keeps her eyes closed between sentences.', a: 'Limp and grey.', r: 'Eyes half open, confused.' },
    'exam.avpu': { e: 'Alert. She looks at you and answers.', w: 'Alert, but tired. She answers slowly.', a: 'No response to voice or pain.', r: 'Responds to voice, confused.' },
    'exam.airway': { e: 'She is talking. Mouth is clear.', a: 'Clear, but she is not keeping it open herself.' },
    'exam.breathing': { e: 'A little fast, quiet, full sentences.', w: 'Faster. She pauses between sentences.', a: 'Not breathing. One gasp, then nothing.', r: 'Breathing on her own, slowly.' },
    'exam.bleed': { e: 'No bleeding.' },
    'exam.skin': { e: 'Pale, cool, wet with sweat.', a: 'Grey-blue, cold.' },
    'exam.caprefill': { e: 'About 2 seconds.', w: 'About 3 seconds.', a: 'No refill.' },
    'exam.chest': { e: 'No injury, no scars on the chest, no rash.' },
    'exam.rise': { e: 'Both sides move the same.', a: 'No movement.' },
    'exam.air': { e: 'Air goes in on both sides. Clear, no crackles, no wheeze.', w: 'Equal on both sides. Clear.', a: 'No breath sounds.' },
    'exam.palp': { e: 'Pressing on the chest does not hurt and does not bring the feeling on.' },
    'exam.perc': { e: 'The same on both sides.' }, 'exam.heart': { e: 'Regular and slow.', a: 'Nothing.' },
    'exam.jvd': { e: 'You can see the neck veins a little, sitting up.', w: 'The neck veins are full.' },
    'exam.trachea': { e: 'In the middle.' }, 'exam.back': { e: 'Nothing to see.' },
    'exam.abdomen': { e: 'Soft everywhere. Pressing does not hurt and does not change the heaviness. No pulsing lump.' },
    'exam.pelvis': { e: 'Nothing special.' }, 'exam.limbs': { e: 'No injuries.' }, 'exam.pms': { e: 'Moves and feels all four limbs.', a: 'No movement.' }, 'exam.headneck': { e: 'Nothing special.' },
    'exam.pupils': { e: 'Equal, react to light.', a: 'Wide.' }, 'exam.stroke': { e: 'Smile even, both arms stay up, speech clear.', a: 'No response.' }, 'exam.swell': { e: 'No rash. Ankles not swollen.' },
    'exam.id': { e: 'On the table: a pharmacy bag. Metformin, amlodipine, bisoprolol, atorvastatin.' },
  };

  const answer = (id, who, E, opt) => {
    const S = E.S, R = S.rnd, st = stage(E), v = vit(E), here = S.phase === 'scene', dead = st === 'arrest';
    if (id.startsWith('ask.')) {
      if (who === 'police') return { who: 'partner', text: 'There are no police here.' };
      if (who === 'bystander' || (dead && here)) {
        if (!here) return { who: 'partner', text: `${R.husband} is following in a taxi.` };
        const m = hus[id], x = typeof m === 'function' ? m(R) : m;
        return { who: 'bystander', text: x || "I don't know. Ask her.", note: x ? x : null };
      }
      if (dead) return { who: 'scene', text: 'She does not answer.' };
      if (st === 'rosc') return { text: '...what... where...' };
      const t = (talk[id] || (() => g.EMT_DEFAULTS[id] || "I don't know, dear."))(R);
      return { text: t, note: NONOTE.has(id) ? null : t };
    }
    if (find[id]) return { text: pick(E, find[id]), note: true };
    switch (id) {
      case 'scene.safe': return S.phase === 'pre' ? { who: 'radio', text: 'Private flat, third floor. Nothing special reported.' } : { who: 'find', text: 'No smell of gas or smoke, no animals, nothing in the way. The lift has a paper sign: out of order.', note: 'Safe. Lift out of order' };
      case 'scene.count': return S.phase === 'pre' ? { who: 'radio', text: 'One.' } : { who: 'bystander', text: 'Only her. I feel fine.' };
      case 'scene.ppe': return { who: 'partner', text: 'Gloves on.' };
      case 'scene.bag': return { who: 'partner', text: 'Bag, oxygen and AED. All here.' };
      case 'meas.bp': return { text: dead ? 'The cuff finds nothing.' : st === 'rosc' ? '96/58' : `${v.sys}/${v.dia}`, note: dead ? 'None' : st === 'rosc' ? '96/58' : `${v.sys}/${v.dia}`, act: { val: dead ? null : [v.sys, v.dia] } };
      case 'meas.rr': return { text: dead ? '0. She is not breathing.' : `${v.rr} breaths a minute`, note: dead ? '0' : `${v.rr} / min` };
      case 'meas.spo2': return dead ? { text: 'No reading.', note: 'No reading' } : { text: `${v.spo2}%${S.flags.o2 ? ' on oxygen' : ' on room air'}`, note: `${v.spo2}%${S.flags.o2 ? ' on oxygen' : ''}` };
      case 'meas.glucose': return { text: `${R.glucose} mg/dL`, note: `${R.glucose} mg/dL` };
      case 'meas.temp': return { text: '36.5 °C', note: '36.5 °C' };
      case 'exam.pulse': { const x = dead ? 'No pulse at the neck.' : st === 'rosc' ? '88 a minute, weak at the neck' : `${v.hr} a minute, regular, ${st === 'early' ? 'a little weak' : 'weak'}`; return { text: x, note: true, act: { val: v.hr } }; }
      case 'treat.oxygen': S.flags.o2 = opt.flow >= 10 ? 3 : 2; return { who: 'find', text: `Oxygen on: ${opt.dev}, ${opt.flow} litres a minute.`, note: `${opt.dev}, ${opt.flow} l/min`, act: opt };
      case 'treat.aspirin': if (dead || st === 'rosc') return { who: 'partner', text: "She can't swallow anything now." }; S.flags.asa = 1; return { who: 'patient', text: `(She chews ${opt.dose} mg.) Bitter.`, note: `${opt.dose} mg, chewed`, act: { dose: +opt.dose } };
      case 'treat.adrenaline': if (dead) return { who: 'find', text: 'Adrenaline is in. Nothing changes.' }; S.p += 700; return { who: 'patient', text: 'Oh... my heart. It is pounding. The weight is worse, much worse.', note: `${opt.dose} mg` };
      case 'treat.glucogel': return dead ? { who: 'partner', text: "She can't swallow." } : { who: 'patient', text: 'Sweet. Should I be eating sugar, dear? I have diabetes.', note: 'Given' };
      case 'treat.saline': return { who: 'find', text: `The line took three minutes. ${opt.dose} ml of saline is running.`, note: `${opt.dose} ml running` };
      case 'treat.dress': case 'treat.press': case 'treat.pack': case 'treat.tq': return { who: 'partner', text: "On what? She isn't bleeding." };
      case 'treat.sit': return dead ? { who: 'scene', text: 'She is limp.' } : { who: 'patient', text: 'Yes, half sitting is good. Thank you.', note: 'Half sitting, resting' };
      case 'treat.flat': return dead ? { who: 'find', text: 'She is flat on the floor, on her back.' } : { who: 'patient', text: 'Like this I feel more sick. Can I sit up a little?' };
      case 'treat.side': return dead ? { who: 'scene', text: 'She is not breathing. This does not help her.' } : { who: 'patient', text: "I'd rather sit, dear." };
      case 'treat.warm': return { who: 'find', text: 'Blanket over her legs.', note: 'Blanket' };
      case 'treat.calm': return dead ? { who: 'scene', text: 'She does not hear you.' } : { who: 'patient', text: "You're very kind. I'm a little scared, to be honest." };
      case 'treat.food': return { who: 'partner', text: 'Better not. Nothing to eat or drink until the hospital has seen her.' };
      case 'treat.cspine': case 'treat.splint': return { who: 'partner', text: "She didn't fall. What for?" };
      case 'treat.opener': return dead ? { who: 'find', text: 'Airway open.' } : { who: 'partner', text: "She's talking. It's open." };
      case 'treat.adjunct': return dead ? { who: 'find', text: 'Airway in.' } : { who: 'scene', text: 'She gags and pushes your hand away.' };
      case 'treat.suction': return { who: 'find', text: 'Nothing to suction. The mouth is clear.' };
      case 'treat.bvm': return dead ? { who: 'find', text: 'The chest rises with each breath you give.' } : { who: 'patient', text: 'What are you doing? I can breathe!' };
      case 'treat.cpr': return dead ? { who: 'scene', text: 'She is on the floor. Compressions running, hard and fast.' } : { who: 'patient', text: 'Ow! What are you doing?!' };
      case 'treat.aed': if (!dead) return { who: 'partner', text: "She's awake. I'll keep it next to us." }; S.arrest = null; S.flags.rosc = 1; S.flags.hadArrest = 1; S.flags.rate = 0; return { who: 'find', text: 'The AED analyses. "Shock advised." Everyone clear. Shock. Two minutes of compressions later she coughs and moves a hand. There is a pulse.', note: 'One shock. Pulse back' };
      case 'treat.choke': return { who: 'partner', text: "She's not choking. She's talking." };
      case 'do.als': if (S.flags.alsAt) return { who: 'radio', text: 'ALS is already on the way to you.' }; S.flags.alsAt = S.t + 15 * 60; return { who: 'radio', text: S.phase === 'pre' ? 'Copy. ALS is 15 minutes away.' : S.flags.solo ? 'Copy. ALS is on the way to you together with the ambulance.' : 'Copy. ALS is 15 minutes from you. If you leave first, they will meet you on the road.', note: S.flags.solo ? 'Called' : 'Called, 15 min away' };
      case 'do.alseta': return { who: 'radio', text: S.flags.alsAt ? `${Math.max(1, Math.round((S.flags.alsAt - S.t) / 60))} minutes out.` : 'You have not asked for ALS. The nearest one is 15 minutes away.' };
      case 'do.backup': return { who: 'radio', text: 'Nothing free nearby right now.' };
      case 'do.police': return { who: 'radio', text: 'For a private flat? Is there a problem there?' };
      case 'do.dist': return S.phase === 'transit' ? { who: 'partner', text: `About ${Math.max(1, Math.round(S.left / 60))} minutes.` } : { who: 'radio', text: `Hillside Hospital, ${R.nearTravel} minutes, emergency room but no heart catheter lab. City Hospital, ${R.travel} minutes, catheter lab open day and night.`, note: `Hillside ${R.nearTravel} min (no catheter lab). City ${R.travel} min (catheter lab)` };
      case 'do.prealert': return { who: 'radio', text: S.dest === 'near' ? 'Hillside here. If this is a heart attack, we will have to send her on to City.' : 'City Hospital copies. We will be ready for her.', note: 'Hospital informed' };
      case 'do.walk': return here ? { who: 'patient', text: 'I can try... (She stands, turns white and sits straight back down.)' } : { who: 'partner', text: 'She is staying on the stretcher.' };
      case 'do.wait': return { who: 'scene', text: dead ? 'Nothing changes.' : 'A minute passes.' };
      case 'do.siren': return { who: 'partner', text: S.phase === 'transit' ? 'Going as fast as is safe.' : "We'll use them." };
      case 'do.think': return { who: 'partner', text: 'Okay. So what do you want to do about it?' };
      case 'do.refuse': return { who: 'partner', text: "I'm not leaving her." };
    }
  };

  const act = (E, id) => E.S.acts.find((a) => a.id === id);
  const bps = (E) => E.S.acts.filter((a) => a.id === 'meas.bp' && a.phase !== 'pre');
  const X = (area, w, do_, by, name, why, extra) => ({ area, w, do: do_, by, name, why, ...extra });
  const A = 'Safety and scene', B = 'Primary survey', C = 'History', D = 'Examination and measurements', F = 'Treatment', G = 'Decision and timing';

  (g.EMT_CASES ||= []).push(g.EMT_CASE = {
    pic: { by: 'm', wall: '#2f7a80', top: '#8a4f7d', bucket: 1, sweat: 1 },
    id: 'woman-67-unwell-at-home', dx: { name: 'heart attack', right: 'mi', also: ['diabetes', 'shock'], near: { angina: 'The heart, yes. But this does not pass by itself. The call goes on.' } }, title: 'Woman, 67, not feeling well', short: 'At home, in the morning',
    P: { o: 'her', s: 'She' }, bystander: 'Husband',
    // Labels in the shared list are written for "he".
    say: (x) => x.replace(/\bhis\b/g, 'her').replace(/\bhim\b/g, 'her').replace(/\bhe\b/g, 'she').replace(/\bHe\b/g, 'She'),
    dispatch: 'Unit 12, woman, 67, Garden Street 8, third floor. Stomach ache and weakness since this morning. Her husband called. He thinks it was something she ate.',
    randomise: (n, one) => ({ name: one(['Ruth', 'Miriam', 'Sara', 'Hannah']), husband: one(['Avi', 'Moshe', 'Yossi']), hours: one([1.5, 2]), travel: n(16, 20), nearTravel: n(6, 8), amb: n(11, 14), glucose: n(158, 190), allergy: one(['Penicillin. My whole body itched.', 'No, nothing.']) }),
    hospitals: { city: { name: 'City Hospital', re: /city|cath|heart|cardiac/i, min: (r) => r.travel }, near: { name: 'Hillside Hospital', re: /near|clos|hill/i, min: (r) => r.nearTravel } },
    move: { ask: 'Third floor, and the lift is dead. How do we get her down?', options: [
      { id: 'move.walk', name: 'Let her walk down the stairs', re: /walk|foot|herself|stairs together|support|hold her|she can go/i, sec: 150, who: 'scene', run: (E) => { E.S.p += 700; return 'She holds the rail and goes down slowly. On the second floor she stops, grey and dripping with sweat. "The stone... it is much heavier now."'; } },
      { id: 'move.chair', name: 'Carried her down in the chair', re: /chair|carry|stretcher|lift her|sheet|board/i, sec: 150, who: 'partner', run: () => 'Straps on. Step by step. She did not lift a finger.' }] },
    alsTakes: true, solo: true,
    refuseAsk: 'Leave her at home with a stomach ache? Are you sure?', leftText: 'You pack up. "See? The fish," says her husband, and closes the door behind you.',
    arrival: (E) => `The door is open. A tidy living room, the radio is on. She is on the sofa, leaning back, one hand on her upper belly. Her face is pale and shiny. A bucket stands next to her. ${E.S.rnd.husband}, her husband, is holding a glass of water.`,
    firstWords: () => "Oh, you didn't have to come for this. It's just my stomach.",
    departText: (E, d) => (d === 'city' ? 'City Hospital. Lights on.' : 'Hillside. Lights on.'),
    events: [{ p: 700, run: () => 'She wipes her forehead with a towel. It is soaked.' }, { p: 1250, run: () => 'She is quieter. She closes her eyes between sentences.' }, { p: 2000, run: () => '"I feel strange," she whispers.' }],
    arrestAt: 2400, arrestText: 'Her eyes roll up. She stiffens for a second, then goes completely limp.',
    answer, stage,
    hint: (E) => {
      const d = E.did, S = E.S;
      if (S.arrest) return "She's not moving. What do we check, and what do we do?";
      if (S.phase === 'pre') return 'What do we carry up, just in case?';
      if (S.phase === 'transit') return !d('do.prealert') ? 'Does anyone know we are coming?' : 'Is she the same as ten minutes ago?';
      if (!d('exam.skin') && !d('exam.pulse')) return 'Forget the fish for a moment. Does she look well to you?';
      if (!d('ask.quality') && !d('ask.radiate')) return 'What do we really know about this feeling of hers?';
      if (!d('ask.pmh') && !d('ask.meds')) return 'Who is she, medically? What does she have at home?';
      if (!d('meas.bp') || !d('meas.glucose')) return 'We have a whole bag of instruments. What do you want to know?';
      if (!d('treat.aspirin')) return 'Is there anything in our bag that fits this story? And what must we ask first?';
      return 'Who else should be involved, and where should she be?';
    },
    weights: { [A]: 10, [B]: 20, [C]: 25, [D]: 15, [F]: 15, [G]: 10, Handover: 5 },
    expected: [
      X(A, 5, 'scene.safe', 240, 'Checked the scene', 'Even at home: gas, animals, and the way out. Here you would also have found the broken lift.'),
      X(A, 3, 'scene.ppe', 60, 'Gloves', 'She has been vomiting.'),
      X(A, 2, ['scene.bag'], 0, 'Took the equipment up', 'Third floor. Going back for the AED takes minutes.'),
      X(B, 4, ['exam.avpu', 'ask.orient'], 150, 'Response', 'Alert. Your starting point if she changes.'),
      X(B, 3, 'exam.airway', 180, 'Airway', 'She talks, so it is open. Decide it on purpose.'),
      X(B, 5, ['exam.breathing', 'meas.rr'], 210, 'Breathing', 'Slightly fast.'),
      X(B, 6, 'exam.pulse', 270, 'Pulse', 'Slow for someone this sick. Her heartbeat pill hides a fast pulse, and this kind of heart attack can slow it too.'),
      X(B, 6, 'exam.skin', 300, 'Skin', 'Pale, cool and wet. An upset stomach alone rarely does this. The strongest warning in the room.'),
      X(C, 3, ['ask.chief', 'ask.events'], 0, 'What is wrong, what happened', 'Sudden, while folding laundry.'),
      X(C, 3, 'ask.onset', 0, 'Onset', 'Sudden, up to two hours ago. In a heart attack every minute costs heart muscle.'),
      X(C, 3, 'ask.provoke', 0, 'Provocation', 'Worse with effort. Position and pressing change nothing, so probably not the stomach.'),
      X(C, 3, 'ask.quality', 0, 'Quality', '"Heavy, like a stone". The word pain never came up.'),
      X(C, 1, 'ask.region', 0, 'Region', 'A whole hand, not one finger.'),
      X(C, 4, 'ask.radiate', 0, 'Radiation', 'The jaw. She only mentions it if you ask.'),
      X(C, 1, 'ask.severity', 0, 'Severity', 'Only 5. A low number does not mean it is mild.'),
      X(C, 1, 'ask.time', 0, 'Time', 'Constant since it began.'),
      X(C, 2, ['ask.symptoms', 'ask.nausea', 'ask.breath', 'ask.dizzy', 'ask.chestpain'], 0, 'Signs and symptoms', 'Sweating, nausea, great tiredness.'),
      X(C, 4, 'ask.allergy', 0, 'Allergies', 'You must know this before any medicine.'),
      X(C, 3, ['ask.meds', 'exam.id'], 0, 'Medications', 'Her pills tell the story: diabetes, blood pressure, heartbeat, cholesterol.'),
      X(C, 3, 'ask.pmh', 0, 'Past history', 'Diabetes can blunt chest pain.'),
      X(C, 1, 'ask.meal', 0, 'Last meal', 'Toast and coffee at eight.'),
      X(C, 3, 'ask.before', 0, 'Had this before', 'Last week on the stairs, gone with rest. That was a warning from the heart.'),
      X(C, 4, ['ask.bleedhist', 'ask.thinners'], 0, 'Ulcer, bleeding or blood thinners', 'You must know this before aspirin.'),
      X(D, 4, 'meas.bp', 420, 'Blood pressure', 'Low for someone with high blood pressure.'),
      X(D, 3, 'meas.bp', 0, 'Blood pressure again', 'It is slowly going down. You see that only with a second reading.', { test: (E) => { const b = bps(E); return b.length > 1 && b[b.length - 1].t - b[0].t >= 240 && b[b.length - 1]; } }),
      X(D, 4, 'meas.glucose', 0, 'Blood glucose', 'Weak, sweaty, diabetic: always check. Not low, so this is something else.'),
      X(D, 3, 'meas.spo2', 0, 'Oxygen saturation', 'About 95 or 96%.'),
      X(D, 3, 'exam.abdomen', 0, 'Abdomen', 'She says stomach, so look there. Soft, and pressing changes nothing.'),
      X(D, 2, 'exam.air', 0, 'Listened to the lungs', 'Clear. No fluid in the lungs yet.'),
      X(F, 9, 'treat.aspirin', 720, 'Aspirin 300 mg, chewed', 'Suspected heart attack, no allergy, no bleeding. This is the medicine you carry that can save heart muscle.', { ok: (a) => a.dose === 300 }),
      X(F, 3, ['treat.sit', 'move.chair'], 0, 'Kept her resting', 'Every effort makes the heart ask for blood it cannot get.'),
      X(F, 3, ['treat.calm', 'ask.consent'], 0, 'Spoke to her, reassured her', 'Fear makes the heart work harder too.'),
      X(G, 4, 'do.als', 420, 'Called ALS', 'They can record an ECG and treat a dangerous heartbeat.'),
      X(G, 3, 'move.chair', 0, 'Got to the right care', 'A hospital with a catheter lab, or a crew taking over.', { test: (E) => (E.S.dest === 'city' && act(E, 'leave')) || act(E, 'alsHere') }),
      X(G, 3, 'move.chair', 0, 'Moving in good time, or handed over', 'Out of the house, or with ALS or the ambulance crew, within 20 minutes.', { test: (E) => act(E, 'leave') || act(E, 'alsHere'), by: 1200 }),
    ],
    harmful: [
      { do: 'move.walk', name: 'Let her walk down the stairs', cost: 10, why: 'Three floors on foot with a struggling heart. It got clearly worse on the way. Carry her in the chair.' },
      { do: 'treat.saline', name: 'IV line and saline', why: 'Her pressure is not that low, and a heart problem is not the kind of low pressure that gets saline. It cost three minutes.' },
      { do: 'treat.glucogel', name: 'Glucogel', why: 'Only for low blood sugar. Hers is on the high side.' },
      { do: 'treat.cpr', name: 'Compressions on an awake patient', why: 'CPR is for someone with no response and no normal breathing.', ok: (a, E) => !E.S.flags.hadArrest && !E.S.arrest },
      { do: 'treat.aspirin', name: 'Wrong aspirin dose', why: 'The dose is 300 mg.', ok: (a) => a.dose && a.dose !== 300 },
      { do: 'do.go', name: 'Chose the hospital without a catheter lab', why: 'It is closer, but it cannot open the blocked artery. She would have to be moved again.', ok: (a) => a.dest === 'near' },
    ],
    critical: [
      { name: 'Aspirin without asking about allergy or bleeding', act: 'treat.aspirin', why: 'It was the right medicine, but you did not know that yet. Ask about allergy, ulcers, bleeding and blood thinners first.', test: (E) => { const a = act(E, 'treat.aspirin'); return a && !E.S.acts.some((x) => ['ask.allergy', 'ask.bleedhist', 'ask.thinners'].includes(x.id) && x.t <= a.t); } },
      { name: 'Adrenaline without anaphylaxis', act: 'treat.adrenaline', why: 'It makes a starving heart beat harder. It is for a severe allergic reaction only.', test: (E) => E.did('treat.adrenaline') },
      { name: 'Left her at home', why: 'A pale, sweating 67-year-old with diabetes is not a stomach ache until a hospital says so.', test: (E) => act(E, 'leftHome') },
      { name: 'No CPR or no AED in cardiac arrest', why: 'No response, no breathing: compressions at once, and the AED as fast as possible.', test: (E) => E.S.arrest || (E.S.flags.hadArrest && !E.did('treat.cpr')) },
      { name: 'Too long without a decision', why: 'After 30 minutes she was neither on the way nor with ALS.', test: (E) => !act(E, 'leftHome') && !act(E, 'alsHere') && !(act(E, 'leave') && act(E, 'leave').t <= 1800) },
    ],
    handover: {
      items: [
        { label: 'Age and sex', re: /67|sixty|woman|female|\bf\b/i }, { label: 'The feeling: heavy, upper belly or chest', re: /heav|pressure|weight|stone|epigast|upper (belly|abdom)|chest|stomach/i }, { label: 'Jaw', re: /jaw|radiat/i },
        { label: 'When it began', re: /hour|\bhr|since|ago|minutes/i }, { label: 'Pale, sweaty, nausea', re: /sweat|pale|diaphor|nause|vomit/i }, { label: 'Past history', re: /diabet|hypertens|blood pressure pill|cholest|high blood|history/i },
        { label: 'Medicines or allergies', re: /allerg|penicil|metformin|bisoprolol|medicat|medicine|pills/i }, { label: 'Vital signs', re: /\d{2,3}\s*\/\s*\d{2,3}|\bbp\b|pulse|\bhr\b|sat|glucose|sugar/i }, { label: 'Aspirin: dose and time', re: /aspirin/i }, { label: 'What worries you', re: /heart|cardiac|acs|\bmi\b|infarct|stemi|coronary/i },
      ],
      model: (E) => { const b = bps(E).filter((x) => x.val), f = b[0], l = b[b.length - 1], R = E.S.rnd, a = E.S.acts.find((x) => x.id === 'treat.aspirin'); const bp = f ? (f === l ? `BP ${f.val.join('/')}` : `BP from ${f.val.join('/')} to ${l.val.join('/')}`) : 'BP about 110/68';
        return `67-year-old woman. ${R.hours === 2 ? 'Two hours' : 'An hour and a half'} before we came, suddenly, at rest: heaviness in the upper belly and lower chest, into the jaw. Sweating, nausea, vomited once, very weak. The same last week on the stairs. Diabetes, high blood pressure, cholesterol; takes metformin, amlodipine, bisoprolol, atorvastatin. ${/enic/.test(R.allergy) ? 'Allergic to penicillin' : 'No allergies'}, no ulcer, no blood thinners. Alert, pale and wet, pulse in the fifties, ${bp}, glucose ${R.glucose}. Belly soft, lungs clear. ${a ? `Aspirin ${a.dose || ''} mg about ${Math.max(1, Math.round((E.S.t - a.t) / 60))} minutes ago. ` : ''}I am worried about a heart attack.`; },
    },
    outcome: (E) => {
      const S = E.S, f = S.flags;
      if (act(E, 'leftHome')) return { alive: false, title: 'She did not survive', text: 'She lay down to rest. Forty minutes after you left, her heart stopped. Her husband called again.' };
      if (S.arrest) return { alive: false, title: 'She did not survive', text: 'Her heart went into a rhythm that a shock could have stopped. She did not get one in time.' };
      if (f.hadArrest) return { alive: true, title: 'She survived a cardiac arrest', text: 'Your shock restarted her heart. The blocked artery was opened. She woke up two days later and asked who was watering the plants.' };
      if (S.dest === 'near' && !f.als) return { alive: true, title: 'She survived, with damage', text: 'Hillside recognised the heart attack and sent her on to City. The artery was opened an hour later than it could have been, and part of her heart no longer works.' };
      if (act(E, 'move.walk') || act(E, 'treat.adrenaline')) return { alive: true, title: 'She survived, with damage', text: 'The artery was opened, but the extra strain cost her heart muscle. Stairs will stay difficult.' };
      return { alive: true, title: 'She survived', text: `${f.als ? 'ALS recorded an ECG, saw a heart attack and took her straight to the catheter lab.' : 'City recorded an ECG at the door and took her straight to the catheter lab.'} The blocked artery was open within the hour. She went home after four days.` };
    },
    explain: {
      name: 'Heart attack that felt like a stomach problem',
      what: ['One of the arteries that feed the heart was blocked. The part of the heart it feeds, at the bottom, was dying slowly. The bottom of the heart lies close to the stomach, and the brain cannot always tell the two apart.', 'That is why she spoke of her stomach. Heart attacks without typical chest pain are more common in women, in older people and in people with diabetes. She is all three.', 'Her pulse was not fast, although she was very sick. Her heartbeat pill holds it down, and this type of heart attack can also slow it.'],
      toward: ['Pale, cool and wet with sweat', 'Sudden, and constant since then', 'Heavy, not sharp, and the jaw aches', 'Worse with effort, no change when pressed', 'The same last week on the stairs, gone with rest', 'Diabetes, blood pressure, cholesterol, a brother with a heart attack'],
      away: ['No "chest pain" in her own words', 'Slow pulse', 'Pain only 5 out of 10'],
      noise: ['The fish. He ate it too and feels fine', 'Vomiting and the bucket', '"It\'s just my stomach"'],
      ideal: [[0, 'Gloves on, equipment taken up. Look around: safe, lift broken'], [30, 'Introduce yourself. Alert, airway open, breathing slightly fast'], [70, 'Pulse slow and a little weak, skin pale and wet: she is sick'], [100, 'Partner: blood pressure, saturation, glucose'], [120, 'What does it feel like, where, does it go anywhere, when, what changes it, had it before'], [200, 'ALS called'], [230, 'Allergies, medicines, blood thinners, ulcer or bleeding, illnesses, last meal'], [300, 'Aspirin 300 mg, chewed'], [330, 'Feel the belly, listen to the lungs. Oxygen is not a must while saturation is normal: follow your protocol'], [420, 'Down in the carry chair, not on foot. City Hospital, hospital told'], [780, 'Blood pressure, pulse and alertness again. AED within reach'], [1000, 'Handover to ALS on the road, or to the hospital']],
      idealSolo: [[0, 'Gloves on, bag, oxygen and AED with you. Look around: safe, lift broken'], [30, 'Introduce yourself. Alert, airway open, breathing slightly fast'], [70, 'Pulse slow and a little weak, skin pale and wet: she is sick'], [100, 'ALS called. The ambulance alone is not enough here'], [120, 'What does it feel like, where, does it go anywhere, when, what changes it, had it before'], [190, 'Allergies, medicines, blood thinners, ulcer or bleeding, illnesses, last meal'], [250, 'Aspirin 300 mg, chewed'], [280, 'Blood pressure, saturation, glucose, then belly and lungs. Oxygen is not a must while saturation is normal: follow your protocol'], [420, 'Half sitting, resting, not walking anywhere. AED within reach. Medicines and papers ready for the crew'], [660, 'Blood pressure, pulse and alertness again'], [780, 'Handover to the crew. Tell them the lift is broken, so they bring the chair']],
      other: ['Sudden great tiredness and breathlessness, without any pain.', 'Pain only in the back, the arm, the shoulder or the jaw.', 'A faint, or an older person who is suddenly confused.', 'The classic one: pressure in the middle of the chest, into the left arm, with sweating. Do not wait for it.'],
      table: { head: ['', 'How it starts', 'Pressing or position', 'What you notice'], rows: [['Heart attack', 'Often sudden, constant', 'Changes nothing', 'Pale, sweaty, worse with effort'], ['Heartburn, ulcer', 'After food, on and off', 'Upper belly may be tender', 'Burning, antacid often helps'], ['Food poisoning', 'Hours after a meal', 'Cramps, belly may be tender', 'Vomiting, diarrhoea, others ill too'], ['Gallbladder', 'After fatty food, in waves', 'Tender under the right ribs', 'Hers was removed'], ['Torn main artery', 'Very sudden, worst at once', 'Changes nothing', 'Tearing pain to the back. No aspirin'], ['Low blood sugar', 'Within minutes', 'Changes nothing', 'Sweaty, confused. Measure it']] },
      takeaways: ['Pale and sweating beats "it\'s just my stomach".', 'She will not tell you about the jaw or last week unless you ask.', 'Allergy, ulcer, bleeding, blood thinners: then aspirin. And nobody with a possible heart attack walks down the stairs.'],
    },
    lists: [['Primary survey', ['exam.avpu', 'exam.airway', 'exam.breathing', 'exam.pulse', 'exam.skin']], ['OPQRST', ['ask.onset', 'ask.provoke', 'ask.quality', 'ask.region', 'ask.radiate', 'ask.severity', 'ask.time']], ['SAMPLE', ['ask.symptoms', 'ask.allergy', 'ask.meds', 'ask.pmh', 'ask.meal', 'ask.events']], ['Also here', ['ask.before', 'ask.bleedhist', 'ask.thinners', 'meas.bp', 'meas.glucose', 'meas.spo2', 'exam.abdomen', 'exam.air']]],
    sample: (id, E) => (talk[id] ? `"${talk[id](E.S.rnd)}"` : find[id] ? find[id].e : { 'exam.pulse': '58 a minute, regular, a little weak', 'meas.bp': '112/68 at first, slowly falling', 'meas.glucose': `${E.S.rnd.glucose} mg/dL`, 'meas.spo2': '96% on room air' }[id]),
  });
})(typeof window !== 'undefined' ? window : globalThis);
