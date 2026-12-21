// Étape 3 : écran « Psychologique » (météo intérieure, respiration guidée, boîte à soucis)
(() => {
  const TP = {
    fr: {
      title: 'Psychologique', weather: 'Ma météo intérieure', howToday: "Comment est ton ciel aujourd'hui ?",
      wnames: ['Radieux', 'Doux', 'Nuageux', 'Pluvieux', 'Orageux'], emoTitle: 'Quel mot décrit le mieux ce que tu ressens ?',
      emo: ['Calme', 'Joie', 'Fatigue', 'Stress', 'Tristesse', 'Colère', 'Gratitude', 'Espoir'],
      topEmo: e => `Émotion la plus fréquente ce mois : ${e}`,
      breath: 'Respiration guidée', pat478: '4-7-8', patBox: 'Carrée', startB: 'Commencer', stopB: 'Arrêter',
      ready: 'Touche Commencer', phases: ['Inspire', 'Retiens', 'Expire', 'Retiens'], done: 'Bien joué, exercice terminé 🌸',
      worry: 'Boîte à soucis', hint: "Écris ce qui t'inquiète, puis fixe un rendez-vous avec ce souci. D'ici là, tu peux le laisser de côté.",
      wPh: 'Mon souci…', wMeet: 'Rendez-vous le', wAdd: 'Mettre dans la boîte', wEmpty: 'La boîte est vide pour le moment 🌸',
      wIn: n => `dans ${n} j`, wNow: "C'est le moment de faire le point ✨", wQ: "Que s'est-il vraiment passé ?",
      wR: ['Pas du tout arrivé', 'En partie', 'Arrivé'], wNote: 'Une note (facultatif)', wClosed: 'Soucis réglés',
      wStat: (a, b) => `${a} souci${a > 1 ? 's' : ''} sur ${b} ne se sont pas réalisés 🌸`,
    },
    ar: {
      title: 'النفسية', weather: 'طقسي الداخلي', howToday: 'كيف هي سماؤك اليوم؟',
      wnames: ['مشرق', 'لطيف', 'غائم', 'ماطر', 'عاصف'], emoTitle: 'أي كلمة تصف شعورك أكثر؟',
      emo: ['هدوء', 'فرح', 'تعب', 'توتر', 'حزن', 'غضب', 'امتنان', 'أمل'],
      topEmo: e => `أكثر شعور هذا الشهر: ${e}`,
      breath: 'التنفس الموجَّه', pat478: '4-7-8', patBox: 'المربّع', startB: 'ابدأ', stopB: 'إيقاف',
      ready: 'اضغط ابدأ', phases: ['شهيق', 'احبس', 'زفير', 'احبس'], done: 'انتهى التمرين 🌸',
      worry: 'صندوق الهموم', hint: 'اكتب ما يقلقك، ثم حدّد له موعدًا. وحتى ذلك الحين يمكنك تركه جانبًا.',
      wPh: 'همّي…', wMeet: 'الموعد في', wAdd: 'ضعه في الصندوق', wEmpty: 'الصندوق فارغ حاليًا 🌸',
      wIn: n => `بعد ${n} يوم`, wNow: 'حان وقت المراجعة ✨', wQ: 'ماذا حدث فعلًا؟',
      wR: ['لم يحدث إطلاقًا', 'حدث جزئيًا', 'حدث'], wNote: 'ملاحظة (اختياري)', wClosed: 'هموم انتهت',
      wStat: (a, b) => `${a} من ${b} هموم لم تتحقق 🌸`,
    },
  };
  const pp = () => TP[S.lang];
  const WX = [['☀️', '#FFE9A8'], ['🌤️', '#FFDCC2'], ['☁️', '#CDE3FF'], ['🌧️', '#DCCBF5'], ['⛈️', '#FFC8DD']];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
  const dleft = k => { const a = new Date(k + 'T00:00:00'), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
  const dateLbl = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { day: 'numeric', month: 'long' });
  const ON = () => tab === 'open:psycho';

  function py() {
    const x = S.psy = S.psy || {};
    x.mood = x.mood || {}; x.worries = x.worries || [];
    return x;
  }

  // --- Respiration guidée : [indice du mot, secondes, taille de la bulle] ---
  const PAT = {
    '478': [[0, 4, 1], [1, 7, 1], [2, 8, .6]],
    box: [[0, 4, 1], [1, 4, 1], [2, 4, .6], [3, 4, .6]],
  };
  const br = { run: false, pat: '478', t: null, tick: null, i: 0, cyc: 0 };
  function brStop(msg) {
    clearTimeout(br.t); clearInterval(br.tick); br.run = false;
    const b = $('#bubble'), l = $('#brLabel'), c = $('#brCount'), g = $('#brGo');
    if (b) { b.style.transition = 'transform .6s ease'; b.style.transform = 'scale(.6)'; }
    if (l) l.textContent = msg || pp().ready;
    if (c) c.textContent = '';
    if (g) g.textContent = pp().startB;
  }
  function brStep() {
    const seq = PAT[br.pat], b = $('#bubble');
    if (!br.run || !b) { brStop(); return; }
    if (br.i >= seq.length) {
      br.i = 0; br.cyc++;
      if (br.cyc >= 4) { brStop(pp().done); if (navigator.vibrate) navigator.vibrate(60); return; }
    }
    const [li, sec, sc] = seq[br.i];
    $('#brLabel').textContent = pp().phases[li];
    b.style.transition = `transform ${sec}s ease-in-out`;
    b.style.transform = `scale(${sc})`;
    let left = sec;
    $('#brCount').textContent = left;
    clearInterval(br.tick);
    br.tick = setInterval(() => { left--; const c = $('#brCount'); if (c && left > 0) c.textContent = left; }, 1000);
    br.i++;
    br.t = setTimeout(brStep, sec * 1000);
  }

  function view(v) {
    const x = py(), L = pp(), k = today(), cur = x.mood[k] || {};
    const loc = T[S.lang].loc, now = new Date(), y = now.getFullYear(), m = now.getMonth();

    // 1) Météo intérieure + calendrier du mois
    const heads = [0, 1, 2, 3, 4, 5, 6].map(i => `<b>${new Date(2026, 0, 5 + i).toLocaleDateString(loc, { weekday: 'narrow' })}</b>`).join('');
    const off = (new Date(y, m, 1).getDay() + 6) % 7, nd = new Date(y, m + 1, 0).getDate();
    let cells = '<span></span>'.repeat(off);
    const counts = {};
    for (let d = 1; d <= nd; d++) {
      const key = `${y}-${p2(m + 1)}-${p2(d)}`, md = x.mood[key];
      if (md && md.e !== undefined) counts[md.e] = (counts[md.e] || 0) + 1;
      const w = md && md.w != null ? WX[md.w] : null;
      cells += `<div class="cd ${key === k ? 't' : ''}" ${w ? `style="background:${w[1]}"` : ''}>${d}${w ? `<i>${w[0]}</i>` : ''}</div>`;
    }
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const moodCard = `<section class="card"><h3>🌤️ ${L.weather}</h3>
      <p class="hint">${L.howToday}</p>
      <div class="wx">${WX.map((w, i) => `<button data-wk="${i}" title="${L.wnames[i]}" aria-label="${L.wnames[i]}" class="${cur.w === i ? 'on' : ''}" style="--c:${w[1]}">${w[0]}</button>`).join('')}</div>
      <p class="hint" style="margin-top:12px">${L.emoTitle}</p>
      <div class="chips">${L.emo.map((e, i) => `<button data-em="${i}" class="${cur.e === i ? 'on' : ''}">${e}</button>`).join('')}</div>
      <p class="hint" style="margin-top:14px;text-align:center">${now.toLocaleDateString(loc, { month: 'long', year: 'numeric' })}</p>
      <div class="cal">${heads}${cells}</div>
      ${top !== undefined ? `<p class="empty" style="padding:10px 0 0">${L.topEmo(L.emo[top])}</p>` : ''}</section>`;

    // 2) Respiration guidée
    const breathCard = `<section class="card tas"><h3>🫧 ${L.breath}</h3>
      <div id="tg" style="margin-bottom:6px">
        <button data-pat="478" class="${br.pat === '478' ? 'on' : ''}">${L.pat478}</button>
        <button data-pat="box" class="${br.pat === 'box' ? 'on' : ''}">${L.patBox}</button></div>
      <div class="bwrap"><div id="bubble" class="bubble"></div></div>
      <div class="brtxt"><b id="brLabel">${L.ready}</b> <span id="brCount"></span></div>
      <button id="brGo" class="btn">${br.run ? L.stopB : L.startB}</button></section>`;

    // 3) Boîte à soucis
    const open = x.worries.filter(w => w.status === 'open').sort((a, b) => a.meet < b.meet ? -1 : 1);
    const closed = x.worries.filter(w => w.status === 'done');
    const openList = open.length
      ? '<ul>' + open.map(w => {
          const n = dleft(w.meet);
          if (n > 0) return `<li class="g" style="--c:#DCCBF5"><div><span>${esc(w.text)}</span><small>📅 ${dateLbl(w.meet)} · ${L.wIn(n)}</small></div>
            <button class="del" data-wdel="${w.id}" aria-label="×">×</button></li>`;
          return `<li class="g due" style="--c:#FFC8DD"><div><span>${esc(w.text)}</span><small>${L.wNow}</small><small>${L.wQ}</small>
            <input class="wnote" data-w="${w.id}" placeholder="${esc(L.wNote)}" maxlength="140">
            <div class="rr">${L.wR.map((r, i) => `<button data-wr="${w.id}:${i}">${['😌', '🤏', '😟'][i]} ${r}</button>`).join('')}</div></div>
            <button class="del" data-wdel="${w.id}" aria-label="×">×</button></li>`;
        }).join('') + '</ul>'
      : `<p class="empty">${L.wEmpty}</p>`;
    const notHappened = closed.filter(w => w.r === 0).length;
    const closedHtml = closed.length
      ? `<p class="empty" style="padding:10px 0 0">${L.wStat(notHappened, closed.length)}</p>
         <details style="margin-top:8px"><summary>${L.wClosed}</summary>${closed.slice().reverse().map(w =>
           `<div class="jr"><b>${esc(w.text)}</b><p>${['😌', '🤏', '😟'][w.r]} ${L.wR[w.r]}${w.note ? ' · ' + esc(w.note) : ''}</p></div>`).join('')}</details>`
      : '';
    const worryCard = `<section class="card"><h3>📦 ${L.worry}</h3><p class="hint">${L.hint}</p>${openList}
      <input id="wtext" placeholder="${esc(L.wPh)}" maxlength="140" style="margin-top:12px">
      <label class="lbl" style="margin-top:8px">${L.wMeet}<input id="wmeet" type="date" value="${addDays(k, 3)}" min="${k}"></label>
      <button id="wadd" class="btn">${L.wAdd}</button>${closedHtml}</section>`;

    v.innerHTML = moodCard + breathCard + worryCard;
  }

  function addWorry() {
    const text = $('#wtext').value.trim();
    if (!text) { $('#wtext').focus(); return; }
    py().worries.push({ id: Date.now(), text, meet: $('#wmeet').value || addDays(today(), 3), status: 'open', r: null, note: '' });
    save(); render();
  }

  const V = $('#view');
  V.addEventListener('click', e => {
    if (!ON()) return;
    const x = py(), k = today(), c = s => e.target.closest(s);
    if (c('[data-wk]')) { const m = x.mood[k] = x.mood[k] || {}; m.w = +c('[data-wk]').dataset.wk; save(); render(); }
    else if (c('[data-em]')) {
      const m = x.mood[k] = x.mood[k] || {}, i = +c('[data-em]').dataset.em;
      if (m.e === i) delete m.e; else m.e = i;
      save(); render();
    }
    else if (c('[data-pat]')) { brStop(); br.pat = c('[data-pat]').dataset.pat; render(); }
    else if (c('#brGo')) {
      if (br.run) brStop();
      else { br.run = true; br.i = 0; br.cyc = 0; $('#brGo').textContent = pp().stopB; brStep(); }
    }
    else if (c('#wadd')) addWorry();
    else if (c('[data-wdel]')) { const id = +c('[data-wdel]').dataset.wdel; x.worries = x.worries.filter(w => w.id !== id); save(); render(); }
    else if (c('[data-wr]')) {
      const [id, r] = c('[data-wr]').dataset.wr.split(':').map(Number), w = x.worries.find(z => z.id === id);
      if (w) {
        const inp = V.querySelector(`.wnote[data-w="${id}"]`);
        w.status = 'done'; w.r = r; w.note = inp ? inp.value.trim() : '';
        save(); render();
      }
    }
  });
  V.addEventListener('keydown', e => { if (ON() && e.key === 'Enter' && e.target.id === 'wtext') addWorry(); });

  SCREENS.psycho = { title: () => pp().title, view };
  render();
})();