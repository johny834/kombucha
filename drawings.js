/* SVG drawings as functions that return markup. */
const lerp = (a, b, t) => a + (b - a) * t;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], t)).toString(16).padStart(2, '0')).join(''); };
const TEA = { black: ['#7A3615', '#D08344', '#E3AB62'], green: ['#A98F2E', '#CDB955', '#E0D586'], mix: ['#8C5A20', '#CF9A4A', '#E2BF72'] };
const teaColor = (tea, day) => { const c = TEA[tea]; return day < 7 ? mix(c[0], c[1], day / 7) : mix(c[1], c[2], Math.min(1, (day - 7) / 7)); };
let uid = 0;

/* o: level 0..1, color, film 0..1, disc, cloth, bubbles, sugar, leaves, cold, steam, label */
function drawJar(o) {
  const id = 'j' + (++uid), top = lerp(498, 178, o.level || 0), c = o.color || '#CFE3DF';
  const shape = 'M96 88h208v20q0 14 14 24 40 26 40 74v242q0 52-52 52H94q-52 0-52-52V206q0-48 40-74 14-10 14-24z';
  const f = o.film || 0, th = 4 + f * 26;
  const film = f > .02 ? `<path d="M44 ${top - 3}Q200 ${top - 8} 356 ${top - 3}V${top + th}q-26 ${4 + f * 9}-52 2t-52 3-52-2-52 4-52-3-52 0z" fill="#F0DDB0" opacity="${.45 + f * .5}"/><path d="M52 ${top + 1}Q200 ${top - 4} 348 ${top + 1}" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/>` : '';
  const strands = f > .35 ? [96, 168, 214, 290].map((x, i) => `<path d="M${x} ${top + th}q${i % 2 ? 10 : -10} 22 0 ${36 + i * 9}t${i % 2 ? -6 : 6} 26" stroke="#7a4a22" stroke-width="4" stroke-linecap="round" fill="none" opacity=".45"/>`).join('') : '';
  const disc = o.disc ? `<g transform="translate(200 ${lerp(top, 498, .52)}) rotate(-7)"><ellipse rx="124" ry="25" cy="9" fill="#C99C5C"/><ellipse rx="124" ry="25" fill="#F0DDB0"/><ellipse rx="86" ry="14" cx="-10" cy="-3" fill="#F8ECCB"/></g>` : '';
  const bubs = o.bubbles ? Array.from({ length: o.bubbles }, (_, i) => `<circle class="bub" style="animation-delay:-${(i * 1.37) % 4}s;--up:${-(440 - top - 30)}px" cx="${76 + (i * i * 37 + i * 61) % 250}" cy="${418 + (i * 29) % 62}" r="${3 + i % 4}" fill="#fff" opacity=".7"/>`).join('') : '';
  const sugar = o.sugar ? Array.from({ length: 34 }, (_, i) => `<rect x="${62 + (i * i * 11 + i * 53) % 272}" y="${482 - (i * 7) % 22}" width="8" height="8" rx="2" fill="#fff" opacity=".85"/>`).join('') : '';
  const leaves = o.leaves ? Array.from({ length: 15 }, (_, i) => `<path transform="translate(${76 + (i * i * 23 + i * 67) % 246} ${top + 16 + (i * 37) % 92}) rotate(${i * 47})" d="M-13 0Q0-10 13 0 0 10-13 0z" fill="#264E36"/>`).join('') : '';
  const steam = o.steam ? [150, 200, 250].map((x, i) => `<path d="M${x} 66q-14-16 0-30t0-28" stroke="#86A96F" stroke-width="8" stroke-linecap="round" fill="none" opacity="${.9 - i * .15}"/>`).join('') : '';
  const cloth = o.cloth ? `<path d="M84 90Q92 58 200 54t116 36l22 58q-16 12-28-2-12 16-30 2-14 14-30 0-16 14-32 0-16 14-32 0-16 14-32 0-14 14-30-2-12 14-32 2z" fill="#F7F4E6"/><path d="M84 90Q92 58 200 54t116 36l3 10H81z" fill="#fff"/><path d="M112 118l-10 26M160 122l-4 24M240 122l4 24M290 118l10 26" stroke="#3B302F" stroke-width="3" stroke-linecap="round" opacity=".16"/><rect x="80" y="96" width="240" height="13" rx="6.5" fill="#D32E5E"/>` : `<rect x="86" y="76" width="228" height="20" rx="10" fill="#fff" opacity=".85"/><rect x="86" y="76" width="228" height="20" rx="10" fill="none" stroke="#264E36" stroke-width="4"/>`;
  const label = o.label ? `<g><rect x="126" y="338" width="148" height="76" rx="14" fill="#F5F5EA"/><text x="200" y="389" text-anchor="middle" font-family="Corben,Georgia,serif" font-weight="700" font-size="36" fill="#264E36">${o.label}</text></g>` : '';
  return `<svg viewBox="0 0 400 512" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs>
  <ellipse cx="208" cy="500" rx="172" ry="11" fill="#264E36" opacity=".22"/>
  <path d="${shape}" fill="#fff" opacity=".55"/>
  <g clip-path="url(#${id})">${o.level ? `<rect x="40" y="${top}" width="320" height="330" fill="${c}"/><path d="M286 ${top}h80v330H250q50-40 50-130z" fill="#3B302F" opacity=".1"/>` : ''}${leaves}${sugar}${disc}${film}${strands}${bubs}</g>
  <path d="${shape}" fill="none" stroke="#264E36" stroke-width="5"/>
  <path d="M68 214v188" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".6"/><path d="M68 424v14" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".6"/>
  ${label}${steam}${cloth}</svg>`;
}

const FRUIT = {
  mango: ['#F2A33A', '#86A96F', '#E8B653'], rasp: ['#D32E5E', '#E98BA4', '#E08A84'], pine: ['#F3CE4E', '#D9B36C', '#E9C766'],
  peach: ['#F08B5B', '#4F8A55', '#EBA873'], pear: ['#C9D37A', '#8A5A33', '#DCC27C'], blue: ['#4A4A8C', '#9C84C4', '#A5678C'],
  ging: ['#D32E5E', '#EAD9A0', '#DD7F78'], melon: ['#F2A070', '#5E9B4E', '#EDB483']
};
function drawBottle(o) {
  const F = FRUIT[o.fruit] || FRUIT.rasp, id = 'b' + (++uid);
  const shape = 'M172 92h56v70q0 26 26 48 34 28 34 72v172q0 38-38 38H150q-38 0-38-38V282q0-44 34-72 26-22 26-48z';
  const bits = Array.from({ length: 13 }, (_, i) => { const x = 138 + (i % 5) * 31 + (i > 9 ? 16 : i > 4 ? 12 : 0), y = 468 - Math.floor(i / 5) * 25 - (i * 7) % 9; return i % 3 ? `<circle cx="${x}" cy="${y}" r="${11 + i % 4}" fill="${F[0]}"/><circle cx="${x - 3}" cy="${y - 4}" r="3" fill="#fff" opacity=".5"/>` : `<path transform="translate(${x} ${y}) rotate(${i * 40})" d="M-16 0Q0-12 16 0 0 12-16 0z" fill="${F[1]}"/>`; }).join('');
  const bubs = Array.from({ length: 13 }, (_, i) => `<circle class="bub" style="animation-delay:-${(i * .9) % 4}s;--up:-200px" cx="${134 + (i * 37) % 132}" cy="${430 - (i * 23) % 60}" r="${2.5 + i % 3}" fill="#fff"/>`).join('');
  const flake = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="#264E36" stroke-width="4" stroke-linecap="round"><path d="M0-18V18M-16-9 16 9M-16 9 16-9"/></g>`;
  return `<svg viewBox="0 0 400 512" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs>
  <ellipse cx="206" cy="494" rx="112" ry="10" fill="#264E36" opacity=".22"/><path d="${shape}" fill="#fff" opacity=".55"/>
  <g clip-path="url(#${id})"><rect x="100" y="150" width="200" height="350" fill="${F[2]}"/><path d="M250 200h50v300h-80q36-60 30-170z" fill="#3B302F" opacity=".1"/>${bits}${bubs}</g>
  <path d="${shape}" fill="none" stroke="#264E36" stroke-width="5"/><path d="M134 296v110" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".65"/>
  <g ${o.open ? 'transform="rotate(38 240 104)"' : ''}><path d="M178 66q0-28 22-28t22 28v14h-44z" fill="#fff" stroke="#264E36" stroke-width="5"/><rect x="172" y="78" width="56" height="12" rx="5" fill="#D32E5E"/><path d="M200 56l-46 6v66M200 56l46 6v66" fill="none" stroke="#3B302F" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g>
  <rect x="164" y="122" width="72" height="12" rx="6" fill="#3B302F"/>
  ${o.cold ? flake(70, 180, 1.2) + flake(334, 140, 1) + flake(338, 300, .8) + flake(58, 330, .7) : ''}</svg>`;
}

/* bird's-eye and side views for the troubleshooting section */
function drawTop(k) {
  const ring = inner => `<svg viewBox="0 0 320 320" aria-hidden="true"><circle cx="160" cy="160" r="150" fill="#fff"/><circle cx="160" cy="160" r="150" fill="none" stroke="#264E36" stroke-width="6"/><circle cx="160" cy="160" r="126" fill="#D08344"/>${inner}<circle cx="160" cy="160" r="126" fill="none" stroke="#264E36" stroke-width="4"/><path d="M52 104q22-38 56-54" stroke="#264E36" stroke-width="5" stroke-linecap="round" fill="none" opacity=".25"/></svg>`;
  const skin = '<circle cx="160" cy="160" r="124" fill="#F0DDB0"/><path d="M70 150q40-60 110-50t70 60-60 70-120-80z" fill="#F8ECCB"/>';
  const fuzz = (x, y, r, a, b) => { let d = ''; for (let i = 0; i < 44; i++) { const t = i / 44 * 6.283, q = r * (1 + .28 * ((i * 7) % 5) / 5); d += `M${x + Math.cos(t) * r * .5} ${y + Math.sin(t) * r * .5}L${(x + Math.cos(t) * q).toFixed(1)} ${(y + Math.sin(t) * q).toFixed(1)}`; } return `<path d="${d}" stroke="#F4F4EC" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r * .74}" fill="${a}"/><circle cx="${x - r * .12}" cy="${y - r * .1}" r="${r * .42}" fill="${b}"/>`; };
  if (k === 'film') return ring(skin + '<g fill="#fff" opacity=".8"><path d="M104 118q20-24 52-26-26 14-40 34z"/><circle cx="206" cy="196" r="7"/><circle cx="190" cy="212" r="4"/></g><g fill="none" stroke="#C99C5C" stroke-width="4" opacity=".7"><circle cx="126" cy="196" r="13"/><circle cx="218" cy="132" r="9"/></g>');
  if (k === 'mould') return ring(skin + fuzz(122, 128, 42, '#7FA08A', '#3F6B63') + fuzz(210, 176, 34, '#E9E9E0', '#B9C2B0') + fuzz(142, 226, 25, '#5C6A66', '#2C3534'));
  const J = { yeast: { level: .92, color: '#D08344', film: .8 }, sunk: { level: .92, color: '#C27638', film: .12 }, sweet: { level: .92, color: '#8A4319', film: .1 }, sour: { level: .92, color: '#E6B871', film: 1 } }[k];
  if (k === 'flat') return drawBottle({ fruit: 'pear' }).replace(/<circle class="bub"[^>]*>/g, '').replace('0 0 400 512', '40 20 320 490');
  let s = drawJar(J);
  if (k === 'sunk') s = s.replace('</g>\n  <path', '<g transform="translate(200 474)"><ellipse rx="124" ry="22" cy="6" fill="#C99C5C"/><ellipse rx="124" ry="20" fill="#F0DDB0"/></g></g>\n  <path');
  return s;
}

const FACT_ART = {
  sea: '<path d="M22 58h96l-8 44q-3 16-19 16H49q-16 0-19-16z" fill="#F5F5EA"/><path d="M118 66q24-2 22 16t-28 18" fill="none" stroke="#F5F5EA" stroke-width="9"/><ellipse cx="70" cy="58" rx="48" ry="10" fill="#C9B24A"/><path d="M52 58q-16-18-2-30T46 4M74 58q16-18 2-32t8-24" stroke="#264E36" stroke-width="10" stroke-linecap="round" fill="none"/>',
  disc: '<ellipse cx="72" cy="80" rx="66" ry="24" fill="#B98A4A"/><ellipse cx="72" cy="68" rx="66" ry="24" fill="#F0DDB0"/><ellipse cx="64" cy="64" rx="44" ry="13" fill="#FBF1D6"/><path d="M24 90q4 18-4 30M52 100q-6 10 0 22M98 100q6 10-2 20M120 90q-2 12 6 22" stroke="#7a4a22" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="96" cy="28" r="6" fill="#F5F5EA"/><circle cx="112" cy="12" r="4" fill="#F5F5EA"/><circle cx="46" cy="24" r="4" fill="#F5F5EA"/>',
  sat: '<circle cx="72" cy="60" r="58" fill="#264E36"/><path d="M20 88a58 58 0 0 0 104 0q-52-34-104 0z" fill="#D7E0B8"/><g transform="rotate(-18 72 50)"><rect x="60" y="34" width="24" height="32" rx="5" fill="#F5F5EA"/><rect x="62" y="48" width="20" height="16" rx="3" fill="#D08344"/><rect x="58" y="30" width="28" height="7" rx="3" fill="#D32E5E"/><path d="M60 50H50M84 50h10" stroke="#F5F5EA" stroke-width="4"/><path d="M18 40h32v20H18zM94 40h32v20H94z" fill="#86A96F" stroke="#F5F5EA" stroke-width="3"/><path d="M34 40v20M110 40v20" stroke="#F5F5EA" stroke-width="3"/></g><circle cx="40" cy="24" r="2" fill="#fff"/><circle cx="104" cy="22" r="2.5" fill="#fff"/>',
  jacket: '<path d="M46 10 14 28 4 92l20 6 8-36v56h80V62l8 36 20-6-10-64-32-18-26 14z" fill="#C98B4E"/><path d="M46 10l26 34L98 10 88 6H56z" fill="#F0DDB0"/><path d="M72 44v74" stroke="#7a4a22" stroke-width="3"/><path d="M42 84h18M84 84h18" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/><circle cx="78" cy="62" r="3" fill="#F5F5EA"/><circle cx="78" cy="80" r="3" fill="#F5F5EA"/><circle cx="78" cy="98" r="3" fill="#F5F5EA"/>',
  duo: '<g fill="#F5F5EA"><rect x="8" y="20" width="58" height="22" rx="11" transform="rotate(24 37 31)"/><rect x="6" y="66" width="52" height="20" rx="10" transform="rotate(-20 32 76)"/></g><path d="M62 46q14 6 20 0M56 66q14-6 24 2" stroke="#F5F5EA" stroke-width="3" fill="none"/><ellipse cx="104" cy="48" rx="28" ry="34" fill="#D32E5E"/><circle cx="126" cy="86" r="15" fill="#D32E5E"/><circle cx="96" cy="40" r="9" fill="#F3A5BA"/><circle cx="112" cy="60" r="5" fill="#F3A5BA"/>',
  abv: '<path d="M34 8h24v26q0 10 10 18 10 9 10 24v34q0 10-10 10H24q-10 0-10-10V76q0-15 10-24 10-8 10-18z" fill="#D08344"/><rect x="31" y="2" width="30" height="12" rx="5" fill="#D32E5E"/><rect x="14" y="74" width="64" height="26" fill="#F5F5EA"/><text x="46" y="94" text-anchor="middle" font-family="Corben,Georgia,serif" font-weight="700" font-size="19" fill="#264E36">1 %+</text><path d="M94 60h42l-4 30q-2 12-17 12t-17-12z" fill="#F5F5EA"/><path d="M96 72h38l-3 18q-2 9-16 9t-16-9z" fill="#D08344"/><path d="M115 102v14M102 118h26" stroke="#F5F5EA" stroke-width="5" stroke-linecap="round"/>'
};
const factArt = k => `<svg viewBox="0 0 144 124" aria-hidden="true">${FACT_ART[k]}</svg>`;
