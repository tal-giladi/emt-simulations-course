# EMT Simulations: plan

A separate academy course of patient simulations at EMT level. The learner runs the whole call: decides
what to look at, what to ask, what to measure, what to do and when to leave. The simulation never
suggests the next step and never volunteers a finding. At the end it explains what was going on and
what should have been done.

This file is the standard. Every scenario, now and later, must follow sections 2 to 8 and pass section 11.

## 1. Principles

1. **Nothing is given unless asked for.** No vitals on screen at the start. The learner sees only what a
   person walking into the room would see and hear.
2. **No suggestions.** The learner types what they want to ask, check or do. A fixed list of everything is one
   button away. It is the same in every case, alphabetical, and includes things that are wrong for this patient.
3. **No hints from the interface.** The equipment bag and the list of recognised actions are identical in
   every scenario, so they never give away the case.
4. **The patient is a person.** They answer in their own words, may be vague, frightened, wrong or
   unconscious. "Is it radiating?" gets "my arm feels heavy", not "radiates to left arm".
5. **Time is real.** Every action costs simulated time, and an untreated patient changes.
6. **EMT scope only.** The goal is to recognise the threat, treat within scope, call for ALS, and
   transport. Naming the exact diagnosis is a bonus, never a condition for passing.
7. **Every case stands alone.** Two cases may share a diagnosis, but each has its own patient, story and
   symptoms, and is never presented as a version of another (section 6).

## 2. The flow of every scenario

| Stage | What the learner gets | What the learner must do unprompted |
|---|---|---|
| 1. Dispatch | Short call text, sometimes incomplete or wrong | State what they are preparing for; choose what to carry in |
| 2. Arrival | What is seen, heard and smelled at the door | Check scene safety, PPE, number of patients, mechanism or nature of illness, extra help |
| 3. First impression | Position, movement, skin colour, obvious bleeding | Decide sick or not sick; stop catastrophic bleeding first |
| 4. Primary survey | Only the result of each check they ask for | Response (AVPU), airway, breathing, circulation, disability, exposure; treat each threat when found |
| 5. Decision | Nothing | Stay or go, ALS or no ALS, and say why |
| 6. History and examination | Answers and findings, one at a time | The right question set for this patient (section 3) and the right examination |
| 7. Treatment | The patient's response, which may be nothing or worse | Choose, check contraindications, give, reassess |
| 8. Transport and reassessment | Changes on the way | Repeat checks: about every 5 min if unstable, 15 min if stable |
| 9. Handover | An empty box | Write the handover to the hospital or ALS crew |
| 10. Debrief | Full explanation (section 7) | Review, then replay or take the next one |

The stages are how the author thinks, not screens. The learner is never told "now do the primary survey",
and may do things in the wrong order. That is recorded and has consequences.

## 3. What the learner should ask, by type of patient

The scenario declares which sets apply. The debrief shows each one item by item: asked, asked late, or missed.

**Unresponsive patient** (cannot answer, so the learner examines, and asks bystanders)
- Do they respond to voice? To pain? How do they respond?
- Is the airway open? Vomit, blood, foreign body, snoring, gurgling?
- Are they breathing? Normally, or gasping? Rate and depth?
- Is there a pulse? Skin colour, temperature, sweat? Any bleeding?
- Pupils? Glucose? Signs of injury, injection, a bitten tongue, incontinence, a medical bracelet?
- Bystanders: who saw it? What happened just before? When were they last normal? Did they shake? Did they
  hit their head? Medicines, drugs, alcohol, gas or heater in the room?

**Pain or a medical complaint, patient can talk: OPQRST**

| | Asks | Example question |
|---|---|---|
| O | Onset | When did it start? What were you doing? Sudden or gradual? |
| P | Provocation, palliation | What makes it worse or better? Breathing, moving, pressing, lying down? |
| Q | Quality | What does it feel like? (open question, without offering words) |
| R | Region, radiation | Where exactly? Does it go anywhere? |
| S | Severity | How bad, 0 to 10? Compared with the worst before? |
| T | Time | Constant or comes and goes? Has it changed? Ever had this before? |

**Every patient who can answer, or their family: SAMPLE**
Signs and symptoms, Allergies, Medications (including ones taken today, blood thinners, erectile
dysfunction drugs), Past history, Last oral intake (and last period when relevant), Events leading up.

**Trauma**
- Mechanism: speed, height, seat belt, airbag, helmet, weapon and length, direction, other casualties.
- Catastrophic bleeding, then airway with spinal precautions, breathing, circulation, disability, exposure.
- Chest: wounds front and back, equal movement, equal air entry, crepitus. Neck: veins, windpipe.
- Abdomen, pelvis (one gentle check, no rocking), femurs, limbs with pulse, movement and sensation.
- DCAP-BTLS when examining an area. Log roll and look at the back. Keep warm.
- Did they lose consciousness? Do they remember it? Blood thinners? Then SAMPLE.
- Why did it happen? A fall or a crash may follow a faint, low sugar, stroke or seizure.

**Special sets**
- Breathlessness: can they finish a sentence? Onset, position, cough, fever, swollen legs, inhaler use,
  previous intubation or intensive care.
- Suspected stroke: face, arms, speech, exact time last known well, blood thinners, and always glucose.
- Allergic reaction: exposure, time, previous reactions, breathing, voice, swelling, vomiting, injector used.
- Child: the parent's story, appearance, work of breathing, colour, feeding, wet nappies, weight,
  vaccinations. A story that does not match the injury.
- Pregnancy: week, number of births, contractions, waters, bleeding, urge to push, headache or vision changes.
- Poisoning: what, how much, when, by what route, why, is the container here, is it safe for us.
- Mental distress: safety first, direct question about suicide, plan and means, substances, medical causes.

## 4. How the learner interacts

**Screen**
- The scene and the patient, drawn simply; appearance changes with condition.
- One input box: "What do you do or ask?"
- To ask someone other than the patient, the learner says so: "ask his girlfriend...", "partner, take a BP".
- The equipment bag, always the same content.
- A notes pane that fills only with what the learner has found, each with its time. Readings go stale:
  "BP 104/70, 6 min ago".
- A clock. Optional sound. No score during the run.

**Understanding the typed text**
- Typed text is matched on the device to a shared library of roughly 200 intents (questions, checks,
  treatments, decisions), each with many phrasings, abbreviations and typo tolerance. "does it go
  anywhere", "radiating?" and "is the pain spreading" are the same intent.
- Works offline, is free to run, gives the same result every time and cannot invent medical facts.
- If two intents are close: "Did you mean A or B?", using only what was typed.
- If nothing matches: "I didn't understand, say it another way". This never costs points or time.
- Too broad gets a realistic answer. "Check vitals" makes the partner ask "Which ones?". "Do ABC" asks
  for each check separately.
- Unmatched phrases are stored (text only, no user identity) so the library can improve.

**Answers**
- A question not prepared by the scenario gets a sensible default ("No", "I don't know"), marked in the
  debrief as not relevant to this case.
- An unconscious patient does not answer. A breathless patient answers in broken words.
- Family and patient may contradict each other. Privacy matters: some answers change when family leaves.

**Partner**
- The learner chooses before going in: **with an ambulance** (partner, transport) or **alone without one**, as many
  Israeli EMTs work. Alone there is no partner and no transport; an ambulance was sent, and the call ends with
  a handover to its crew. Every case must support both.
- With an ambulance, one partner can do one task at a time (oxygen, compressions, blood pressure). Assigning work in
  parallel saves time and is part of the skill.

**Difficulty**
- *Learning*: after about 60 simulated seconds without progress the partner asks an open question
  ("What worries you most right now?"). A coach button gives one nudge and is noted in the debrief.
- *Real*: no help at all.

## 5. The patient engine

- **True state** (hidden): airway, breathing, circulation, consciousness, glucose, temperature, pain, bleeding.
- **Findings** are read from the true state when checked, with realistic limits: SpO2 can be unreadable in
  cold or shocked fingers and falsely normal in carbon monoxide poisoning.
- **Phases**, for example compensated, decompensating, arrest. They move by simulated time, by treatment
  given, and by harm done.
- **Treatment effects** have delay and size. Some do nothing, correctly.
- **Contraindicated actions** do what they really would.
- **Randomised per run**, inside limits set by the author: name, age, sex when not relevant, place,
  bystander, wording, vitals within a band, one distractor. The clinical logic never changes by random.
- **Ends**: handed over in good time, handed over late, arrest, or unsafe scene. Death is possible, is not
  shown graphically, and always leads into the debrief.

## 5a. What the EMT may give (set by Tal, 2026-12-26)

This list is the shared protocol pack. It is the same in every scenario.

| Treatment | Only when | The simulation tests |
|---|---|---|
| Aspirin 300 mg | Suspected ACS | Asked about allergy, bleeding and blood thinners first; not given for tearing pain, stroke or trauma |
| Oxygen | Indicated by the patient's condition | Right device and flow; reassessed after |
| Glucogel | Hypoglycemia | Glucose measured first; patient awake enough to swallow; glucose repeated |
| Adrenaline 0.3 mg, child 0.15 mg | Anaphylaxis | Recognised as anaphylaxis, not a mild allergy; not delayed; reassessed after |
| Saline IV 500 ml | Hypotension, **and** hospital more than 15 minutes away, **and** a type of hypotension that fits | All three conditions; asked for the travel time; transport not delayed for the line |
| Bandages and dressings | External bleeding and wounds | Direct pressure, packing, pressure bandage, reassess for bleeding through |
| Tourniquets: CAT, Russian, Holland, rubber, improvised | Limb bleeding that needs one | Right type for what is in the bag, right place, tight enough, time written, second one if needed |

- Travel time to hospital is part of every scenario and varies between runs, on both sides of 15 minutes.
  The learner is told it only if they ask.
- Types of hypotension where saline fits: draft is fluid or blood loss and anaphylaxis yes, heart failure
  with fluid in the lungs no. Bleeding that can't be controlled, and tamponade: from the protocol.
- **Also allowed**: CPR, AED, suction, airway positioning and simple airways, bag-mask
  ventilation, choking manoeuvres, splinting, spinal precautions, keeping warm.
- Everything else is out of scope. It can be typed, and the answer is "that's not in your scope". Trying it is
  noted in the debrief. The right action is then ALS and transport, for example needle decompression in
  tension pneumothorax, naloxone in opioid overdose (ventilate instead) and inhaled medicine in asthma.

## 6. Cases

Each case is one complete simulation: its own patient, place, story, symptoms, traps and debrief. The same
diagnosis can appear in several cases, for example a stabbed young man and a cancer patient who has been
short of breath for days, both with tamponade. They are separate cases with separate neutral titles, and
nothing in the list shows that they are related.

- Signs are never all present. Across cases of the same diagnosis they should clearly differ.
- Some cases should look like one problem and be another.
- The diagnosis never appears before the debrief. The title is neutral: "Man, 58, feels unwell".
- The diagnosis is stored with the case, hidden, so *Next simulation* does not give the same one twice in a row.

**What to write**: match real EMT work. Most calls are ordinary people who are ill at home, so most cases are too:
older people, chronic illness, vague complaints, family in the room, stairs to carry someone down. Rare and
dramatic cases are a small part.

First case, built for feedback: woman, 67, "just my stomach", at home. A heart attack without typical chest
pain. Files: `course-creator/emt-simulations-course/simulations/player/`.

## 7. The final explanation and summary

Always the same ten parts, in this order:

1. **Outcome**: what happened to the patient and why, in two sentences.
2. **What it was**: the case, explained simply, and what was happening in the body.
3. **Your timeline beside the ideal one**: each action with its time, marked right, late, missed,
   unnecessary or harmful.
4. **What you didn't ask or check**: OPQRST, SAMPLE, primary survey or trauma set, item by item. Each
   missed item shows the answer you would have got and why it mattered.
5. **The clues**: which findings pointed to the problem, which pointed away, what was a distraction.
6. **What should have been done**: the ideal call from start to finish, with the reason for each step.
7. **Critical errors**: anything that endangered the patient or crew, with the correct action.
8. **Your handover**: compared with a model handover.
9. **How else this can look**: other ways the same problem can appear, and similar problems with how to tell
   them apart. It does not say which other cases have this diagnosis.
10. **Take away**: three sentences, the sources, and buttons: replay, next simulation.

### Scoring

| Area | Weight |
|---|---|
| Safety and scene | 10 |
| Primary survey and treating threats in order | 25 |
| History: the right questions for this patient | 20 |
| Examination and measurements, with repeats | 15 |
| Treatment within scope | 15 |
| Decision and timing: ALS, transport, destination | 10 |
| Handover | 5 |

- Any critical error means "not passed", whatever the score. Each scenario lists its own, at most 5.
- Pass is 75 with no critical error. A patient may die despite correct care, and that can still be a pass.
- Asking harmless extra questions costs only time. Asking everything blindly loses through the clock.

## 8. Scenario format

One YAML file per case; the engine, intent library, equipment and protocol are shared.

```yaml
id: tamponade                   # never shown to the learner
sets: [trauma, sample]          # checklists from section 3
level: 3                        # 1 basic, 2 intermediate, 3 hard
protocol: <protocol pack>       # what an EMT may do, doses, destinations
sources: []                     # guideline + edition + date checked, required
explanation: { what, body, takeaways, lookalikes }
public_title: Young man, injured
dispatch: ...
scene: { visible, heard, hazards, hazard_check, bystanders }
patient: { age: [18, 35], persona, talks: true, randomise }
phases:
  - id: compensated
    state: { avpu: A, rr: [24, 28], hr: [112, 120], bp: [104, 86], spo2: [94, 96] }
    next: { to: decompensating, after_sec: 360 }
answers:                    # intent -> words, by speaker; may differ by phase
  ask.onset: { patient: "He just... came at me. Ten minutes ago?" }
findings:                   # intent -> what is seen, heard or measured
  exam.chest.air_entry: "Equal on both sides."
effects: []                 # treatment -> change, delay
expected:                   # drives the score and the debrief
  - { do: call.als, by_sec: 180, area: decision, why: ... }
critical: []                # maximum 5, each with the correct action
ideal: []                   # timeline of the ideal run
handover: { must_include: [], model: ... }
```

Every item in `expected` and `critical` must have a `why`; the debrief is built from them.
The importer refuses a scenario with a missing part.

## 9. Which scenarios

About 8 of every 10 cases are medical calls at home. The first release takes 12 from the Priority 1 column.

| Area | Priority 1 | Later |
|---|---|---|
| Unresponsive | Cardiac arrest, low blood sugar, seizure and after-seizure, faint | Opioid overdose, alcohol, carbon monoxide, head injury |
| Chest pain | Heart attack | Aortic dissection, pulmonary embolism, tamponade (medical), panic as a diagnosis of exclusion |
| Breathing | Heart failure, COPD, asthma, pneumonia, anaphylaxis | Choking, pneumothorax |
| Neurology | Stroke | Meningitis, brain bleed |
| General illness | Sepsis in an older person, dehydration | Weakness from medicines, high blood sugar |
| Abdomen | | Kidney stone, gallbladder, aortic aneurysm, ectopic pregnancy, internal bleeding, appendicitis |
| Trauma | Fall in an older person at home | Limb bleeding, tension pneumothorax, stabbing, pelvic fracture, spine, head injury, burns, blast, amputation |
| Children | Feverish seizure | Croup, choking baby, dehydration, sepsis, suspected abuse |
| Pregnancy | | Birth, bleeding after birth, eclampsia, cord around the neck |
| Environment, poison | | Heat stroke, drowning, hypothermia, snake bite, organophosphates, electrocution |
| Behaviour | | Suicidal patient, agitation with a medical cause, refusal of care |
| Multiple casualties | | Two patients, then triage of five |

## 10. How it fits the academy

- Course repo `emt-simulations-course`, slug `emt-simulations`. Not part of austere-medicine, which
  teaches care beyond EMT. Free and hidden until reviewed; same risk notice idea.
- One case is one lesson with a neutral title. The lesson embeds the shared player with the case.
- The player is plain HTML, CSS and JS in `simulations/`, as `docs/new-course-instructions.md` requires.
  The existing sandboxed embed runs it unchanged.
- **Saving**: the sandbox has no network and no dependable browser storage, so the player sends the result
  to the lesson page with `postMessage`. The page checks that the message came from its own iframe and
  validates its shape, then the server saves it for the signed-in user. Visitors can play, without saving.
- **New table `simulation_runs`**: user, course, case, difficulty, score, passed, missed items,
  action log, date. Row-level security: own rows only. Include it in account deletion and data export.
- The first pass completes the lesson through the existing lesson progress.
- **Scores are for learning.** They are computed in the browser and could be faked, so a certificate must
  not claim clinical competence.
- **Next simulation** picks an unseen case, preferring areas where the learner is weak. A switch
  *Hide simulations I've done* is on by default. Filters: area, level, seen, not passed. When all are done
  it offers the ones played longest ago.
- **My gaps** page: the questions and checks missed most across all runs ("you forget medicines in 6 of 9").
- Files are public, so a determined learner can read the answers. Accepted.

## 11. Checklist for every new scenario

- [ ] Stands alone. If the diagnosis was used before, the patient, story and symptoms are clearly different.
- [ ] Neutral title; dispatch does not reveal the answer; no unrequested findings anywhere.
- [ ] Right sets declared; every item in them has a prepared answer or finding in every phase.
- [ ] Patient speaks like a person; no medical terms unless the persona is medical.
- [ ] Vitals agree with each other and the phase, and change over time and after treatment.
- [ ] At least one distractor and one trap that real crews fall into.
- [ ] Every treatment is on the list in section 5a, with source, edition and date.
- [ ] All ten debrief parts filled; every expected action has a `why`.
- [ ] Automated runs pass: ideal run passes, doing nothing fails, each critical error fails.
- [ ] A person who doesn't know the case has played it by typing freely, and at least 90% of what they typed was understood.
- [ ] A qualified clinician has reviewed it. Until then it is labelled "not clinically reviewed".

## 12. Building order

1. Format, intent library, patient engine, and automated runs, with no design.
2. Player and debrief, with the woman of 67 at home as the first case.
3. Tal plays it. Adjust the feel before writing more. **Stop here until approved.**
4. Saving, *Next simulation*, *Hide done*, in the academy.
5. The 12 first-release cases, each through the checklist.
6. Clinical review, then make the course public.
7. *My gaps*, then the later cases.

## 13. Open decisions

- **Language**: decided, English. Text is kept apart from logic, so another language can be added later.
- **Protocol**: treatments and doses are set (section 5a). Still needed from the official protocol: the child
  cut-off for adrenaline and whether it may be repeated, oxygen targets, glucogel amount, which types of
  hypotension get saline and whether the 500 ml may be repeated.
- **Clinical reviewer**: who.
