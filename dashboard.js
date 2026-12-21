// Étape 7 : onglet « Bilan » (journée, année en fleurs, séries, à venir, sauvegarde)
(() => {
  const TD = {
    fr: {
      title: 'Mon bilan', flowerT: 'La fleur de ma journée', goals: 'Mes objectifs', gDay: 'Jour', gMonth: 'Mois', gYear: 'Année',
      cur: 'Série en cours', best: 'Meilleure série', active: 'Jours actifs', dayU: 'j',
      year: 'Mon année en fleurs', less: 'moins', more: 'plus',
      coming: 'Ce qui arrive', nothing: 'Rien de prévu pour le moment ✨', dminus: n => `J-${n}`, now: "Aujourd'hui",
      examP: 'Examen : ', projP: 'Projet : ', worryT: 'Faire le point sur un souci', letterT: 'Lettre à ouvrir', semT: 'Fin du semestre',
      backup: 'Sauvegarde', bHint: 'Tes données sont sur ce téléphone. Fais une sauvegarde de temps en temps pour ne rien perdre, ou pour les passer sur un autre appareil.',
      exp: '⬇️ Télécharger ma sauvegarde', imp: '⬆️ Restaurer une sauvegarde', impAsk: 'Remplacer toutes les données actuelles par cette sauvegarde ?',
      impBad: 'Ce fichier ne ressemble pas à une sauvegarde.', impOk: 'Sauvegarde restaurée ✨',
      install: "Installer sur l'écran d'accueil",
      instTxt: "Une fois l'application mise en ligne : sur Android (Chrome), touche ⋮ puis « Ajouter à l'écran d'accueil ». Sur iPhone (Safari), touche Partager puis « Sur l'écran d'accueil ».",
      st: {
        spirituel: (d, t) => t ? `${d}/${t} rituels` : 'Ajoute tes rituels', etudes: (m, r) => `${m} min · ${r} à réviser`,
        psycho: ok => ok ? 'Météo notée ✓' : 'Note ta météo', travail: (d, m) => m ? `${d}/${m} essentielles` : 'Choisis ton Top 3',
        growth: (d, t) => t ? `${d}/${t} habitudes` : 'Crée une habitude', soin: (c, g) => `${c}/${g} 💧`,
      },
    },
    ar: {
      title: 'ملخّصي', flowerT: 'زهرة يومي', goals: 'أهدافي', gDay: 'اليوم', gMonth: 'الشهر', gYear: 'السنة',
      cur: 'السلسلة الحالية', best: 'أفضل سلسلة', active: 'أيام نشطة', dayU: 'ي',
      year: 'سنتي بالزهور', less: 'أقل', more: 'أكثر',
      coming: 'ما هو قادم', nothing: 'لا شيء مخطط حاليًا ✨', dminus: n => `باقي ${n} يوم`, now: 'اليوم',
      examP: 'امتحان: ', projP: 'مشروع: ', worryT: 'مراجعة همّ', letterT: 'رسالة للفتح', semT: 'نهاية الفصل',
      backup: 'النسخ الاحتياطي', bHint: 'بياناتك محفوظة على هذا الهاتف. احتفظ بنسخة احتياطية من حين لآخر حتى لا تفقد شيئًا، أو لنقلها إلى جهاز آخر.',
      exp: '⬇️ تنزيل نسختي الاحتياطية', imp: '⬆️ استعادة نسخة احتياطية', impAsk: 'استبدال كل البيانات الحالية بهذه النسخة؟',
      impBad: 'هذا الملف لا يبدو نسخة احتياطية.', impOk: 'تمت استعادة النسخة ✨',
      install: 'التثبيت على الشاشة الرئيسية',
      instTxt: 'بعد نشر التطبيق على الإنترنت: في أندرويد (كروم) اضغط ⋮ ثم «إضافة إلى الشاشة الرئيسية». في آيفون (سفاري) اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».',
      st: {
        spirituel: (d, t) => t ? `${d}/${t} أوراد` : 'أضف أورادك', etudes: (m, r) => `${m} د · ${r} للمراجعة`,
        psycho: ok => ok ? 'تم تدوين طقسك ✓' : 'دوّن طقسك', travail: (d, m) => m ? `${d}/${m} أساسية` : 'اختر مهامّك الثلاث',
        growth: (d, t) => t ? `${d}/${t} عادات` : 'أنشئ عادة', soin: (c, g) => `${c}/${g} 💧`,
      },
    },
  };
  const td = () => TD[S.lang];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());
  const addDays = (k, n) => { const d = new Date(k + 'T12:00:00'); d.setDate(d.getDate() + n); return dk(d); };
  const dleft = k => { const a = new Date(k + 'T00:00:00'), b = new Date(); b.setHours(0, 0, 0, 0); return Math.round((a - b) / 864e5); };
  const ON = () => tab === 'bilan';
  const OFFS = [1, 3, 7, 21];
  const KEYS = Object.keys(D);

  // Pourcentage + texte du jour pour chaque domaine
  function today4(k) {
    const L = td(), out = {};
    const spi = S.spi || {}, rit = spi.rituals || [], lg = (spi.log || {})[k] || [];
    out.spirituel = { pct: rit.length ? rit.filter(r => lg.includes(r.id)).length / rit.length * 100 : 0, txt: L.st.spirituel(rit.filter(r => lg.includes(r.id)).length, rit.length) };
    const etu = S.etu || {}, mins = (etu.pomo || []).filter(p => p.d === k).reduce((a, p) => a + p.m, 0);
    const due = (etu.lessons || []).filter(l => { const i = OFFS.findIndex((_, j) => !(l.done || []).includes(j)); return i >= 0 && addDays(l.start, OFFS[i]) <= k; }).length;
    out.etudes = { pct: mins >= 25 ? 100 : mins > 0 ? 50 : 0, txt: L.st.etudes(mins, due) };
    const mood = ((S.psy || {}).mood || {})[k];
    out.psycho = { pct: mood ? 100 : 0, txt: L.st.psycho(!!mood) };
    const top = (((S.trv || {}).top || {})[k] || { main: [] }).main, td2 = top.filter(z => z.done).length;
    out.travail = { pct: top.length ? td2 / top.length * 100 : 0, txt: L.st.travail(td2, top.length) };
    const hb = (S.gro || {}).habits || [], hd = hb.filter(h => (h.log || {})[k]).length;
    out.growth = { pct: hb.length ? hd / hb.length * 100 : 0, txt: L.st.growth(hd, hb.length) };
    const soi = S.soi || {}, w = (soi.water || {})[k] || 0, g = soi.goalWater || 8;
    out.soin = { pct: Math.min(100, w / g * 100), txt: L.st.soin(w, g) };
    return out;
  }

  // Quels domaines ont eu de l'activité chaque jour
  function activity() {
    const A = {}, add = (d, key) => { if (d) (A[d] = A[d] || new Set()).add(key); };
    const spi = S.spi || {}, etu = S.etu || {}, psy = S.psy || {}, trv = S.trv || {}, gro = S.gro || {}, soi = S.soi || {};
    Object.entries(spi.log || {}).forEach(([d, l]) => l && l.length && add(d, 'spirituel'));
    (etu.pomo || []).forEach(p => add(p.d, 'etudes'));
    Object.keys(psy.mood || {}).forEach(d => add(d, 'psycho'));
    Object.entries(trv.top || {}).forEach(([d, t]) => t.main && t.main.some(z => z.done) && add(d, 'travail'));
    Object.entries(trv.close || {}).forEach(([d, c]) => (c.wins || []).some(Boolean) && add(d, 'travail'));
    (trv.deep || []).forEach(z => add(z.d, 'travail'));
    (gro.habits || []).forEach(h => Object.keys(h.log || {}).forEach(d => h.log[d] && add(d, 'growth')));
    (gro.chal || []).forEach(c => Object.keys(c.log || {}).forEach(d => c.log[d] && add(d, 'growth')));
    Object.entries(soi.water || {}).forEach(([d, n]) => n > 0 && add(d, 'soin'));
    Object.entries(soi.move || {}).forEach(([d, n]) => n > 0 && add(d, 'soin'));
    Object.entries((soi.rit || {}).log || {}).forEach(([d, l]) => l && l.length && add(d, 'soin'));
    return A;
  }

  function streaks(A, k) {
    let cur = 0, d = k;
    if (!A[d]) d = addDays(d, -1);
    while (cur < 800 && A[d]) { cur++; d = addDays(d, -1); }
    let best = 0, run = 0;
    for (let i = 364; i >= 0; i--) { if (A[addDays(k, -i)]) { run++; best = Math.max(best, run); } else run = 0; }
    return { cur, best };
  }

  function heat(A, k) {
    const y = new Date().getFullYear(), off = (new Date(y, 0, 1).getDay() + 6) % 7;
    const nd = (new Date(y + 1, 0, 1) - new Date(y, 0, 1)) / 864e5, weeks = Math.ceil((nd + off) / 7);
    let r = '';
    for (let i = 0; i < nd; i++) {
      const d = dk(new Date(y, 0, 1 + i)), n = A[d] ? A[d].size : 0, col = (i + off) % 7, wk = Math.floor((i + off) / 7);
      r += `<rect x="${wk * 8}" y="${col * 8}" width="6" height="6" rx="2" fill="${n ? '#F48FB1' : '#F6DCE9'}" fill-opacity="${n ? (.3 + .7 * n / 6).toFixed(2) : 1}" ${d === k ? 'stroke="#5A3E5C" stroke-width="1"' : ''}/>`;
    }
    return `<svg viewBox="0 0 ${weeks * 8} 56" class="heat" aria-hidden="true">${r}</svg>`;
  }

  function coming(k) {
    const L = td(), ev = [], add = (date, emoji, text, dom) => { const n = dleft(date); if (n <= 30) ev.push({ n, emoji, text, dom, date }); };
    ((S.etu || {}).subjects || []).forEach(s => s.exam && dleft(s.exam) >= 0 && add(s.exam, '📚', L.examP + s.name, 'etudes'));
    const g = (S.etu || {}).goal; if (g && g.end && dleft(g.end) >= 0) add(g.end, '🎯', L.semT, 'etudes');
    ((S.soi || {}).appts || []).filter(a => !a.done && dleft(a.date) >= 0).forEach(a => add(a.date, '🩺', a.title, 'soin'));
    ((S.soi || {}).dates || []).filter(m => !m.done && dleft(m.date) >= 0).forEach(m => add(m.date, '🌷', m.plan, 'soin'));
    ((S.trv || {}).projects || []).filter(p => p.due && dleft(p.due) >= 0).forEach(p => add(p.due, '📁', L.projP + p.name, 'travail'));
    ((S.psy || {}).worries || []).filter(w => w.status === 'open' && dleft(w.meet) <= 3).forEach(w => add(w.meet, '📦', L.worryT, 'psycho'));
    ((S.gro || {}).letters || []).filter(l => dleft(l.open) <= 7).forEach(l => add(l.open, '💌', L.letterT, 'growth'));
    return ev.sort((a, b) => a.n - b.n).slice(0, 8);
  }

  function view(v) {
    const L = td(), k = today(), T4 = today4(k), A = activity(), st = streaks(A, k), yr = String(new Date().getFullYear());

    // Fleur de la journée : un pétale par domaine
    const petals = KEYS.map((key, i) => {
      const p = T4[key].pct, op = p >= 100 ? 1 : p > 0 ? (.35 + .5 * p / 100).toFixed(2) : .15;
      return `<ellipse cx="60" cy="30" rx="14" ry="26" fill="${D[key][3]}" stroke="#fff" stroke-width="1.5" opacity="${op}" transform="rotate(${i * 60} 60 60)"/>`;
    }).join('');
    const avg = Math.round(KEYS.reduce((a, key) => a + T4[key].pct, 0) / KEYS.length);
    const hero = `<div class="hero"><svg viewBox="0 0 120 120" class="flower" aria-hidden="true">${petals}<circle cx="60" cy="60" r="16" fill="#FFE9A8"/></svg>
      <div><div class="big">${avg}%</div><p>${L.flowerT}</p></div></div>`;

    // Légende : à quel domaine correspond chaque pétale
    const legend = '<div class="legend">' + KEYS.map(key => `<span><i style="background:${D[key][3]}"></i>${D[key][2]} ${D[key][S.lang === 'ar' ? 1 : 0]}</span>`).join('') + '</div>';

    // Objectifs du jour / du mois / de l'année (écran principal)
    const bars = ['day', 'month', 'year'].map(lv => {
      const key = span(lv, 0).key, g = S.goals.filter(x => x.level === lv && x.key === key), n = g.filter(x => x.done).length;
      const pct = g.length ? Math.round(n / g.length * 100) : 0;
      return `<div style="margin-top:10px"><div class="hbh"><b style="flex:1">${L['g' + lv[0].toUpperCase() + lv.slice(1)]}</b><small>${n}/${g.length}</small></div><div class="bar"><i style="width:${pct}%"></i></div></div>`;
    }).join('');
    const goalsCard = `<section class="card"><h3>🎯 ${L.goals}</h3>${bars}</section>`;

    const activeDays = Object.keys(A).filter(d => d.startsWith(yr)).length;
    const yearCard = `<section class="card"><h3>🌸 ${L.year}</h3>
      <div class="kpis"><div class="kpi"><b>${st.cur}</b><small>${L.cur}</small></div><div class="kpi"><b>${st.best}</b><small>${L.best}</small></div><div class="kpi"><b>${activeDays}</b><small>${L.active}</small></div></div>
      ${heat(A, k)}<p class="hint" style="text-align:center;margin:6px 0 0">${L.less} ▫️▪️◼️ ${L.more}</p></section>`;

    const ev = coming(k);
    const comingCard = `<section class="card"><h3>🗓️ ${L.coming}</h3>
      ${ev.length ? ev.map(e => `<div class="ev" data-open="${e.dom}"><span>${e.emoji}</span><span>${esc(e.text)}</span><span class="pill">${e.n > 0 ? L.dminus(e.n) : L.now}</span></div>`).join('') : `<p class="empty">${L.nothing}</p>`}</section>`;

    const backupCard = `<section class="card"><h3>💾 ${L.backup}</h3><p class="hint">${L.bHint}</p>
      <button id="exp" class="btn">${L.exp}</button>
      <label class="btn soft" for="imp">${L.imp}</label><input id="imp" class="file" type="file" accept=".json,application/json">
      <details style="margin-top:12px"><summary>📲 ${L.install}</summary><p class="hint" style="margin-top:8px">${L.instTxt}</p></details></section>`;

    v.innerHTML = hero + legend + goalsCard + yearCard + comingCard + backupCard;
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(S)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `ma-vie-sauvegarde-${today()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  const V = $('#view');
  V.addEventListener('click', e => { if (ON() && e.target.closest('#exp')) exportData(); });
  V.addEventListener('change', e => {
    if (!ON() || e.target.id !== 'imp') return;
    const f = e.target.files[0]; if (!f) return;
    const rd = new FileReader();
    rd.onload = () => {
      try {
        const obj = JSON.parse(rd.result);
        if (!obj || typeof obj !== 'object' || !Array.isArray(obj.goals)) throw new Error('bad');
        if (!confirm(td().impAsk)) return;
        S = obj; S.lang = S.lang || 'fr';
        save(); applyLang(); render(); alert(td().impOk);
      } catch (err) { alert(td().impBad); }
    };
    rd.readAsText(f);
  });

  SCREENS.bilan = { title: () => td().title, view };
  render();
})();