// 미니 일러스트 (모두 직접 그린 SVG). viewBox 120 x 90, 네온 단면도 스타일
const AC = { si: '#4b4380', ox: '#22d3ee', pr: '#f472b6', met: '#fbbf24', dop: '#4ade80', ion: '#67e8f9', v: '#a855f7', ln: '#c4b5fd', tx: '#e9e5ff', bad: '#f87171', bg: '#0c0a1a', dim: '#2d2752' };
const A = {
  si: (y = 62, h = 20) => `<rect x="10" y="${y}" width="100" height="${h}" rx="3" fill="${AC.si}"/>`,
  r: (x, y, w, h, c, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity="${o}"/>`,
  t: (x, y, s, c = AC.tx, size = 9) => `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="700" text-anchor="middle" font-family="Space Grotesk, sans-serif">${s}</text>`,
  arrows: (xs, y1, y2, c = AC.ion) => xs.map(x => `<path d="M${x} ${y1}V${y2}m-3 -4 3 4 3-4" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/>`).join(''),
  ln: (d, c = AC.ln, w = 2.5) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  dots: (pts, c, r = 2.2) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(''),
  wafer: (cx, cy, r, bad = []) => {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#6d63b3"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${AC.ln}" stroke-width="1.5"/>`;
    const d = r / 4, k = 0;
    for (let i = -4; i < 4; i++) for (let j = -4; j < 4; j++) {
      const x = cx + i * d + 1, y = cy + j * d + 1;
      if (Math.hypot(x + d / 2 - cx, y + d / 2 - cy) > r - d * .6) continue;
      const isBad = bad.includes(`${i},${j}`);
      s += `<rect x="${x}" y="${y}" width="${d - 2}" height="${d - 2}" rx="1" fill="${isBad ? AC.bad : bad.length ? AC.dop : '#a59ce0'}" fill-opacity="${bad.length ? .9 : .55}"/>`;
    }
    return s;
  }
};
const SPARK = (x, y, c = AC.ion) => A.ln(`M${x} ${y - 6}V${y + 6}M${x - 6} ${y}H${x + 6}M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8`, c, 1.5);

const ART = {
  wafer: () => A.wafer(60, 45, 36) + `<path d="M57 81h6l-3 -4z" fill="${AC.bg}"/>`,
  ingot: () => `<ellipse cx="40" cy="78" rx="18" ry="6" fill="#3b3470"/><rect x="22" y="18" width="36" height="60" fill="#6d63b3"/><ellipse cx="40" cy="18" rx="18" ry="6" fill="#a59ce0"/>` +
    `<ellipse cx="88" cy="48" rx="16" ry="20" fill="#8b80c9" stroke="${AC.ln}" stroke-width="1.5"/>` + A.ln('M62 48h8m-3 -3 3 3-3 3', AC.ion, 2),
  die: () => A.wafer(36, 45, 28) + `<rect x="44" y="37" width="7" height="7" fill="none" stroke="${AC.pr}" stroke-width="2"/>` + A.ln('M54 40h16', AC.pr, 2) +
    `<rect x="74" y="24" width="34" height="34" rx="3" fill="#1c1838" stroke="${AC.pr}" stroke-width="2"/>` + A.ln('M80 32h22M80 39h14M80 46h22M80 52h10', AC.ox, 1.5),
  doping: () => { let s = ''; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) s += `<circle cx="${20 + i * 20}" cy="${22 + j * 22}" r="6" fill="${(i === 1 && j === 1) || (i === 3 && j === 0) ? AC.dop : '#6d63b3'}"/>`;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s += A.ln(`M${26 + i * 20} ${22 + j * 22}h8`, AC.dim, 2); return s; },
  np: () => `<rect x="10" y="20" width="46" height="50" rx="6" fill="#1e3a5f"/><rect x="64" y="20" width="46" height="50" rx="6" fill="#4a1d3d"/>` +
    A.t(33, 82, 'N형', AC.ox) + A.t(87, 82, 'P형', AC.pr) + A.dots([[22, 34], [40, 32], [30, 48], [46, 52], [20, 60]], AC.ox, 3) +
    [[76, 34], [96, 34], [86, 48], [74, 58], [98, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="none" stroke="${AC.pr}" stroke-width="1.6"/>`).join(''),
  transistor: () => A.si(50, 32) + A.r(16, 50, 26, 10, AC.dop, .9) + A.r(78, 50, 26, 10, AC.dop, .9) + A.r(42, 44, 36, 6, AC.ox) + A.r(46, 30, 28, 14, AC.met) +
    A.t(29, 46, 'S') + A.t(60, 26, 'G') + A.t(91, 46, 'D'),
  fab: () => `<path d="M14 76V40l18 -12v12l18 -12v12l18 -12v12l18 -12v48z" fill="#1c1838" stroke="${AC.v}" stroke-width="2" stroke-linejoin="round"/>` +
    A.r(22, 56, 12, 20, AC.ox, .5) + A.r(42, 56, 12, 12, AC.ox, .5) + A.r(62, 56, 12, 12, AC.ox, .5) + A.wafer(98, 30, 12) + A.ln('M6 76h108', AC.ln, 2),
  cleanroom: () => A.arrows([18, 38, 82, 102], 8, 26, AC.ion) +
    `<circle cx="60" cy="32" r="10" fill="#e9e5ff"/><rect x="54" y="29" width="12" height="5" rx="2" fill="${AC.v}"/>` +
    `<path d="M44 82V56q0 -12 16 -12t16 12v26z" fill="#e9e5ff"/>` + A.ln('M60 46v34', '#a59ce0', 1.5),
  oxide: () => A.si() + A.r(10, 50, 100, 12, AC.ox) + A.arrows([30, 60, 90], 10, 40, AC.ion) + A.t(45, 24, 'O₂', AC.ion, 10) + A.t(60, 59, 'SiO₂', AC.bg, 8),
  pr: () => A.si() + A.r(10, 54, 100, 8, AC.ox) + A.r(10, 46, 100, 8, AC.pr) + `<path d="M54 8h12v10l-6 6-6-6z" fill="#a59ce0"/>` +
    `<path d="M60 28q-4 6 0 10q4 -4 0 -10z" fill="${AC.pr}"/>` + A.ln('M30 40q30 -14 60 0', AC.ln, 1.5) + `<path d="M88 36l3 4-5 1z" fill="${AC.ln}"/>`,
  expose: () => A.si() + A.r(10, 54, 100, 8, AC.ox) + A.r(10, 46, 100, 8, AC.pr) + A.r(36, 46, 14, 8, '#fde68a') + A.r(72, 46, 14, 8, '#fde68a') +
    A.r(10, 26, 26, 6, '#6b63a8') + A.r(50, 26, 22, 6, '#6b63a8') + A.r(86, 26, 24, 6, '#6b63a8') +
    `<path d="M36 32h14l4 14H32zM72 32h14l4 14H68z" fill="#fde68a" fill-opacity=".35"/>` + A.arrows([43, 79], 4, 22, '#fde68a'),
  develop: () => A.si() + A.r(10, 54, 100, 8, AC.ox) + A.r(10, 46, 26, 8, AC.pr) + A.r(50, 46, 22, 8, AC.pr) + A.r(86, 46, 24, 8, AC.pr) +
    `<path d="M43 30q-5 7 0 11q5 -4 0 -11zM79 30q-5 7 0 11q5 -4 0 -11z" fill="${AC.ion}" fill-opacity=".7"/>`,
  euv: () => A.ln('M8 46' + Array.from({ length: 13 }, (_, i) => ` q${4} ${i % 2 ? 12 : -12} 8 0`).join(''), AC.v, 2.5) + A.t(60, 80, '파장 13.5nm', AC.tx, 10) +
    A.ln('M8 20q10 -12 20 0t20 0', AC.dim, 2) + A.t(86, 22, '기존 빛', AC.ln, 8),
  overlay: () => `<rect x="20" y="16" width="56" height="56" rx="4" fill="none" stroke="${AC.ox}" stroke-width="2"/>` + A.ln('M48 24v40M28 44h40', AC.ox, 2.5) +
    `<rect x="44" y="20" width="56" height="56" rx="4" fill="none" stroke="${AC.pr}" stroke-width="2" stroke-dasharray="4 3"/>` + A.ln('M72 28v40M52 48h40', AC.pr, 2.5),
  deposition: () => A.si() + A.r(10, 54, 100, 8, AC.ox, .7) + A.dots([[22, 16], [44, 26], [66, 12], [90, 22], [32, 38], [78, 40], [56, 44], [100, 36]], AC.ox, 3) + A.arrows([20, 100], 18, 46, AC.ln),
  ald: () => A.si(68, 14) + [0, 1, 2, 3, 4].map(i => A.r(10, 60 - i * 7, 100, 5, i % 2 ? AC.ox : AC.v, .85 - i * .12)).join('') + A.ln('M114 60v-28', AC.ln, 1.5) + A.t(60, 22, '한 층씩', AC.tx, 9),
  implant: () => A.si(48, 34) + A.r(10, 40, 30, 8, AC.ox) + A.r(80, 40, 30, 8, AC.ox) + A.arrows([48, 60, 72], 6, 40, AC.ion) +
    A.dots([[46, 56], [56, 60], [64, 54], [74, 58], [52, 66], [68, 66]], AC.dop, 2.6) + A.t(22, 20, '+이온', AC.ion, 9),
  cmp: () => `<rect x="20" y="10" width="80" height="16" rx="8" fill="#a59ce0"/>` + A.ln('M30 34q30 10 60 0', AC.ln, 1.5) + `<path d="M88 30l3 5-6 0z" fill="${AC.ln}"/>` +
    A.si(60, 22) + `<path d="M10 60h20l4 -6 6 6h20l4 -8 6 8h50" fill="none" stroke="${AC.ox}" stroke-width="2"/>` + A.r(10, 46, 100, 0, AC.ox) + A.ln('M10 46h100', AC.dop, 1.5) + A.t(60, 42, '평평하게', AC.dop, 8),
  damascene: () => A.si(66, 16) + A.r(10, 34, 100, 32, AC.ox, .7) + A.r(30, 34, 18, 22, AC.met) + A.r(72, 34, 18, 22, AC.met) + A.ln('M10 34h100', AC.dop, 1.5) + A.t(60, 26, '구리 채우고 연마', AC.tx, 8),
  eds: () => A.wafer(48, 46, 36, ['-2,0', '1,-3', '2,2', '-3,1']) + `<path d="M98 8l-18 30" stroke="${AC.ln}" stroke-width="3"/><circle cx="80" cy="38" r="3" fill="${AC.met}"/>` + `<rect x="90" y="2" width="20" height="12" rx="2" fill="#1c1838" stroke="${AC.ln}"/>`,
  package: () => `<rect x="34" y="22" width="52" height="46" rx="4" fill="#15122a" stroke="${AC.v}" stroke-width="2"/>` +
    [0, 1, 2, 3, 4].map(i => A.ln(`M34 ${28 + i * 9}h-12M86 ${28 + i * 9}h12`, '#cbd5e1', 3)).join('') + `<circle cx="42" cy="30" r="2.5" fill="${AC.ln}"/>` + A.t(60, 50, 'CHIP', AC.ln, 9),
  hbm: () => A.r(14, 72, 92, 8, '#3b3470') + [0, 1, 2, 3].map(i => `<rect x="30" y="${58 - i * 12}" width="60" height="9" rx="2" fill="${['#6d63b3', '#7c71c4', '#8b80d4', '#a59ce0'][i]}"/>`).join('') +
    A.ln('M44 24v48M60 24v48M76 24v48', AC.met, 1.5) + A.t(100, 30, 'TSV', AC.met, 8),
  etch: () => A.si() + A.r(10, 44, 40, 18, AC.ox) + A.r(70, 44, 40, 18, AC.ox) + A.r(10, 36, 40, 8, AC.pr) + A.r(70, 36, 40, 8, AC.pr) + A.arrows([54, 60, 66], 6, 54, AC.ion),
  dry: () => `<ellipse cx="60" cy="16" rx="44" ry="10" fill="${AC.v}" fill-opacity=".35"/>` + A.dots([[36, 14], [56, 18], [80, 13]], AC.pr, 2.4) +
    A.si() + A.r(10, 40, 42, 22, AC.ox) + A.r(68, 40, 42, 22, AC.ox) + A.r(10, 34, 42, 6, AC.pr) + A.r(68, 34, 42, 6, AC.pr) + A.arrows([56, 64], 26, 58, AC.ion),
  wet: () => `<path d="M60 4q-10 14 0 20q10 -6 0 -20z" fill="${AC.ion}" fill-opacity=".8"/>` + A.si() + A.r(10, 40, 100, 22, AC.ox) + A.r(10, 34, 42, 6, AC.pr) + A.r(68, 34, 42, 6, AC.pr) +
    `<path d="M44 40q0 20 16 20t16 -20z" fill="${AC.bg}"/>`,
  plasma: () => `<ellipse cx="60" cy="45" rx="50" ry="30" fill="${AC.v}" fill-opacity=".25"/><ellipse cx="60" cy="45" rx="34" ry="18" fill="${AC.pr}" fill-opacity=".25"/>` +
    A.t(34, 38, '+', AC.pr, 14) + A.t(78, 34, '+', AC.pr, 14) + A.t(58, 62, '+', AC.pr, 14) + A.t(50, 40, '−', AC.ion, 14) + A.t(88, 58, '−', AC.ion, 14) + A.dots([[70, 48], [30, 56], [92, 42]], '#fde68a', 2.5),
  rie: () => A.si() + A.r(10, 38, 42, 24, AC.ox) + A.r(68, 38, 42, 24, AC.ox) + A.r(10, 32, 42, 6, AC.pr) + A.r(68, 32, 42, 6, AC.pr) +
    A.arrows([58, 62], 8, 56, AC.pr) + A.dots([[40, 14], [84, 18], [72, 8]], '#fde68a', 2.6) + A.t(30, 20, '이온+라디칼', AC.tx, 7),
  radical: () => `<circle cx="60" cy="45" r="14" fill="#fde68a"/>` + SPARK(34, 24, '#fde68a') + SPARK(88, 24, '#fde68a') + SPARK(90, 68, '#fde68a') + SPARK(30, 68, '#fde68a') + A.t(60, 49, 'F·', AC.bg, 11),
  rate: () => `<path d="M20 70a40 40 0 0 1 80 0" fill="none" stroke="${AC.dim}" stroke-width="8"/><path d="M20 70a40 40 0 0 1 62 -32" fill="none" stroke="${AC.ox}" stroke-width="8"/>` + A.ln('M60 70l18 -26', AC.pr, 3) + `<circle cx="60" cy="70" r="4" fill="${AC.pr}"/>` + A.t(60, 86, 'nm/min', AC.ln, 8),
  selectivity: () => A.ln('M60 14v60M30 26h60', AC.ln, 2.5) + `<path d="M22 26l-10 22h20zM98 26l-10 22h20z" fill="none" stroke="${AC.ln}" stroke-width="1.5"/>` +
    A.r(10, 48, 22, 8, AC.ox) + A.r(16, 40, 10, 8, AC.ox) + A.r(90, 48, 16, 4, AC.pr) + A.t(22, 66, '산화막', AC.ox, 8) + A.t(98, 66, '감광액', AC.pr, 8) + A.r(44, 74, 32, 6, AC.ln),
  uniformity: () => `<circle cx="38" cy="45" r="28" fill="${AC.ox}" fill-opacity=".25"/><circle cx="38" cy="45" r="18" fill="${AC.ox}" fill-opacity=".3"/><circle cx="38" cy="45" r="8" fill="${AC.ox}" fill-opacity=".4"/>` +
    [0, 1, 2, 3, 4].map(i => A.r(76 + i * 7, 34 + (i % 2) * 2, 5, 36 - (i % 2) * 2, AC.dop, .85)).join('') + A.ln('M72 34h40', AC.ln, 1),
  aniso: () => A.r(6, 40, 50, 30, AC.ox, .6) + A.r(6, 34, 18, 6, AC.pr) + A.r(38, 34, 18, 6, AC.pr) + `<path d="M18 40q0 22 13 22t13 -22z" fill="${AC.bg}"/>` +
    A.r(64, 40, 50, 30, AC.ox, .6) + A.r(64, 34, 18, 6, AC.pr) + A.r(96, 34, 18, 6, AC.pr) + A.r(82, 40, 14, 30, AC.bg) + A.t(31, 84, '등방성', AC.ln, 8) + A.t(89, 84, '이방성', AC.ln, 8),
  undercut: () => A.si() + A.r(10, 40, 100, 22, AC.ox) + A.r(10, 32, 44, 8, AC.pr) + A.r(66, 32, 44, 8, AC.pr) + `<path d="M40 40q0 20 20 20t20 -20z" fill="${AC.bg}"/>` + A.ln('M30 20l12 22', AC.bad, 2) + `<path d="M42 42l-5 -2 4 -3z" fill="${AC.bad}"/>`,
  aspect: () => A.r(30, 8, 60, 76, AC.ox, .55) + A.r(52, 8, 16, 70, AC.bg) + A.ln('M96 8v70', AC.pr, 1.5) + A.t(106, 46, 'H', AC.pr, 10) + A.ln('M52 84h16', AC.dop, 1.5) + A.t(60, 92 - 4, '', AC.dop) + A.t(40, 80, 'W', AC.dop, 9),
  epd: () => A.ln('M10 76h100M10 76V10', AC.dim, 1.5) + A.ln('M12 30h48q6 0 10 18t10 18h28', AC.ox, 2.5) + `<circle cx="70" cy="48" r="5" fill="none" stroke="${AC.pr}" stroke-width="2"/>` + A.t(84, 26, '끝점!', AC.pr, 9) + A.t(60, 88, '시간', AC.ln, 7),
  overetch: () => A.si(50, 32) + A.r(10, 34, 40, 16, AC.ox) + A.r(70, 34, 40, 16, AC.ox) + A.r(50, 34, 20, 16, AC.bg) + `<path d="M50 50h20v12q-10 8 -20 0z" fill="${AC.bad}" fill-opacity=".8"/>` + A.arrows([60], 6, 30, AC.ion),
  ale: () => [0, 1, 2, 3].map(i => A.r(14 + i * 4, 70 - i * 12, 92 - i * 8, 10, i === 3 ? AC.ox : '#6d63b3', i === 3 ? .35 : 1)).join('') + A.arrows([60], 12, 28, AC.ion) + A.ln('M92 30l10 -10', AC.ox, 2) + `<path d="M102 20l-6 0 4 4z" fill="${AC.ox}"/>`,
  chamber: () => `<rect x="14" y="10" width="92" height="72" rx="10" fill="#15122a" stroke="${AC.ln}" stroke-width="2.5"/>` + A.r(30, 22, 60, 5, '#a59ce0') + `<ellipse cx="60" cy="44" rx="30" ry="9" fill="${AC.v}" fill-opacity=".45"/>` + A.r(32, 58, 56, 4, '#e9e5ff') + A.r(28, 62, 64, 10, '#3b3470'),
  esc: () => A.r(20, 30, 80, 6, '#e9e5ff') + `<rect x="16" y="38" width="88" height="30" rx="4" fill="#3b3470"/>` + A.t(36, 58, '+', AC.pr, 14) + A.t(60, 58, '−', AC.ion, 14) + A.t(84, 58, '+', AC.pr, 14) + A.arrows([40, 80], 10, 26, AC.ln) + A.t(60, 18, '착!', AC.ln, 9),
  rf: () => `<rect x="12" y="20" width="56" height="50" rx="6" fill="#1c1838" stroke="${AC.v}" stroke-width="2"/>` + A.ln('M20 45q5 -16 10 0t10 0 10 0 10 0', AC.pr, 2.5) + A.ln('M68 45h30', AC.met, 3) + `<path d="M98 39l10 6-10 6z" fill="${AC.met}"/>` + A.t(40, 82, '13.56MHz', AC.ln, 8),
  matcher: () => `<rect x="38" y="22" width="44" height="46" rx="6" fill="#1c1838" stroke="${AC.ox}" stroke-width="2"/><circle cx="52" cy="45" r="7" fill="none" stroke="${AC.ox}" stroke-width="2"/><circle cx="70" cy="45" r="7" fill="none" stroke="${AC.ox}" stroke-width="2"/>` +
    A.ln('M52 45l4 -5M70 45l-3 -6', AC.ox, 2) + A.ln('M8 45h30M82 45h30', AC.met, 3) + A.t(20, 36, 'RF', AC.met, 8) + A.t(100, 36, '챔버', AC.met, 8),
  reflected: () => A.ln('M10 34h76', AC.met, 3) + `<path d="M86 28l10 6-10 6z" fill="${AC.met}"/>` + A.r(100, 14, 8, 60, AC.ln) + A.ln('M96 56H30', AC.bad, 3) + `<path d="M30 50l-10 6 10 6z" fill="${AC.bad}"/>` + A.t(60, 76, '반사!', AC.bad, 9),
  mfc: () => A.r(6, 52, 108, 12, '#3b3470') + `<rect x="40" y="26" width="40" height="38" rx="4" fill="#1c1838" stroke="${AC.dop}" stroke-width="2"/>` + A.t(60, 44, 'sccm', AC.dop, 8) + A.ln('M50 54h20', AC.dop, 2) + A.arrows([], 0, 0) + A.ln('M14 58h18M88 58h18', AC.ion, 2) + `<path d="M106 54l6 4-6 4z" fill="${AC.ion}"/>`,
  showerhead: () => `<rect x="14" y="16" width="92" height="12" rx="3" fill="#a59ce0"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${22 + i * 9.5}" cy="22" r="1.8" fill="${AC.bg}"/>`).join('') +
    A.dots([[22, 40], [41, 46], [60, 38], [79, 48], [98, 42], [32, 58], [70, 60], [88, 64], [50, 66]], AC.ion, 2.4) + A.r(20, 76, 80, 5, '#e9e5ff'),
  he: () => A.r(20, 26, 80, 6, '#e9e5ff') + `<rect x="16" y="40" width="88" height="30" rx="4" fill="#3b3470"/>` + A.dots([[30, 36], [46, 37], [62, 36], [78, 37], [92, 36]], AC.ion, 2.2) + A.t(60, 60, 'He', AC.ion, 12) + A.ln('M60 84V72', AC.ion, 2),
  focusring: () => `<circle cx="60" cy="45" r="38" fill="none" stroke="${AC.pr}" stroke-width="8"/>` + A.wafer(60, 45, 30),
  turbo: () => `<circle cx="60" cy="45" r="34" fill="#1c1838" stroke="${AC.ln}" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M60 45L${60 + 30 * Math.cos(a)} ${45 + 30 * Math.sin(a)}L${60 + 26 * Math.cos(a + .4)} ${45 + 26 * Math.sin(a + .4)}z" fill="${AC.ox}" fill-opacity=".7"/>`; }).join('') + `<circle cx="60" cy="45" r="6" fill="${AC.ln}"/>`,
  throttle: () => A.r(6, 30, 108, 30, '#3b3470') + `<ellipse cx="60" cy="45" rx="5" ry="15" fill="${AC.ox}" transform="rotate(35 60 45)"/>` + A.ln('M60 20v-10', AC.ln, 2) + `<circle cx="60" cy="10" r="4" fill="${AC.ln}"/>` + A.ln('M14 45h20M86 45h20', AC.ion, 2),
  season: () => [0, 1, 2].map(i => `<ellipse cx="52" cy="${62 - i * 10}" rx="26" ry="7" fill="${['#6d63b3', '#8b80d4', '#a59ce0'][i]}" stroke="${AC.bg}"/>`).join('') + A.ln('M88 30a18 18 0 1 1 -4 -12', AC.dop, 2.5) + `<path d="M84 12l1 8 7 -4z" fill="${AC.dop}"/>`,
  yield: () => `<circle cx="60" cy="45" r="34" fill="${AC.dop}"/><path d="M60 45L60 11A34 34 0 0 1 90 29z" fill="${AC.bad}"/>` + A.t(52, 56, '양품', AC.bg, 11),
  particle: () => A.r(10, 30, 100, 8, AC.met) + A.r(10, 52, 100, 8, AC.met) + `<circle cx="60" cy="45" r="11" fill="${AC.bad}"/>` + SPARK(80, 18, AC.bad) + A.t(60, 80, '쇼트 불량', AC.bad, 8),
  pm: () => `<rect x="12" y="16" width="56" height="58" rx="5" fill="#1c1838" stroke="${AC.ln}" stroke-width="2"/>` + A.r(12, 16, 56, 12, AC.v) + A.dots([[24, 40], [40, 40], [56, 40], [24, 56], [40, 56]], AC.dim, 4) + `<circle cx="56" cy="56" r="5" fill="${AC.dop}"/>` +
    A.ln('M82 74l20 -28', AC.ln, 6) + `<path d="M98 34a10 10 0 1 0 12 12l-6 -2-2 -6z" fill="${AC.ln}"/>`,
  mtbf: () => A.ln('M8 50h104', AC.ln, 2) + A.t(18, 56, '✕', AC.bad, 14) + A.t(102, 56, '✕', AC.bad, 14) + A.ln('M28 34h64', AC.dop, 2.5) + `<path d="M92 28l8 6-8 6zM28 28l-8 6 8 6z" fill="${AC.dop}"/>` + A.t(60, 26, '고장 사이 평균 시간', AC.dop, 7),
  mttr: () => `<circle cx="56" cy="50" r="28" fill="#1c1838" stroke="${AC.ln}" stroke-width="3"/>` + A.r(50, 14, 12, 6, AC.ln) + A.ln('M56 50V32M56 50l12 8', AC.pr, 3) + A.ln('M92 76l16 -20', AC.ln, 5),
  uptime: () => `<rect x="10" y="34" width="100" height="22" rx="11" fill="${AC.dim}"/><rect x="10" y="34" width="86" height="22" rx="11" fill="${AC.dop}"/>` + A.t(54, 49, '86%', AC.bg, 11) + A.t(60, 76, '가동 중인 시간', AC.ln, 8),
  interlock: () => `<path d="M60 8l38 12v24q0 26 -38 40q-38 -14 -38 -40V20z" fill="#1c1838" stroke="${AC.dop}" stroke-width="2.5"/>` + `<rect x="46" y="44" width="28" height="22" rx="3" fill="${AC.dop}"/>` + A.ln('M51 44v-6a9 9 0 0 1 18 0v6', AC.dop, 3),
  cs: () => `<path d="M40 34a20 20 0 0 1 40 0z" fill="${AC.met}"/>` + A.r(36, 32, 48, 5, AC.met) + `<circle cx="60" cy="46" r="11" fill="#e9e5ff"/><path d="M36 86q0 -26 24 -26t24 26z" fill="${AC.v}"/>` + A.ln('M90 70l16 -18', AC.ln, 4),
  sop: () => `<rect x="28" y="14" width="64" height="70" rx="6" fill="#1c1838" stroke="${AC.ln}" stroke-width="2"/><rect x="46" y="8" width="28" height="12" rx="3" fill="${AC.ln}"/>` +
    [0, 1, 2].map(i => A.ln(`M38 ${36 + i * 15}l4 4 7 -8`, AC.dop, 2.5) + A.ln(`M56 ${36 + i * 15}h26`, AC.dim, 3)).join(''),
  loto: () => `<rect x="24" y="42" width="40" height="32" rx="5" fill="${AC.bad}"/>` + A.ln('M32 42v-10a12 12 0 0 1 24 0v10', AC.ln, 4) + `<circle cx="44" cy="56" r="4" fill="${AC.bg}"/>` +
    `<path d="M66 50l30 -8 10 30 -30 8z" fill="${AC.met}"/>` + A.t(86, 66, '작업중', AC.bg, 7),
  meet: () => `<circle cx="34" cy="38" r="10" fill="#e9e5ff"/><path d="M16 82q0 -24 18 -24t18 24z" fill="${AC.ox}"/><circle cx="86" cy="38" r="10" fill="#e9e5ff"/><path d="M68 82q0 -24 18 -24t18 24z" fill="${AC.pr}"/>` +
    `<path d="M44 8h32a4 4 0 0 1 4 4v12a4 4 0 0 1 -4 4H62l-6 6v-6H44a4 4 0 0 1 -4 -4V12a4 4 0 0 1 4 -4z" fill="${AC.v}"/>`,
  food: () => `<path d="M20 44h80q0 32 -40 32t-40 -32z" fill="${AC.v}"/>` + A.ln('M40 36q4 -8 0 -16M60 36q4 -8 0 -16M80 36q4 -8 0 -16', AC.ln, 2),
  alarm: () => `<path d="M60 10l48 72H12z" fill="${AC.met}"/>` + A.r(56, 34, 8, 26, AC.bg) + A.r(56, 66, 8, 8, AC.bg),
  goggles: () => `<rect x="14" y="32" width="40" height="28" rx="12" fill="${AC.ox}" fill-opacity=".5" stroke="${AC.ln}" stroke-width="3"/><rect x="66" y="32" width="40" height="28" rx="12" fill="${AC.ox}" fill-opacity=".5" stroke="${AC.ln}" stroke-width="3"/>` + A.ln('M54 44h12M14 46H6M106 46h8', AC.ln, 3)
};

// 용어 → 그림
const TERM_ART = {
  '웨이퍼': 'wafer', '잉곳': 'ingot', '다이': 'die', '도핑': 'doping', 'N형 / P형': 'np', '트랜지스터': 'transistor', '팹': 'fab', '클린룸': 'cleanroom',
  '산화': 'oxide', '감광액': 'pr', '노광': 'expose', '현상': 'develop', 'EUV': 'euv', '오버레이': 'overlay', '증착': 'deposition', 'ALD': 'ald',
  '이온주입': 'implant', 'CMP': 'cmp', '다마신': 'damascene', 'EDS': 'eds', '패키징': 'package', 'HBM': 'hbm',
  '식각': 'etch', '건식 식각': 'dry', '습식 식각': 'wet', '플라즈마': 'plasma', 'RIE': 'rie', '라디칼': 'radical', '식각률': 'rate', '선택비': 'selectivity',
  '균일도': 'uniformity', '이방성 / 등방성': 'aniso', '언더컷': 'undercut', '종횡비': 'aspect', '끝점 검출': 'epd', '과식각': 'overetch', 'ALE': 'ale',
  '챔버': 'chamber', 'ESC': 'esc', 'RF 제너레이터': 'rf', '매처': 'matcher', '반사 전력': 'reflected', 'MFC': 'mfc', '샤워헤드': 'showerhead',
  '헬륨 백사이드 쿨링': 'he', '포커스 링': 'focusring', '터보 펌프': 'turbo', '스로틀 밸브': 'throttle', '시즈닝': 'season',
  '수율': 'yield', '파티클': 'particle', 'PM': 'pm', 'MTBF': 'mtbf', 'MTTR': 'mttr', '가동률': 'uptime', '인터락': 'interlock', 'CS 엔지니어': 'cs', 'SOP': 'sop', 'LOTO': 'loto'
};

// 그림 요소 만들기. label이 있으면 의미 있는 그림(role=img), 없으면 장식
function art(key, cls = '', label) {
  const draw = ART[key];
  if (!draw) return null;
  const a11y = label ? `role="img" aria-label="${label.replace(/"/g, '')}"` : 'aria-hidden="true"';
  return el('div', { class: 'art ' + cls, html: `<svg viewBox="0 0 120 90" ${a11y}>${draw()}</svg>` });
}
