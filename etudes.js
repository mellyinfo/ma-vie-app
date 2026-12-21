// Étape 2 : écran « Études » (objectif de moyenne, matières, Pomodoro, révisions espacées)
(() => {
  const TE = {
    fr: {
      title: 'Études', goal: 'Mon objectif du semestre', goalTarget: 'Moyenne visée (/20)', goalEnd: 'Fin du semestre',
      setGoal: 'Écris la moyenne que tu vises 🎯', curAvg: 'Moyenne actuelle', noGrades: 'Ajoute tes notes pour voir ta moyenne.',
      needed: x => `Il te faut ${x}/20 en moyenne dans les matières restantes.`,
      ok: 'Tu as déjà de quoi atteindre ton objectif, continue ✨', reachedAll: 'Objectif atteint ✨',
      below: "Un peu en dessous de ton objectif cette fois.",
      impossible: "Ce n'est plus atteignable avec les matières restantes : ajuste ton objectif.",
      left: n => n > 0 ? `J-${n} avant la fin du semestre` : n === 0 ? 'Dernier jour du semestre !' : 'Semestre terminé',
      subjects: 'Mes matières', subName: 'Nom de la matière', coef: 'Coef', exam: 'Examen', addSub: 'Ajouter la matière',
      subEmpty: 'Ajoute tes matières ci-dessous (avec leur coefficient).',
      dminus: n => `J-${n}`, dzero: "Aujourd'hui !", dpast: 'terminé',
      pomo: 'Minuteur Pomodoro', focus: 'Concentration', rest: 'Pause douce', start: 'Démarrer', pauseB: 'Pause',
      resetB: 'Réinitialiser', free: 'Libre (sans matière)', today: "Aujourd'hui", week: 'Cette semaine', min: 'min',
      review: 'Révisions espacées', toReview: "À réviser aujourd'hui", nothing: "Rien à réviser aujourd'hui ✨",
      lessonPh: 'Leçon étudiée (ex : Chapitre 3)', lessonAdd: 'Ajouter la leçon', myLessons: 'Mes leçons',
      next: d => `Prochaine révision : ${d}`, step: i => `Révision J+${[1, 3, 7, 21][i]}`, late: 'en retard', finished: 'Terminée ✓',
    },
    ar: {
      title: 'الدراسة', goal: 'هدفي لهذا الفصل', goalTarget: 'المعدّل المستهدف (من 20)', goalEnd: 'نهاية الفصل',
      setGoal: 'اكتب المعدّل الذي تطمح إليه 🎯', curAvg: 'معدّلي الحالي', noGrades: 'أضف نقاطك لترى معدّلك.',
      needed: x => `تحتاج إلى معدّل ${x}/20 في المواد المتبقية.`,
      ok: 'لديك ما يكفي لبلوغ هدفك، واصل ✨', reachedAll: 'تم بلوغ الهدف ✨',
      below: 'أقل قليلًا من هدفك هذه المرة.',
      impossible: 'لم يعد ممكنًا مع المواد المتبقية: عدّل هدفك.',
      left: n => n > 0 ? `باقي ${n} يوم على نهاية الفصل` : n === 0 ? 'آخر يوم في الفصل!' : 'انتهى الفصل',
      subjects: 'موادي', subName: 'اسم المادة', coef: 'المعامل', exam: 'الامتحان', addSub: 'إضافة المادة',
      subEmpty: 'أضف موادك بالأسفل (مع معاملاتها).',
      dminus: n => `باقي ${n} يوم`, dzero: 'اليوم!', dpast: 'انتهى',
      pomo: 'مؤقّت بومودورو', focus: 'تركيز', rest: 'استراحة', start: 'ابدأ', pauseB: 'إيقاف',
      resetB: 'إعادة', free: 'حرّ (بدون مادة)', today: 'اليوم', week: 'هذا الأسبوع', min: 'د',
      review: 'المراجعة المتباعدة', toReview: 'للمراجعة اليوم', nothing: 'لا شيء للمراجعة اليوم ✨',
      lessonPh: 'درس تمت دراسته (مثال: الفصل 3)', lessonAdd: 'إضافة الدرس', myLessons: 'دروسي',
      next: d => `المراجعة القادمة: ${d}`, step: i => `مراجعة بعد ${[1, 3, 7, 21][i]} يوم`, late: 'متأخرة', finished: 'اكتملت ✓',
    },
  };
  const te = () => TE[S.lang];
  const COLORS = ['#DCCBF5', '#CDE3FF', '#C9F0DE', '#FFDCC2', '#FFC8DD', '#FBCFE8'];
  const OFF = [1, 3, 7, 21];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
  const dleft = k => {
    if (!k) return null;
    const a = new Date(k + 'T00:00:00'), b = new Date(); b.setHours(0, 0, 0, 0);
    return Math.round((a - b) / 864e5);
  };
  const dateLbl = k => new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { day: 'numeric', month: 'long' });
  const fmt = m => m >= 60 ? `${Math.floor(m / 60)}h${p2(m % 60)}` : `${m} ${te().min}`;

  function ed() {
    const x = S.etu = S.etu || {};
    x.subjects = x.subjects || []; x.lessons = x.lessons || []; x.pomo = x.pomo || [];
    x.goal = x.goal || { target: null, end: '' };
    return x;
  }
  const subj = id => ed().subjects.find(s => s.id === id);

  // Moyenne pondérée par les coefficients + ce qu'il faut sur le reste
  function avg() {
    const s = ed().subjects, g = s.filter(z => z.grade != null), r = s.filter(z => z.grade == null);
    const sc = g.reduce((a, z) => a + z.grade * z.coef, 0), cw = g.reduce((a, z) => a + z.coef, 0);
    return { cur: cw ? sc / cw : null, sc, cw, cr: r.reduce((a, z) => a + z.coef, 0) };
  }

  // --- Minuteur Pomodoro (continue même si tu changes d'écran) ---
  const pm = { mode: 'work', left: 1500, running: false, endAt: 0, sid: '', t: null };
  const ON = () => tab === 'open:etudes';
  const fmtT = s => `${p2(Math.floor(s / 60))}:${p2(s % 60)}`;
  function tick() {
    if (!pm.running) return;
    pm.left = Math.max(0, Math.round((pm.endAt - Date.now()) / 1000));
    const el = $('#pmTime');
    if (el && ON()) el.textContent = fmtT(pm.left);
    if (pm.left <= 0) finish();
  }
  function finish() {
    clearInterval(pm.t); pm.running = false;
    if (pm.mode === 'work') { ed().pomo.push({ d: today(), sid: pm.sid, m: 25 }); save(); pm.mode = 'rest'; pm.left = 300; }
    else { pm.mode = 'work'; pm.left = 1500; }
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    if (ON()) render();
  }
  function pmStart() { pm.endAt = Date.now() + pm.left * 1000; pm.running = true; clearInterval(pm.t); pm.t = setInterval(tick, 500); }
  function pmPause() { tick(); clearInterval(pm.t); pm.running = false; }
  function pmReset() { clearInterval(pm.t); pm.running = false; pm.mode = 'work'; pm.left = 1500; }

  const nextStep = l => { const i = OFF.findIndex((_, j) => !l.done.includes(j)); return i < 0 ? null : { i, due: addDays(l.start, OFF[i]) }; };

  function view(v) {
    const x = ed(), L = te(), A = avg(), g = x.goal, k = today();

    // 1) Objectif du semestre
    let info = '';
    const lf = dleft(g.end);
    if (lf !== null) info += `<p class="empty">${L.left(lf)}</p>`;
    if (!g.target) info += `<p class="empty">${L.setGoal}</p>`;
    else if (A.cur === null) info += `<p class="empty">${L.noGrades}</p>`;
    else {
      const pct = Math.min(100, Math.round(A.cur / g.target * 100));
      let msg;
      if (A.cr > 0) {
        const need = (g.target * (A.cw + A.cr) - A.sc) / A.cr;
        msg = need <= 0 ? L.ok : need > 20 ? L.impossible : L.needed(Math.ceil(need * 10) / 10);
      } else msg = A.cur >= g.target ? L.reachedAll : L.below;
      info += `<p>${L.curAvg} : <b>${A.cur.toFixed(2)}</b> / 20 &nbsp;🎯 <b>${g.target}</b></p>
        <div class="bar"><i style="width:${pct}%"></i></div><p class="empty">${msg}</p>`;
    }
    const goalCard = `<section class="card"><h3>🎯 ${L.goal}</h3>
      <div class="two">
        <label class="lbl">${L.goalTarget}<input id="gtarget" type="number" min="0" max="20" step="0.5" placeholder="12" value="${g.target ?? ''}"></label>
        <label class="lbl">${L.goalEnd}<input id="gend" type="date" value="${g.end || ''}"></label>
      </div>${info}</section>`;

    // 2) Matières
    const subList = x.subjects.length
      ? '<ul>' + x.subjects.map(s => {
          const n = dleft(s.exam);
          const ex = n === null ? '' : `📅 ${n > 0 ? L.dminus(n) : n === 0 ? L.dzero : L.dpast}`;
          return `<li class="g" style="--c:${s.color}"><div><span>${esc(s.name)} <small>${L.coef} ${s.coef}</small></span><small>${ex}</small></div>
            <input class="note" data-sid="${s.id}" type="number" min="0" max="20" step="0.25" placeholder="/20" value="${s.grade ?? ''}">
            <button class="del" data-sdel="${s.id}" aria-label="×">×</button></li>`;
        }).join('') + '</ul>'
      : `<p class="empty">${L.subEmpty}</p>`;
    const subCard = `<section class="card"><h3>📚 ${L.subjects}</h3>${subList}
      <input id="sname" placeholder="${esc(L.subName)}" maxlength="50" style="margin-top:12px">
      <div class="two" style="margin-top:8px">
        <label class="lbl">${L.coef}<input id="scoef" type="number" min="0.5" step="0.5" value="1"></label>
        <label class="lbl">${L.exam}<input id="sexam" type="date"></label>
      </div><button id="sadd" class="btn">${L.addSub}</button></section>`;

    // 3) Pomodoro
    const opts = `<option value="">${L.free}</option>` + x.subjects.map(s => `<option value="${s.id}" ${String(s.id) === String(pm.sid) ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
    const tod = x.pomo.filter(p => p.d === k), wk0 = addDays(k, -6);
    const todMin = tod.reduce((a, p) => a + p.m, 0), wkMin = x.pomo.filter(p => p.d >= wk0).reduce((a, p) => a + p.m, 0);
    const pomoCard = `<section class="card tas"><h3>🍅 ${L.pomo}</h3>
      <select id="pmSub">${opts}</select>
      <div class="pm"><small>${pm.mode === 'work' ? L.focus : L.rest}</small><div id="pmTime">${fmtT(pm.left)}</div></div>
      <div id="tg"><button id="pmGo" class="on">${pm.running ? L.pauseB : L.start}</button><button id="pmReset" class="ghost">${L.resetB}</button></div>
      <p class="empty">${L.today} : <b>${fmt(todMin)}</b> ${'🌸'.repeat(Math.min(tod.length, 12))}<br>${L.week} : <b>${fmt(wkMin)}</b></p></section>`;

    // 4) Révisions espacées
    const due = x.lessons.map(l => ({ l, s: nextStep(l) })).filter(o => o.s && o.s.due <= k).sort((a, b) => a.s.due < b.s.due ? -1 : 1);
    const dueList = due.length
      ? '<ul>' + due.map(({ l, s }) => {
          const sb = subj(l.sid);
          return `<li class="g" style="--c:${sb ? sb.color : '#DCCBF5'}"><button class="chk" data-rv="${l.id}:${s.i}">✓</button>
            <div><span>${esc(l.title)}</span><small>${sb ? esc(sb.name) + ' · ' : ''}${L.step(s.i)}${s.due < k ? ' · ' + L.late : ''}</small></div></li>`;
        }).join('') + '</ul>'
      : `<p class="empty">${L.nothing}</p>`;
    const lessons = x.lessons.slice().reverse().map(l => {
      const s = nextStep(l), sb = subj(l.sid);
      return `<div class="jr"><b>${esc(l.title)}</b> <small>${sb ? esc(sb.name) : ''}</small>
        <button class="del" data-ldel="${l.id}" aria-label="×">×</button>
        <p>${OFF.map((_, j) => `<i class="dot ${l.done.includes(j) ? 'on' : ''}"></i>`).join('')} ${s ? L.next(dateLbl(s.due)) : L.finished}</p></div>`;
    }).join('');
    const revCard = `<section class="card"><h3>🔁 ${L.review}</h3><p class="empty" style="padding:0 0 8px">${L.toReview}</p>${dueList}
      <input id="lname" placeholder="${esc(L.lessonPh)}" maxlength="80" style="margin-top:12px">
      <select id="lsub" style="margin-top:8px">${`<option value="">${L.free}</option>` + x.subjects.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select>
      <button id="ladd" class="btn">${L.lessonAdd}</button>
      ${x.lessons.length ? `<details style="margin-top:12px"><summary>${L.myLessons}</summary>${lessons}</details>` : ''}</section>`;

    v.innerHTML = goalCard + subCard + pomoCard + revCard;
  }

  function addSubject() {
    const name = $('#sname').value.trim();
    if (!name) { $('#sname').focus(); return; }
    const x = ed(), coef = Math.max(0.5, parseFloat($('#scoef').value) || 1);
    x.subjects.push({ id: Date.now(), name, coef, exam: $('#sexam').value, grade: null, color: COLORS[x.subjects.length % COLORS.length] });
    save(); render();
  }
  function addLesson() {
    const title = $('#lname').value.trim();
    if (!title) { $('#lname').focus(); return; }
    const sid = $('#lsub').value;
    ed().lessons.push({ id: Date.now(), title, sid: sid ? +sid : '', start: today(), done: [] });
    save(); render();
  }

  const V = $('#view');
  V.addEventListener('click', e => {
    if (!ON()) return;
    const x = ed(), c = s => e.target.closest(s);
    if (c('#sadd')) addSubject();
    else if (c('#ladd')) addLesson();
    else if (c('[data-sdel]')) { const id = +c('[data-sdel]').dataset.sdel; x.subjects = x.subjects.filter(s => s.id !== id); save(); render(); }
    else if (c('[data-ldel]')) { const id = +c('[data-ldel]').dataset.ldel; x.lessons = x.lessons.filter(l => l.id !== id); save(); render(); }
    else if (c('[data-rv]')) {
      const [id, i] = c('[data-rv]').dataset.rv.split(':').map(Number), l = x.lessons.find(z => z.id === id);
      if (l && !l.done.includes(i)) l.done.push(i);
      save(); render();
    }
    else if (c('#pmGo')) { pm.running ? pmPause() : pmStart(); render(); }
    else if (c('#pmReset')) { pmReset(); render(); }
  });

  V.addEventListener('keydown', e => {
    if (!ON() || e.key !== 'Enter') return;
    if (e.target.id === 'sname') addSubject();
    else if (e.target.id === 'lname') addLesson();
  });

  V.addEventListener('change', e => {
    if (!ON()) return;
    const x = ed(), t = e.target;
    if (t.id === 'gtarget') { const n = parseFloat(t.value); x.goal.target = isNaN(n) ? null : Math.min(20, Math.max(0, n)); save(); render(); }
    else if (t.id === 'gend') { x.goal.end = t.value; save(); render(); }
    else if (t.classList.contains('note')) {
      const s = subj(+t.dataset.sid), n = parseFloat(t.value);
      if (s) { s.grade = isNaN(n) ? null : Math.min(20, Math.max(0, n)); save(); render(); }
    }
    else if (t.id === 'pmSub') pm.sid = t.value ? +t.value : '';
  });

  SCREENS.etudes = { title: () => te().title, view };
  render();
})();