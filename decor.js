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
