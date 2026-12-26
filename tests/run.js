// node tests/run.js  - checks that typed text is understood, and that good and bad runs end as they should
require('../simulations/player/intents.js'); require('../simulations/player/engine.js'); require('../simulations/player/cases/young-man-outside-bar.js');
const { EMT, EMT_CASE: K } = globalThis; let bad = 0, n = 0;
const eq = (name, a, b) => { n++; if (a !== b) { bad++; console.log('FAIL', name, '\n   got ', a, '\n   want', b); } };
const P = (t) => EMT.parse(t).map((x) => x.id || (x.choice ? '?' + x.choice : 'null')).join(',');
`is the scene safe?|scene.safe
is it safe to approach|scene.safe
gloves on|scene.ppe
does he respond to pain?|exam.avpu
does he breath?|exam.breathing
is he breathing|exam.breathing
does he have a pulse|exam.pulse
chek his pulse|exam.pulse
what's his heart rate|exam.pulse
when did it start?|ask.onset
when did this happen|ask.onset
is it radiating?|ask.radiate
does it go anywhere|ask.radiate
is the pain spreading to your arm|ask.radiate
where does it hurt|ask.region
where exactly is the pain|ask.region
what does the pain feel like|ask.quality
is it a sharp pain?|ask.quality
how bad is it from 1 to 10|ask.severity
does anything make it better?|ask.provoke
does it hurt more when you breathe|ask.provoke
is it getting worse|ask.time
are you allergic to anything|ask.allergy
any alergies|ask.allergy
do you take any meds?|ask.meds
are you taking any medications regularly|ask.meds
any blood thinners|ask.thinners
do you have any medical problems|ask.pmh
when did you last eat|ask.meal
what happened|ask.events
what happened to you?|ask.events
how long was the knife|ask.weapon
how many times did he stab you|ask.count
did you lose conciousness|ask.loc
did you hit your head|ask.head
does anything else hurt|ask.other
are you in pain|ask.chief
do you have trouble breathing|ask.breath
what's your name|ask.name
hi, I'm an EMT, can I help you?|ask.consent
take blood pressure|meas.bp
bp|meas.bp
BP please|meas.bp
measure saturation|meas.spo2
sp02|meas.spo2
spo2|meas.spo2
count his breathing rate|meas.rr
listen to his lungs|exam.air
auscultate both sides|exam.air
are breath sounds equal|exam.air
look at neck veins|exam.jvd
is there jvd|exam.jvd
tracheal deviation?|exam.trachea
remove his shirt|exam.chest
cut the shirt and look at the wound|exam.chest
expose the chest|exam.chest
check for exit wounds|exam.back
look at his back|exam.back
log roll him|exam.back
any other stab wounds|exam.back
is he bleeding|exam.bleed
check skin|exam.skin
is he pale|exam.skin
capillary refill|exam.caprefill
check pupils|exam.pupils
palpate the abdomen|exam.abdomen
check his belly|exam.abdomen
is the airway open|exam.airway
give oxygen 15 liters with non rebreather|treat.oxygen
oxygen|treat.oxygen
put a chest seal on the wound|treat.dress
bandage the wound|treat.dress
apply pressure to the wound|treat.press
give him aspirin 300mg|treat.aspirin
give adrenaline|treat.adrenaline
start an IV with saline|treat.saline
blanket|treat.warm
let him sit up|treat.sit
lay him down|treat.flat
raise his legs|treat.flat
call als|do.als
call for paramedics|do.als
request ALS backup|do.als
how far is the nearest hospital|do.dist
how far is the hospital|do.dist
go to the trauma center|do.go
transport to the trauma center|do.go
let's go to the hospital|do.go
load him to the ambulance|do.go
call the hospital|do.prealert
notify the trauma center we are coming|do.prealert
tell the hospital|do.prealert
start CPR|treat.cpr
cpr|treat.cpr
attach the AED|treat.aed
check vitals|broad.vitals
vital signs|broad.vitals
do a primary survey|broad.abc
needle decompression|out.needle
check glucose|meas.glucose
check blood sugar|meas.glucose
who is the president of france|null
sing a song|null
check pulse, bp and spo2|exam.pulse,meas.bp,meas.spo2
nausea and vomiting|ask.nausea
any allergies or medications?|ask.allergy,ask.meds
partner, take a bp|meas.bp
noa give him oxygen|treat.oxygen
ask his girlfriend what happened|ask.events
ask the policeman about the knife|ask.weapon
ask him if he has allergies|ask.allergy
I want to check his airway|exam.airway
is the chest rising equally|exam.rise
calm him down|treat.calm
tourniquet|treat.tq
wait for ALS|do.waitals
did he drink alcohol|ask.drugs
how old are you|ask.name
is there anyone else injured|scene.count
heart sounds|exam.heart
I think it's a tension pneumothorax|do.think
repeat blood pressure|meas.bp
check bp again|meas.bp
is he conscious|exam.avpu
are you dizzy|ask.dizzy
is the knife still in him|ask.weapon
is she breathing|exam.breathing
does she respond to voice|exam.avpu
do you have chest pain|ask.chestpain
did you ever have an ulcer|ask.bleedhist
did you take anything for the pain|ask.tried
did you take your pills today|ask.medtoday
is anyone else sick at home|ask.sickhome
ask her husband what medications she takes|ask.meds
does the pain go to your arm or jaw|ask.radiate
what were you doing when it started|ask.events
can she walk|do.walk
are you diabetic|ask.pmh`.split('\n').forEach((l) => { const [t, w] = l.split('|'); eq(t, P(t), w); });
const run = (cmds, ho, seed = 5) => { const E = EMT.create(K, seed); for (const c of cmds) c === '>' ? E.arriveScene() : c === '>>' ? E.skipToHospital() : E.input(c); return { E, S: E.S, R: EMT.evaluate(E, ho) }; };
const ideal = ['gloves', '>', 'is the scene safe', 'is he alert', 'check airway', 'is he breathing', 'any bleeding', 'pulse', 'check skin', 'cut the shirt', 'partner, oxygen 15 liters reservoir mask', 'listen to the lungs', 'check his back and armpits', 'cover the wound', 'call als', 'anyone else hurt', 'partner bp', 'neck veins', 'how far are the hospitals', 'let him sit', 'ask the policeman what knife', 'go to trauma center',
  'notify the hospital', 'what happened', 'how many times did he stab you', 'when did it start', 'what makes it worse', 'what does it feel like', 'where does it hurt', 'does it radiate', 'how bad 1 to 10', 'is it getting worse', 'any other symptoms', 'allergies', 'medications', 'medical history', 'last meal', 'did you pass out', 'hurt anywhere else', 'keep him warm', 'stay calm', 'spo2', 'trachea', 'abdomen', 'bp', 'pulse', '>>'];
const HO = '24 year old male stabbed with a knife left chest 25 min ago, BP dropping from 104/80 to 84/70, equal air entry, oxygen and dressing, worried about shock';
let a = run(ideal, HO); eq('ideal passes', a.R.passed && a.K !== 0, true); eq('ideal alive', K.outcome(a.E).alive, true); eq('ideal score>=95', a.R.score >= 95, true);
console.log('ideal', a.R.score, 'time', EMT.mmss(a.S.t), 'p', Math.round(a.S.p), 'left', EMT.mmss(a.S.acts.find((x) => x.id === 'leave').t), a.R.rows.filter((r) => r.state !== 'done').map((r) => r.state + ' ' + r.name));
if (process.argv[2]) a.S.log.forEach((l) => console.log(EMT.mmss(l.t), l.who + ':', l.text)); 
for (let s = 1; s < 30; s++) { const x = run(ideal, HO, s); if (!x.R.passed || !K.outcome(x.E).alive) eq('ideal seed ' + s, false, true); }
let b = run(['>', ...Array(40).fill('wait')], ''); eq('nothing: ends', b.S.phase, 'handover'); eq('nothing fails', b.R.passed, false); eq('nothing dies', K.outcome(b.E).alive, false);
const crit = (cmds) => run(cmds, HO).R.critical.map((c) => c.name).join();
eq('aspirin', crit(['>', 'aspirin', '300', 'go to trauma center', '>>']), 'Aspirin to a bleeding patient'); eq('adrenaline', crit(['>', 'adrenaline 0.3', 'go to trauma center', '>>']), 'Adrenaline without anaphylaxis');
eq('near', crit(['>', 'go to the nearest hospital', '>>']), 'Wrong hospital'); let w = run(['>', ...Array(20).fill('wait'), 'go to trauma center', '>>', '>>'], ''); eq('too long', /Too long/.test(w.R.critical.map((c) => c.name)), true); eq('no cpr', /No CPR/.test(w.R.critical.map((c) => c.name)), true);
const f = run(['>', 'go to trauma center', '>>'], HO); eq('bare run fails', f.R.passed, false);
// every item the debrief lists has an answer and a reason
K.lists.forEach(([, l]) => l.forEach((id) => { eq('sample ' + id, typeof K.sample(id, a.E), 'string'); eq('why ' + id, K.expected.some((x) => [].concat(x.do).includes(id)), true); }));
// every intent gives some answer in every phase without crashing
for (const it of globalThis.EMT_INTENTS) for (const pre of [['>'], ['>', 'go to trauma center'], ['>', ...Array(27).fill('wait')]]) { const x = run([...pre, it.phrases[0], '300'], ''); const last = x.S.log.map((l) => l.text).join(); if (/undefined|NaN|Nothing special/.test(last)) eq('answer ' + it.id, last.slice(-150), 'ok'); }
console.log(n - bad + '/' + n); process.exit(bad ? 1 : 0);
