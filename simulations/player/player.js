{
  const K = window.EMT_CASE, { create, evaluate, mmss } = window.EMT, $ = (i) => document.getElementById(i);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  let E, moves, who = null, shown = 0, over = false, picture = '';
  const NAMES = () => ({ you: '', patient: 'Patient', bystander: K.bystander, partner: E.S.flags.solo ? '' : 'Noa, your partner', police: 'Police officer', radio: 'Radio', scene: '', find: '', sys: '' });

  function start(saved) {
    const seed = saved?.seed ?? Math.floor(Math.random() * 1e9);
    E = create(K, seed); moves = []; shown = 0; over = false; picture = ''; $('log').innerHTML = ''; $('ho').value = saved?.ho || '';
    $('app').className = ''; $('play').hidden = false; for (const i of ['hand', 'debrief', 'list']) $(i).hidden = true; $('sheet').className = '';
    $('title').textContent = K.title;
    for (const m of saved?.moves || []) step(m, true);
    draw(); if (saved?.over) debrief(); else if (!saved && E.S.phase === 'pre') $('cmd').focus({ preventScroll: true });
  }
  // Every move goes through here, so a run can be replayed exactly after a page update.
  function step(m, quiet) {
    moves.push(m); const [t, a, b] = m;
    if (t === 'type') E.input(a); else if (t === 'pick') E.pick(a, b); else if (t === 'choose') E.choose(a); else if (t === 'in') E.arriveScene(a); else if (t === 'skip') E.skipToHospital(); else E.hint();
    if (!quiet) { draw(); keep(); }
  }
  const keep = () => window.claude?.hot?.snapshot?.(() => ({ seed: E.S.seed, moves, ho: $('ho').value, over }));

  function draw() {
    const S = E.S, N = NAMES(), log = $('log');
    if (!shown) log.insertAdjacentHTML('beforeend', '<p class="m sys">You run this call, with your own ambulance or alone until one comes. Nothing is shown unless you ask, check or measure it. Type in your own words, for example "does it hurt anywhere?" or "blood pressure", or choose from the list. Each action takes time.</p>');
    const fresh = S.log.slice(shown); shown = S.log.length;
    for (const l of fresh) log.insertAdjacentHTML('beforeend', `<p class="m ${l.who}">${N[l.who] ? `<b>${esc(N[l.who])}</b>` : ''}${esc(l.text)}</p>`);
    if (fresh.length) log.scrollTop = log.scrollHeight;
    $('clock').textContent = S.phase === 'pre' ? 'On the way' : mmss(S.t);
    $('count').textContent = S.notes.length; $('empty').hidden = !!S.notes.length;
    const notes = [...S.notes].reverse().map((n) => `<div><dt>${esc(K.say(n.label))}<span>${mmss(n.t)}</span></dt><dd>${esc(n.value)}</dd></div>`).join(''); $('notes').innerHTML = notes; $('notes2').innerHTML = notes;
    const key = (S.phase === 'pre' ? 'pre' : S.phase === 'transit' ? 'transit' : 'scene') + K.stage(E);
    if (key !== picture && S.phase !== 'handover') { picture = key; $('pic').innerHTML = window.EMT_SCENES[S.phase === 'pre' ? 'pre' : S.phase === 'transit' ? 'transit' : 'scene'](K.stage(E)); }
    const waiting = S.phase === 'scene' && (S.flags.alsAt || S.flags.ambAt) && K.alsTakes && !S.pending, solo = S.flags.solo;
    $('alone').hidden = !(S.phase === 'pre' && K.solo); $('hint').textContent = solo ? 'Give me a hint' : 'Ask my partner'; $('next').hidden = !(['pre', 'transit'].includes(S.phase) || waiting); $('next').textContent = S.phase === 'pre' ? 'Go in with my ambulance' : waiting ? (solo ? "I'm done, wait for the ambulance" : "I'm done, wait for ALS") : 'Ride on until we arrive';
    $('side').innerHTML = S.pending?.type === 'choice' ? S.pending.ids.map((i) => `<button class="ghost" data-c="${i}">${esc(K.say(window.EMT.byId(i).label))}</button>`).join('') : '';
    if (S.phase === 'handover' && !over) {
      if (S.log.length && $('hand').hidden) { if (E.did('leftHome') || (S.arrest && S.flags.endedOnScene)) return debrief(); $('hand').hidden = false; $('hand').querySelector('p').textContent = `${S.log.at(-1).text} Write it as you would say it.`; }
      $('play').hidden = true; $('list').hidden = true;
    }
  }

  const GROUPS = [['Scene', ['scene']], ['Ask', ['ask']], ['Look, feel, listen', ['exam']], ['Measure', ['meas']], ['Treat', ['treat', 'out']], ['Decide and call', ['do']]];
  function drawList() {
    const opts = [[null, 'Me, to the patient'], ['bystander', `Ask the ${K.bystander.toLowerCase()}`], ['partner', 'My partner does it']].filter(([v]) => v !== 'partner' || !E.S.flags.solo);
    if (who === 'partner' && E.S.flags.solo) who = null;
    $('who').innerHTML = opts.map(([v, n]) => `<button class="ghost" role="radio" aria-checked="${who === v}" data-w="${v || ''}">${n}</button>`).join('');
    const f = $('q').value.toLowerCase();
    $('items').innerHTML = GROUPS.map(([n, ks]) => { const l = window.EMT_INTENTS.filter((i) => ks.includes(i.kind) && (who !== 'bystander' || i.kind === 'ask') && (who !== 'partner' || i.kind !== 'ask') && (!f || (i.label + ' ' + i.phrases.join(' ')).toLowerCase().includes(f))).sort((a, b) => a.label.localeCompare(b.label)); return l.length ? `<h3>${n}</h3>` + l.map((i) => `<button data-i="${i.id}">${esc(K.say(i.label))}</button>`).join('') : ''; }).join('') || '<p>Nothing in the list matches.</p>';
  }

  function debrief() {
    over = true; const S = E.S, R = evaluate(E, $('ho').value), O = K.outcome(E), X = K.explain;
    const st = { done: 'Done', late: 'Late', missed: 'Missed' };
    const askedIds = new Set(S.acts.map((a) => a.id)), hit = (id) => askedIds.has(id);
    const why = (id) => K.expected.find((x) => [].concat(x.do).includes(id))?.why || '';
    const mine = S.acts.filter((a) => !/^(broad|arrive|leave$|skip|alsHere|leftHome)/.test(a.id)), good = new Set(K.expected.flatMap((x) => [].concat(x.do)));
    const tag = (a) => { const h = R.harm.find((x) => x.hit === a), row = R.rows.find((x) => x.state === 'late' && x.at === a.t && [].concat(x.do).includes(a.id)); return h || R.critical.some((c) => c.act === a.id) ? ['harm', 'Harmful'] : row ? ['late', 'Late'] : a.id === 'hint' ? ['', 'Hint'] : good.has(a.id) || ['do.go', 'do.waitals', 'move.chair'].includes(a.id) ? ['done', 'Right'] : a.id.startsWith('out') ? ['harm', 'Not in scope'] : ['', 'Extra']; };
    const name = (a) => (a.id === 'hint' ? 'Asked for a hint' : a.id === 'do.go' ? `Left for ${K.hospitals[a.dest].name}` : a.id === 'arriveScene' ? 'Arrived' : a.id.startsWith('move') ? K.move.options.find((o) => o.id === a.id).name : a.id === 'do.waitals' ? (S.flags.solo ? 'Waited for the ambulance' : 'Waited for ALS') : K.say(window.EMT.byId(a.id)?.label || a.id));
    const sec = (h, body, c = '') => `<section class="sec ${c}"><div class="in"><h2>${h}</h2>${body}</div></section>`;
    const ul = (l) => `<ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const listed = new Set(K.lists.flatMap(([, l]) => l)), missed = R.rows.filter((r) => r.state === 'late' || (r.state === 'missed' && (r.test || ![].concat(r.do).some((d) => listed.has(d)))));
    $('hand').hidden = true; $('play').hidden = true; $('app').className = 'over'; $('debrief').hidden = false; $('clock').textContent = mmss(S.t); $('sheetBtn').hidden = true;
    $('debrief').innerHTML = `<div class="hero"><div><h2>${esc(O.title)}</h2><p>${esc(O.text)}</p></div><div><div class="n">${R.score}</div><div class="v ${R.passed ? '' : 'bad'}">${R.passed ? 'out of 100. Passed' : R.critical.length ? 'out of 100. Not passed: critical error' : 'out of 100. 75 is a pass'}</div></div></div>` +
      sec('What it was: ' + esc(X.name[0].toLowerCase() + X.name.slice(1)), `<div class="two"><div>${X.what.map((p) => `<p>${esc(p)}</p>`).join('')}</div><div>${R.table.map((t) => `<div class="bar"><span>${t.name}</span><i style="--w:${(100 * t.got) / t.max}%"></i><span>${t.got} / ${t.max}</span></div>`).join('')}${R.harm.length ? `<p class="harm">${R.harm.map((h) => esc(h.name)).join(', ')}: minus ${R.harm.reduce((n, h) => n + (h.cost || 4), 0)}</p>` : ''}</div></div>`) +
      (R.critical.length ? sec(R.critical.length > 1 ? 'Critical errors' : 'Critical error', R.critical.map((c) => `<h3>${esc(c.name)}</h3><p>${esc(c.why)}</p>`).join(''), 'crit') : '') +
      sec('What you did, and what should have been done', `<div class="two"><div><h3>Your call</h3><ol class="r">${mine.map((a) => { const [c, n] = tag(a); return `<li><span>${a.phase === 'pre' ? 'Before' : mmss(a.t)}</span><span>${esc(name(a))}${a.by === 'partner' ? ' (partner)' : ''} <small class="${c}">${a.id === 'arriveScene' ? '' : n}</small></span></li>`; }).join('')}</ol></div><div><h3>A good call</h3><ol class="r">${(S.flags.solo ? X.idealSolo : X.ideal).map(([t, x]) => `<li><span>${mmss(t)}</span><span>${esc(x)}</span></li>`).join('')}</ol></div></div>`) +
      sec("What you asked, and what you didn't", `<div class="two">${K.lists.map(([n, ids]) => `<div><h3>${n}</h3><ul class="r">${ids.map((id) => { const h = hit(id); return `<li><span class="${h ? 'done' : 'missed'}">${h ? 'Done' : 'Missed'}</span><span>${esc(K.say(window.EMT.byId(id).label))}${h ? '' : `<small>${esc(K.sample(id, E))}</small><small>${esc(why(id))}</small>`}</span></li>`; }).join('')}</ul></div>`).join('')}</div>`) +
      sec('What else cost you points', missed.length || R.harm.length ? `<ul class="r">${R.harm.map((h) => `<li><span class="harm">Harmful</span><span>${esc(h.name)}<small>${esc(h.why)}</small></span></li>`).join('')}${missed.map((r) => `<li><span class="${r.state}">${st[r.state]}</span><span>${esc(r.name)}<small>${esc(r.why)}</small></span></li>`).join('')}</ul>` : '<p>Nothing else.</p>') +
      sec('The clues', `<div class="two"><div><h3>Pointed to it</h3>${ul(X.toward)}</div><div><h3>Pointed away from it</h3>${ul(X.away)}<h3>Only noise</h3>${ul(X.noise)}</div></div>`) +
      ($('hand').dataset.skip || E.did('leftHome') ? '' : sec('Your handover', `<div class="two"><div><h3>What you said</h3><blockquote>${esc($('ho').value.trim() || 'Nothing.')}</blockquote><ul class="r">${R.ho.map((h) => `<li><span class="${h.ok ? 'done' : 'missed'}">${h.ok ? 'Said' : 'Missing'}</span><span>${esc(h.label)}</span></li>`).join('')}</ul></div><div><h3>A good one</h3><blockquote>${esc(K.handover.model(E))}</blockquote></div></div>`)) +
      sec('How else this can look', `${ul(X.other)}<h3>Easy to mix up</h3><div class="scroll"><table><thead><tr>${X.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${X.table.rows.map((r) => `<tr>${r.map((c, i) => `<td data-l="${esc(X.table.head[i])}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`) +
      sec('Remember', `<ul class="take">${X.takeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><button id="again">Play again</button><p style="margin-top:20px;font-size:15px">Draft for feedback. Not yet reviewed by a clinician, and not a replacement for your protocol.</p>`);
    $('again').onclick = () => { $('sheetBtn').hidden = false; start(); keep(); scrollTo(0, 0); }; scrollTo(0, 0);
  }

  $('form').onsubmit = (e) => { e.preventDefault(); const v = $('cmd').value.trim(); if (v) { $('cmd').value = ''; step(['type', v]); } };
  $('next').onclick = () => step(E.S.phase === 'pre' ? ['in'] : E.S.phase === 'transit' ? ['skip'] : ['pick', 'do.waitals', null]);
  $('alone').onclick = () => step(['in', 1]);
  $('hint').onclick = () => step(['hint']);
  $('side').onclick = (e) => { const c = e.target.dataset.c; if (c) step(['choose', c]); };
  $('listBtn').onclick = () => { $('list').hidden = false; $('q').value = ''; drawList(); };
  $('listX').onclick = () => { $('list').hidden = true; $('listBtn').focus(); };
  $('q').oninput = drawList;
  $('who').onclick = (e) => { if (e.target.dataset.w !== undefined) { who = e.target.dataset.w || null; drawList(); } };
  $('items').onclick = (e) => { const i = e.target.dataset.i; if (i) { $('list').hidden = true; step(['pick', i, who]); $('cmd').focus({ preventScroll: true }); } };
  $('sheetBtn').onclick = () => $('sheet').classList.add('on'); $('sheetX').onclick = () => $('sheet').classList.remove('on');
  $('finish').onclick = () => { debrief(); keep(); }; $('ho').oninput = keep;
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('list').hidden = true; $('sheet').classList.remove('on'); } });
  $('bag').innerHTML = window.EMT_BAG.map((b) => `<li>${b}</li>`).join('');
  const h = window.claude?.hot; h?.ready ? h.ready((d) => start(d?.seed != null ? d : null)) : start(h?.data?.seed != null ? h.data : null);
}
