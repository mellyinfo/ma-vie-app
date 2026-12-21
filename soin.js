// Étape 6 : écran « Soin de soi » (rituels, eau/sommeil/mouvement, plaisirs, fierté, rendez-vous)
(() => {
  const TO = {
    fr: {
      title: 'Soin de soi', rit: 'Rituels du matin et du soir', morning: '☀️ Matin', evening: '🌙 Soir', rPh: 'Ajouter un rituel douceur…',
      rEmpty: 'Ajoute ton premier rituel.', streak: n => `${n} j de suite`, sure: 'Supprimer ?',
      daily: 'Eau, sommeil et mouvement', water: 'Eau', goal: 'Objectif (verres)', sleep: 'Sommeil de la nuit', bed: 'Coucher', wake: 'Lever',
      move: 'Mouvement (minutes)', weekT: 'Ma semaine',
      joys: 'Boîte à petits plaisirs', jPh: 'Un petit plaisir (un bain chaud, un thé…)', jDraw: '🎲 Tire-moi un plaisir', jEmpty: 'Ajoute quelques petits plaisirs, puis tires-en un au sort.',
      jar: 'Bocal de fierté', jarPh: 'Une fierté, ou une belle chose que je me dis…', jarDraw: '🫙 Sors-moi une fierté', jarEmpty: 'Le bocal est vide, dépose-y ta première fierté.', jarAll: 'Tout le bocal',
      appts: 'Rendez-vous bien-être', aPh: 'Médecin, coiffeur, dentiste…', aDate: 'Date', aAdd: 'Ajouter le rendez-vous', aEmpty: 'Aucun rendez-vous à venir.', aDone: 'Fait ✓', aDoneList: 'Rendez-vous faits',
      meet: 'Rendez-vous avec moi', mPh: 'Ma sortie pour moi (balade, café, film…)', mAdd: 'Planifier', mNote: "Mon petit bilan (comment c'était ?)", mEmpty: 'Aucun moment prévu pour toi.', mDoneB: "C'est fait ✨", mDoneList: 'Mes moments passés',
      dminus: n => `J-${n}`, dzero: "Aujourd'hui !", late: 'en retard',
    },
    ar: {
      title: 'الاهتمام بالنفس', rit: 'طقوس الصباح والمساء', morning: '☀️ الصباح', evening: '🌙 المساء', rPh: 'أضف طقسًا لطيفًا…',
      rEmpty: 'أضف أول طقس لك.', streak: n => `${n} يوم متتالٍ`, sure: 'حذف؟',
      daily: 'الماء والنوم والحركة', water: 'الماء', goal: 'الهدف (أكواب)', sleep: 'نوم الليلة الماضية', bed: 'النوم', wake: 'الاستيقاظ',
      move: 'الحركة (دقائق)', weekT: 'أسبوعي',
      joys: 'صندوق المسرّات الصغيرة', jPh: 'مسرّة صغيرة (حمّام دافئ، شاي…)', jDraw: '🎲 اختر لي مسرّة', jEmpty: 'أضف بعض المسرّات ثم اسحب واحدة عشوائيًا.',
      jar: 'برطمان الفخر', jarPh: 'شيء أفتخر به، أو كلمة طيبة أقولها لنفسي…', jarDraw: '🫙 أخرج لي فخرًا', jarEmpty: 'البرطمان فارغ، ضع فيه أول فخر لك.', jarAll: 'كل البرطمان',
      appts: 'مواعيد العناية', aPh: 'طبيب، حلاق، أسنان…', aDate: 'التاريخ', aAdd: 'إضافة الموعد', aEmpty: 'لا مواعيد قادمة.', aDone: 'تم ✓', aDoneList: 'مواعيد منتهية',
      meet: 'موعد مع نفسي', mPh: 'خروجتي مع نفسي (نزهة، قهوة، فيلم…)', mAdd: 'خطّط', mNote: 'ملخّصي (كيف كان؟)', mEmpty: 'لا لحظات مخططة لك.', mDoneB: 'تم ✨', mDoneList: 'لحظاتي الماضية',
      dminus: n => `باقي ${n} يوم`, dzero: 'اليوم!', late: 'متأخر',
    },
  };
  const to = () => TO[S.lang];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
  const dleft = k => { const a = new Date(k + 'T00:00:00'), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
  const dateLbl = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { day: 'numeric', month: 'long' });
  const wd = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { weekday: 'narrow' });
  const ON = () => tab === 'open:soin';
  const cd = n => { const L = to(); return n > 0 ? L.dminus(n) : n === 0 ? L.dzero : ''; };

  function so() {
    const x = S.soi = S.soi || {};
    x.rit = x.rit || { morning: [], evening: [], log: {} };
    x.water = x.water || {}; x.sleep = x.sleep || {}; x.move = x.move || {};
    x.goalWater = x.goalWater || 8;
    x.joys = x.joys || []; x.jar = x.jar || []; x.appts = x.appts || []; x.dates = x.dates || [];
    return x;
  }
  const sleepMin = d => {
    const s = so().sleep[d];
    if (!s || !s.bed || !s.wake) return null;
    const m = t => { const [h, mi] = t.split(':').map(Number); return h * 60 + mi; };
    return (m(s.wake) - m(s.bed) + 1440) % 1440;
  };
  const hm = m => m == null ? '–' : `${Math.floor(m / 60)}h${p2(m % 60)}`;

  function streak() {
    const r = so().rit, ids = [...r.morning, ...r.evening].map(z => z.id);
    if (!ids.length) return 0;
    const full = k => { const l = r.log[k] || []; return ids.every(i => l.includes(i)); };
    let k = today(); if (!full(k)) k = addDays(k, -1);
    let n = 0;
    while (n < 400 && full(k)) { n++; k = addDays(k, -1); }
    return n;
  }

  function view(v) {
    const x = so(), L = to(), k = today(), log = x.rit.log[k] || [];

    // 1) Rituels matin et soir
    const ritList = kind => x.rit[kind].length
      ? '<ul>' + x.rit[kind].map(r => `<li class="g ${log.includes(r.id) ? 'done' : ''}" style="--c:${kind === 'morning' ? '#FFDCC2' : '#DCCBF5'}">
          <button class="chk" data-rc="${r.id}">✓</button><div><span>${esc(r.name)}</span></div>
          <button class="del" data-rdel="${kind}:${r.id}" aria-label="×">×</button></li>`).join('') + '</ul>'
      : `<p class="empty" style="padding:8px">${L.rEmpty}</p>`;
    const ritBlock = kind => `<h4>${L[kind]}</h4>${ritList(kind)}
      <div class="addrow"><input class="rin" data-l="${kind}" placeholder="${esc(L.rPh)}" maxlength="80"><button data-radd="${kind}" aria-label="+">+</button></div>`;
    const ritCard = `<section class="card"><h3><span>🧴 ${L.rit}</span><span class="pill">🌸 ${L.streak(streak())}</span></h3>${ritBlock('morning')}${ritBlock('evening')}</section>`;

    // 2) Eau, sommeil, mouvement
    const count = x.water[k] || 0, goal = Math.min(16, x.goalWater), sl = x.sleep[k] || {};
    const days7 = [6, 5, 4, 3, 2, 1, 0].map(n => addDays(k, -n));
    const dailyCard = `<section class="card"><h3>💧 ${L.daily}</h3>
      <h4>${L.water} · ${count}/${x.goalWater}</h4>
      <div class="drops">${Array.from({ length: goal }, (_, i) => `<button class="drop ${i < count ? 'on' : ''}" data-dr="${i}" aria-label="${i + 1}">💧</button>`).join('')}</div>
      <label class="lbl" style="margin-top:8px">${L.goal}<input id="wgoal" type="number" min="1" max="16" value="${x.goalWater}"></label>
      <h4>😴 ${L.sleep} · ${hm(sleepMin(k))}</h4>
      <div class="two"><label class="lbl">${L.bed}<input class="tm" data-t="bed" type="time" value="${sl.bed || ''}"></label>
        <label class="lbl">${L.wake}<input class="tm" data-t="wake" type="time" value="${sl.wake || ''}"></label></div>
      <h4>🏃 ${L.move}</h4>
      <input id="mvin" type="number" min="0" value="${x.move[k] || ''}" placeholder="0">
      <div class="chips" style="margin-top:8px">${[10, 20, 30].map(n => `<button data-mv="${n}">+${n}</button>`).join('')}</div>
      <h4>${L.weekT}</h4>
      <div class="wkw">${days7.map(d => `<div class="wkd"><small>${wd(d)}</small><span>${x.water[d] || 0}💧</span><span>${hm(sleepMin(d))}</span><span>${x.move[d] || 0}′</span></div>`).join('')}</div></section>`;

    // 3) Petits plaisirs
    const joy = x.joys.find(j => j.id === x.lastJoy);
    const joyCard = `<section class="card"><h3>🧸 ${L.joys}</h3>
      ${joy ? `<div class="pick">✨ ${esc(joy.text)}</div>` : ''}
      ${x.joys.length ? `<button id="jdraw" class="btn">${L.jDraw}</button>` : `<p class="empty">${L.jEmpty}</p>`}
      ${x.joys.length ? '<ul style="margin-top:10px">' + x.joys.map(j => `<li class="g" style="--c:#FBCFE8"><div><span>${esc(j.text)}</span></div>
        <button class="del" data-jdel="${j.id}" aria-label="×">×</button></li>`).join('') + '</ul>' : ''}
      <div class="addrow"><input id="jin" placeholder="${esc(L.jPh)}" maxlength="100"><button id="jadd" aria-label="+">+</button></div></section>`;

    // 4) Bocal de fierté
    const pride = x.jar.find(j => j.id === x.lastJar);
    const jarCard = `<section class="card"><h3>🫙 ${L.jar}</h3>
      ${pride ? `<div class="pick">🌟 ${esc(pride.text)}</div>` : ''}
      ${x.jar.length ? `<button id="jardraw" class="btn">${L.jarDraw}</button>` : `<p class="empty">${L.jarEmpty}</p>`}
      <div class="addrow"><input id="jarin" placeholder="${esc(L.jarPh)}" maxlength="200"><button id="jaradd" aria-label="+">+</button></div>
      ${x.jar.length ? `<details style="margin-top:12px"><summary>${L.jarAll} (${x.jar.length})</summary>${x.jar.slice().reverse().slice(0, 30).map(j =>
        `<div class="jr"><small>${dateLbl(j.d)}</small><button class="del" data-jardel="${j.id}" aria-label="×">×</button><p>${esc(j.text)}</p></div>`).join('')}</details>` : ''}</section>`;

    // 5) Rendez-vous bien-être
    const up = x.appts.filter(a => !a.done).sort((a, b) => a.date < b.date ? -1 : 1), dn = x.appts.filter(a => a.done);
    const apptCard = `<section class="card"><h3>🩺 ${L.appts}</h3>
      ${up.length ? '<ul>' + up.map(a => { const n = dleft(a.date); return `<li class="g" style="--c:#C9F0DE"><div><span>${esc(a.title)}</span>
        <small>📅 ${dateLbl(a.date)} · ${n < 0 ? L.late : cd(n)}</small></div>
        <button class="ghost2" style="margin:0" data-adone="${a.id}">${L.aDone}</button><button class="del" data-adel="${a.id}" aria-label="×">×</button></li>`; }).join('') + '</ul>'
        : `<p class="empty">${L.aEmpty}</p>`}
      <input id="atitle" placeholder="${esc(L.aPh)}" maxlength="80" style="margin-top:10px">
      <label class="lbl" style="margin-top:8px">${L.aDate}<input id="adate" type="date" value="${addDays(k, 7)}" min="${k}"></label>
      <button id="aadd" class="btn">${L.aAdd}</button>
      ${dn.length ? `<details style="margin-top:12px"><summary>${L.aDoneList}</summary>${dn.slice().reverse().map(a =>
        `<div class="jr"><b>${esc(a.title)}</b> <small>${dateLbl(a.date)}</small><button class="del" data-adel="${a.id}" aria-label="×">×</button></div>`).join('')}</details>` : ''}</section>`;

    // 6) Rendez-vous avec moi
    const mu = x.dates.filter(m => !m.done).sort((a, b) => a.date < b.date ? -1 : 1), md = x.dates.filter(m => m.done);
    const meetCard = `<section class="card"><h3>🌷 ${L.meet}</h3>
      ${mu.length ? '<ul>' + mu.map(m => { const n = dleft(m.date), due = n <= 0; return `<li class="g ${due ? 'due' : ''}" style="--c:#FFC8DD"><div><span>${esc(m.plan)}</span>
        <small>📅 ${dateLbl(m.date)}${n > 0 ? ' · ' + cd(n) : ''}</small>
        ${due ? `<input class="mnote" data-m="${m.id}" placeholder="${esc(L.mNote)}" maxlength="200"><button class="ghost2" data-mdone="${m.id}">${L.mDoneB}</button>` : ''}</div>
        <button class="del" data-mdel="${m.id}" aria-label="×">×</button></li>`; }).join('') + '</ul>'
        : `<p class="empty">${L.mEmpty}</p>`}
      <input id="mplan" placeholder="${esc(L.mPh)}" maxlength="100" style="margin-top:10px">
      <label class="lbl" style="margin-top:8px">${L.aDate}<input id="mdate" type="date" value="${addDays(k, 3)}" min="${k}"></label>
      <button id="madd" class="btn">${L.mAdd}</button>
      ${md.length ? `<details style="margin-top:12px"><summary>${L.mDoneList}</summary>${md.slice().reverse().map(m =>
        `<div class="jr"><b>${esc(m.plan)}</b> <small>${dateLbl(m.date)}</small><button class="del" data-mdel="${m.id}" aria-label="×">×</button>${m.note ? `<p>💬 ${esc(m.note)}</p>` : ''}</div>`).join('')}</details>` : ''}</section>`;

    v.innerHTML = ritCard + dailyCard + joyCard + jarCard + apptCard + meetCard;
  }

  // --- Actions ---
  const val = id => { const el = $(id), t = el.value.trim(); if (!t) el.focus(); return t; };
  const ask = () => confirm(to().sure);
  function addRit(kind) {
    const inp = $(`.rin[data-l="${kind}"]`), name = inp && inp.value.trim();
    if (!name) { if (inp) inp.focus(); return; }
    so().rit[kind].push({ id: Date.now(), name }); save(); render();
  }
  function addJoy() { const t = val('#jin'); if (t) { so().joys.push({ id: Date.now(), text: t }); save(); render(); } }
  function addPride() { const t = val('#jarin'); if (t) { so().jar.push({ id: Date.now(), text: t, d: today() }); save(); render(); } }
  function addAppt() { const t = val('#atitle'); if (t) { so().appts.push({ id: Date.now(), title: t, date: $('#adate').value || addDays(today(), 7), done: false }); save(); render(); } }
  function addMeet() { const t = val('#mplan'); if (t) { so().dates.push({ id: Date.now(), plan: t, date: $('#mdate').value || addDays(today(), 3), done: false, note: '' }); save(); render(); } }
  const pick = list => list[Math.floor(Math.random() * list.length)];

  const V = $('#view');
  V.addEventListener('click', e => {
    if (!ON()) return;
    const x = so(), k = today(), c = s => e.target.closest(s);
    let el;
    if ((el = c('[data-radd]'))) addRit(el.dataset.radd);
    else if ((el = c('[data-rc]'))) {
      const l = x.rit.log[k] = x.rit.log[k] || [], id = +el.dataset.rc, i = l.indexOf(id);
      if (i < 0) l.push(id); else l.splice(i, 1);
      save(); render();
    }
    else if ((el = c('[data-rdel]'))) { const [kind, id] = el.dataset.rdel.split(':'); x.rit[kind] = x.rit[kind].filter(z => z.id !== +id); save(); render(); }
    else if ((el = c('[data-dr]'))) { const i = +el.dataset.dr, cur = x.water[k] || 0; x.water[k] = i + 1 === cur ? i : i + 1; save(); render(); }
    else if ((el = c('[data-mv]'))) { x.move[k] = (x.move[k] || 0) + +el.dataset.mv; save(); render(); }
    else if (c('#jadd')) addJoy();
    else if (c('#jdraw')) { x.lastJoy = pick(x.joys).id; save(); render(); }
    else if ((el = c('[data-jdel]'))) { x.joys = x.joys.filter(z => z.id !== +el.dataset.jdel); save(); render(); }
    else if (c('#jaradd')) addPride();
    else if (c('#jardraw')) { x.lastJar = pick(x.jar).id; save(); render(); }
    else if ((el = c('[data-jardel]'))) { x.jar = x.jar.filter(z => z.id !== +el.dataset.jardel); save(); render(); }
    else if (c('#aadd')) addAppt();
    else if ((el = c('[data-adone]'))) { const a = x.appts.find(z => z.id === +el.dataset.adone); if (a) a.done = true; save(); render(); }
    else if ((el = c('[data-adel]'))) { if (ask()) { x.appts = x.appts.filter(z => z.id !== +el.dataset.adel); save(); render(); } }
    else if (c('#madd')) addMeet();
    else if ((el = c('[data-mdone]'))) {
      const m = x.dates.find(z => z.id === +el.dataset.mdone), inp = V.querySelector(`.mnote[data-m="${el.dataset.mdone}"]`);
      if (m) { m.done = true; m.note = inp ? inp.value.trim() : ''; save(); render(); }
    }
    else if ((el = c('[data-mdel]'))) { if (ask()) { x.dates = x.dates.filter(z => z.id !== +el.dataset.mdel); save(); render(); } }
  });

  V.addEventListener('keydown', e => {
    if (!ON() || e.key !== 'Enter') return;
    const t = e.target;
    if (t.classList.contains('rin')) addRit(t.dataset.l);
    else if (t.id === 'jin') addJoy();
    else if (t.id === 'jarin') addPride();
    else if (t.id === 'atitle') addAppt();
    else if (t.id === 'mplan') addMeet();
  });

  V.addEventListener('change', e => {
    if (!ON()) return;
    const x = so(), k = today(), t = e.target;
    if (t.id === 'wgoal') { x.goalWater = Math.min(16, Math.max(1, parseInt(t.value) || 8)); save(); render(); }
    else if (t.classList.contains('tm')) { const s = x.sleep[k] = x.sleep[k] || {}; s[t.dataset.t] = t.value; save(); render(); }
    else if (t.id === 'mvin') { x.move[k] = Math.max(0, parseInt(t.value) || 0); save(); render(); }
  });

  SCREENS.soin = { title: () => to().title, view };
  render();
})();