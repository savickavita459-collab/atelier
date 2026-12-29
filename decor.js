// Рисунки для открытки: общие для студии и получателя
const grad = (id, a, b) => `<radialGradient id="${id}" cx=".5" cy=".8" r=".9"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute"><defs>${
  grad('roz', '#a83257', '#f6c3cf') + grad('bel', '#d9c7a8', '#fffdf8') + grad('list', '#2f4a35', '#8fa98a') + grad('zol', '#8a6a22', '#f3dc9a')}</defs></svg>`);

function cvetok(x, y, k, cvet) {
  let s = '';
  [[7, 1, 0], [6, .76, 25], [5, .54, 10], [4, .34, 50], [3, .18, 0]].forEach(([n, m, u]) => {
    for (let i = 0; i < n; i++) s += `<path transform="rotate(${u + i * 360 / n}) scale(${m})" fill="url(#${cvet})" stroke="#7a3048" stroke-opacity=".18" d="M0 2C-10 -2 -22 -14 -17 -24C-12 -32 -4 -27 0 -28C6 -31 16 -29 18 -21C21 -11 9 -1 0 2Z"/>`;
  });
  return `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
}
const list = (x, y, u) => `<g transform="translate(${x} ${y}) rotate(${u})"><path fill="url(#list)" d="M0 0C10 -13 30 -13 42 0C30 11 10 13 0 0Z"/><path d="M2 0H36" stroke="#e8efe4" stroke-width=".7" opacity=".6"/></g>`;
const buket = cvet => list(50, 50, 200) + list(50, 55, -20) + list(50, 55, 95) + cvetok(40, 42, 1.05, cvet) + cvetok(68, 62, .65, cvet === 'roz' ? 'bel' : 'roz') + cvetok(36, 72, .45, cvet);
const bant = `<path fill="url(#roz)" d="M50 42C30 15 5 20 12 42C16 60 38 55 50 46C62 55 84 60 88 42C95 20 70 15 50 42ZM46 47L28 82L38 79L43 87L52 50ZM54 47L72 82L62 79L57 87L48 50Z"/><circle cx="50" cy="44" r="7" fill="url(#roz)"/>`;
const elka = [-40, -15, 15, 40, 165, 195].map(u => `<g transform="translate(50 45) rotate(${u})" stroke="#2f5a3d" stroke-width="1.4">${
  Array.from({ length: 9 }, (_, i) => `<path d="M${i * 5} 0l8 -9M${i * 5} 0l8 9M${i * 5} 0h6"/>`).join('')}</g>`).join('');
const shar = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#zol)"/><ellipse cx="${x - r / 3}" cy="${y - r / 3}" rx="${r / 4}" ry="${r / 3}" fill="#fff" opacity=".6"/>`;

const risunki = {
  cvety: buket('roz'),
  piony: buket('bel'),
  banty: bant,
  novyi: elka + shar(38, 58, 11) + shar(60, 64, 8) + '<text x="50" y="92" text-anchor="middle" font-family="Georgia" font-size="22" fill="url(#zol)">2027</text>',
  koza: '<circle cx="50" cy="50" r="38" fill="none" stroke="url(#zol)" stroke-width="4"/><text x="50" y="61" text-anchor="middle" font-size="34">🐐</text><text x="50" y="80" text-anchor="middle" font-family="Georgia" font-size="13" fill="#a8842f">2027</text>',
  shary: [[30,35,'#e8556d'],[68,28,'#5aa9e6'],[52,55,'#f6c945']].map(([x,y,c]) =>
    `<path d="M${x} ${y+20} Q${x-6} 85 50 98" fill="none" stroke="#888"/><ellipse cx="${x}" cy="${y}" rx="17" ry="21" fill="${c}"/><ellipse cx="${x-6}" cy="${y-8}" rx="4" ry="7" fill="#fff" opacity=".6"/>`).join(''),
  zvezdy: [[35,35,1.6],[72,58,1.1],[30,75,.8]].map(([x,y,k]) =>
    `<path transform="translate(${x} ${y}) scale(${k})" fill="url(#zol)" d="M0 -16 4 -5 15 -5 6 2 9 13 0 7 -9 13 -6 2 -15 -5 -4 -5Z"/>`).join('')
};

// ===== Дополнительный декор =====
const p = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const zv = p('M50 8 60 38 92 38 66 57 76 90 50 70 24 90 34 57 8 38 40 38Z', 'url(#zol)');
Object.assign(risunki, {
  zvezda: zv,
  serdce: p('M50 88C5 55 8 18 30 16C42 15 50 27 50 32C50 27 58 15 70 16C92 18 95 55 50 88Z', 'url(#roz)'),
  koltsa: '<g fill="none" stroke="url(#zol)" stroke-width="7"><circle cx="37" cy="58" r="26"/><circle cx="63" cy="58" r="26"/></g>' + p('M63 18l9 8-9 10-9-10Z', '#cfeaf5'),
  snezhinka: '<g stroke="#8fc3e0" stroke-width="4" stroke-linecap="round">' + [0,60,120,180,240,300].map(a => `<path transform="rotate(${a} 50 50)" d="M50 50V10M50 24l-9-8M50 24l9-8"/>`).join('') + '</g>',
  igrushka: '<path d="M50 8v18" stroke="#a8842f" stroke-width="3"/>' + shar(50, 56, 30),
  roza: cvetok(50, 55, 1.5, 'roz'),
  vetka: list(10, 60, -20) + list(35, 52, -70) + list(45, 50, 30) + list(55, 45, -30),
  babochka: p('M50 50C30 10 0 20 14 46C2 70 32 80 50 55C68 80 98 70 86 46C100 20 70 10 50 50Z', 'url(#roz)') + '<path d="M50 35v35" stroke="#5a2638" stroke-width="4"/>',
  tort: '<rect x="18" y="55" width="64" height="32" rx="5" fill="url(#roz)"/><rect x="28" y="36" width="44" height="22" rx="5" fill="url(#bel)"/><path d="M50 36V20" stroke="#a8842f" stroke-width="4"/>' + p('M50 6q9 10 0 15q-9-5 0-15', '#f5a623'),
  zoloto: '<g fill="none" stroke="url(#zol)" stroke-width="3" stroke-linecap="round"><path d="M8 92V22Q8 8 22 8H92M16 70Q16 16 70 16M16 70q14 4 14-9q-1-8-8-4M70 16q4 14-9 14q-8-1-4-8"/></g>'
});

// ===== Картинки на обложку =====
const r = (i, k) => (i * k) % 300;
const nebo = (a, b) => `<linearGradient id="n${a.slice(1)}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><rect width="300" height="400" fill="url(#n${a.slice(1)})"/>`;
const tochki = (n, c, rad) => Array.from({ length: n }, (_, i) => `<circle cx="${r(i + 1, 73)}" cy="${(i * 137) % 400}" r="${rad}" fill="${Array.isArray(c) ? c[i % c.length] : c}"/>`).join('');
const st = (kod, x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${w}" viewBox="0 0 100 100">${risunki[kod]}</svg>`;
const oblozhki = {
  zima: nebo('#14254a', '#5d7fb0') + '<circle cx="235" cy="65" r="28" fill="#fbf3d5"/>' + p('M0 300Q90 250 180 305T300 290V400H0Z', '#dce8f5') + p('M0 345Q120 300 300 355V400H0Z', '#fff') +
    [[40,300],[75,330],[250,310]].map(([x,y]) => p(`M${x} ${y-80}l28 45h-14l24 38h-76l24-38h-14Z`, '#1f4a3a')).join('') + tochki(45, '#fff', 2),
  prazdnik: nebo('#fff1d6', '#ffd3dc') + tochki(60, ['#e8556d','#f6c945','#5aa9e6','#7bc47f'], 4) + st('tort', 75, 240, 150) + st('shary', 10, 10, 110) + st('shary', 180, 10, 110),
  svadba: nebo('#fffdf8', '#efe4d2') + st('koltsa', 80, 30, 140) + st('piony', -20, 250, 170) + st('piony', 150, 250, 170),
  cvety: nebo('#fde7ee', '#e7efe0') + [[0,0],[190,20],[10,280],[180,270]].map(([x,y], i) => st(i % 3 ? 'piony' : 'cvety', x, y, 120)).join(''),
  detskaya: nebo('#bfe6fb', '#eefaff') + ['#e8556d','#f6a345','#f6d945','#7bc47f','#5aa9e6'].map((c, i) => `<circle cx="150" cy="420" r="${190 - i * 18}" fill="none" stroke="${c}" stroke-width="18"/>`).join('') + '<circle cx="55" cy="60" r="32" fill="#ffd23f"/><g fill="#fff"><circle cx="210" cy="70" r="22"/><circle cx="235" cy="62" r="28"/><circle cx="260" cy="74" r="20"/></g>'
};
