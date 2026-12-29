// Конверт, отсчёт, свечи, скретч-карта, новые стили и шрифты
(function () {
const predprosmotr = location.search.includes('v=');
const q = k => dannye.get(k);
const el = (tag, cls, text = '') => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
document.head.insertAdjacentHTML('beforeend', `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Pacifico&family=Comfortaa:wght@700&family=Cormorant+Garamond:wght@700&family=Bad+Script&display=swap"><style>
.ekran { position: fixed; inset: 0; z-index: 50; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; background: var(--fon); transition: opacity .8s; }
body[class] .ekran { background: inherit; }
.konvert { position: relative; width: min(84vw, 320px); aspect-ratio: 3/2; background: #f7f0e1; box-shadow: 0 14px 34px #0005; color: #5a4630; }
.konvert::before { content: ""; position: absolute; inset: 0; background: #ecdfc4; clip-path: polygon(0 0, 100% 0, 50% 55%); }
.pechat { position: absolute; left: calc(50% - 32px); top: calc(55% - 32px); width: 64px; height: 64px; border-radius: 50%; border: 0; cursor: pointer; background: radial-gradient(circle at 35% 30%, #c4475c, #6e1426); color: #f3dc9a; font-size: 26px; box-shadow: 0 3px 8px #0006; }
.komu { position: absolute; bottom: 10%; width: 100%; text-align: center; font: italic 20px Georgia, serif; }
.otschet { font: 700 40px Georgia, serif; background: #fffd; color: #2b2a27; padding: 16px 24px; border-radius: 12px; }
.niz { position: absolute; left: 0; right: 0; bottom: 6%; display: flex; flex-direction: column; align-items: center; gap: 8px; z-index: 5; }
.svechi { display: flex; gap: 10px; align-items: flex-end; padding: 0 12px 16px; background: linear-gradient(transparent 55%, #e9a3b5 55%); border-radius: 8px; cursor: pointer; }
.svecha { width: 6px; height: 28px; background: repeating-linear-gradient(45deg, #fff, #fff 3px, #5aa9e6 3px, #5aa9e6 6px); position: relative; }
.svecha::before { content: ""; position: absolute; bottom: 100%; left: -2px; width: 10px; height: 15px; border-radius: 50% 50% 45% 45%; background: radial-gradient(#fff6a8, #f5891f); }
.zaduto .svecha::before { display: none; }
.skretch { position: relative; width: 75%; min-height: 44px; display: flex; align-items: center; justify-content: center; font-size: 15px; color: #26302b; background: #fff; }
.skretch canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: pointer; }
.zvezdochka::after { content: "★"; color: #e3b23c; font-size: 24px; }
.puzyr { width: 22px; height: 22px; border-radius: 50%; border: 1px solid #7fb8e0; background: radial-gradient(circle at 30% 30%, #fff, #bfe3ff55 60%); }
.listik { width: 18px; height: 24px; background: #d9822b; border-radius: 0 100% 0 100%; }
</style>`);

const novye = { lux: ['#1c1c22', '#3a3122', '"Cormorant Garamond", serif'], vesna: ['#e6f3df', '#2f5a3d', 'Comfortaa, sans-serif'], pastel: ['#ece4fb', '#4b3b73', 'Comfortaa, sans-serif'] }[q('s')];
if (novye) {
  if (!q('ob')) stil.setProperty('--oblozhka', novye[0]);
  stil.setProperty('--tekst', novye[1]);
  stil.setProperty('--shrift', novye[2]);
}
const shr = { pacifico: 'Pacifico, cursive', comfortaa: 'Comfortaa, sans-serif', cormorant: '"Cormorant Garamond", serif', badscript: '"Bad Script", cursive' };
for (const [id, k] of [['zagolovok', q('tf')], ['pozhelanie', q('pf') || q('tf')]])
  if (shr[k]) document.getElementById(id).style.fontFamily = shr[k];

const niz = el('div', 'niz');
document.querySelector('.vnutri').appendChild(niz);
if (Number(q('sv')) > 0) {
  const tort = el('div', 'svechi');
  for (let i = 0; i < Math.min(Number(q('sv')), 7); i++) tort.appendChild(el('div', 'svecha'));
  tort.onclick = () => {
    if (tort.classList.contains('zaduto')) return;
    tort.classList.add('zaduto');
    posypat('konfetti');
  };
  povtor.addEventListener('click', () => tort.classList.remove('zaduto'));
  niz.appendChild(tort);
}
if (q('sk')) {
  const box = el('div', 'skretch', q('sk'));
  const c = document.createElement('canvas');
  c.width = 300; c.height = 60;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 300, 60);
  g.addColorStop(0, '#a8842f'); g.addColorStop(.5, '#f3dc9a'); g.addColorStop(1, '#a8842f');
  x.fillStyle = g; x.fillRect(0, 0, 300, 60);
  x.fillStyle = '#5a4630'; x.font = '18px Georgia'; x.textAlign = 'center';
  x.fillText('✨ ✨ ✨', 150, 36);
  c.onpointermove = c.onpointerdown = e => {
    if (!e.buttons) return;
    const r = c.getBoundingClientRect();
    x.globalCompositeOperation = 'destination-out';
    x.beginPath();
    x.arc((e.clientX - r.left) * 300 / r.width, (e.clientY - r.top) * 60 / r.height, 16, 0, 7);
    x.fill();
  };
  box.appendChild(c);
  niz.appendChild(box);
}

if (predprosmotr) return;
const ubrat = e => { e.style.opacity = 0; setTimeout(() => e.remove(), 800); };
if (q('kv')) {
  const ekran = el('div', 'ekran'), konvert = el('div', 'konvert'), pechat = el('button', 'pechat', '♥');
  pechat.onclick = () => ubrat(ekran);
  konvert.append(el('div', 'komu', q('kv')), pechat);
  ekran.appendChild(konvert);
  document.body.appendChild(ekran);
}
const srok = new Date(q('kd') || 0).getTime();
if (srok > Date.now()) {
  const ekran = el('div', 'ekran'), chasy = el('div', 'otschet');
  ekran.style.zIndex = 60;
  ekran.append(el('div', 'otschet', '🎁'), chasy);
  document.body.appendChild(ekran);
  (function tik() {
    const s = Math.ceil((srok - Date.now()) / 1000);
    if (s <= 0) return ubrat(ekran);
    const d = Math.floor(s / 86400);
    chasy.textContent = (d ? d + ' дн. ' : '') + [s / 3600 % 24, s / 60 % 60, s % 60].map(n => String(Math.floor(n)).padStart(2, '0')).join(':');
    setTimeout(tik, 500);
  })();
}
})();
