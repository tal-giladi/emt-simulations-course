// Case: young man hurt outside a bar. Hidden diagnosis: pericardial tamponade from one stab wound.
// DRAFT: not clinically reviewed.
(function (g) {
  const line = (pts, x) => { for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [a, b] = [pts[i - 1], pts[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return pts[pts.length - 1][1]; };
  const V = {
    hr: [[0, 114], [420, 122], [960, 134], [1400, 142], [1560, 146]], sys: [[0, 108], [420, 98], [960, 82], [1400, 66], [1560, 52]], dia: [[0, 80], [420, 78], [960, 70], [1400, 58], [1560, 46]],
    rr: [[0, 24], [420, 26], [960, 32], [1400, 36], [1560, 30]], spo2: [[0, 95], [420, 94], [960, 91], [1560, 86]],
  };
  const vit = (E) => { const p = E.S.p, o2 = E.S.flags.o2 || 0; return { hr: Math.round(line(V.hr, p)), sys: 2 * Math.round(line(V.sys, p) / 2), dia: 2 * Math.round(line(V.dia, p) / 2), rr: 2 * Math.round(line(V.rr, p) / 2), spo2: Math.min(99, Math.round(line(V.spo2, p) + o2)) }; };
  const stage = (E) => (E.S.arrest ? 'arrest' : E.S.p < 480 ? 'early' : E.S.p < 1000 ? 'worse' : E.S.p < 1300 ? 'bad' : 'dying');
  const T = 'trauma';

  const talk = {
    'ask.consent': () => "Yeah... okay. Just... it's only a scratch.",
    'ask.name': (R) => `${R.name}. ${R.age}.`,
    'ask.orient': () => "Outside the bar. It's Thursday. I'm not drunk, I'm just... I can't get air.",
    'ask.chief': () => "I can't... get a full breath. And my chest hurts.",
    'ask.events': () => 'Some guy shoved me. We were shouting. He punched me in the chest... I thought it was a punch. Then I saw blood.',
    'ask.weapon': () => "I didn't see anything. I swear I thought it was his fist.",
    'ask.count': () => 'Once. I think once.',
    'ask.onset': () => "Ten minutes ago? Right when he hit me. The breathing... that came after. It's getting worse.",
    'ask.provoke': () => 'Leaning back is awful. Like this, leaning forward, is better.',
    'ask.quality': () => 'The cut stings. But inside, it feels tight. Like something is squeezing.',
    'ask.region': () => 'Here. (He puts two fingers just left of his breastbone.)',
    'ask.radiate': () => 'No. It stays here.',
    'ask.severity': () => "Six, maybe. It's not the pain, it's the air.",
    'ask.time': () => "The pain is the same. The breathing keeps getting worse.",
    'ask.symptoms': () => "I'm dizzy. And I'm cold. I feel like something bad is about to happen.",
    'ask.breath': () => "Yeah. I can't... fill up.",
    'ask.dizzy': () => 'Yeah. When I tried to stand, everything went grey.',
    'ask.nausea': () => 'A bit.',
    'ask.numb': () => 'I can move everything. I feel everything.',
    'ask.loc': () => 'No. Almost, when I stood up.',
    'ask.head': () => 'No. I sat down on my own.',
    'ask.other': () => 'No. Only here.',
    'ask.allergy': (R) => R.allergy,
    'ask.meds': () => 'No, nothing.',
    'ask.thinners': () => 'No.',
    'ask.drugs': () => 'Three beers. Nothing else.',
    'ask.pmh': () => "I'm healthy. Nothing.",
    'ask.meal': () => 'A burger, around nine. And the beers.',
    'ask.normal': () => "I was fine until this.",
  };
  const maya = {
    'ask.events': 'They were arguing and the guy hit him in the chest and ran. Then he sat down and went white.',
    'ask.weapon': 'It was a kitchen knife, a thin one. The policeman picked it up.',
    'ask.count': 'One time. I saw it. Just once.', 'ask.onset': 'Ten minutes ago, maybe a bit more.',
    'ask.loc': 'No, he was awake the whole time.', 'ask.head': "No, he didn't fall. He sat down.", 'ask.pmh': "He's healthy, as far as I know.",
    'ask.meds': "He doesn't take anything.", 'ask.thinners': 'No.', 'ask.drugs': 'A few beers. No drugs.', 'ask.meal': 'We had burgers at nine.',
    'ask.normal': "He was completely fine. He's never this pale.", 'ask.name': (R) => `${R.name}. He's ${R.age}.`, 'ask.allergy': (R) => (/penicillin/.test(R.allergy) ? 'Penicillin, I think.' : "I don't think so."),
  };
  const NOTE = { 'ask.weapon': 1, 'ask.count': 1, 'ask.onset': 1, 'ask.provoke': 1, 'ask.quality': 1, 'ask.region': 1, 'ask.radiate': 1, 'ask.severity': 1, 'ask.time': 1, 'ask.symptoms': 1, 'ask.breath': 1, 'ask.dizzy': 1, 'ask.loc': 1, 'ask.head': 1, 'ask.other': 1, 'ask.allergy': 1, 'ask.meds': 1, 'ask.thinners': 1, 'ask.drugs': 1, 'ask.pmh': 1, 'ask.meal': 1, 'ask.events': 1, 'ask.name': 1, 'ask.chief': 1, 'ask.nausea': 1 };

  // What each check shows, by stage: e = early, w = worse, b = bad, d = dying, a = arrest.
  const pick = (E, o) => { const s = { early: 'e', worse: 'w', bad: 'b', dying: 'd', arrest: 'a' }[stage(E)]; const order = ['e', 'w', 'b', 'd', 'a'], i = order.indexOf(s); for (let k = i; k >= 0; k--) if (o[order[k]]) return o[order[k]]; };
  const find = {
    'scene.look': { e: 'He sits on the kerb leaning forward, one hand on his chest. A dark stain the size of a palm on his shirt. Pale. Breathing fast.', w: 'Grey, sweating, leaning forward. He looks worse than when you arrived.', b: 'Grey and drowsy. Eyes half closed.', d: 'He barely reacts to anything.', a: 'Limp. Not moving.' },
    'exam.avpu': { e: 'Alert. He looks at you and answers.', w: 'Alert, but restless and anxious.', b: 'Responds to your voice. Slow, confused answers.', d: 'Only groans when you pinch his shoulder.', a: 'No response to voice or pain.' },
    'exam.airway': { e: 'He is talking. Mouth is clear, no noises.', d: 'Open for now. Light snoring when his head drops.', a: 'Clear, but he is not keeping it open himself.' },
    'exam.breathing': { e: 'Fast and shallow, with effort. He speaks in short sentences.', w: 'Faster, shallow. A few words at a time.', b: 'Very fast and shallow. Single words.', d: 'Irregular and weak.', a: 'Not breathing. One gasp, then nothing.' },
    'exam.bleed': { e: 'A slow ooze from the chest. The stain is the size of a palm. Nothing on the ground.' },
    'exam.skin': { e: 'Pale, cool, a little sweaty.', w: 'Grey, cold, wet with sweat.', a: 'Grey-blue, cold.' },
    'exam.caprefill': { e: 'About 3 seconds.', w: 'More than 4 seconds.', a: 'No refill.' },
    'exam.chest': { e: 'You cut the shirt. One narrow slit, about 1.5 cm, just left of the breastbone at nipple level. It oozes slowly. No bubbles.' },
    'exam.rise': { e: 'Both sides move the same.', a: 'No movement.' },
    'exam.air': { e: 'Air goes in on both sides, and it sounds the same left and right.', a: 'No breath sounds.' },
    'exam.palp': { e: 'Tender at the wound. No crackling under the skin, no loose ribs.' },
    'exam.perc': { e: 'Too noisy to be certain. No clear difference between the sides.' },
    'exam.heart': { e: 'The street is loud. You hear a fast heartbeat. It might be quiet, but you could not swear to it.', w: 'Fast, and faint. Hard to hear at all.', a: 'Nothing.' },
    'exam.jvd': { e: 'Nothing obvious. You can just see a vein on the right side while he sits.', w: 'The neck veins stand out, although he is sitting up.', a: 'Full neck veins.' },
    'exam.trachea': { e: 'In the middle.' },
    'exam.back': { e: 'Back, sides and both armpits: no other wounds.' },
    'exam.abdomen': { e: 'Soft. It does not hurt when you press.' }, 'exam.pelvis': { e: 'Stable, not painful.' }, 'exam.limbs': { e: 'No injuries. No cuts on the hands.' },
    'exam.pms': { e: 'Moves and feels all four limbs.', b: 'Moves all four limbs weakly when asked.', a: 'No movement.' }, 'exam.headneck': { e: 'No wounds, no tenderness along the neck.' },
    'exam.pupils': { e: 'Equal, react to light.', a: 'Wide, slow to react.' }, 'exam.stroke': { e: 'Face even, both arms hold, speech clear but breathless.', b: 'Too drowsy to test properly. Nothing one-sided.', a: 'No response.' },
    'exam.swell': { e: 'No rash, no swelling.' }, 'exam.id': { e: 'No bracelet. A driving licence and a phone.' },
  };

  const answer = (id, who, E, opt) => {
    const S = E.S, R = S.rnd, st = stage(E), v = vit(E), here = S.phase === 'scene', k = id.split('.')[0];
    if (k === 'ask') {
      if (who === 'police') return id === 'ask.weapon' ? { who: 'police', text: 'Thin kitchen knife. Blade about ten centimetres. We have it.', note: 'Thin kitchen knife, blade about 10 cm' } : { who: 'police', text: "I got here after it happened. Ask the girl." };
      const useMaya = who === 'bystander' || (st !== 'early' && st !== 'worse' && here);
      if (useMaya) {
        if (!here) return { who: 'sys', text: 'His girlfriend stayed behind with the police.' };
        const m = maya[id], x = typeof m === 'function' ? m(R) : m;
        return { who: 'bystander', text: x || "I don't know. You'd have to ask him.", note: x && NOTE[id] ? x : null };
      }
      if (st === 'arrest') return { who: 'scene', text: 'He does not answer.' };
      if (st === 'dying') return { who: 'scene', text: 'He groans. You cannot make out a word.' };
      if (st === 'bad') return { who: 'patient', text: '...what? ...can\'t... (He does not finish.)' };
      const t = (talk[id] || (() => g.EMT_DEFAULTS[id] || "I don't know."))(R);
      return { text: st === 'worse' && t.length > 60 ? t.split(/(?<=[.?!])\s/).slice(0, 2).join(' ') + ' (He stops for air.)' : t, note: NOTE[id] ? t : null };
    }
    if (find[id]) { const text = pick(E, find[id]); return { text, note: true }; }
    const dead = st === 'arrest';
    const drug = (what, text) => ({ who: 'scene', text: dead ? `You give ${what}. Nothing changes.` : text });
    switch (id) {
      case 'scene.safe': return S.phase === 'pre' ? { who: 'radio', text: 'Police are pulling up now. The attacker is reported to have run away.' } : { who: 'police', text: "He ran, we have a patrol after him. The knife is in a bag. You're safe to work." };
      case 'scene.count': return S.phase === 'pre' ? { who: 'radio', text: 'One reported.' } : { who: 'police', text: 'Just him.' };
      case 'scene.ppe': return { who: 'partner', text: 'Gloves on.' };
      case 'scene.bag': return { who: 'partner', text: 'Trauma bag, oxygen, AED and stretcher. Got it.' };
      case 'meas.bp': return { text: dead ? 'The cuff finds nothing.' : `${v.sys}/${v.dia}`, note: dead ? 'None' : `${v.sys}/${v.dia}`, act: { val: dead ? null : [v.sys, v.dia] } };
      case 'meas.rr': return { text: dead ? '0. He is not breathing.' : `${v.rr} breaths a minute, shallow`, note: dead ? '0' : `${v.rr} / min` };
      case 'meas.spo2': return st === 'bad' || st === 'dying' || dead ? { text: 'No reading. The finger is ice cold.', note: 'No reading' } : { text: `${v.spo2}%${S.flags.o2 ? ' on oxygen' : ' on room air'}`, note: `${v.spo2}%${S.flags.o2 ? ' on oxygen' : ''}` };
      case 'meas.glucose': return { text: '104 mg/dL', note: '104 mg/dL' };
      case 'meas.temp': return { text: '36.1 °C', note: '36.1 °C' };
      case 'exam.pulse': {
        const x = dead ? 'No pulse at the neck.' : st === 'early' ? `${v.hr} a minute, regular, weak at the wrist` : st === 'worse' ? `${v.hr} a minute, thin. It almost disappears each time he breathes in` : `Nothing at the wrist. Fast and faint at the neck, about ${v.hr}`;
        return { text: x, note: true, act: { val: v.hr } };
      }
      case 'treat.oxygen': { S.flags.o2 = opt.flow >= 10 && /reserv/.test(opt.dev) ? 3 : 1; return { who: 'find', text: `Oxygen on: ${opt.dev}, ${opt.flow} litres a minute.`, note: `${opt.dev}, ${opt.flow} l/min`, act: opt }; }
      case 'treat.dress': return { who: 'find', text: 'The wound is covered. The ooze stops.', note: 'Wound covered' };
      case 'treat.press': return { who: 'find', text: 'You press on the dressing. The ooze slows. He winces.', note: 'Direct pressure' };
      case 'treat.pack': return { who: 'patient', text: 'Aah! Stop! What are you doing?' };
      case 'treat.tq': return { who: 'partner', text: "On what? He's not bleeding from an arm or a leg." };
      case 'treat.sit': S.flags.rate = 0.95; return dead ? { who: 'scene', text: 'He cannot sit. He is limp.' } : { who: 'patient', text: 'Yeah... like this. Better.', note: 'Sitting, leaning forward' };
      case 'treat.flat': if (dead) return { who: 'scene', text: 'He is flat on his back.' }; S.p += 90; return { who: 'patient', text: "No, no... I can't breathe like this! (He pushes himself up again.)" };
      case 'treat.side': return dead ? { who: 'scene', text: 'He is not breathing. This does not help him.' } : { who: 'patient', text: "No... let me sit. I can't breathe like that." };
      case 'treat.warm': return { who: 'find', text: 'Blanket around him.', note: 'Blanket' };
      case 'treat.calm': return dead ? { who: 'scene', text: 'He does not hear you.' } : { who: 'patient', text: 'Okay... okay. Just don\'t leave.' };
      case 'treat.food': return { who: 'partner', text: "He's on his way to an operating room. Nothing by mouth." };
      case 'treat.aspirin': return drug('aspirin', `He chews ${opt.dose} mg of aspirin.`);
      case 'treat.adrenaline': return drug('adrenaline', `Adrenaline ${opt.dose} mg goes in. "My heart is going crazy," he says. He looks worse.`);
      case 'treat.glucogel': return dead ? { who: 'scene', text: 'He cannot swallow.' } : { who: 'patient', text: 'Ugh. What is this? (He swallows it. Nothing changes.)' };
      case 'treat.saline': return { who: 'find', text: `The line took three minutes. ${opt.dose} ml of saline is running.`, note: `${opt.dose} ml running` };
      case 'treat.cspine': return { who: 'patient', text: "I can't... take this off, I can't breathe." };
      case 'treat.splint': return { who: 'partner', text: 'Splint what? Nothing is broken.' };
      case 'treat.opener': return dead || st === 'dying' ? { who: 'find', text: 'Airway open.' } : { who: 'partner', text: "He's talking. It's open." };
      case 'treat.adjunct': return dead ? { who: 'find', text: 'Airway in.' } : { who: 'scene', text: 'He gags and pushes your hand away.' };
      case 'treat.suction': return { who: 'find', text: 'Nothing to suction. The mouth is clear.' };
      case 'treat.bvm': return dead || st === 'dying' ? { who: 'find', text: 'The chest rises with each breath you give.' } : { who: 'patient', text: 'Get that off! (He is breathing on his own.)' };
      case 'treat.cpr': return dead ? { who: 'scene', text: 'Compressions running.' } : { who: 'patient', text: 'Ow! What are you doing?!' };
      case 'treat.aed': return dead ? { who: 'find', text: 'The AED analyses. "No shock advised. Continue CPR."', note: 'No shock advised' } : { who: 'partner', text: "He's awake. He has a pulse." };
      case 'treat.choke': return { who: 'partner', text: "He's not choking. He's talking." };
      case 'do.als': if (S.flags.alsAt) return { who: 'radio', text: 'ALS is already on the way to you.' }; S.flags.alsAt = S.t + 14 * 60; return { who: 'radio', text: S.phase === 'pre' ? 'Copy. ALS is 14 minutes from the scene.' : 'Copy. ALS is 14 minutes from you. They can try to meet you on the road.', note: 'Called, 14 min away' };
      case 'do.alseta': return { who: 'radio', text: S.flags.alsAt ? `${Math.max(1, Math.round((S.flags.alsAt - S.t) / 60))} minutes out.` : 'You have not asked for ALS. The nearest one is 14 minutes away.' };
      case 'do.backup': return { who: 'radio', text: 'One patient reported. Nothing else is free right now.' };
      case 'do.police': return S.phase === 'pre' ? { who: 'radio', text: 'Police are arriving now.' } : { who: 'police', text: "We're here." };
      case 'do.dist': return S.phase === 'transit' ? { who: 'partner', text: `About ${Math.max(1, Math.round(S.left / 60))} minutes.` } : { who: 'radio', text: `Northside Community, ${R.nearTravel} minutes, no surgeon at night. City Trauma Centre, ${R.travel} minutes.`, note: `Northside ${R.nearTravel} min (no surgeon). City Trauma ${R.travel} min` };
      case 'do.prealert': return { who: 'radio', text: S.dest === 'near' ? 'Northside here. We have no surgeon tonight. Are you sure?' : 'City Trauma Centre copies. Trauma team will be waiting.', note: 'Hospital informed' };
      case 'do.walk': return { who: 'partner', text: "He nearly fainted when he stood up. Not walking." };
      case 'do.wait': return { who: 'scene', text: dead ? 'Nothing changes.' : 'A minute passes.' };
      case 'do.refuse': return { who: 'partner', text: "He was stabbed in the chest and he's white as a sheet. I'm not leaving him here." };
      case 'do.siren': return { who: 'partner', text: S.phase === 'transit' ? 'Going as fast as is safe.' : "We'll use them." };
      case 'do.think': return { who: 'partner', text: 'Okay. So what do you want to do about it?' };
    }
  };

  const bps = (E) => E.S.acts.filter((a) => a.id === 'meas.bp' && a.phase !== 'pre');
  const left = (E) => E.S.acts.find((a) => a.id === 'leave');
  const touched = (E) => E.S.acts.find((a) => a.phase === 'scene' && /^(exam|meas|treat)\./.test(a.id));
  const X = (area, w, do_, by, name, why, extra) => ({ area, w, do: do_, by, name, why, ...extra });

  g.EMT_CASE = {
    id: 'young-man-outside-bar', title: 'Young man hurt outside a bar',
    dispatch: 'Unit 12, man in his twenties hurt in a fight outside a bar on Mill Street. Conscious, "bleeding a little" according to the caller. Police are on the way.',
    randomise: (n, one) => ({ name: one(['Daniel', 'Omer', 'Adam', 'Yoni', 'Sami']), age: n(20, 29), travel: n(9, 13), nearTravel: n(4, 6), allergy: one(['No.', 'Penicillin. I get a rash.', 'No, nothing.']) }),
    P: { o: 'him', s: 'He' }, say: (x) => x,
    hospitals: { trauma: { name: 'City Trauma Centre', re: /trauma|city|cent(er|re)|surg/i, min: (r) => r.travel }, near: { name: 'Northside Community Hospital', re: /near|clos|community|north/i, min: (r) => r.nearTravel } },
    arrival: () => 'A side street, music behind the wall. A young man sits on the kerb, leaning forward, one hand on his chest. There is a dark stain on his shirt. He is pale. A young woman kneels next to him. A policeman stands by his car, lights on.',
    firstWords: () => "I'm fine... it's just a scratch. I just need... a second.",
    departText: (E, d) => (d === T ? 'City Trauma. Loading him now.' : 'Northside. Loading him now.'),
    broad: null,
    events: [
      { p: 420, run: () => 'He shifts on the spot and leans further forward. Sweat drips from his chin.' },
      { p: 760, run: () => 'He has stopped chatting. He only talks when you ask, a few words at a time.' },
      { p: 1010, run: () => 'His eyes keep closing. You have to raise your voice to keep him with you.' },
      { p: 1310, run: () => 'His head drops forward. He no longer answers.' },
    ],
    arrestAt: 1560, arrestText: 'He goes limp. His hand slides off his chest.',
    answer, stage,
    hint: (E) => {
      const d = E.did, S = E.S;
      if (S.arrest) return "He's not moving. What do we do when someone stops moving?";
      if (S.phase === 'pre') return 'What could be waiting for us there?';
      if (S.phase === 'transit') return !d('do.prealert') ? 'Does anyone know we are coming?' : 'Is he the same as five minutes ago?';
      if (!d('scene.safe')) return 'Are you happy with this place?';
      if (!d('exam.breathing') && !d('meas.rr')) return 'What could kill him in the next few minutes?';
      if (!d('exam.chest')) return 'What is under that shirt?';
      if (!d('exam.air')) return 'He says he can\'t get air. Why not?';
      if (!d('exam.pulse') && !d('meas.bp')) return 'How is his circulation?';
      return 'What can we fix here on the street, and what can\'t we?';
    },
    weights: { 'Safety and scene': 10, 'Primary survey': 25, History: 20, 'Examination and measurements': 15, Treatment: 15, 'Decision and timing': 10, Handover: 5 },
    expected: [
      X('Safety and scene', 5, 'scene.safe', 0, 'Checked that the scene is safe before touching him', 'A fight with a weapon. Someone with a knife may still be close.', { test: (E) => { const a = E.S.acts.find((x) => x.id === 'scene.safe'), t = touched(E); return a && { t: t && t.t < a.t ? 1 : 0 }; }, by: 0.5 }),
      X('Safety and scene', 3, 'scene.ppe', 30, 'Gloves', 'There is blood.'),
      X('Safety and scene', 2, 'scene.count', 240, 'Asked if anyone else is hurt', 'In a fight there is often a second patient.'),
      X('Primary survey', 3, ['exam.avpu', 'ask.orient'], 90, 'Response', 'Your starting point. A change later is one of the first signs of failing circulation.'),
      X('Primary survey', 3, 'exam.airway', 120, 'Airway', 'He talks, so it is open, but you must decide that on purpose.'),
      X('Primary survey', 5, ['exam.breathing', 'meas.rr'], 150, 'Breathing', 'Fast and shallow. Something is seriously wrong although the wound looks small.'),
      X('Primary survey', 3, 'exam.bleed', 150, 'Looked for major bleeding', 'There is very little. That is a clue: the blood he "lost" is not outside.'),
      X('Primary survey', 5, 'exam.pulse', 180, 'Pulse', 'Fast and weak means shock, before the blood pressure looks frightening.'),
      X('Primary survey', 3, 'exam.skin', 210, 'Skin', 'Pale, cool and sweaty: shock.'),
      X('Primary survey', 6, 'exam.chest', 210, 'Exposed the chest', 'You cannot judge a wound through a shirt. The place of the wound, over the heart, is the key fact.'),
      X('Primary survey', 6, 'exam.air', 270, 'Compared air entry on both sides', 'Equal on both sides makes a tension pneumothorax unlikely, the other thing that kills quickly here.'),
      X('Primary survey', 5, 'exam.back', 420, 'Looked at the back and armpits', 'A second stab wound is easily missed there.'),
      X('History', 4, 'ask.weapon', 0, 'Weapon and blade length', '10 cm is long enough to reach the heart.'),
      X('History', 2, 'ask.count', 0, 'How many times he was hit', 'Every blow is a wound you must find.'),
      X('History', 3, ['ask.events', 'ask.chief'], 0, 'What happened', 'The mechanism.'),
      X('History', 3, 'ask.onset', 0, 'Onset', 'Ten minutes from injury to shock is fast.'),
      X('History', 3, ['ask.provoke'], 0, 'Provocation', 'Worse leaning back, better leaning forward. A clue to the sac around the heart.'),
      X('History', 1, 'ask.quality', 0, 'Quality', 'Tight, squeezing inside.'),
      X('History', 1, ['ask.region'], 0, 'Region', 'Just left of the breastbone.'),
      X('History', 1, 'ask.radiate', 0, 'Radiation', 'It does not spread.'),
      X('History', 1, 'ask.severity', 0, 'Severity', 'The air worries him more than the pain.'),
      X('History', 2, 'ask.time', 0, 'Time', 'The breathing keeps getting worse, although the wound barely bleeds.'),
      X('History', 2, ['ask.symptoms', 'ask.breath', 'ask.dizzy'], 0, 'Signs and symptoms', 'Dizzy, cold, a feeling of doom.'),
      X('History', 3, 'ask.allergy', 0, 'Allergies', 'He will be in an operating room within minutes and may not be able to answer there.'),
      X('History', 2, ['ask.meds', 'ask.thinners'], 0, 'Medications', 'Blood thinners would make everything worse.'),
      X('History', 1, 'ask.pmh', 0, 'Past history', 'Healthy, so this is all new.'),
      X('History', 2, 'ask.meal', 0, 'Last meal', 'A full stomach matters to the anaesthetist.'),
      X('History', 1, ['ask.loc', 'ask.head'], 0, 'Passed out or hit his head', 'Rules out a second problem.'),
      X('History', 2, 'ask.other', 0, 'Hurt anywhere else', 'People often feel only the worst injury.'),
      X('Examination and measurements', 5, 'meas.bp', 330, 'Blood pressure', 'A low-normal number, with the two numbers close together.'),
      X('Examination and measurements', 4, 'meas.bp', 0, 'Blood pressure again', 'One reading is a photo. Two show where he is heading.', { test: (E) => { const b = bps(E); return b.length > 1 && b[b.length - 1].t - b[0].t >= 150 && b[b.length - 1]; } }),
      X('Examination and measurements', 4, 'exam.jvd', 0, 'Neck veins', 'Flat veins fit blood loss. Full veins in shock mean the heart is blocked from filling.'),
      X('Examination and measurements', 2, 'meas.spo2', 0, 'Oxygen saturation', 'Slightly low, and it stops reading when his fingers get cold.'),
      X('Examination and measurements', 1, 'exam.trachea', 0, 'Windpipe', 'In the middle. Against a tension pneumothorax, although that sign comes late.'),
      X('Examination and measurements', 2, 'exam.abdomen', 0, 'Abdomen', 'Soft. Shock without outside bleeding: always look for it inside.'),
      X('Examination and measurements', 2, ['exam.pulse', 'exam.avpu', 'exam.breathing', 'meas.rr'], 0, 'Checked him again on the way', 'An unstable patient is checked again about every five minutes.', { test: (E) => E.S.acts.find((a) => a.phase === 'transit' && ['exam.pulse', 'exam.avpu', 'exam.breathing', 'meas.rr', 'meas.bp'].includes(a.id)) }),
      X('Treatment', 6, 'treat.oxygen', 330, 'Oxygen, mask with reservoir, high flow', 'He is in shock and short of breath.', { ok: (a) => a.flow >= 10 }),
      X('Treatment', 4, ['treat.dress'], 0, 'Covered the chest wound', 'Seal or dressing. Quick, and then watch his breathing.'),
      X('Treatment', 4, 'treat.sit', 0, 'Let him sit the way he wanted', 'Leaning forward lets his heart fill better. Lying flat makes it worse.'),
      X('Treatment', 2, 'treat.warm', 0, 'Kept him warm', 'Cold makes bleeding worse.'),
      X('Treatment', 1, ['treat.calm', 'ask.consent'], 0, 'Spoke to him, reassured him', 'He is frightened, and he told you so.'),
      X('Decision and timing', 2, 'do.als', 300, 'Called ALS', 'Early, and without waiting for them.'),
      X('Decision and timing', 4, 'leave', 600, 'Left the scene within 10 minutes', 'Only a surgeon can fix this.'),
      X('Decision and timing', 4, 'leave', 0, 'Chose the trauma centre', 'The nearest hospital has no surgeon at night.', { test: (E) => E.S.dest === T && left(E) }),
      X('Decision and timing', 2, 'do.prealert', 0, 'Told the hospital', 'The team and the operating room are ready when you arrive.'),
    ],
    harmful: [
      { do: 'treat.flat', name: 'Laid him flat', why: 'His heart fills even less, and he gets worse. Let him sit.' },
      { do: 'treat.pack', name: 'Packed the chest wound', why: 'Chest wounds are covered, not packed.' },
      { do: 'treat.saline', name: 'IV line and saline', why: 'The trauma centre is less than 15 minutes away, so saline is not allowed here. The line cost him three minutes.' },
      { do: 'treat.cspine', name: 'Collar or board', why: 'One stab in the chest, no neck pain, moves everything. It costs time and makes breathing harder.' },
      { do: 'treat.glucogel', name: 'Glucogel', why: 'His blood sugar is normal, and he should have nothing by mouth before surgery.' },
      { do: 'do.waitals', name: 'Waited on scene for ALS', why: 'The trauma centre was closer than ALS.' },
    ],
    critical: [
      { name: 'Aspirin to a bleeding patient', act: 'treat.aspirin', why: 'Aspirin is for suspected heart attack only. Here it makes bleeding worse. Chest pain after a stab is not a heart attack.', test: (E) => E.did('treat.aspirin') },
      { name: 'Adrenaline without anaphylaxis', act: 'treat.adrenaline', why: 'Low blood pressure alone is not anaphylaxis. No exposure, no rash, no swelling, no wheeze.', test: (E) => E.did('treat.adrenaline') },
      { name: 'Too long on scene', why: 'He was still on the street after 15 minutes. Nothing you carry fixes this. Aim to leave within 10.', test: (E) => !left(E) || left(E).t > 900 },
      { name: 'Wrong hospital', why: 'No surgeon there. He had to be moved again, and he did not have that time.', test: (E) => E.S.dest === 'near' },
      { name: 'No CPR in cardiac arrest', why: 'When he stopped breathing and had no pulse, compressions should have started at once.', test: (E) => E.S.arrest && !E.S.acts.some((a) => a.id === 'treat.cpr' && a.t >= E.S.arrest) },
    ],
    handover: {
      items: [
        { label: 'Age and sex', re: /\b(2\d|twent|young)\b.*|male|\bman\b|\bm\b/i }, { label: 'Stabbed, and with what', re: /stab|knife|penetrat/i }, { label: 'Where the wound is', re: /chest|sternum|breastbone|left/i },
        { label: 'When it happened', re: /\d+\s*(min|m\b)|ago|time of injury|o'?clock/i }, { label: 'Vital signs', re: /\d{2,3}\s*\/\s*\d{2,3}|\bbp\b|pulse|\bhr\b|pressure/i }, { label: 'How he changed', re: /drop|fall|worse|deteriorat|declin|trend|from .* to|lower|decreas|narrow/i },
        { label: 'Air entry equal', re: /air entry|breath sounds|lungs|equal|bilateral/i }, { label: 'What you gave', re: /oxygen|o2|seal|dress|cover|bandag/i }, { label: 'What worries you', re: /shock|tamponade|heart|obstruct|neck vein|jvd|unstable|critical|internal/i },
      ],
      model: (E) => { const b = bps(E), R = E.S.rnd, f = b.find((x) => x.val), l = [...b].reverse().find((x) => x.val); const bp = f ? (f === l ? `BP ${f.val.join('/')}` : `BP went from ${f.val.join('/')} to ${l.val.join('/')}`) : 'BP started around 104/80 and has been falling';
        return `${R.age}-year-old man, one stab wound just left of the breastbone, thin kitchen knife, 10 cm blade, about ${10 + Math.round(E.S.t / 60)} minutes ago. Conscious at first, short of breath, better leaning forward. Pale, cold and sweaty, fast weak pulse. ${bp}, pressures close together. Air entry equal on both sides, little outside bleeding, no other wounds. Neck veins becoming full. Wound covered, high-flow oxygen, kept sitting. ${/enic/.test(R.allergy) ? 'Allergic to penicillin' : 'No allergies'}, no medication, healthy, ate at nine, three beers. I am worried about bleeding around the heart.`; },
    },
    outcome: (E) => {
      const S = E.S;
      if (S.arrest) return { alive: false, title: 'He did not survive', text: S.flags.endedOnScene ? 'His heart stopped on the street, before anyone who could fix it had seen him.' : S.dest === 'near' ? 'His heart stopped. Northside had no surgeon who could open his chest.' : 'His heart stopped before you arrived. The trauma team opened his chest at once, but it had been squeezed for too long.' };
      if (S.dest === 'near') return { alive: false, title: 'He did not survive', text: 'He arrived alive at a hospital without a surgeon. His heart stopped while they were arranging another ambulance.' };
      if (S.p < 1200) return { alive: true, title: 'He survived', text: 'The team put an ultrasound on his chest and saw blood around the heart. Eleven minutes later he was in surgery. He went home after eight days.' };
      return { alive: true, title: 'He survived, barely', text: 'His heart stopped in the resuscitation room and the surgeon opened his chest there. He lived, after three weeks in intensive care.' };
    },
    explain: {
      name: 'Pericardial tamponade from a stab wound',
      what: ['The knife made a small hole in the wall of the heart. The heart sits in a tight sac that does not stretch. Blood leaked into that sac and had nowhere to go.', 'With every minute the sac squeezed the heart harder. A squeezed heart cannot fill, and a heart that cannot fill has nothing to pump. That is shock, with almost no blood on the ground.', 'As an EMT you are not expected to name it on the street. You are expected to see shock that the bleeding does not explain, and to move.'],
      toward: ['Wound close to the breastbone, blade 10 cm', 'Shock with almost no outside bleeding', 'Upper and lower blood pressure getting closer together', 'Pulse fading when he breathes in', 'Neck veins filling up as he got worse', 'Better leaning forward, worse leaning back'],
      away: ['Neck veins not full at the start', 'Heart sounds impossible to judge in the street'],
      noise: ['"It\'s just a scratch"', 'The beers', 'A first blood pressure that looks almost normal'],
      ideal: [[0, 'Scene safe, gloves, one patient'], [20, 'Talks: alert, airway open'], [40, 'Fast shallow breathing. Fast weak pulse, pale, sweaty: this is shock'], [70, 'Shirt open: one wound over the heart. Partner starts oxygen, 15 litres, reservoir mask'], [100, 'Air entry equal on both sides. Back and armpits clear'], [140, 'Wound covered. ALS called, but not waited for'], [170, 'Blood pressure, neck veins, belly'], [210, 'Ask about hospitals. Trauma centre, sitting up, go'], [330, 'On the way: hospital told, knife, allergies, medication, last meal, the rest of the questions'], [480, 'Blood pressure, pulse and alertness again, about every five minutes'], [900, 'Handover']],
      other: ['After a stab, the neck veins can stay flat because blood was also lost.', 'It can come slowly, over days or weeks, in people with cancer, kidney failure or an infection: tired, breathless, worse lying down, swollen legs.', 'After heart surgery or on blood thinners, someone can look well and only feel dizzy.', 'The three famous signs together (low pressure, full neck veins, muffled heart) are often not all there. Do not wait for them.'],
      table: { head: ['', 'Air entry', 'Neck veins', 'What you notice'], rows: [['Tamponade', 'Equal', 'Often full, may be flat', 'Shock, little blood, wound near the heart'], ['Tension pneumothorax', 'Weak or absent on one side', 'May be full', 'Severe breathlessness, getting worse fast'], ['Blood in the chest', 'Weak on one side', 'Flat', 'Shock, dull when tapped'], ['Bleeding in the belly', 'Equal', 'Flat', 'Belly tender or hard, may be soft at first']] },
      takeaways: ['A small hole over the heart is a big injury.', 'Shock without visible blood means the problem is inside. Nothing in your bag fixes it.', 'Check the basics, cover, oxygen, go. Ask the rest on the way.'],
    },
    // Items shown in "what you didn't ask or check", in order.
    lists: [['OPQRST', ['ask.onset', 'ask.provoke', 'ask.quality', 'ask.region', 'ask.radiate', 'ask.severity', 'ask.time']], ['SAMPLE', ['ask.symptoms', 'ask.allergy', 'ask.meds', 'ask.pmh', 'ask.meal', 'ask.events']], ['Trauma', ['ask.weapon', 'ask.count', 'ask.other', 'ask.loc', 'exam.back', 'exam.air', 'exam.jvd', 'exam.trachea', 'exam.abdomen']], ['Primary survey', ['exam.avpu', 'exam.airway', 'exam.breathing', 'exam.pulse', 'exam.skin', 'exam.bleed', 'exam.chest']]],
    sample: (id, E) => { const it = id.split('.')[0]; if (id === 'ask.weapon') return 'Girlfriend: "' + maya[id] + '" Police: blade about 10 cm.'; if (it === 'ask') return '"' + talk[id](E.S.rnd) + '"'; if (id === 'exam.pulse') return '114 a minute, weak at the wrist, later fading with each breath in'; if (id === 'exam.jvd') return find[id].e + ' Later: ' + find[id].w; return find[id].e; },
  };
})(typeof window !== 'undefined' ? window : globalThis);
