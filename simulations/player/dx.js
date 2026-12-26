// Judges a diagnosis the learner names. Every case lists in `dx.right` which of these ideas is correct.
(function (g) {
  const KNOWN = {
    hypo: /hypogly|low (blood )?(sugar|glucose)|(sugar|glucose) (is |was )?(too |very )?(low|drop)|insulin (shock|overdose)|lack of sugar/, hyper: /hypergly|high (blood )?(sugar|glucose)|ketoacidosis|\bdka\b/, diabetes: /diabet/,
    ana: /anaphyl|allerg/, food: /food poison/, gastro: /gastro|stomach (bug|flu|virus)|diarrh|\bvirus\b/, stroke: /stroke|\bcva\b|\btia\b|brain (clot|bleed|infarct|attack)|cerebr|aphasia/, uti: /\buti\b|urin/, dementia: /dementia|alzheimer|delirium/,
    hf: /heart failure|cardiac failure|pulmonary o?edema|lung o?edema|\bchf\b|(fluid|water)( \w+){0,3} lungs?|cardiac asthma|decompensat|failing heart/, asthma: /(?<!cardiac )asthma/, copd: /\bcopd\b|bronchitis|emphysema/, pe: /embol|clot( \w+){0,3} lung/, pneumonia: /pneumonia|lung infection/,
    dehyd: /dehydrat|hypovol|(fluid|volume|water) (loss|deplet)|lost( \w+){0,3} (water|fluids?)|dried out/, sepsis: /sepsis|septic|blood poison/, bleed: /(internal|gastric|gi|stomach|gut) bleed|hemorrhag|haemorrhag/,
    mi: /heart attack|\bmi\b|\bacs\b|myocard|coronary|stemi|cardiac infarct/, angina: /angina/, reflux: /reflux|heartburn|gastritis|ulcer|indigestion/, arrhythmia: /arr?h?ythmia|fibrillation|\bafib\b/,
    tamponade: /tamponade|pericardial/, tension: /pneumothorax|collapsed lung/, hemothorax: /ha?emothorax/, drunk: /drunk|alcohol|intoxic/, seizure: /seizure|epilep|postictal/, panic: /panic|anxiety|hyperventil/, shock: /\bshock\b/, age: /old age|just old|tired|exhaust/,
  };
  const VOCAB = 'hypoglycemia hypoglycaemia hyperglycemia hyperglycaemia diabetes diabetic insulin anaphylaxis anaphylactic allergic allergy poisoning gastroenteritis stroke dementia failure pulmonary edema oedema asthma embolism pneumonia dehydration dehydrated hypovolemic hypovolemia sepsis septic bleeding attack infarction myocardial coronary syndrome angina arrhythmia fibrillation tamponade pericardial pneumothorax hemothorax alcohol seizure epilepsy panic anxiety sugar glucose blood heart lungs'.split(' ');
  function fix(text) {
    const lev = g.EMT.lev;
    return text.toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter(Boolean).map((w) => { if (w.length < 4 || VOCAB.includes(w)) return w; let b = w, d = w.length > 7 ? 3 : 2; for (const v of VOCAB) { const x = lev(w, v); if (x < d) { d = x; b = v; } } return b; }).join(' ');
  }
  // 'right' | 'near' (with a text) | 'many' | 'wrong' | 'unclear'
  function judge(text, dx) {
    const s = fix(text), got = Object.keys(KNOWN).filter((k) => KNOWN[k].test(s)), ok = [].concat(dx.right), extra = dx.also || [];
    if (/\b(not|no|isn t|isnt)\b/.test(s)) return { is: 'unclear' };
    if (got.some((k) => ok.includes(k))) return got.some((k) => !ok.includes(k) && !extra.includes(k)) ? { is: 'many' } : { is: 'right' };
    const near = got.find((k) => dx.near?.[k]); if (near && got.length === 1) return { is: 'near', text: dx.near[near] };
    return { is: got.length ? 'wrong' : 'unclear' };
  }
  g.EMT_DX = { judge, KNOWN };
})(typeof window !== 'undefined' ? window : globalThis);
