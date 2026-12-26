// Shared library of everything a learner can ask, check or do. Identical in every case, so it never hints.
// id | seconds | label for the report and debrief | phrases separated by ;
// Kinds come from the id prefix: ask. exam. meas. treat. do. (decisions) broad. scene. out. (out of scope)
(function (g) {
  const RAW = `
scene.safe|6|Is the scene safe?|is the scene safe; scene safety; is it safe; where is the attacker; is the attacker still here; any danger; any hazards; check for hazards; is the area secure; did police secure the scene; who did this is he still around; make sure scene is safe
scene.count|5|How many patients?|how many patients; anyone else hurt; is anyone else injured; other victims; more casualties; number of patients; is there another patient
scene.ppe|5|Gloves and protection|put on gloves; wear gloves; ppe; gloves; protective equipment; mask and gloves; body substance isolation; bsi; personal protection
scene.bag|5|Equipment to the patient|take the bag; bring equipment; take trauma bag; grab the bag; bring the stretcher; take oxygen and the bag; bring everything; prepare equipment; take the aed
scene.look|5|Look around|look around; what do i see; describe the scene; look at the scene; what does it look like; what does the patient look like; general impression; how does he look; look at the patient; first impression
ask.consent|5|Introduce yourself, ask consent|introduce myself; hello i am an emt; hi my name is; can i help you; may i examine you; consent; hello sir; i am here to help; is it ok if i treat you
ask.name|5|Name and age|what is your name; how old are you; name and age; age; his name
ask.orient|8|Oriented?|do you know where you are; what day is it; is he oriented; do you know what happened today; orientation; is he confused; person place time; alert and oriented
ask.chief|6|Main complaint|what is wrong; what is bothering you; what is the problem; how can i help; main complaint; chief complaint; what hurts; are you in pain; do you have pain; does it hurt; how do you feel; how are you feeling; what is the matter
ask.events|8|What happened?|what happened; tell me what happened; how did it happen; events leading up; what were you doing; what were you doing when it started; what led to this; mechanism of injury; how were you injured; did you see what happened
ask.weapon|6|What was he hit with?|what weapon; what were you stabbed with; what kind of knife; how long was the knife; how long is the blade; knife length; blade size; size of the knife; is the knife still in him; is the knife still stuck in him; where is the knife; was it a knife; what was he hit with; was he shot; which direction did it go in; how deep; what did they stab you with; type of weapon
ask.count|6|How many times was he hit?|how many times were you stabbed; how many stab wounds; were you stabbed once; how many times; how many blows; was he hit more than once; stabbed anywhere else; how many wounds
ask.onset|6|Onset: when did it start?|when did it start; when did it happen; how long ago; what time did it happen; how long has this been going on; since when; did it start suddenly; sudden or gradual; when did the pain start; onset; time of injury
ask.provoke|6|Provocation: worse or better?|what makes it worse; what makes it better; does anything make it better or worse; does it hurt when you breathe; worse when you breathe in; is it worse lying down; does moving make it worse; does position change it; provocation; palliation; does pressing hurt
ask.quality|6|Quality: what does it feel like?|what does it feel like; what does the pain feel like; is it burning; is it heavy; describe the pain; what kind of pain; is it sharp or dull; type of pain; quality of the pain; is it pressure; stabbing or burning pain; how would you describe the pain
ask.region|6|Region: where exactly?|where does it hurt; where is the pain; show me where; point to the pain; where exactly; location of pain; which side
ask.radiate|6|Radiation: does it spread?|does it radiate; is it radiating; does the pain go anywhere; does it spread; does the pain move; pain in arm or jaw; does it travel; radiation; does it go to your back; is the pain spreading
ask.severity|6|Severity: 0 to 10?|how bad is the pain; rate the pain; from 0 to 10; scale of 1 to 10; how severe; severity; pain score; how strong is the pain; pain scale; 1 to 10
ask.time|6|Time: constant, changing?|is it constant; does it come and go; is it getting worse; has it changed; is the pain constant or intermittent; getting better or worse; is it all the time; has the pain changed since
ask.before|6|Ever had this before?|has this happened before; ever had this before; have you felt this before; first time; did you have this in the past
ask.symptoms|6|Other symptoms|did you sweat; were you sweating; any other symptoms; anything else; what else do you feel; other complaints; signs and symptoms; do you feel anything else; something else bothering you
ask.breath|6|Trouble breathing?|are you short of breath; do you have trouble breathing; is it hard to breathe; difficulty breathing; can you breathe; can you breathe ok; shortness of breath; do you feel breathless; can you take a deep breath
ask.dizzy|6|Dizzy or weak?|are you dizzy; do you feel faint; lightheaded; do you feel weak; feel like passing out; weakness
ask.nausea|6|Nausea or vomiting?|do you feel sick; nausea; nauseous; nausea or vomiting; are you nauseous; did you vomit; nausea and vomiting; did you throw up; want to throw up
ask.cough|6|Cough, coughing blood?|are you coughing; coughing blood; cough; did you cough up blood; do you spit blood
ask.fever|6|Fever or recent illness?|any fever; recent illness; were you sick lately; have you been ill; infection
ask.numb|6|Numbness, can he move everything?|can you feel your legs; numbness; tingling; can you move your legs; can you move your arms and legs; wiggle your toes; any loss of feeling; do you feel your hands
ask.neck|6|Neck or back pain?|does your neck hurt; neck pain; back pain; does your back hurt; any spine pain; pain in the spine
ask.loc|6|Did he pass out?|did you pass out; did you lose consciousness; were you unconscious; did he faint; loss of consciousness; do you remember everything; did he black out; any loc; was he unconscious
ask.head|6|Hit his head or fell?|did you hit your head; did you fall; head injury; did he fall down; did you hit the ground; did he bang his head
ask.other|6|Hurt anywhere else?|are you hurt anywhere else; does anything else hurt; any other injuries; other pain; pain anywhere else; injured anywhere else; other wounds
ask.allergy|6|Allergies|any allergies; are you allergic to anything; allergic to medication; allergies; allergic to latex; allergic to aspirin; allergic to any drugs
ask.meds|6|Medications|do you take any medication; what medicines do you take; are you on any meds; medications; regular medication; any pills; prescription drugs; do you take drugs for anything
ask.thinners|6|Blood thinners?|do you take blood thinners; are you on anticoagulants; blood thinner; coumadin warfarin eliquis; aspirin or plavix; do you take aspirin
ask.drugs|6|Alcohol or drugs?|did you drink alcohol; have you been drinking; any drugs; did you use drugs; are you drunk; how much did you drink; recreational drugs; alcohol or drugs; did you take cocaine; is he drunk
ask.pmh|6|Past medical history|any medical conditions; any medical problems; do you have any medical problems; any other health issues; do you have diabetes; do you have heart disease; background; medical history; past medical history; do you have any illnesses; any diseases; health problems; are you healthy; heart problems; do you have asthma; diabetes; high blood pressure; past history; background illnesses; pmh; chronic illness
ask.chestpain|6|Chest pain?|do you have chest pain; chest pain; any chest pain; pain in the chest; any chest discomfort; pressure in the chest; does your chest hurt; tightness in the chest
ask.bleedhist|6|Stomach ulcer or past bleeding|do you have an ulcer; stomach ulcer; peptic ulcer; ever had stomach bleeding; history of bleeding; bleeding problems; any bleeding disorder; gastrointestinal bleeding; internal bleeding in the past; do you bleed easily; recent bleeding; are you bleeding from anywhere
ask.stool|6|Bowel movements, black stool|diarrhea; diarrhoea; black stool; blood in the stool; constipation; bowel movements; when did you last go to the toilet; did you poop; tarry stool; stools
ask.urine|6|Urination|do you pee normally; urination; burning when you pee; urinate; blood in urine; how much did you pee
ask.headache|6|Headache or vision change|headache; do you have a headache; blurry vision; vision problems; do you see well; double vision
ask.tried|6|Took anything for it?|did you take anything for it; did you take something for the pain; did you try anything; did it help; have you taken any medicine for this; did you take a painkiller; did you take an antacid; what have you tried
ask.sickhome|6|Anyone else ill, same food?|did anyone else eat the same; is anyone else sick; did others eat it; is anyone at home ill; food poisoning; did you eat something bad; spoiled food; who else ate it; is someone else in the house sick
ask.medtoday|6|Took the medicines today?|did you take your medicines today; did you take your pills today; have you taken your medication today; did you miss a dose; when did you last take your medicine; show me the medicines; where are the medicines; any new medication; change in medication
ask.stress|6|Resting or active when it started?|were you resting when it started; were you active; did you make an effort; physical effort; exertion; were you exercising; did it start at rest; stress
ask.surgery|6|Past operations|any surgeries; have you had surgery; operations; were you ever hospitalized; past surgery
ask.family|6|Family history|family history; heart disease in the family; does anyone in your family
ask.smoke|6|Smoking|do you smoke; smoking; how many cigarettes
ask.meal|6|Last food and drink|when did you last eat; last meal; when did you eat; last oral intake; what did you eat; did you eat or drink; last time you ate; when was the last time you ate or drank; food today
ask.preg|6|Pregnant?|are you pregnant; could you be pregnant; last period; when was your last period
ask.tetanus|6|Tetanus|tetanus shot; when was your last tetanus; vaccinations; are you vaccinated
ask.self|6|Thoughts of self-harm?|did you do this to yourself; do you want to hurt yourself; are you suicidal; did you try to kill yourself; self harm
ask.normal|6|When was he last normal?|when was he last normal; last known well; when did you last see him normal; is this normal for him; how is he usually
exam.avpu|6|Response (AVPU)|is he conscious; is he responsive; does he respond; does he respond to voice; does he respond to pain; avpu; level of consciousness; check responsiveness; is he alert; is he awake; gcs; glasgow coma scale; shake his shoulder; pain stimulus; check loc; consciousness
exam.airway|6|Airway|check airway; is the airway open; is the airway clear; look in the mouth; anything in the mouth; any blood or vomit in the mouth; airway; can he talk; is he talking; open his mouth; any gurgling or snoring; is airway patent
exam.breathing|8|Breathing: is he, and how?|is he breathing; does he breathe; how is he breathing; check breathing; quality of breathing; does he breath; is he breath; work of breathing; look at his breathing; look listen and feel; breathing; is he breathing normally; is breathing shallow or deep; using accessory muscles; signs of respiratory distress; laboured breathing
meas.rr|20|Breathing rate|respiratory rate; breathing rate; count breaths; rr; breaths per minute; how fast is he breathing; count respirations; respirations; measure respiration rate
exam.bleed|8|Visible bleeding|any bleeding; is he bleeding; check for bleeding; major bleeding; where is the blood; how much blood; look for blood; catastrophic hemorrhage; external bleeding; massive bleeding; is there blood on the ground; blood sweep; is the wound bleeding; how much blood did he lose
exam.pulse|12|Pulse|check pulse; radial pulse; does he have a pulse; feel the pulse; carotid pulse; heart rate; pulse rate; hr; pulse; count pulse; is the pulse strong or weak; how is the pulse; is there a pulse; beats per minute; check circulation; measure pulse; femoral pulse; heartbeat
exam.skin|6|Skin: colour, temperature, sweat|skin color; check skin; is he pale; is he sweating; skin temperature; skin condition; is the skin cold; is he cold and sweaty; feel the skin; is he cyanotic; look at his color; blue lips; pale cool clammy; color temperature moisture
exam.caprefill|6|Capillary refill|capillary refill; cap refill; crt; press the nail; nail bed refill; capillary refill time
exam.chest|12|Expose and look at the chest|expose the chest; look at the chest; look at the wound; cut his shirt; remove his shirt; take off the shirt; inspect the chest; check the chest; where is the wound; examine the wound; expose; expose the patient; describe the wound; see the stab wound; lift the shirt; undress him; how big is the wound; cut clothes; check chest for wounds; is the wound bubbling; sucking chest wound; check the wound; inspect wound
exam.rise|6|Chest movement on both sides|is the chest moving equally; chest rise; equal chest rise; does the chest move on both sides; symmetrical chest movement; paradoxical movement; flail chest; watch chest rise and fall
exam.air|12|Air entry on both sides|listen to the lungs; breath sounds; lung sounds; auscultate; auscultate the chest; air entry; listen to breathing with stethoscope; stethoscope; is air entry equal; breath sounds on both sides; equal breath sounds; listen to both sides; listen to his chest; auscultate lungs; any wheezing; wheezes or crackles
exam.palp|10|Feel the chest|feel the chest; palpate the chest; crepitus; broken ribs; subcutaneous emphysema; press on the ribs; rib fractures; palpate ribs; is there air under the skin
exam.perc|10|Tap the chest|percuss the chest; percussion; tap the chest; is it hyperresonant or dull; resonance
exam.heart|10|Heart sounds|listen to the heart; heart sounds; muffled heart sounds; auscultate the heart; are heart sounds normal; are the heart sounds muffled; are heart sounds distant
exam.jvd|6|Neck veins|neck veins; jvd; look at the neck; jugular veins; distended neck veins; jugular vein distension; are the neck veins full; are the neck veins bulging; check neck veins; veins in his neck
exam.trachea|6|Windpipe position|trachea; is the trachea midline; tracheal deviation; windpipe; check the trachea; deviated trachea
exam.back|15|Look at the back and armpits|check the back; look at his back; log roll; roll him; exit wound; check for exit wounds; armpits; look under his arms; check back and sides; inspect the back; any wounds on his back; axilla; turn him over; check the sides; look for more wounds; look for other wounds; other stab wounds
exam.abdomen|10|Abdomen|check the abdomen; palpate the abdomen; feel his belly; is the belly soft; abdomen; stomach; is the abdomen tender; rigid abdomen; examine abdomen; belly
exam.pelvis|8|Pelvis|check the pelvis; is the pelvis stable; pelvis; press the pelvis; palpate pelvis; hips
exam.limbs|12|Arms and legs|check arms and legs; examine the limbs; look at the legs; check extremities; any fractures; broken bones; limbs; examine legs; arms; check femurs; injuries to arms or legs; defensive wounds
exam.pms|10|Movement and feeling in the limbs|check movement and sensation; pms; csm; motor and sensory; squeeze my hands; distal pulse movement sensation; pulse motor sensation; check sensation
exam.headneck|10|Head and neck|check the head; examine the head; feel the scalp; look at the face; head and neck; wounds on the head; palpate the neck; check cervical spine; c spine tenderness; feel the spine; battle sign raccoon eyes; blood from ears or nose
exam.pupils|6|Pupils|check pupils; pupils; are the pupils equal; shine a light in his eyes; pupil reaction; perrl; eyes; pinpoint pupils
exam.stroke|10|Face, arms, speech|fast test; face arms speech; smile for me; raise both arms; facial droop; stroke test; is his speech slurred; arm drift; cincinnati
exam.swell|6|Swelling, rash, hives|any rash; hives; swelling; swollen legs; swollen face; urticaria; is his tongue swollen; ankle edema; swollen lips
exam.id|6|Bracelet, papers, pockets|medical bracelet; check for medical id; medic alert; check his pockets; id card; look in the wallet
meas.bp|30|Blood pressure|blood pressure; bp; take blood pressure; measure bp; check bp; take a bp; nibp; systolic; blood pressure cuff; pressure cuff; what is his blood pressure; blood pressure both arms
meas.spo2|12|Oxygen saturation|spo2; saturation; oxygen saturation; pulse oximeter; pulse ox; sat; sats; o2 sat; oximeter; check oxygen level; oxygen level
meas.glucose|25|Blood glucose|blood sugar; glucose; check glucose; glucometer; blood glucose; sugar level; bgl; check sugar; finger prick; dextrose stick; measure sugar
meas.temp|12|Temperature|body temperature; take temperature; temperature; thermometer; does he have a fever measure; check temperature
treat.oxygen|15|Oxygen|give oxygen; oxygen; o2; oxygen mask; non rebreather; nrb; nasal cannula; high flow oxygen; put him on oxygen; administer oxygen; 15 liters oxygen; start oxygen; oxygen 15 l; simple mask; reservoir mask
treat.dress|25|Cover the wound|cover the wound; chest seal; dress the wound; put a dressing; bandage; bandage the wound; occlusive dressing; vented chest seal; three sided dressing; asherman; apply chest seal; gauze on the wound; seal the wound; dressing on the wound; plaster; pressure bandage; hyfin; put gauze; seal
treat.press|15|Direct pressure|direct pressure; press on the wound; apply pressure; put pressure on the wound; stop the bleeding; hold pressure; compress the wound; control bleeding
treat.pack|40|Pack the wound|pack the wound; wound packing; hemostatic gauze; quikclot; combat gauze; stuff the wound; celox; packing
treat.tq|25|Tourniquet|tourniquet; cat; apply tourniquet; russian tourniquet; holland tourniquet; rubber tourniquet; put a cat on; improvised tourniquet; tq
treat.sit|8|Let him sit up or stay as he is comfortable|sit him up; position of comfort; let him sit; sitting position; semi sitting; keep him sitting; semi fowler; raise the head of the stretcher; comfortable position; let him stay in his position; upright; leave him in the position he likes; fowler position
treat.flat|10|Lay him flat|lay him down; lie down; lay flat; supine; lie him flat; put him on his back; shock position; raise his legs; trendelenburg; elevate the legs; legs up; lay him on the ground
treat.side|10|Recovery position|recovery position; put him on his side; lateral position; left side
treat.warm|10|Keep warm|keep him warm; blanket; cover him with a blanket; prevent hypothermia; thermal blanket; warm him; foil blanket; space blanket
treat.calm|6|Reassure|calm him down; reassure; reassure him; you are going to be ok; stay calm; tell him we are here; explain what i am doing; comfort him; you will be fine; hang in there; keep calm; breathe slowly; do not move; hold still; stay still
treat.aspirin|15|Aspirin|give aspirin; aspirin 300; aspirin; chew aspirin; administer aspirin; asa; aspirin 300 mg
treat.glucogel|15|Glucogel|glucogel; give glucogel; oral glucose; give sugar; glucose gel; give him something sweet; sugar gel
treat.adrenaline|15|Adrenaline|adrenaline; epinephrine; epipen; give adrenaline; adrenalin; epi; give epi; auto injector; im adrenaline; adrenaline 0.3
treat.saline|180|IV line and saline|saline; iv saline; give fluids; iv fluids; start an iv; iv access; open a line; infusion; saline 500; insert a cannula; venflon; fluid bolus; open vein; iv line; normal saline; 500 ml saline
treat.cspine|60|Collar or spinal board|cervical collar; neck collar; c collar; c spine immobilization; spinal immobilization; backboard; immobilize the spine; spinal board; stabilize the neck; hold the head still; long board; spinal motion restriction
treat.splint|60|Splint|splint; immobilize the arm; immobilize the leg; pelvic binder; splint the leg; traction splint; sling
treat.opener|8|Open the airway|open the airway; head tilt chin lift; jaw thrust; head tilt; chin lift
treat.adjunct|15|Airway tube|opa; npa; oropharyngeal airway; nasopharyngeal airway; insert an airway; airway adjunct; guedel
treat.suction|15|Suction|suction; clear the airway; suction the mouth; suction unit
treat.bvm|15|Bag-mask ventilation|bag valve mask; bvm; ventilate; ambu; ambu bag; assist ventilation; give breaths; rescue breaths; ventilate him; bag him; assisted breathing; artificial respiration
treat.cpr|10|CPR|cpr; start cpr; chest compressions; compressions; resuscitation; start compressions; do cpr; 30 2; resuscitate; massage the heart
treat.aed|20|AED|aed; defibrillator; attach aed; defib; shock him; put the pads on; use the aed; defibrillate; attach pads; analyze rhythm
treat.choke|10|Choking manoeuvre|heimlich; abdominal thrusts; back blows; back slaps; choking maneuver
treat.food|6|Give food or drink|give him water; give water; let him drink; can he drink; give food; something to drink; give him a drink
out.needle|0|Needle decompression|needle decompression; decompress the chest; needle in the chest; thoracostomy; chest tube; decompression; chest drain
out.pericard|0|Draining the heart sac|pericardiocentesis; drain the pericardium; needle in the pericardium; drain the blood around the heart
out.pain|0|Pain medication|give morphine; painkillers; fentanyl; pain relief; ketamine; pain medication; paracetamol; analgesia; optalgin; ibuprofen; give him something for the pain
out.txa|0|Other medication|tranexamic acid; txa; hexakapron; atropine; amiodarone; give blood; blood transfusion; plasma; dopamine; noradrenaline; nitroglycerin; nitro; narcan; naloxone; ventolin; salbutamol; inhaler; midazolam; diazepam; steroids; antibiotics; glucagon; benadryl; antihistamine
out.tube|0|Intubation|intubate; intubation; laryngeal mask; lma; cricothyrotomy; endotracheal tube; igel
out.ecg|0|ECG|ecg; ekg; 12 lead; cardiac monitor; ecg monitor; connect the monitor; ultrasound; rhythm strip; fast ultrasound
do.als|10|Call ALS|call als; call for als; request als; advanced life support; call paramedics; request paramedics; request a paramedic; intensive care ambulance; call natan; micu; ask for als; natan; get als here; als; backup als; paramedic
do.alseta|6|How far is ALS or the ambulance?|how far is als; how far is the ambulance; when will the ambulance arrive; where is the ambulance; how long until the ambulance comes; ambulance eta; when will als arrive; als eta; how long until paramedics come; where is als; how long for the paramedics
do.backup|10|Ambulance or another unit|request another ambulance; call an ambulance; call ambulance; request an ambulance; send an ambulance; order an ambulance; call backup; more ambulances; additional units; send help; second ambulance; request fire department; call for more help; helicopter
do.police|6|Police|call the police; request police; are police there; are the police on scene; police on the way; ask for police; is police there; notify police
do.dist|6|Hospitals and travel time|how far is the hospital; which hospitals are close; travel time to hospital; nearest hospital; how long to the hospital; closest trauma center; what hospitals are there; hospital distance; where is the nearest trauma center; hospital options; eta to hospital; how many minutes to the hospital; how far is the trauma center; distance to hospital; how long until we arrive; what is our eta
do.go|0|Load and leave|transport; go to the hospital; evacuate; take him to hospital; go to city; go to city hospital; city hospital; go to the closest hospital; load and go; lets go; take him to the hospital; transport now; start driving; leave the scene; we need to go now; put him in the ambulance and go; drive to the hospital; rapid transport; transport to trauma center; evacuate to trauma center; take him to trauma center; go to the nearest hospital; go now; scoop and run; move him to the ambulance; stair chair; carry him down; carrying chair; bring the chair; carry chair; load him; put him on the stretcher; stretcher; load the patient; urgent evacuation; start transport; load him into the ambulance
do.prealert|12|Tell the hospital we are coming|notify the hospital; tell the hospital; notify the trauma centre; tell the hospital; notify the cath lab; inform the trauma centre; pre alert; call the hospital; alert the trauma team; tell the hospital we are coming; inform the hospital; prepare the trauma team; call ahead; radio the hospital; update the hospital; trauma team activation; report to the hospital; trauma alert; let the hospital know
do.walk|0|Let him walk to the ambulance|can you walk; walk to the ambulance; let him walk; walk down; can you walk to the ambulance; help him walk; stand up; can you stand
do.wait|60|Wait|wait; wait a minute; do nothing; keep monitoring; observe; monitor him; continue; keep going; watch him
do.waitals|0|Wait for ALS or the ambulance|wait for als; wait for the ambulance; wait for ambulance; wait until the ambulance arrives; stay with him until the ambulance comes; stay here until als comes; wait for the paramedics; stay and wait for als; wait here for als; hold for als
do.finish|0|Finish and hand over the patient|finish; i am done; done; i finished; finished; end; end the simulation; that is all; nothing more to do; hand over the patient; handover; hand over to als; give handover; transfer care; i have nothing else to do
do.refuse|10|Leave him here|let him go home; treat and release; he can refuse; sign a refusal; leave him here; he does not need a hospital; cancel transport; patient refuses
do.siren|3|Lights and siren|lights and siren; drive faster; drive fast; use the siren; code 3; lights and sirens; hurry up; faster
do.think|4|Say what you think it is|i think he has; i suspect; i think it is; my impression; he is in shock; shock; hypovolemic shock; internal bleeding; tension pneumothorax; cardiac tamponade; pericardial tamponade; tamponade; hemothorax; pneumothorax; obstructive shock; heart attack; acs; anaphylaxis; collapsed lung; he is critical; he is unstable; unstable patient; load and go patient; priority patient; becks triad; pericardial effusion
broad.vitals|0||vitals; check vitals; vital signs; take vitals; take his vital signs; measure vitals; full set of vitals; repeat vitals; recheck vitals; reassess vitals
broad.abc|0||abc; abcde; primary survey; do abc; primary assessment; initial assessment; march; xabcde; check abc; cabc
broad.exam|0||examine him; physical exam; head to toe; secondary survey; full body exam; examine the patient; check him; rapid trauma assessment; dcap btls; trauma assessment; full exam; secondary assessment; body check; assess the patient; head to toe exam
broad.sample|0||sample; sample history; opqrst; take a history; ask sample questions; ask opqrst; get history; anamnesis; do opqrst
broad.reassess|0||reassess; reassess him; check again; re evaluate; reassessment; repeat assessment; ongoing assessment; recheck
broad.treat|0||treat him; help him; treat the patient; start treatment; do first aid; save him; stabilize him; treat the wound; treat for shock
`;
  g.EMT_INTENTS = RAW.trim().split('\n').map((l) => {
    const [id, sec, label, ph] = l.split('|');
    return { id, kind: id.split('.')[0], sec: +sec, label, phrases: ph.split(';').map((s) => s.trim()) };
  });
  // Answers when a case says nothing special.
  g.EMT_DEFAULTS = {
    'ask.fever': 'No.', 'ask.family': "No... I don't know.", 'ask.smoke': 'Sometimes. Weekends.', 'ask.before': 'No. Never.',
    'ask.preg': 'What? No.', 'ask.tetanus': "I don't know. The army, maybe.", 'ask.self': 'What? No!', 'ask.surgery': 'No.',
    'ask.cough': 'No.', 'ask.neck': 'No.', 'ask.nausea': 'No.', 'ask.dizzy': 'No.', 'ask.symptoms': 'No, nothing else.',
  };
  g.EMT_BAG = ['Gloves, masks', 'Stethoscope, penlight, shears', 'Blood pressure cuff', 'Pulse oximeter', 'Glucometer', 'Thermometer',
    'Oxygen: nasal cannula, mask, mask with reservoir', 'Bag-mask, airways, suction', 'AED', 'Aspirin 300 mg', 'Adrenaline 0.3 mg and 0.15 mg',
    'Glucogel', 'Saline 500 ml, IV set', 'Dressings, bandages, chest seals, gauze', 'Tourniquets: CAT, Russian, Holland, rubber', 'Collars, splints, board', 'Blankets'];
})(typeof window !== 'undefined' ? window : globalThis);
