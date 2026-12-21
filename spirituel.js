// Étape 1 : écran « Spirituel » (rituels, tasbih, intention, gratitude, carnet)
(() => {
  const TS = {
    fr: {
      title: 'Spirituel', intent: 'Mon intention du jour', intentPh: "Aujourd'hui, mon intention est…",
      rituals: 'Mes rituels du jour', ritPh: 'Ajouter un rituel (prière, wird, adhkar…)',
      streak: n => `${n} ${n > 1 ? 'jours' : 'jour'} de suite`, ritEmpty: 'Ajoute ton premier rituel ci-dessous.',
      tasbih: 'Tasbih', reset: 'Remise à zéro', reached: 'Cible atteinte ✨',
      grat: 'Gratitude du soir', gratPh: 'Merci pour…', journal: 'Mon carnet', jEmpty: 'Rien pour le moment.',
    },
    ar: {
      title: 'الروحانيات', intent: 'نيّتي لهذا اليوم', intentPh: 'نيّتي اليوم هي…',
      rituals: 'أورادي اليومية', ritPh: 'أضف وردًا (صلاة، قرآن، أذكار…)',
      streak: n => `${n} يوم متتالٍ`, ritEmpty: 'أضف أول ورد لك بالأسفل.',
      tasbih: 'المسبحة', reset: 'تصفير', reached: 'تم بلوغ الهدف ✨',
      grat: 'امتنان المساء', gratPh: 'أشكر على…', journal: 'دفتري', jEmpty: 'لا شيء بعد.',
    },
  };
  const ts = () => TS[S.lang];
  const dk = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
  const today = () => dk(new Date());

  function sp() {
    const x = S.spi = S.spi || {};
    x.rituals = x.rituals || []; x.log = x.log || {};
    x.tasbih = x.tasbih || { count: 0, target: 33 };
    x.intent = x.intent || {}; x.grat = x.grat || {};
    return x;
  }

  // Jours de suite où tous les rituels sont faits (aujourd'hui compte s'il est complet)
  function streak() {
    const x = sp();
    if (!x.rituals.length) return 0;
    const ids = x.rituals.map(r => r.id);
    const full = k => { const l = x.log[k] || []; return ids.every(i => l.includes(i)); };
    const d = new Date();
    if (!full(dk(d))) d.setDate(d.getDate() - 1);
    let n = 0;
    while (n < 366 && full(dk(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }

  function journal() {
    const x = sp(), L = ts();
    const days = [...new Set([...Object.keys(x.intent), ...Object.keys(x.grat)])].sort().reverse().slice(0, 14);
    const rows = days.map(k => {
      const i = x.intent[k], g = (x.grat[k] || []).filter(Boolean);
      if (!i && !g.length) return '';
      const lbl = new Date(k + 'T12:00:00').toLocaleDateString(T[S.lang].loc, { day: 'numeric', month: 'long' });
      return `<div class="jr"><b>${lbl}</b>${i ? `<p>🌙 ${esc(i)}</p>` : ''}${g.map(z => `<p>🌷 ${esc(z)}</p>`).join('')}</div>`;
    }).join('');
    return rows || `<p class="empty">${L.jEmpty}</p>`;
  }

  function view(v) {
    const x = sp(), k = today(), L = ts(), done = x.log[k] || [], g = x.grat[k] || ['', '', ''];
    const list = x.rituals.length
      ? '<ul>' + x.rituals.map(r => `<li class="g ${done.includes(r.id) ? 'done' : ''}" style="--c:#DCCBF5">
          <button class="chk" data-rit="${r.id}">✓</button><div><span>${esc(r.name)}</span></div>
          <button class="del" data-rdel="${r.id}">×</button></li>`).join('') + '</ul>'
      : `<p class="empty">${L.ritEmpty}</p>`;
    v.innerHTML = `
      <section class="card"><h3>🌙 ${L.intent}</h3>
        <input id="intent" value="${esc(x.intent[k] || '')}" placeholder="${esc(L.intentPh)}" maxlength="140"></section>
      <section class="card"><h3><span>✨ ${L.rituals}</span><span class="pill">🌸 ${L.streak(streak())}</span></h3>
        ${list}
        <div class="addrow"><input id="rname" placeholder="${esc(L.ritPh)}" maxlength="60"><button id="radd" aria-label="+">+</button></div></section>
      <section class="card tas"><h3>📿 ${L.tasbih}</h3>
        <button id="tap" class="tap"><b id="cnt">${x.tasbih.count}</b><small>/ ${x.tasbih.target}</small></button>
        <p id="tmsg" class="empty">${x.tasbih.count >= x.tasbih.target ? L.reached : ''}</p>
        <div id="tg">${[33, 99, 100].map(n => `<button data-tg="${n}" class="${x.tasbih.target === n ? 'on' : ''}">${n}</button>`).join('')}
          <button id="treset" class="ghost">${L.reset}</button></div></section>
      <section class="card"><h3>🌷 ${L.grat}</h3>
        ${[0, 1, 2].map(i => `<input class="gr" data-i="${i}" value="${esc(g[i] || '')}" placeholder="${esc(L.gratPh)}" maxlength="140">`).join('')}</section>
      <details class="card"><summary>📖 ${L.journal}</summary>${journal()}</details>`;
  }

  function addRit() {
    const n = $('#rname').value.trim();
    if (!n) { $('#rname').focus(); return; }
    sp().rituals.push({ id: Date.now(), name: n });
    save(); render();
  }

  const V = $('#view'), ON = () => tab === 'open:spirituel';

  V.addEventListener('click', e => {
    if (!ON()) return;
    const x = sp(), k = today();
    const r = e.target.closest('[data-rit]'), rd = e.target.closest('[data-rdel]'), tg = e.target.closest('[data-tg]');
    if (r) {
      const l = x.log[k] = x.log[k] || [], id = +r.dataset.rit, i = l.indexOf(id);
      if (i < 0) l.push(id); else l.splice(i, 1);
      save(); render();
    } else if (rd) {
      const id = +rd.dataset.rdel;
      x.rituals = x.rituals.filter(z => z.id !== id);
      save(); render();
    } else if (e.target.closest('#radd')) addRit();
    else if (e.target.closest('#tap')) {
      x.tasbih.count++; save();
      $('#cnt').textContent = x.tasbih.count;
      $('#tmsg').textContent = x.tasbih.count >= x.tasbih.target ? ts().reached : '';
      if (navigator.vibrate) navigator.vibrate(12);
    } else if (tg) { x.tasbih.target = +tg.dataset.tg; save(); render(); }
    else if (e.target.closest('#treset')) { x.tasbih.count = 0; save(); render(); }
  });

  V.addEventListener('keydown', e => { if (ON() && e.key === 'Enter' && e.target.id === 'rname') addRit(); });

  V.addEventListener('change', e => {
    if (!ON()) return;
    const x = sp(), k = today();
    if (e.target.id === 'intent') { x.intent[k] = e.target.value.trim(); save(); }
    else if (e.target.classList.contains('gr')) {
      const a = x.grat[k] = x.grat[k] || ['', '', ''];
      a[+e.target.dataset.i] = e.target.value.trim(); save();
    }
  });

  SCREENS.spirituel = { title: () => ts().title, view };
  render();
})();