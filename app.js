// Les 6 domaines : [français, arabe, emoji, couleur pastel]
const D = {
  spirituel: ['Spirituel', 'الروحانيات', '🌙', '#DCCBF5'],
  etudes: ['Études', 'الدراسة', '📚', '#CDE3FF'],
  psycho: ['Psychologique', 'النفسية', '🧠', '#C9F0DE'],
  travail: ['Travail', 'العمل', '💼', '#FFDCC2'],
  growth: ['Self-improvement', 'تطوير الذات', '🌱', '#FFC8DD'],
  soin: ['Soin de soi', 'الاهتمام بالنفس', '🌸', '#FBCFE8'],
};

// Écrans détaillés par domaine (chaque étape en ajoute un)
const SCREENS = {};

// Tous les textes de l'application, en français et en arabe
const T = {
  fr: {
    title: 'Ma vie, en douceur', day: 'Jour', month: 'Mois', year: 'Année', dom: 'Domaines', bilan: 'Bilan',
    today: "Aujourd'hui", yearLbl: 'Année ', doms: 'Mes domaines', loc: 'fr-FR', lang: 'ع', open: 'Ouvrir ›',
    goalsN: (n, t) => `${n}/${t} objectifs`,
    lv: { day: 'du jour', month: 'du mois', year: "de l'année" },
    newGoal: l => `Nouvel objectif ${l}`, ph: 'Mon objectif…', cancel: 'Annuler', add: 'Ajouter',
    none: 'Ajoute ton premier objectif avec le bouton +', allDone: 'Tout est fait, bravo ✨',
    prog: (d, t) => `${d} sur ${t} terminés`,
    empty: l => `Rien pour l'instant. Choisis un objectif ${l} qui compte vraiment pour toi.`,
  },
  ar: {
    title: 'حياتي بهدوء', day: 'اليوم', month: 'الشهر', year: 'السنة', dom: 'المجالات', bilan: 'ملخّص',
    today: 'اليوم', yearLbl: 'السنة ', doms: 'مجالاتي', loc: 'ar-DZ', lang: 'FR', open: 'فتح ‹',
    goalsN: (n, t) => `${n}/${t} أهداف`,
    lv: { day: 'لليوم', month: 'للشهر', year: 'للسنة' },
    newGoal: l => `هدف جديد ${l}`, ph: 'هدفي…', cancel: 'إلغاء', add: 'إضافة',
    none: 'أضف هدفك الأول بزر +', allDone: 'اكتمل كل شيء، ممتاز ✨',
    prog: (d, t) => `${d} من ${t} مكتملة`,
    empty: l => `لا شيء حتى الآن. اختر هدفًا ${l} يهمّك حقًا.`,
  },
};

const $ = s => document.querySelector(s);
const p2 = n => String(n).padStart(2, '0');

// --- Données (sauvegardées sur le téléphone) ---
let S;
try { S = JSON.parse(localStorage.getItem('vie-v1')) || { goals: [] }; }
catch (e) { S = { goals: [] }; }
S.goals = S.goals || [];
S.lang = S.lang || 'fr';
const save = () => { try { localStorage.setItem('vie-v1', JSON.stringify(S)); } catch (e) {} };

let tab = 'day', off = 0, dom = 'spirituel', backTab = 'dom';
const t = () => T[S.lang];
const dname = k => D[k][S.lang === 'ar' ? 1 : 0];

function applyLang() {
  const rtl = S.lang === 'ar';
  document.documentElement.lang = S.lang;
  document.documentElement.dir = rtl ? 'rtl' : 'ltr';
  document.title = t().title;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t()[el.dataset.i18n]);
  $('#txt').placeholder = t().ph;
  $('#lang').textContent = t().lang;
  $('#prev').textContent = rtl ? '›' : '‹';
  $('#next').textContent = rtl ? '‹' : '›';
}

// Clé + titre de la période affichée (jour, mois ou année, avec décalage off)
function span(level, o) {
  const d = new Date(), loc = t().loc;
  if (level === 'day') {
    d.setDate(d.getDate() + o);
    return {
      key: `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`,
      label: o === 0 ? t().today : d.toLocaleDateString(loc, { weekday: 'long', day: 'numeric', month: 'long' }),
    };
  }
  if (level === 'month') {
    d.setDate(1); d.setMonth(d.getMonth() + o);
    return {
      key: `${d.getFullYear()}-${p2(d.getMonth() + 1)}`,
      label: d.toLocaleDateString(loc, { month: 'long', year: 'numeric' }),
    };
  }
  const y = d.getFullYear() + o;
  return { key: String(y), label: t().yearLbl + y };
}

const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// La fleur : un pétale par domaine, qui s'épanouit quand tes objectifs sont faits
function flower(goals) {
  const petals = Object.keys(D).map((k, i) => {
    const g = goals.filter(x => x.domain === k), n = g.filter(x => x.done).length;
    const op = !g.length ? .15 : n === g.length ? 1 : n ? .6 : .3;
    return `<ellipse cx="60" cy="30" rx="14" ry="26" fill="${D[k][3]}" stroke="#fff" stroke-width="1.5" opacity="${op}" transform="rotate(${i * 60} 60 60)"/>`;
  }).join('');
  return `<svg viewBox="0 0 120 120" class="flower" aria-hidden="true">${petals}<circle cx="60" cy="60" r="16" fill="#FFE9A8"/></svg>`;
}

function render() {
  if (tab === 'bilan' && SCREENS.bilan) {
    document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === 'bilan'));
    $('#fab').hidden = true; $('#prev').hidden = $('#next').hidden = true;
    $('#title').textContent = '🌈 ' + SCREENS.bilan.title();
    SCREENS.bilan.view($('#view'));
    return;
  }
  if (tab.startsWith('open:')) {
    const k = tab.slice(5), sc = SCREENS[k];
    document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === backTab));
    $('#fab').hidden = true; $('#prev').hidden = false; $('#next').hidden = true;
    $('#title').textContent = D[k][2] + ' ' + sc.title();
    sc.view($('#view'));
    return;
  }
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.t === tab));
  $('#fab').hidden = tab === 'dom';
  $('#prev').hidden = $('#next').hidden = tab === 'dom';
  const v = $('#view');

  if (tab === 'dom') {
    $('#title').textContent = t().doms;
    v.innerHTML = '<div class="grid">' + Object.keys(D).map(k => {
      const g = S.goals.filter(x => x.domain === k), n = g.filter(x => x.done).length;
      const pct = g.length ? Math.round(n / g.length * 100) : 0;
      return `<div class="dom ${SCREENS[k] ? 'open' : ''}" ${SCREENS[k] ? `data-open="${k}"` : ''} style="--c:${D[k][3]}"><h3>${D[k][2]} ${dname(k)}</h3>
        <p>${t().goalsN(n, g.length)}</p>${SCREENS[k] ? `<p class="go">${t().open}</p>` : ''}<div class="bar"><i style="width:${pct}%"></i></div></div>`;
    }).join('') + '</div>';
    return;
  }

  const s = span(tab, off);
  $('#title').textContent = s.label;
  const goals = S.goals.filter(g => g.level === tab && g.key === s.key);
  const done = goals.filter(g => g.done).length;
  const pct = goals.length ? Math.round(done / goals.length * 100) : 0;
  const msg = !goals.length ? t().none : pct === 100 ? t().allDone : t().prog(done, goals.length);

  const hero = tab === 'day'
    ? `<div class="hero">${flower(goals)}<div><div class="big">${pct}%</div><p>${msg}</p></div></div>`
    : `<div class="hero"><div style="flex:1"><div class="big">${pct}%</div><p>${msg}</p><div class="bar"><i style="width:${pct}%"></i></div></div></div>`;

  const list = goals.length
    ? '<ul>' + goals.map(g => `<li class="g ${g.done ? 'done' : ''}" style="--c:${D[g.domain][3]}">
        <button class="chk" data-id="${g.id}" aria-label="✓">✓</button>
        <div><span>${esc(g.text)}</span><small>${D[g.domain][2]} ${dname(g.domain)}</small></div>
        <button class="del" data-del="${g.id}" aria-label="×">×</button></li>`).join('') + '</ul>'
    : `<p class="empty">${t().empty(t().lv[tab])}</p>`;

  v.innerHTML = hero + list;
}

// --- Actions ---
$('#view').addEventListener('click', e => {
  const o = e.target.closest('[data-open]');
  if (o) { backTab = (tab === 'bilan' || tab === 'dom') ? tab : 'dom'; tab = 'open:' + o.dataset.open; off = 0; render(); window.scrollTo(0, 0); return; }
  const c = e.target.closest('[data-id]'), d = e.target.closest('[data-del]');
  if (c) { const g = S.goals.find(x => x.id == c.dataset.id); if (g) g.done = !g.done; }
  else if (d) S.goals = S.goals.filter(x => x.id != d.dataset.del);
  else return;
  save(); render();
});
document.querySelectorAll('nav button').forEach(b => b.onclick = () => { tab = b.dataset.t; off = 0; render(); });
$('#prev').onclick = () => { if (tab.startsWith('open:')) tab = backTab; else off--; render(); };
$('#next').onclick = () => { off++; render(); };
$('#lang').onclick = () => { S.lang = S.lang === 'fr' ? 'ar' : 'fr'; save(); applyLang(); chips(); render(); };

// Fenêtre d'ajout
function chips() {
  $('#chips').innerHTML = Object.keys(D).map(k =>
    `<button data-k="${k}" style="--c:${D[k][3]}" class="${k === dom ? 'on' : ''}">${D[k][2]} ${dname(k)}</button>`).join('');
}
$('#fab').onclick = () => {
  $('#sheetTitle').textContent = t().newGoal(t().lv[tab]);
  $('#txt').value = ''; chips(); $('#sheet').hidden = false; $('#txt').focus();
};
$('#chips').onclick = e => { const b = e.target.closest('[data-k]'); if (b) { dom = b.dataset.k; chips(); } };
$('#cancel').onclick = () => { $('#sheet').hidden = true; };
$('#ok').onclick = () => {
  const text = $('#txt').value.trim();
  if (!text) { $('#txt').focus(); return; }
  S.goals.push({ id: Date.now(), text, level: tab, key: span(tab, off).key, domain: dom, done: false });
  save(); $('#sheet').hidden = true; render();
};
$('#txt').addEventListener('keydown', e => { if (e.key === 'Enter') $('#ok').click(); });

applyLang();
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});