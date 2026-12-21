// Étape 4 : écran « Travail » (Top 3, projets, travail profond, fermeture de journée, idées, compétences)
(() => {
  const TV = {
    fr: {
      title: 'Travail', top: 'Mon Top 3 du jour', topHint: "Les 3 premières tâches sont tes essentielles. Les suivantes vont dans « si j'ai le temps ».",
      topPh: 'Ajouter une tâche…', extraT: "Si j'ai le temps", ess: d => `${d} sur 3 essentielles faites`, success: 'Journée réussie ✨',
      leftover: t => `📌 Laissé pour aujourd'hui : ${t}`,
      projects: 'Mes projets', pName: 'Nom du projet', pDue: 'Date limite', pAdd: 'Ajouter le projet', stepPh: 'Ajouter une étape…',
      delItem: 'Supprimer', sure: 'Supprimer ?', pEmpty: 'Aucun projet pour le moment 🌸',
      dminus: n => `J-${n}`, dzero: "Aujourd'hui !", dpast: 'terminé',
      deep: 'Travail profond', free: 'Libre (sans projet)', start: 'Démarrer', pauseB: 'Pause', resetB: 'Réinitialiser',
      today: "Aujourd'hui", week: 'Cette semaine', min: 'min',
      close: 'Fermeture de journée', cWins: 'Mes 3 victoires du jour', cWinPh: 'Une victoire…', cTom: 'Ce que je laisse pour demain',
      cTomPh: 'Demain, je commence par…', journal: 'Mon carnet de victoires', jEmpty: 'Rien pour le moment.',
      ideas: "Carnet d'idées", iPh: "Une idée avant de l'oublier…", iAdd: 'Noter', iEmpty: 'Aucune idée notée pour le moment.',
      skills: "Compétences de l'année", kName: 'Une compétence à apprendre', kAdd: 'Ajouter la compétence', kEmpty: 'Aucune compétence pour le moment.',
    },
    ar: {
      title: 'العمل', top: 'أهمّ 3 مهام اليوم', topHint: 'أول 3 مهام هي الأساسية، والباقي يذهب إلى «إن توفّر الوقت».',
      topPh: 'أضف مهمة…', extraT: 'إن توفّر الوقت', ess: d => `${d} من 3 مهام أساسية أُنجزت`, success: 'يوم ناجح ✨',
      leftover: t => `📌 تركتُه لليوم: ${t}`,
      projects: 'مشاريعي', pName: 'اسم المشروع', pDue: 'الموعد النهائي', pAdd: 'إضافة المشروع', stepPh: 'أضف خطوة…',
      delItem: 'حذف', sure: 'حذف؟', pEmpty: 'لا مشاريع حاليًا 🌸',
      dminus: n => `باقي ${n} يوم`, dzero: 'اليوم!', dpast: 'انتهى',
      deep: 'العمل العميق', free: 'حرّ (بدون مشروع)', start: 'ابدأ', pauseB: 'إيقاف', resetB: 'إعادة',
      today: 'اليوم', week: 'هذا الأسبوع', min: 'د',
      close: 'إغلاق اليوم', cWins: 'انتصاراتي الثلاثة اليوم', cWinPh: 'إنجاز…', cTom: 'ما أتركه للغد',
      cTomPh: 'غدًا أبدأ بـ…', journal: 'دفتر انتصاراتي', jEmpty: 'لا شيء بعد.',
      ideas: 'دفتر الأفكار', iPh: 'فكرة قبل أن أنساها…', iAdd: 'تدوين', iEmpty: 'لا أفكار بعد.',
      skills: 'مهارات هذه السنة', kName: 'مهارة أريد تعلّمها', kAdd: 'إضافة المهارة', kEmpty: 'لا مهارات بعد.',
    },
  };
  const tr = () => TV[S.lang];
  const COLORS = ['#FFDCC2', '#DCCBF5', '#CDE3FF', '#C9F0DE', '#FFC8DD', '#FBCFE8'];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
  const dleft = k => { if (!k) return null; const a = new Date(k + 'T00:00:00'), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
  const dateLbl = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { day: 'numeric', month: 'long' });
  const fmt = m => m >= 60 ? `${Math.floor(m / 60)}h${p2(m % 60)}` : `${m} ${tr().min}`;
  const fmtT = s => `${p2(Math.floor(s / 60))}:${p2(s % 60)}`;
  const ON = () => tab === 'open:travail';
  const OPEN = new Set();

  function tv() {
    const x = S.trv = S.trv || {};
    x.top = x.top || {}; x.projects = x.projects || []; x.skills = x.skills || [];
    x.close = x.close || {}; x.deep = x.deep || []; x.ideas = x.ideas || [];
    return x;
  }
  const dayTop = () => { const t = tv().top, k = today(); return t[k] = t[k] || { main: [], extra: [] }; };
  const dayClose = () => { const c = tv().close, k = today(); return c[k] = c[k] || { wins: ['', '', ''], tom: '' }; };
  const minutesOf = pid => tv().deep.filter(z => z.pid === pid).reduce((a, z) => a + z.m, 0);

  // --- Minuteur de travail profond (continue si tu changes d'écran) ---
  const dp = { total: 1500, left: 1500, running: false, endAt: 0, t: null, pid: '' };
  function tick() {
    if (!dp.running) return;
    dp.left = Math.max(0, Math.round((dp.endAt - Date.now()) / 1000));
    const el = $('#dpTime');
    if (el && ON()) el.textContent = fmtT(dp.left);
    if (dp.left <= 0) finish();
  }
  function finish() {
    clearInterval(dp.t); dp.running = false;
    tv().deep.push({ d: today(), pid: dp.pid, m: dp.total / 60 }); save();
    dp.left = dp.total;
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    if (ON()) render();
  }
  const dpStart = () => { dp.endAt = Date.now() + dp.left * 1000; dp.running = true; clearInterval(dp.t); dp.t = setInterval(tick, 500); };
  const dpPause = () => { tick(); clearInterval(dp.t); dp.running = false; };
  const dpReset = () => { clearInterval(dp.t); dp.running = false; dp.left = dp.total; };

  // Liste de projets ou de compétences (même structure : nom, étapes, progression)
  function itemsHtml(kind) {
    const L = tr();
    return tv()[kind].map(p => {
      const n = p.steps.length, d = p.steps.filter(s => s.done).length, pct = n ? Math.round(d / n * 100) : 0;
      const lf = dleft(p.due), mins = kind === 'projects' ? minutesOf(p.id) : 0;
      const dl = lf === null ? '' : `📅 ${lf > 0 ? L.dminus(lf) : lf === 0 ? L.dzero : L.dpast}`;
      const id = `${kind}:${p.id}`;
      return `<details class="sub" data-id="${id}" ${OPEN.has(id) ? 'open' : ''} style="--c:${p.color}">
        <summary><span>${esc(p.name)}</span><small>${pct}% ${dl} ${mins ? '⏱ ' + fmt(mins) : ''}</small></summary>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <ul>${p.steps.map(s => `<li class="g ${s.done ? 'done' : ''}" style="--c:${p.color}">
          <button class="chk" data-st="${id}:${s.id}">✓</button><div><span>${esc(s.text)}</span></div>
          <button class="del" data-stdel="${id}:${s.id}" aria-label="×">×</button></li>`).join('')}</ul>
        <div class="addrow"><input class="sin" data-in="${id}" placeholder="${esc(L.stepPh)}" maxlength="100"><button data-sadd="${id}" aria-label="+">+</button></div>
        <button class="ghost2" data-idel="${id}">${L.delItem}</button></details>`;
    }).join('');
  }

  function view(v) {
    const x = tv(), L = tr(), k = today(), t = dayTop(), c = dayClose();

    // 1) Top 3 du jour
    const prev = x.close[addDays(k, -1)];
    const doneN = t.main.filter(z => z.done).length;
    const row = (z, kind, col) => `<li class="g ${z.done ? 'done' : ''}" style="--c:${col}"><button class="chk" data-tc="${kind}:${z.id}">✓</button>
      <div><span>${esc(z.text)}</span></div><button class="del" data-td="${kind}:${z.id}" aria-label="×">×</button></li>`;
    const topCard = `<section class="card"><h3>⭐ ${L.top} <span class="pill">${t.main.length === 3 && doneN === 3 ? L.success : L.ess(doneN)}</span></h3>
      ${prev && prev.tom ? `<p class="hint">${L.leftover(esc(prev.tom))}</p>` : ''}
      ${t.main.length ? '<ul>' + t.main.map(z => row(z, 'main', '#FFDCC2')).join('') + '</ul>' : ''}
      ${t.extra.length ? `<p class="hint" style="margin-top:12px">${L.extraT}</p><ul>${t.extra.map(z => row(z, 'extra', '#E9E3F3')).join('')}</ul>` : ''}
      <div class="addrow"><input id="tin" placeholder="${esc(L.topPh)}" maxlength="100"><button id="tadd" aria-label="+">+</button></div>
      <p class="hint" style="margin:8px 0 0">${L.topHint}</p></section>`;

    // 2) Projets
    const projCard = `<section class="card"><h3>📁 ${L.projects}</h3>
      ${x.projects.length ? itemsHtml('projects') : `<p class="empty">${L.pEmpty}</p>`}
      <input id="pname" placeholder="${esc(L.pName)}" maxlength="60" style="margin-top:10px">
      <label class="lbl" style="margin-top:8px">${L.pDue}<input id="pdue" type="date"></label>
      <button id="padd" class="btn">${L.pAdd}</button></section>`;

    // 3) Travail profond
    const opts = `<option value="">${L.free}</option>` + x.projects.map(p => `<option value="${p.id}" ${p.id === dp.pid ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
    const wk0 = addDays(k, -6);
    const todM = x.deep.filter(z => z.d === k).reduce((a, z) => a + z.m, 0), wkM = x.deep.filter(z => z.d >= wk0).reduce((a, z) => a + z.m, 0);
    const deepCard = `<section class="card tas"><h3>🎧 ${L.deep}</h3>
      <select id="dpSub">${opts}</select>
      <div class="chips" style="justify-content:center;margin-top:10px">${[25, 45, 60].map(m => `<button data-dur="${m}" class="${dp.total === m * 60 ? 'on' : ''}">${m} ${L.min}</button>`).join('')}</div>
      <div class="pm w"><div id="dpTime">${fmtT(dp.left)}</div></div>
      <div id="tg"><button id="dpGo" class="on">${dp.running ? L.pauseB : L.start}</button><button id="dpReset" class="ghost">${L.resetB}</button></div>
      <p class="empty">${L.today} : <b>${fmt(todM)}</b><br>${L.week} : <b>${fmt(wkM)}</b></p></section>`;

    // 4) Fermeture de journée
    const days = Object.keys(x.close).sort().reverse().filter(d => (x.close[d].wins || []).some(Boolean)).slice(0, 14);
    const journal = days.length
      ? days.map(d => `<div class="jr"><b>${dateLbl(d)}</b>${x.close[d].wins.filter(Boolean).map(w => `<p>🏆 ${esc(w)}</p>`).join('')}</div>`).join('')
      : `<p class="empty">${L.jEmpty}</p>`;
    const closeCard = `<section class="card"><h3>🌙 ${L.close}</h3><p class="hint">${L.cWins}</p>
      ${[0, 1, 2].map(i => `<input class="cw" data-i="${i}" value="${esc(c.wins[i] || '')}" placeholder="${esc(L.cWinPh)}" maxlength="140">`).join('')}
      <p class="hint" style="margin-top:12px">${L.cTom}</p>
      <input id="ctom" value="${esc(c.tom || '')}" placeholder="${esc(L.cTomPh)}" maxlength="140">
      <details style="margin-top:12px"><summary>🏆 ${L.journal}</summary>${journal}</details></section>`;

    // 5) Carnet d'idées
    const ideaCard = `<section class="card"><h3>💡 ${L.ideas}</h3>
      <div class="addrow" style="margin-top:0"><input id="iin" placeholder="${esc(L.iPh)}" maxlength="200"><button id="iadd" aria-label="+">+</button></div>
      ${x.ideas.length ? x.ideas.slice().reverse().slice(0, 20).map(i => `<div class="jr"><small>${dateLbl(i.d)}</small>
        <button class="del" data-idl="${i.id}" aria-label="×">×</button><p>${esc(i.text)}</p></div>`).join('') : `<p class="empty">${L.iEmpty}</p>`}</section>`;

    // 6) Compétences de l'année
    const skillCard = `<section class="card"><h3>🌱 ${L.skills}</h3>
      ${x.skills.length ? itemsHtml('skills') : `<p class="empty">${L.kEmpty}</p>`}
      <input id="kname" placeholder="${esc(L.kName)}" maxlength="60" style="margin-top:10px">
      <button id="kadd" class="btn">${L.kAdd}</button></section>`;

    v.innerHTML = topCard + projCard + deepCard + closeCard + ideaCard + skillCard;
  }

  // --- Actions ---
  function addTop() {
    const inp = $('#tin'), text = inp.value.trim();
    if (!text) { inp.focus(); return; }
    const t = dayTop();
    (t.main.length < 3 ? t.main : t.extra).push({ id: Date.now(), text, done: false });
    save(); render();
  }
  function addItem(kind) {
    const nameEl = $(kind === 'projects' ? '#pname' : '#kname'), name = nameEl.value.trim();
    if (!name) { nameEl.focus(); return; }
    const list = tv()[kind];
    list.push({ id: Date.now(), name, due: kind === 'projects' ? $('#pdue').value : '', color: COLORS[list.length % COLORS.length], steps: [] });
    save(); render();
  }
  function addStep(key) {
    const [kind, id] = key.split(':'), inp = $(`.sin[data-in="${key}"]`), text = inp && inp.value.trim();
    if (!text) { if (inp) inp.focus(); return; }
    const p = tv()[kind].find(z => z.id === +id);
    if (p) { p.steps.push({ id: Date.now(), text, done: false }); OPEN.add(key); save(); render(); }
  }
  function addIdea() {
    const inp = $('#iin'), text = inp.value.trim();
    if (!text) { inp.focus(); return; }
    tv().ideas.push({ id: Date.now(), text, d: today() });
    save(); render();
  }

  const V = $('#view');
  V.addEventListener('click', e => {
    if (!ON()) return;
    const x = tv(), c = s => e.target.closest(s);
    let el;
    if (c('#tadd')) addTop();
    else if ((el = c('[data-tc]'))) {
      const [kind, id] = el.dataset.tc.split(':'), z = dayTop()[kind].find(q => q.id === +id);
      if (z) z.done = !z.done; save(); render();
    }
    else if ((el = c('[data-td]'))) {
      const [kind, id] = el.dataset.td.split(':'), t = dayTop();
      t[kind] = t[kind].filter(q => q.id !== +id); save(); render();
    }
    else if (c('#padd')) addItem('projects');
    else if (c('#kadd')) addItem('skills');
    else if ((el = c('[data-sadd]'))) addStep(el.dataset.sadd);
    else if ((el = c('[data-st]'))) {
      const [kind, pid, sid] = el.dataset.st.split(':'), p = x[kind].find(z => z.id === +pid), s = p && p.steps.find(z => z.id === +sid);
      if (s) s.done = !s.done; OPEN.add(`${kind}:${pid}`); save(); render();
    }
    else if ((el = c('[data-stdel]'))) {
      const [kind, pid, sid] = el.dataset.stdel.split(':'), p = x[kind].find(z => z.id === +pid);
      if (p) p.steps = p.steps.filter(z => z.id !== +sid); OPEN.add(`${kind}:${pid}`); save(); render();
    }
    else if ((el = c('[data-idel]'))) {
      if (!confirm(tr().sure)) return;
      const [kind, id] = el.dataset.idel.split(':');
      x[kind] = x[kind].filter(z => z.id !== +id); save(); render();
    }
    else if (c('#iadd')) addIdea();
    else if ((el = c('[data-idl]'))) { x.ideas = x.ideas.filter(z => z.id !== +el.dataset.idl); save(); render(); }
    else if ((el = c('[data-dur]'))) { dpReset(); dp.total = +el.dataset.dur * 60; dp.left = dp.total; render(); }
    else if (c('#dpGo')) { dp.running ? dpPause() : dpStart(); render(); }
    else if (c('#dpReset')) { dpReset(); render(); }
  });

  V.addEventListener('keydown', e => {
    if (!ON() || e.key !== 'Enter') return;
    const t = e.target;
    if (t.id === 'tin') addTop();
    else if (t.id === 'pname') addItem('projects');
    else if (t.id === 'kname') addItem('skills');
    else if (t.id === 'iin') addIdea();
    else if (t.classList.contains('sin')) addStep(t.dataset.in);
  });

  V.addEventListener('change', e => {
    if (!ON()) return;
    const t = e.target;
    if (t.classList.contains('cw')) { dayClose().wins[+t.dataset.i] = t.value.trim(); save(); }
    else if (t.id === 'ctom') { dayClose().tom = t.value.trim(); save(); }
    else if (t.id === 'dpSub') dp.pid = t.value ? +t.value : '';
  });

  // Se souvenir des projets ouverts / fermés
  V.addEventListener('toggle', e => {
    const id = e.target.dataset && e.target.dataset.id;
    if (!id || !ON()) return;
    if (e.target.open) OPEN.add(id); else OPEN.delete(id);
  }, true);

  SCREENS.travail = { title: () => tr().title, view };
  render();
})();