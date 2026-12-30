{
const $ = s => document.querySelector(s), KEY = 'kombucha-v1';
const S = { lang: null, path: 'bottle', vol: 2, tea: 'black', have: {}, step: 0, start: null, flavour: 'rasp' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const q = new URLSearchParams(location.search).get('lang');
if (q === 'cs' || q === 'en') S.lang = q;
if (!CONTENT[S.lang]) S.lang = /^(cs|sk)/.test(navigator.language || '') ? 'cs' : 'en';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* --- text helpers --- */
let T;
const NB = '\u00a0';
const tidy = s => {
  s = s.replace(/(\d) (?=\d|ml|mmol|l\b|g\b|°C|cm|%|kg)/g, '$1' + NB);
  return S.lang === 'cs' ? s.replace(/(^|[\s(„\u00a0])([kvszouaiKVSZOUAI]) (?=\S)/g, '$1$2' + NB).replace(/(^|[\s(„\u00a0])([kvszouaiKVSZOUAI]) (?=\S)/g, '$1$2' + NB) : s;
};
const t = (s, v = {}) => tidy(s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? ''));
const num = (n, d = 2) => n.toLocaleString(S.lang === 'cs' ? 'cs-CZ' : 'en-GB', { maximumFractionDigits: d });
const litres = ml => ml >= 1000 ? num(ml / 1000) + ' l' : num(ml) + ' ml';

/* --- recipe: scaled from 1.5 l water, 100 g sugar, 250 ml starter per 2 l jar --- */
const recipe = () => {
  const k = S.vol / 2, water = 1500 * k;
  return { water: litres(water), hot: litres(water / 3), cold: litres(water * 2 / 3), sugar: 100 * k + ' g', tea: 12 * k + ' g', starter: litres(250 * k), total: litres(1750 * k), j: S.vol };
};
const stepKeys = () => (S.path === 'bottle' ? ['wake'] : []).concat(['clean', 'brew', 'cool', 'join', 'cover', 'wait', 'save', 'second', 'chill']);

/* --- dates are local calendar days --- */
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dayNow = () => S.start ? Math.max(0, Math.round((parse(iso(new Date())) - parse(S.start)) / 864e5)) : null;

/* --- the day dial, used in the hero and in the fermenting step --- */
const phaseAt = d => T.hero.phases.filter(p => p[0] <= d).pop();
const film = d => Math.max(0, Math.min(1, (d - 2) / 9));
const jarAt = d => drawJar({ level: .94, color: teaColor(S.tea, d), film: film(d), cloth: 1, disc: S.path === 'scoby', bubbles: d > 1 && d < 12 ? 9 : 3, label: d });
function dial(box, jar, id, d) {
  box.innerHTML = `<div class="dial-card"><div class="dial-top"><b></b><strong></strong></div><p class="phase"></p>
    <input type="range" id="${id}" min="0" max="14" value="${d}" aria-label="${T.hero.slider}">
    <div class="meters"><div>${T.hero.sweet}<div class="meter"><i></i></div></div><div>${T.hero.sour}<div class="meter sour"><i></i></div></div></div>
    <p class="note">${t(T.hero.note)}</p></div>`;
  const r = box.querySelector('input'), show = () => {
    const v = +r.value, p = phaseAt(v), [a, b] = box.querySelectorAll('i');
    box.querySelector('b').textContent = t(T.hero.day, { d: v });
    box.querySelector('strong').textContent = p[1];
    box.querySelector('.phase').textContent = tidy(p[2]);
    r.setAttribute('aria-valuetext', t(T.hero.day, { d: v }) + ', ' + p[1]);
    a.style.width = 96 - v * 5.9 + '%'; b.style.width = 8 + 88 * (v / 14) ** 1.15 + '%';
    jar.innerHTML = jarAt(v);
  };
  r.addEventListener('input', show); show();
}

/* --- static sections --- */
const intro = o => `<div class="intro"><h2>${tidy(o.h)}</h2>${o.p ? `<p>${tidy(o.p)}</p>` : ''}</div>`;
function renderPage() {
  T = CONTENT[S.lang];
  document.documentElement.lang = S.lang;
  document.title = T.title;
  $('meta[name=description]').content = T.desc;
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = tidy(e.dataset.t.split('.').reduce((o, k) => o[k], T)));
  $('#nav').innerHTML = Object.entries(T.nav).map(([k, v]) => `<a href="#${k}">${v}</a>`).join('');
  $('#lang').setAttribute('aria-label', T.langLabel);
  document.querySelectorAll('#lang span').forEach(e => e.toggleAttribute('data-on', e.lang === S.lang));

  const E = T.effects, item = (o, h = 'h3') => `<div><${h}>${tidy(o.h)}</${h}><p>${tidy(o.p)}</p>${o.src ? `<p class="source">${tidy(o.src)}</p>` : ''}</div>`;
  $('#effects').innerHTML = intro(E) + `<div class="gi">${item(E.sug)}<div class="bars">
    <div><span>${E.sug.a}</span><div class="bar" style="width:100%">${tidy(E.sug.an)}</div></div><div><span>${E.sug.b}</span><div class="bar hot" style="width:54%">${tidy(E.sug.bn)}</div></div></div></div>
    <div class="trio">${[E.soda, E.tummy, E.live].map(o => item(o)).join('')}</div>
    <div class="studies"><h3>${tidy(E.stH)}</h3><p>${tidy(E.stP)}</p><div class="trio">${[E.gi, E.glu, E.gut].map(o => item(o, 'h4')).join('')}</div></div><div class="pair">${item(E.no)}${item(E.skip)}</div>`;

  const H = T.history;
  $('#history').innerHTML = intro(H) + `<ol class="time">${H.items.map(([w, k, h, p]) => `<li class="${k}"><span class="when">${tidy(w)}</span> <span class="kind">${H[k]}</span><h3>${tidy(h)}</h3><p>${tidy(p)}</p></li>`).join('')}</ol>`;
  $('#facts').innerHTML = intro(T.facts) + `<div class="facts">${T.facts.items.map(([k, h, p]) => `<article>${factArt(k)}<h3>${tidy(h)}</h3><p>${tidy(p)}</p></article>`).join('')}</div>`;

  const R = T.src;
  const esc = s => s.replace(/&/g, '&amp;');
  $('#src').innerHTML = `<h2>${tidy(R.h)}</h2><p class="src-lead">${tidy(R.p)}</p>
    <dl class="notes">${R.notes.map(([k, v]) => `<div><dt>${k}</dt><dd>${tidy(v)}</dd></div>`).join('')}</dl>
    <div class="srcs">${SOURCES.map((g, i) => `<div><b>${tidy(R.groups[i])}</b><p>${g.map(([n, u]) => u ? `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>` : `<span>${n}</span>`).join('')}</p></div>`).join('')}</div>
    <p class="end">${tidy(R.foot)}</p>`;

  $('#brew').innerHTML = intro(T.brew) + `<div id="setup"></div><div id="need" class="need"></div><div class="steps" id="steps"></div>`;
  $('#help').innerHTML = intro(T.help) + `<div class="doc"><div class="doc-list"></div><div class="doc-out" aria-live="polite"></div></div>`;
  renderHero(); renderSetup(); renderNeed(); renderSteps(); renderHelp('film');
}

function renderHero() {
  const d = dayNow();
  dial($('#dial'), $('#heroJar'), 'heroDay', d === null ? 7 : Math.min(14, d));
  $('#cta').textContent = d === null ? T.hero.cta : t(T.hero.resume, { d });
  $('#cta').href = d === null ? '#brew' : '#steps';
}

/* --- setup --- */
function renderSetup() {
  const B = T.brew, radio = (n, v, l) => `<label><input type="radio" name="${n}" id="${n}-${v}" value="${v}" ${String(S[n]) === String(v) ? 'checked' : ''}><span>${l}</span></label>`;
  const pic = { bottle: '<svg viewBox="0 0 84 110"><path d="M32 6h20v26q0 8 9 15 11 9 11 22v28q0 9-9 9H21q-9 0-9-9V69q0-13 11-22 9-7 9-15z" fill="#D08344"/><path d="M12 92h60v5q0 9-9 9H21q-9 0-9-9z" fill="#8a4a1f"/><rect x="29" y="2" width="26" height="12" rx="4" fill="#D32E5E"/><rect x="12" y="62" width="60" height="24" fill="#F5F5EA"/><path d="M26 74h32" stroke="#264E36" stroke-width="5" stroke-linecap="round"/></svg>', scoby: '<svg viewBox="0 0 84 110"><path d="M20 12h44v6q14 8 14 24v52q0 12-12 12H18q-12 0-12-12V42q0-16 14-24z" fill="#F5F5EA"/><path d="M10 42h64v50q0 10-10 10H20q-10 0-10-10z" fill="#D08344"/><rect x="10" y="38" width="64" height="15" rx="7" fill="#F0DDB0"/><rect x="16" y="4" width="52" height="13" rx="5" fill="#D32E5E"/></svg>' };
  $('#setup').innerHTML = `<fieldset><legend>${B.pathQ}</legend><div class="paths">${['bottle', 'scoby'].map(k => `<label class="path"><input type="radio" name="path" id="path-${k}" value="${k}" ${S.path === k ? 'checked' : ''}>${pic[k]}<span><b>${tidy(B.paths[k][0])}</b><small>${tidy(B.paths[k][1])}</small></span></label>`).join('')}</div></fieldset>
  <div class="opts"><fieldset><legend>${B.volQ}</legend><div class="seg">${[1, 2, 3, 5].map(v => radio('vol', v, v + NB + 'l')).join('')}</div></fieldset>
  <fieldset><legend>${B.teaQ}</legend><div class="seg">${Object.entries(B.teas).map(([k, v]) => radio('tea', k, v)).join('')}</div></fieldset><p class="makes" id="makes" aria-live="polite"></p></div>`;
  $('#makes').textContent = t(B.makes, { v: recipe().total });
}
$('#brew').addEventListener('change', e => {
  const { name, value } = e.target;
  if (name === 'path' || name === 'vol' || name === 'tea') {
    const at = stepKeys()[S.step];
    S[name] = name === 'vol' ? +value : value;
    S.step = Math.max(0, stepKeys().indexOf(at));
    save(); $('#makes').textContent = t(T.brew.makes, { v: recipe().total });
    renderHero(); renderNeed(); renderSteps();
  } else if (name === 'have') { S.have[value] = e.target.checked; save(); count(); }
  else if (name === 'start' && value) { S.start = value > iso(new Date()) ? iso(new Date()) : value; save(); renderHero(); renderSteps(); }
});

/* --- shopping list --- */
function renderNeed() {
  const B = T.brew, r = recipe(), I = B.ing;
  const row = (k, [n, v], x) => `<li><label><input type="checkbox" name="have" id="have-${k}" value="${k}" ${S.have[k] ? 'checked' : ''}><span>${tidy(t(n, r))}</span><em>${v ? t(v, { x }) : ''}</em></label></li>`;
  const ing = (S.path === 'bottle' ? [row('raw', I.raw), row('starterTea', I.starterTea)] : [row('disc', I.disc), row('starter', I.starter, r.starter)])
    .concat(row('water', I.water, r.water), row('tea', I.tea[S.tea], r.tea), row('sugar', I.sugar, r.sugar), row('fruit', I.fruit));
  $('#need').innerHTML = `<div class="need-head"><h3>${B.needH}</h3><p id="count" aria-live="polite"></p></div>
    <div><h4>${B.needIng}</h4><ul class="check">${ing.join('')}</ul></div>
    <div><h4>${B.needGear}</h4><ul class="check">${B.gear.map(([k, n]) => row(k, [n])).join('')}</ul></div>
    <div class="aside">${S.path === 'bottle' ? `<div class="tip"><h4>${B.label.h}</h4><ul>${B.label.items.map(x => `<li>${tidy(x)}</li>`).join('')}</ul><p>${tidy(B.label.note)}</p></div>` : ''}
    <div class="not"><h4>${B.needNot}</h4><ul>${B.not[S.path].map(x => `<li>${tidy(x)}</li>`).join('')}</ul></div></div>`;
  count();
}
const count = () => { const c = [...document.querySelectorAll('[name=have]')]; $('#count').textContent = t(T.brew.needCount, { a: c.filter(x => x.checked).length, b: c.length }); };

/* --- steps --- */
let timer = null, ends = 0;
const art = {
  wake: () => drawJar({ level: .42, color: '#C98A48', film: .5, cloth: 1, bubbles: 4 }),
  clean: () => drawJar({ level: .3, color: '#CFE3DF', bubbles: 12 }),
  brew: () => drawJar({ level: .34, color: TEA[S.tea][0], leaves: 1, sugar: 1, steam: 1 }),
  cool: () => drawJar({ level: .8, color: mix(TEA[S.tea][0], '#ffffff', .12), label: '26' + NB + '°C' }),
  join: () => drawJar({ level: .94, color: teaColor(S.tea, 1), disc: 1, bubbles: 4 }),
  cover: () => drawJar({ level: .94, color: teaColor(S.tea, 1), disc: S.path === 'scoby', film: S.path === 'bottle' ? .3 : 0, cloth: 1, bubbles: 3 }),
  wait: () => '',
  save: () => drawJar({ level: .24, color: teaColor(S.tea, 8), disc: 1, cloth: 1 }),
  second: () => drawBottle({ fruit: S.flavour }),
  chill: () => drawBottle({ fruit: S.flavour, cold: 1, open: 1 })
};
function renderSteps(focus) {
  const B = T.brew, keys = stepKeys();
  S.step = Math.min(S.step, keys.length - 1);
  const k = keys[S.step], s = B.steps[k], r = recipe(), li = Array.isArray(s.li) ? s.li : s.li[S.tea] || s.li[S.path];
  $('#steps').innerHTML = `<ol class="rail" aria-label="${B.stepsNav}">${keys.map((x, i) => `<li><button type="button" data-go="${i}" class="${i < S.step ? 'past' : ''}" ${i === S.step ? 'aria-current="step"' : ''}>${B.steps[x].s}</button></li>`).join('')}</ol>
    <div class="stage"><div class="stage-pic">${art[k]()}</div><div><p class="count">${t(B.stepOf, { a: S.step + 1, b: keys.length })}</p><h3 tabindex="-1">${tidy(s.h)}</h3><p class="long">${tidy(s.time)}</p>
    <ol>${li.map(x => `<li>${t(x, r)}</li>`).join('')}</ol><p class="why">${tidy(s.why)}</p><div class="extra"></div></div></div>
    <div class="move">${S.step ? `<button type="button" class="btn quiet" data-go="${S.step - 1}">${B.prev}</button>` : '<span></span>'}
    ${S.step < keys.length - 1 ? `<button type="button" class="btn" data-go="${S.step + 1}">${B.next}</button>` : `<button type="button" class="btn" data-act="reset">${B.reset}</button>`}</div>`;
  extra(k, s);
  const rail = $('.rail'), cur = $('.rail [aria-current]');
  rail.scrollLeft = cur.offsetLeft - rail.offsetLeft - (rail.clientWidth - cur.offsetWidth) / 2;
  if (focus) { $('#steps').scrollIntoView({ behavior: 'instant' }); $('#steps h3').focus({ preventScroll: true }); }
}
function extra(k, s) {
  const x = $('#steps .extra'), B = T.brew;
  if (k === 'brew') { x.innerHTML = `<button type="button" class="btn quiet" data-act="timer"></button><span class="small" id="tmsg" role="status"></span>`; tick(); }
  if (k === 'cover') {
    const nice = S.start && parse(S.start).toLocaleDateString(S.lang === 'cs' ? 'cs-CZ' : 'en-GB', { day: 'numeric', month: 'long' });
    x.innerHTML = S.start ? `<p class="ask">${t(s.started, { d: nice })}</p><label class="small">${s.undo}<br><input type="date" name="start" id="start" value="${S.start}" max="${iso(new Date())}"></label><button type="button" class="btn quiet" data-act="cal">${s.cal}</button>`
      : `<button type="button" class="btn" data-act="start">${s.start}</button>`;
  }
  if (k === 'wait') {
    const d = dayNow();
    x.innerHTML = `<p class="ask">${d === null ? tidy(s.noStart) : t(s.today, { d })}</p><div style="width:100%"></div>`;
    dial(x.lastElementChild, $('#steps .stage-pic'), 'stepDay', d === null ? 5 : Math.min(14, d));
  }
  if (k === 'second') x.innerHTML = `<p class="ask">${s.pick}</p><div class="flav">${B.flavours.map(([f, n, p]) => `<button type="button" data-flav="${f}" aria-pressed="${S.flavour === f}"><b>${n}</b>${tidy(p)}</button>`).join('')}</div>`;
}
function tick() {
  const b = $('[data-act=timer]'), s = T.brew.steps.brew, left = Math.ceil((ends - Date.now()) / 1000);
  if (ends && left <= 0 && timer) { clearInterval(timer); timer = null; try { navigator.vibrate?.(400); } catch (e) {} }
  if (b) b.textContent = !ends ? s.timer : left > 0 ? t(s.timerRun, { t: Math.floor(left / 60) + ':' + pad(left % 60) }) : tidy(s.timerDone);
}
function calendar() {
  const at = n => { const d = parse(S.start); d.setDate(d.getDate() + n); return iso(d).replaceAll('-', ''); };
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, '');
  const ev = [[5, T.brew.ics[0]], [10, T.brew.ics[1]]].map(([n, x]) => `BEGIN:VEVENT\r\nUID:kombucha-${S.start}-${n}@kombucha\r\nDTSTAMP:${stamp}\r\nDTSTART;VALUE=DATE:${at(n)}\r\nDTEND;VALUE=DATE:${at(n + 1)}\r\nSUMMARY:${x.replace(/,/g, '\\,')}\r\nEND:VEVENT`).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//kombucha//EN\r\n${ev}\r\nEND:VCALENDAR\r\n`], { type: 'text/calendar' }));
  a.download = 'kombucha.ics'; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
$('#brew').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.go) { S.step = +b.dataset.go; save(); renderSteps(true); }
  if (b.dataset.flav) { S.flavour = b.dataset.flav; save(); document.querySelectorAll('.flav button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#steps .stage-pic').innerHTML = art.second(); }
  const act = b.dataset.act;
  if (act === 'start') { S.start = iso(new Date()); save(); renderHero(); renderSteps(); $('#start').focus(); }
  if (act === 'cal') calendar();
  if (act === 'timer') { clearInterval(timer); timer = null; if (ends > Date.now()) ends = 0; else { ends = Date.now() + 6e5; timer = setInterval(tick, 500); } tick(); }
  /* a second batch starts from saved starter, so the path switches to scoby */
  if (act === 'reset') { S.start = null; S.path = 'scoby'; S.have = {}; S.step = 0; save(); renderHero(); renderSetup(); renderNeed(); renderSteps(true); }
});

/* --- help --- */
function renderHelp(k) {
  const H = T.help, [, v, h, p] = H.items.find(i => i[0] === k);
  $('.doc-list').innerHTML = H.items.map(i => `<button type="button" data-help="${i[0]}" aria-pressed="${i[0] === k}">${tidy(i[2])}</button>`).join('');
  $('.doc-out').innerHTML = `${drawTop(k)}<span class="verdict ${v}">${H.v[v]}</span><h3>${tidy(h)}</h3><p>${tidy(p)}</p>`;
}
$('#help').addEventListener('click', e => {
  const b = e.target.closest('[data-help]'); if (!b) return;
  renderHelp(b.dataset.help); $(`[data-help=${b.dataset.help}]`).focus({ preventScroll: true });
  if (matchMedia('(max-width:680px)').matches) $('.doc').scrollIntoView();
});

$('#lang').addEventListener('click', () => { const y = scrollY; S.lang = S.lang === 'cs' ? 'en' : 'cs'; save(); renderPage(); scrollTo({ top: y, behavior: 'instant' }); });
renderPage();
}
