// 공정 8단계 애니메이션 (직접 그린 SVG, 6초 반복). viewBox 320 x 180
const PC = { si: '#4b4380', ox: '#22d3ee', pr: '#f472b6', exp: '#fde68a', met: '#fbbf24', dop: '#4ade80', ion: '#67e8f9', bg: '#12102a', ln: '#c4b5fd', tx: '#e9e5ff' };
const pr = (x, y, w, h, c, cls = '', extra = '') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${extra}/>`;
const plabel = (x, y, t, c = PC.tx) => `<text x="${x}" y="${y}" fill="${c}" font-size="11" font-weight="700" text-anchor="middle">${t}</text>`;
const ionsAt = (xs, y0, c = PC.ion) => xs.map((x, i) => `<g class="pa-fall" style="animation-delay:${(i % 4) * .3}s"><path d="M${x} ${y0}v14m-3 -4 3 4 3-4" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`).join('');
const OPEN = [[110, 150], [190, 230]]; // 단면 속 구멍 두 개

const PROC_ANIM = {
  wafer: () => `<ellipse cx="80" cy="150" rx="40" ry="10" fill="#3b3470"/>${pr(40, 40, 80, 110, '#6d63b3')}<ellipse cx="80" cy="40" rx="40" ry="10" fill="#a59ce0"/>` +
    `<g class="pa-saw"><rect x="20" y="88" width="120" height="4" rx="2" fill="#e2e8f0"/></g>` +
    `<g class="pa-disc"><ellipse cx="150" cy="96" rx="34" ry="34" fill="#8b80c9" stroke="${PC.ln}" stroke-width="2"/><ellipse cx="140" cy="86" rx="12" ry="6" fill="#fff" opacity=".45" class="pa-heat"/></g>` +
    plabel(80, 172, '잉곳') + plabel(262, 172, '얇게 잘라 웨이퍼로'),
  oxidation: () => `<rect x="20" y="14" width="280" height="10" rx="5" fill="#fb923c" class="pa-heat"/><rect x="20" y="156" width="280" height="10" rx="5" fill="#fb923c" class="pa-heat"/>` +
    pr(40, 110, 240, 40, PC.si) + pr(40, 80, 240, 30, PC.ox, 'pa-grow') + ionsAt([70, 120, 170, 220, 260], 34, '#fca5a5') +
    plabel(160, 140, '실리콘') + plabel(160, 98, '산화막이 자라요', '#0e4a5a') + plabel(160, 52, 'O₂ + 열', '#fecaca'),
  photo: () => pr(30, 120, 260, 40, PC.si) + pr(30, 96, 260, 24, PC.ox) + pr(30, 80, 260, 16, PC.pr, 'pa-coat') +
    OPEN.map(([a, b]) => pr(a, 80, b - a, 16, PC.exp, 'pa-expo', 'opacity="0"')).join('') +
    `<g class="pa-mask">${pr(30, 30, 80, 10, '#6b63a8')}${pr(150, 30, 40, 10, '#6b63a8')}${pr(230, 30, 60, 10, '#6b63a8')}</g>` +
    OPEN.map(([a, b]) => `<path class="pa-beam" d="M${a} 40h${b - a}l6 40h${-(b - a) - 12}z" fill="${PC.exp}" opacity="0"/>`).join('') +
    plabel(160, 20, '① 감광액 → ② 마스크 → ③ 빛 → ④ 현상', PC.tx),
  etch: () => pr(30, 120, 260, 40, PC.si) + pr(30, 90, 260, 30, PC.ox) +
    OPEN.map(([a, b]) => pr(a, 90, b - a, 30, PC.bg, '', '') + pr(a, 90, b - a, 30, PC.ox, 'pa-shrink')).join('') +
    pr(30, 76, 80, 14, PC.pr) + pr(150, 76, 40, 14, PC.pr) + pr(230, 76, 60, 14, PC.pr) +
    `<ellipse cx="160" cy="26" rx="120" ry="14" fill="#a855f7" opacity=".35" class="pa-heat"/>` + ionsAt([118, 130, 142, 198, 210, 222], 36) +
    plabel(160, 172, '감광액이 없는 곳만 깎여요'),
  depo: () => pr(30, 110, 260, 50, PC.si) + pr(30, 90, 80, 20, PC.ox) + pr(150, 90, 40, 20, PC.ox) + pr(230, 90, 60, 20, PC.ox) +
    `<g class="pa-ions">${ionsAt([118, 130, 142, 198, 210, 222, 60, 170, 260], 40)}</g>` +
    OPEN.map(([a, b]) => `<g class="pa-dop">${[0, 1, 2, 3].map(k => `<circle cx="${a + 6 + k * ((b - a - 12) / 3)}" cy="${120 + (k % 2) * 10}" r="3.5" fill="${PC.dop}"/>`).join('')}</g>`).join('') +
    plabel(160, 172, '산화막이 가린 곳은 이온이 못 들어가요') + plabel(160, 26, '+ 이온', PC.ion),
  metal: () => pr(30, 130, 260, 30, PC.si) + pr(30, 80, 260, 50, PC.ox) + OPEN.map(([a, b]) => pr(a, 80, b - a, 50, PC.bg) + pr(a, 80, b - a, 50, PC.met, 'pa-fill')).join('') +
    pr(30, 66, 260, 14, PC.met, 'pa-over') + `<g class="pa-pad"><rect x="50" y="36" width="220" height="22" rx="11" fill="#a59ce0"/></g>` +
    plabel(160, 172, '구리를 채우고 → 평평하게 연마(CMP)'),
  eds: () => { let s = `<circle cx="120" cy="92" r="72" fill="#6d63b3"/>`, k = 0;
    for (let i = -3; i < 3; i++) for (let j = -3; j < 3; j++) { const x = 120 + i * 22 + 2, y = 92 + j * 22 + 2; if (Math.hypot(x + 9 - 120, y + 9 - 92) > 62) continue;
      s += `<rect class="pa-die${[5, 13].includes(k) ? ' bad' : ''}" style="animation-delay:${(k * .17).toFixed(2)}s" x="${x}" y="${y}" width="18" height="18" rx="3" fill="#cbd5e1"/>`; k++; }
    return s + `<g class="pa-probe"><path d="M246 20l-40 40" stroke="#e2e8f0" stroke-width="4"/><circle cx="206" cy="60" r="4" fill="${PC.met}"/></g>` +
      plabel(262, 140, '초록 = 양품', PC.dop) + plabel(262, 158, '빨강 = 불량', '#f87171'); },
  package: () => pr(60, 130, 200, 16, '#3b3470') + [80, 110, 210, 240].map(x => pr(x, 146, 8, 16, '#cbd5e1')).join('') +
    `<g class="pa-drop"><rect x="120" y="100" width="80" height="30" rx="4" fill="#15122a" stroke="${PC.ln}" stroke-width="2"/></g>` +
    `<path class="pa-wire" d="M126 102q-30 -20 -40 28M194 102q30 -20 40 28" stroke="${PC.met}" stroke-width="2" fill="none"/>` +
    `<rect class="pa-mold" x="70" y="70" width="180" height="60" rx="12" fill="#1c1838" opacity="0"/>` + plabel(160, 28, '칩 올리기 → 선 연결 → 몰딩')
};

function procAnim(id, label) {
  const draw = PROC_ANIM[id];
  if (!draw) return null;
  return el('div', { class: 'art proc-anim proc-art', html: `<svg viewBox="0 0 320 180" role="img" aria-label="${label}">${draw()}</svg>` });
}
