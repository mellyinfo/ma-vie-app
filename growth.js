// Étape 5 : écran « Self-improvement » (habitudes, roue de vie, lettre, défi 30 jours, bibliothèque, mots)
(() => {
  const TG = {
    fr: {
      title: 'Self-improvement', habits: 'Mes habitudes', hName: 'Nouvelle habitude', hCue: 'Après… (ex : le petit-déjeuner)', hAdd: "Ajouter l'habitude",
      hEmpty: 'Aucune habitude pour le moment 🌸', streak: n => `${n} j de suite`, sure: 'Supprimer ?',
      wheel: 'Roue de vie', wHint: 'Note de 1 à 10 chaque domaine pour ce mois. La forme violette est le mois dernier.',
      areas: ['Spirituel', 'Études', 'Travail', 'Santé', 'Famille', 'Amis', 'Loisirs', 'Finances'], wAvg: a => `Moyenne du mois : ${a}/10`, wNone: 'Déplace un curseur pour commencer ce mois.',
      letter: 'Lettre à moi-même', lHint: 'Écris à la toi du futur. La lettre reste scellée jusqu\'à la date choisie.', lPh: 'Chère moi du futur…',
      lOpenOn: 'À ouvrir le', lSeal: 'Sceller la lettre', lIn: n => `dans ${n} j`, lSealed: d => `🔒 Scellée jusqu'au ${d}`, lReady: '💌 Prête à être ouverte',
      lOpenB: 'Ouvrir / fermer', lEmpty: "Aucune lettre pour l'instant.", q: ['3 mois', '6 mois', '1 an'],
      chal: 'Défi 30 jours', cName: 'Mon défi (ex : marcher 20 min)', cAdd: 'Lancer le défi', cEmpty: 'Aucun défi pour le moment.',
      cCount: (d, n) => `${d}/30 jours · jour ${n}`, cDone: 'Défi réussi ✨',
      books: 'Ma bibliothèque', bGoal: 'Objectif de livres cette année', bCount: (d, g) => `${d}${g ? '/' + g : ''} livre(s) terminé(s) cette année`,
      bTitle: 'Titre du livre', bPages: 'Pages', bAdd: 'Ajouter le livre', bRead: 'Pages lues', bFinish: 'Terminé ✓', bReopen: 'Rouvrir',
      qPh: 'Ajouter une citation…', bEmpty: 'Aucun livre pour le moment.', delItem: 'Supprimer',
      words: 'Carnet de mots', wWord: 'Le mot', wMean: 'Son sens', wAddB: 'Ajouter', langs: ['Arabe', 'Français', 'Anglais', 'Autre'], wEmpty: 'Aucun mot pour le moment.',
    },
    ar: {
      title: 'تطوير الذات', habits: 'عاداتي', hName: 'عادة جديدة', hCue: 'بعد… (مثال: الفطور)', hAdd: 'إضافة العادة',
      hEmpty: 'لا عادات حاليًا 🌸', streak: n => `${n} يوم متتالٍ`, sure: 'حذف؟',
      wheel: 'عجلة الحياة', wHint: 'قيّم كل مجال من 1 إلى 10 لهذا الشهر. الشكل البنفسجي هو الشهر الماضي.',
      areas: ['الروحانيات', 'الدراسة', 'العمل', 'الصحة', 'العائلة', 'الأصدقاء', 'الترفيه', 'المالية'], wAvg: a => `معدّل الشهر: ${a}/10`, wNone: 'حرّك أحد المؤشرات لتبدأ هذا الشهر.',
      letter: 'رسالة إلى نفسي', lHint: 'اكتب إلى نفسك في المستقبل. تبقى الرسالة مختومة حتى التاريخ الذي تختاره.', lPh: 'إلى نفسي في المستقبل…',
      lOpenOn: 'تُفتح في', lSeal: 'اختم الرسالة', lIn: n => `بعد ${n} يوم`, lSealed: d => `🔒 مختومة حتى ${d}`, lReady: '💌 جاهزة للفتح',
      lOpenB: 'فتح / إغلاق', lEmpty: 'لا رسائل حاليًا.', q: ['3 أشهر', '6 أشهر', 'سنة'],
      chal: 'تحدّي 30 يومًا', cName: 'تحدّيي (مثال: المشي 20 دقيقة)', cAdd: 'ابدأ التحدّي', cEmpty: 'لا تحدّيات حاليًا.',
      cCount: (d, n) => `${d}/30 يومًا · اليوم ${n}`, cDone: 'نجح التحدّي ✨',
      books: 'مكتبتي', bGoal: 'هدف الكتب هذه السنة', bCount: (d, g) => `${d}${g ? '/' + g : ''} كتاب منتهٍ هذه السنة`,
      bTitle: 'عنوان الكتاب', bPages: 'الصفحات', bAdd: 'إضافة الكتاب', bRead: 'الصفحات المقروءة', bFinish: 'تم ✓', bReopen: 'إعادة فتح',
      qPh: 'أضف اقتباسًا…', bEmpty: 'لا كتب حاليًا.', delItem: 'حذف',
      words: 'دفتر الكلمات', wWord: 'الكلمة', wMean: 'معناها', wAddB: 'إضافة', langs: ['العربية', 'الفرنسية', 'الإنجليزية', 'أخرى'], wEmpty: 'لا كلمات حاليًا.',
    },
  };
  const tg = () => TG[S.lang];
  const COLORS = ['#FFC8DD', '#DCCBF5', '#C9F0DE', '#CDE3FF', '#FFDCC2', '#FBCFE8'];
  const AEMO = ['🌙', '📚', '💼', '💪', '👨‍👩‍👧', '🤝', '🎨', '💰'];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
  const dleft = k => { const a = new Date(k + 'T00:00:00'), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
  const dfull = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { day: 'numeric', month: 'long', year: 'numeric' });
  const wd = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { weekday: 'narrow' });
  const ON = () => tab === 'open:growth';
  const OPEN = new Set(), LOPEN = new Set();

  function gr() {
    const x = S.gro = S.gro || {};
    x.habits = x.habits || []; x.wheel = x.wheel || {}; x.letters = x.letters || []; x.chal = x.chal || [];
    x.books = x.books || []; x.bgoal = x.bgoal || ''; x.words = x.words || [];
    return x;
  }
  const monthKey = (off = 0) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + off); return `${d.getFullYear()}-${p2(d.getMonth() + 1)}`; };

  function streak(h) {
    const d = new Date(); let k = dk(d);
    if (!h.log[k]) k = addDays(k, -1);
    let n = 0;
    while (n < 400 && h.log[k]) { n++; k = addDays(k, -1); }
    return n;
  }

  // Fleur radar de la roue de vie
  function radar(cur, prev) {
    const cx = 120, cy = 120, R = 88;
    const pt = (i, v) => { const a = (-90 + i * 45) * Math.PI / 180; return [cx + R * v / 10 * Math.cos(a), cy + R * v / 10 * Math.sin(a)]; };
    const poly = arr => arr.map((v, i) => pt(i, v).map(n => n.toFixed(1)).join(',')).join(' ');
    const rings = [2.5, 5, 7.5, 10].map(r => `<polygon points="${poly(Array(8).fill(r))}" fill="none" stroke="#F6DCE9" stroke-width="1.5"/>`).join('');
    const axes = AEMO.map((_, i) => { const [x, y] = pt(i, 10); return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#F6DCE9"/>`; }).join('');
    const labels = AEMO.map((e, i) => { const a = (-90 + i * 45) * Math.PI / 180; return `<text x="${(cx + 108 * Math.cos(a)).toFixed(1)}" y="${(cy + 108 * Math.sin(a)).toFixed(1)}" text-anchor="middle" dominant-baseline="central" font-size="15">${e}</text>`; }).join('');
    return `<svg viewBox="-10 -10 260 260" class="radar" aria-hidden="true">${rings}${axes}
      ${prev ? `<polygon points="${poly(prev)}" fill="#DCCBF5" fill-opacity=".35" stroke="#B79AE6" stroke-width="2" stroke-dasharray="4 3"/>` : ''}
      ${cur ? `<polygon points="${poly(cur)}" fill="#FFC8DD" fill-opacity=".6" stroke="#F48FB1" stroke-width="2.5"/>` : ''}${labels}</svg>`;
  }

  function view(v) {
    const x = gr(), L = tg(), k = today(), yr = String(new Date().getFullYear());

    // 1) Habitudes
    const days7 = [6, 5, 4, 3, 2, 1, 0].map(n => addDays(k, -n));
    const doneToday = x.habits.filter(h => h.log[k]).length;
    const habCard = `<section class="card"><h3><span>🌸 ${L.habits}</span><span class="pill">${doneToday}/${x.habits.length}</span></h3>
      ${x.habits.length ? x.habits.map(h => `<div class="hb" style="--c:${h.color}">
        <div class="hbh"><div><b>${esc(h.name)}</b>${h.cue ? `<small>⏰ ${esc(h.cue)}</small>` : ''}</div>
          <span class="pill">🌸 ${L.streak(streak(h))}</span><button class="del" data-hdel="${h.id}" aria-label="×">×</button></div>
        <div class="wk">${days7.map(d => `<button data-hd="${h.id}:${d}" class="${h.log[d] ? 'on' : ''} ${d === k ? 't' : ''}"><small>${wd(d)}</small><i></i></button>`).join('')}</div></div>`).join('')
        : `<p class="empty">${L.hEmpty}</p>`}
      <input id="hname" placeholder="${esc(L.hName)}" maxlength="60" style="margin-top:10px">
      <input id="hcue" placeholder="${esc(L.hCue)}" maxlength="80" style="margin-top:8px">
      <button id="hadd" class="btn">${L.hAdd}</button></section>`;

    // 2) Roue de vie
    const mk = monthKey(), cur = x.wheel[mk], prev = x.wheel[monthKey(-1)];
    const avg = cur ? (cur.reduce((a, b) => a + b, 0) / 8).toFixed(1) : null;
    const wheelCard = `<section class="card"><h3>🎡 ${L.wheel}</h3><p class="hint">${L.wHint}</p>${radar(cur, prev)}
      <p class="empty" style="padding:0 0 6px">${avg ? L.wAvg(avg) : L.wNone}</p>
      ${L.areas.map((a, i) => `<div class="sl"><span>${AEMO[i]} ${a}</span><b>${cur ? cur[i] : 5}</b>
        <input class="wl" data-i="${i}" type="range" min="1" max="10" step="1" value="${cur ? cur[i] : 5}"></div>`).join('')}</section>`;

    // 3) Lettre à moi-même
    const letters = x.letters.slice().sort((a, b) => a.open < b.open ? -1 : 1).map(l => {
      const n = dleft(l.open);
      return n > 0
        ? `<div class="jr"><b>${L.lSealed(dfull(l.open))}</b><small> · ${L.lIn(n)}</small><button class="del" data-ldel="${l.id}" aria-label="×">×</button></div>`
        : `<div class="jr"><b>${L.lReady}</b><small> · ${dfull(l.created)}</small><button class="del" data-ldel="${l.id}" aria-label="×">×</button>
            <p><button class="ghost2" data-lopen="${l.id}" style="margin:6px 0">${L.lOpenB}</button></p>
            ${LOPEN.has(l.id) ? `<p class="letter">${esc(l.text)}</p>` : ''}</div>`;
    }).join('');
    const letterCard = `<section class="card"><h3>💌 ${L.letter}</h3><p class="hint">${L.lHint}</p>
      <textarea id="ltext" placeholder="${esc(L.lPh)}" maxlength="3000"></textarea>
      <label class="lbl" style="margin-top:8px">${L.lOpenOn}<input id="lopen" type="date" value="${addDays(k, 90)}" min="${addDays(k, 1)}"></label>
      <div class="chips" style="margin-top:8px">${[90, 180, 365].map((n, i) => `<button data-lq="${n}">${L.q[i]}</button>`).join('')}</div>
      <button id="lseal" class="btn">${L.lSeal}</button>${letters || `<p class="empty">${L.lEmpty}</p>`}</section>`;

    // 4) Défi 30 jours
    const chalHtml = x.chal.map(c => {
      const nToday = 1 - dleft(c.start), done = Object.keys(c.log).filter(d => c.log[d]).length;
      let grid = '';
      for (let n = 1; n <= 30; n++) {
        const d = addDays(c.start, n - 1);
        grid += `<button class="pt ${c.log[d] ? 'on' : ''} ${n === nToday ? 't' : ''}" data-cd="${c.id}:${n}" ${n > nToday ? 'disabled' : ''}>${n}</button>`;
      }
      return `<div class="hb" style="--c:${c.color}"><div class="hbh"><div><b>${esc(c.name)}</b><small>${done >= 30 ? L.cDone : L.cCount(done, Math.max(1, nToday))}</small></div>
        <button class="del" data-cdel="${c.id}" aria-label="×">×</button></div><div class="g30">${grid}</div></div>`;
    }).join('');
    const chalCard = `<section class="card"><h3>🏁 ${L.chal}</h3>${chalHtml || `<p class="empty">${L.cEmpty}</p>`}
      <input id="cname" placeholder="${esc(L.cName)}" maxlength="80" style="margin-top:10px">
      <button id="cadd" class="btn">${L.cAdd}</button></section>`;

    // 5) Bibliothèque
    const finished = x.books.filter(b => b.done && (b.doneAt || '').startsWith(yr)).length;
    const booksHtml = x.books.map(b => {
      const pct = b.pages ? Math.min(100, Math.round(b.read / b.pages * 100)) : (b.done ? 100 : 0), id = `book:${b.id}`;
      return `<details class="sub" data-id="${id}" ${OPEN.has(id) ? 'open' : ''} style="--c:${b.color}">
        <summary><span>${b.done ? '✅ ' : '📖 '}${esc(b.title)}</span><small>${pct}%</small></summary>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <label class="lbl" style="margin-top:8px">${L.bRead} / ${b.pages || '?'}<input class="pg" data-b="${b.id}" type="number" min="0" value="${b.read}"></label>
        ${(b.quotes || []).map(q => `<div class="jr"><p>❝ ${esc(q.text)}</p><button class="del" data-qdel="${b.id}:${q.id}" aria-label="×">×</button></div>`).join('')}
        <div class="addrow"><input class="qin" data-b="${b.id}" placeholder="${esc(L.qPh)}" maxlength="300"><button data-qadd="${b.id}" aria-label="+">+</button></div>
        <button class="ghost2" data-bdone="${b.id}">${b.done ? L.bReopen : L.bFinish}</button>
        <button class="ghost2" data-bdel="${b.id}">${L.delItem}</button></details>`;
    }).join('');
    const bookCard = `<section class="card"><h3>📚 ${L.books}</h3>
      <label class="lbl">${L.bGoal}<input id="bgoal" type="number" min="0" placeholder="12" value="${x.bgoal}"></label>
      <p class="empty" style="padding:8px 0">${L.bCount(finished, x.bgoal)}</p>
      ${booksHtml || `<p class="empty">${L.bEmpty}</p>`}
      <input id="btitle" placeholder="${esc(L.bTitle)}" maxlength="100" style="margin-top:10px">
      <label class="lbl" style="margin-top:8px">${L.bPages}<input id="bpages" type="number" min="1"></label>
      <button id="badd" class="btn">${L.bAdd}</button></section>`;

    // 6) Carnet de mots
    const wordsCard = `<section class="card"><h3>🔤 ${L.words}</h3>
      <input id="wword" placeholder="${esc(L.wWord)}" maxlength="60">
      <input id="wmean" placeholder="${esc(L.wMean)}" maxlength="160" style="margin-top:8px">
      <select id="wlang" style="margin-top:8px">${L.langs.map((l, i) => `<option value="${i}">${l}</option>`).join('')}</select>
      <button id="wadd" class="btn">${L.wAddB}</button>
      ${x.words.length ? x.words.slice().reverse().slice(0, 40).map(w => `<div class="jr"><b>${esc(w.word)}</b> <span class="pill">${L.langs[w.lang]}</span>
        <button class="del" data-wdel="${w.id}" aria-label="×">×</button><p>${esc(w.mean)}</p></div>`).join('') : `<p class="empty">${L.wEmpty}</p>`}</section>`;

    v.innerHTML = habCard + wheelCard + letterCard + chalCard + bookCard + wordsCard;
  }

  // --- Actions ---
  const field = id => { const el = $(id), val = el.value.trim(); if (!val) el.focus(); return val; };
  function addHabit() {
    const name = field('#hname'); if (!name) return;
    const x = gr();
    x.habits.push({ id: Date.now(), name, cue: $('#hcue').value.trim(), color: COLORS[x.habits.length % COLORS.length], log: {} });
    save(); render();
  }
  function addChallenge() {
    const name = field('#cname'); if (!name) return;
    const x = gr();
    x.chal.push({ id: Date.now(), name, start: today(), color: COLORS[x.chal.length % COLORS.length], log: {} });
    save(); render();
  }
  function addBook() {
    const title = field('#btitle'); if (!title) return;
    const x = gr();
    x.books.push({ id: Date.now(), title, pages: parseInt($('#bpages').value) || 0, read: 0, done: false, doneAt: '', quotes: [], color: COLORS[x.books.length % COLORS.length] });
    save(); render();
  }
  function addWord() {
    const word = field('#wword'); if (!word) return;
    gr().words.push({ id: Date.now(), word, mean: $('#wmean').value.trim(), lang: +$('#wlang').value, d: today() });
    save(); render();
  }
  function addQuote(bid) {
    const inp = $(`.qin[data-b="${bid}"]`), text = inp && inp.value.trim();
    if (!text) { if (inp) inp.focus(); return; }
    const b = gr().books.find(z => z.id === +bid);
    if (b) { b.quotes.push({ id: Date.now(), text }); OPEN.add(`book:${bid}`); save(); render(); }
  }

  const V = $('#view');
  V.addEventListener('click', e => {
    if (!ON()) return;
    const x = gr(), c = s => e.target.closest(s);
    let el;
    if (c('#hadd')) addHabit();
    else if ((el = c('[data-hd]'))) {
      const [id, d] = el.dataset.hd.split(':'), h = x.habits.find(z => z.id === +id);
      if (h) { if (h.log[d]) delete h.log[d]; else h.log[d] = 1; save(); render(); }
    }
    else if ((el = c('[data-hdel]'))) { if (confirm(tg().sure)) { x.habits = x.habits.filter(z => z.id !== +el.dataset.hdel); save(); render(); } }
    else if ((el = c('[data-lq]'))) { $('#lopen').value = addDays(today(), +el.dataset.lq); }
    else if (c('#lseal')) {
      const text = field('#ltext'); if (!text) return;
      const open = $('#lopen').value || addDays(today(), 90);
      x.letters.push({ id: Date.now(), text, created: today(), open: open <= today() ? addDays(today(), 1) : open });
      save(); render();
    }
    else if ((el = c('[data-lopen]'))) { const id = +el.dataset.lopen; if (LOPEN.has(id)) LOPEN.delete(id); else LOPEN.add(id); render(); }
    else if ((el = c('[data-ldel]'))) { if (confirm(tg().sure)) { x.letters = x.letters.filter(z => z.id !== +el.dataset.ldel); save(); render(); } }
    else if (c('#cadd')) addChallenge();
    else if ((el = c('[data-cd]'))) {
      const [id, n] = el.dataset.cd.split(':').map(Number), ch = x.chal.find(z => z.id === id);
      if (ch) { const d = addDays(ch.start, n - 1); if (ch.log[d]) delete ch.log[d]; else ch.log[d] = 1; save(); render(); }
    }
    else if ((el = c('[data-cdel]'))) { if (confirm(tg().sure)) { x.chal = x.chal.filter(z => z.id !== +el.dataset.cdel); save(); render(); } }
    else if (c('#badd')) addBook();
    else if ((el = c('[data-qadd]'))) addQuote(el.dataset.qadd);
    else if ((el = c('[data-qdel]'))) {
      const [bid, qid] = el.dataset.qdel.split(':').map(Number), b = x.books.find(z => z.id === bid);
      if (b) { b.quotes = b.quotes.filter(q => q.id !== qid); OPEN.add(`book:${bid}`); save(); render(); }
    }
    else if ((el = c('[data-bdone]'))) {
      const b = x.books.find(z => z.id === +el.dataset.bdone);
      if (b) { b.done = !b.done; b.doneAt = b.done ? today() : ''; if (b.done && b.pages) b.read = b.pages; OPEN.add(`book:${b.id}`); save(); render(); }
    }
    else if ((el = c('[data-bdel]'))) { if (confirm(tg().sure)) { x.books = x.books.filter(z => z.id !== +el.dataset.bdel); save(); render(); } }
    else if (c('#wadd')) addWord();
    else if ((el = c('[data-wdel]'))) { x.words = x.words.filter(z => z.id !== +el.dataset.wdel); save(); render(); }
  });

  V.addEventListener('keydown', e => {
    if (!ON() || e.key !== 'Enter') return;
    const t = e.target;
    if (t.id === 'hname' || t.id === 'hcue') addHabit();
    else if (t.id === 'cname') addChallenge();
    else if (t.id === 'btitle') addBook();
    else if (t.id === 'wword' || t.id === 'wmean') addWord();
    else if (t.classList.contains('qin')) addQuote(t.dataset.b);
  });

  V.addEventListener('change', e => {
    if (!ON()) return;
    const x = gr(), t = e.target;
    if (t.classList.contains('wl')) {
      const mk = monthKey(); x.wheel[mk] = x.wheel[mk] || Array(8).fill(5);
      x.wheel[mk][+t.dataset.i] = +t.value; save(); render();
    }
    else if (t.id === 'bgoal') { x.bgoal = t.value ? Math.max(0, parseInt(t.value) || 0) : ''; save(); render(); }
    else if (t.classList.contains('pg')) {
      const b = x.books.find(z => z.id === +t.dataset.b);
      if (b) { b.read = Math.max(0, parseInt(t.value) || 0); OPEN.add(`book:${b.id}`); save(); render(); }
    }
  });

  V.addEventListener('toggle', e => {
    const id = e.target.dataset && e.target.dataset.id;
    if (!id || !ON()) return;
    if (e.target.open) OPEN.add(id); else OPEN.delete(id);
  }, true);

  SCREENS.growth = { title: () => tg().title, view };
  render();
})();