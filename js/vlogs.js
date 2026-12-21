// 엔지니어 브이로그 챕터: 여러 직무의 하루 + 플레이어 + 페이지
// (vlog.js의 chibi·vb·VLOG_CS를 사용)

/* ---------- 소품 ---------- */
const vx = {
  desk: (x, w = 300, y = 250) => `<rect x="${x}" y="${y}" width="${w}" height="18" rx="9" fill="#cbd5e1"/><rect x="${x + 24}" y="${y + 18}" width="16" height="${310 - y}" fill="#cbd5e1"/><rect x="${x + w - 40}" y="${y + 18}" width="16" height="${310 - y}" fill="#cbd5e1"/>`,
  monitor: (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><rect x="${w / 2 - 8}" y="${h}" width="16" height="14" fill="#94a3b8"/><rect x="${w / 2 - 30}" y="${h + 12}" width="60" height="6" rx="3" fill="#94a3b8"/>
    <rect width="${w}" height="${h}" rx="10" fill="#334155"/><rect x="7" y="7" width="${w - 14}" height="${h - 14}" rx="5" fill="#f8fafc"/><g transform="translate(7 7)">${inner(w - 14, h - 14)}</g></g>`,
  board: (x, y, w, h, inner) => `<g transform="translate(${x} ${y})"><rect x="16" y="${h}" width="8" height="${290 - y - h}" fill="#cbd5e1"/><rect x="${w - 24}" y="${h}" width="8" height="${290 - y - h}" fill="#cbd5e1"/>
    <rect width="${w}" height="${h}" rx="12" fill="#fff" stroke="${VC.line}" stroke-width="2"/><g transform="translate(12 12)">${inner(w - 24, h - 24)}</g></g>`,
  text: (x, y, t, size = 12, c = VC.ink, anchor = 'start') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" fill="${c}" text-anchor="${anchor}">${t}</text>`,
  laptop: (x, y) => `<rect x="${x}" y="${y}" width="120" height="72" rx="7" fill="#334155"/><rect x="${x + 7}" y="${y + 7}" width="106" height="56" rx="3" fill="#f8fafc"/>` +
    [0, 1, 2].map(i => `<rect class="v-type" style="animation-delay:${i * .7}s" x="${x + 15}" y="${y + 17 + i * 13}" width="${[80, 60, 86][i]}" height="6" rx="3" fill="${['#60a5fa', '#94a3b8', '#4ade80'][i]}"/>`).join('') +
    `<rect x="${x - 10}" y="${y + 72}" width="140" height="8" rx="4" fill="#94a3b8"/>`,
  magnifier: (x, y, d = 0) => `<g class="v-float" style="animation-delay:${d}s"><g transform="translate(${x} ${y})"><circle r="18" fill="#e0f2fe" fill-opacity=".6" stroke="#475569" stroke-width="5"/><path d="M13 13l16 16" stroke="#475569" stroke-width="7" stroke-linecap="round"/></g></g>`,
  check: (x, y, d = 0) => `<g class="v-pop" style="animation-delay:${d}s"><circle cx="${x}" cy="${y}" r="18" fill="#4ade80"/><path d="M${x - 9} ${y}l6 6 12 -13" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>`,
  alert: (x, y) => `<g class="v-shake"><circle cx="${x}" cy="${y}" r="24" fill="#f87171"/><text x="${x}" y="${y + 11}" font-size="30" font-weight="900" fill="#fff" text-anchor="middle">!</text></g>`,
  moon: (x, y) => `<path d="M${x} ${y}a22 22 0 1 0 22 30a18 18 0 1 1 -22 -30z" fill="#fde68a"/>`,
  sunset: () => `<defs><linearGradient id="vsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#fbcfe8"/></linearGradient></defs><rect width="640" height="360" fill="url(#vsky2)"/><circle cx="520" cy="110" r="44" fill="#fb923c" opacity=".85"/><rect y="290" width="640" height="70" fill="#a5b4fc"/>`
};

/* ---------- 화면 속 내용 (w, h를 받아 그림) ---------- */
const vs = {
  spc: (w, h) => {
    const v = [.52, .44, .58, .47, .55, .42, .6, .5, .1];
    const px = i => 16 + i * (w - 32) / (v.length - 1), py = t => 10 + t * (h - 20);
    return `<line x1="8" x2="${w - 8}" y1="${py(.25)}" y2="${py(.25)}" stroke="#f87171" stroke-dasharray="5 4"/><line x1="8" x2="${w - 8}" y1="${py(.75)}" y2="${py(.75)}" stroke="#f87171" stroke-dasharray="5 4"/>
      <line x1="8" x2="${w - 8}" y1="${py(.5)}" y2="${py(.5)}" stroke="#cbd5e1"/>${vx.text(10, py(.25) - 4, 'UCL', 9, '#ef4444')}${vx.text(10, py(.75) + 12, 'LCL', 9, '#ef4444')}
      <polyline points="${v.map((t, i) => `${px(i)},${py(t)}`).join(' ')}" fill="none" stroke="#60a5fa" stroke-width="2.5"/>
      ${v.slice(0, -1).map((t, i) => `<circle cx="${px(i)}" cy="${py(t)}" r="4" fill="#60a5fa"/>`).join('')}
      <circle class="v-alarm" cx="${px(v.length - 1)}" cy="${py(.1)}" r="7" fill="#ef4444"/>`;
  },
  sem: (w, h) => `<rect width="${w}" height="${h}" rx="4" fill="#1f2937"/><rect y="${h * .72}" width="${w}" height="${h * .28}" fill="#6b7280"/>` +
    [0, 1, 2, 3].map(i => { const x = 14 + i * (w - 28) / 4, cw = (w - 28) / 4 - 16, tilt = i === 2 ? 7 : 0;
      return `<path d="M${x} ${h * .72}L${x + 4 + tilt} ${h * .2}h${cw - 8}L${x + cw} ${h * .72}z" fill="#d1d5db"/>`; }).join('') +
    `<circle class="v-glow" cx="${14 + 2 * (w - 28) / 4 + 18}" cy="${h * .45}" r="22" fill="none" stroke="#fbbf24" stroke-width="3"/>${vx.text(8, 16, 'SEM 단면', 10, '#e5e7eb')}`,
  bars: (w, h, vals, last = '#ef4444') => {
    const bw = (w - 20) / vals.length;
    return vals.map((t, i) => `<rect class="v-grow" style="animation-delay:${i * .15}s" x="${12 + i * bw}" y="${h - 8 - t * (h - 30)}" width="${bw - 10}" height="${t * (h - 30)}" rx="3" fill="${i === vals.length - 1 ? last : '#93c5fd'}"/>`).join('') +
      vx.text(10, 16, '수율 추이', 10, '#475569');
  },
  trace: (w, h) => ['식각 1호기', '식각 2호기', '식각 3호기', '증착 1호기', '세정 2호기'].map((t, i) =>
    `<rect x="6" y="${8 + i * (h - 12) / 5}" width="${w - 12}" height="${(h - 12) / 5 - 5}" rx="4" fill="${i === 2 ? '#fee2e2' : '#f1f5f9'}" ${i === 2 ? 'class="v-glow"' : ''}/>` +
    vx.text(16, 8 + i * (h - 12) / 5 + (h - 12) / 10 + 2, t, 11, i === 2 ? '#b91c1c' : '#475569') +
    vx.text(w - 16, 8 + i * (h - 12) / 5 + (h - 12) / 10 + 2, i === 2 ? '9/10 ⚠' : `${[1, 0, 2, 1][i > 2 ? i - 1 : i]}/10`, 11, i === 2 ? '#b91c1c' : '#94a3b8', 'end')).join('')
};

function wmap(cx, cy, r, mode = 'edge') {
  let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#c7d2fe" stroke="#818cf8" stroke-width="3"/>`, k = 0;
  const d = r / 5.2;
  for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) {
    const x = cx + i * d + 2, y = cy + j * d + 2, m = Math.hypot(x + d / 2 - 2 - cx, y + d / 2 - 2 - cy);
    if (m > r - d * .55) continue;
    const bad = mode === 'edge' ? m > r * .7 && (k % 3 !== 0) : k % 11 === 4;
    s += `<rect x="${x}" y="${y}" width="${d - 4}" height="${d - 4}" rx="2" fill="${bad ? '#f87171' : '#4ade80'}"/>`; k++;
  }
  return s;
}

const P = { pe: { boot: '#f472b6', tag: 'PE' }, ee: { boot: '#34d399', tag: 'EE' }, ye: { boot: '#f59e0b', tag: 'YE' }, pkg: { boot: '#a78bfa', tag: 'PKG' }, cs: { boot: '#60a5fa', tag: 'CS' } };

/* ---------- 공정 엔지니어 ---------- */
const VLOG_PE = [
  { time: '08:00', title: '아침 라인 회의', cap: '밤사이 라인 현황 공유! 오늘 우리 공정 이슈는 1건',
    svg: () => vb.room('#fdf2f8', '#fbcfe8') + vx.board(380, 60, 220, 150, (w, h) => vx.text(0, 14, '오늘의 라인', 14) +
        [.6, .8, .7, .9].map((t, i) => `<rect x="${i * 34}" y="${h - t * 80}" width="24" height="${t * 80}" rx="4" fill="#f9a8d4"/>`).join('') +
        `<g class="v-pop" style="animation-delay:1s"><rect x="${w - 64}" y="30" width="62" height="26" rx="13" fill="#fee2e2"/>${vx.text(w - 33, 48, '이슈 1', 12, '#dc2626', 'middle')}</g>`) +
      chibi({ x: 170, y: 290, ...P.pe }) + chibi({ x: 290, y: 290, ...P.ee, pose: 'thumb', flip: true, delay: .4 }) +
      vb.bubble(60, 50, 240, '식각 3번 선폭이 살짝 커요', 'v-pop', .6) },
  { time: '09:00', title: 'SPC 차트 확인', cap: '관리선(UCL) 밖으로 튄 점 발견! 원인을 찾아볼까?',
    svg: () => vb.room() + vx.desk(140, 380) + vx.monitor(300, 100, 210, 136, vs.spc) + chibi({ x: 210, y: 300, ...P.pe, pose: 'think' }) + vx.alert(540, 90) },
  { time: '10:30', title: '단면 사진 확인', cap: '전자현미경(SEM) 단면으로 깎인 모양 확인. 하나가 살짝 기울었네 🤔',
    svg: () => vb.room() + vx.desk(140, 400) + vx.monitor(290, 84, 240, 152, vs.sem) + chibi({ x: 200, y: 300, ...P.pe }) + vx.magnifier(585, 232, .3) +
      vb.bubble(50, 58, 190, '살짝 기울었네?', 'v-pop', .8) },
  { time: '13:00', title: '조건 실험 계획 (DOE)', cap: '압력·RF 파워·가스 비율을 조금씩 바꿔 가며 실험 계획 세우기',
    svg: () => vb.room('#fdf2f8', '#fbcfe8') + vx.board(320, 50, 280, 180, (w, h) => {
      const head = ['조건', '압력', 'RF', '가스'], cw = w / 4;
      return head.map((t, i) => vx.text(i * cw + cw / 2, 16, t, 13, VC.ink, 'middle')).join('') + `<line x1="0" x2="${w}" y1="26" y2="26" stroke="#e2e8f0" stroke-width="2"/>` +
        [0, 1, 2].map(r => vx.text(cw / 2, 56 + r * 36, `#${r + 1}`, 13, '#64748b', 'middle') +
          [1, 2, 3].map(c => `<g class="v-pop" style="animation-delay:${.3 + (r * 3 + c) * .25}s"><circle cx="${c * cw + cw / 2}" cy="${51 + r * 36}" r="9" fill="${['#f9a8d4', '#93c5fd', '#86efac'][(r + c) % 3]}"/></g>`).join('')).join('');
    }) + chibi({ x: 210, y: 290, ...P.pe, pose: 'thumb' }) + vb.spark(130, 120, .4) },
  { time: '15:00', title: '설비·CS엔지니어와 협의', cap: '장비 상태도 함께 봐야 해요. 설비·CS엔지니어와 한 팀처럼!',
    svg: () => vb.room() + vb.tool(440, 140, { screen: false }) + chibi({ x: 110, y: 290, ...P.pe }) + chibi({ x: 220, y: 290, ...P.ee, delay: .3 }) +
      chibi({ x: 340, y: 290, ...P.cs, pose: 'wave', flip: true, delay: .6 }) + vb.bubble(250, 58, 220, '챔버 상태는 정상이에요!', 'v-pop', .8, 'right') },
  { time: '17:00', title: '결과 공유 · 퇴근', cap: '실험 결과를 정리해서 공유하면 오늘 끝! 수고했어요 🌙',
    svg: () => vb.room('#fff7ed', '#fed7aa') + `<rect x="430" y="50" width="160" height="110" rx="16" fill="#fbcfe8" stroke="#fdba74" stroke-width="4"/><circle cx="510" cy="130" r="26" fill="#fb923c"/>` +
      vx.desk(100, 300) + vx.laptop(250, 178) + chibi({ x: 170, y: 300, suit: false, shirt: '#f9a8d4', pose: 'idle' }) +
      vb.bubble(240, 70, 160, '공유 완료! 📤', 'v-pop', 2) + vb.heart(120, 140, .5) }
];

/* ---------- 설비 엔지니어 ---------- */
const VLOG_EE = [
  { time: '07:40', title: '장비 가동 현황 확인', cap: '출근하자마자 담당 장비들 상태 체크! 8대 중 1대가 빨간불',
    svg: () => vb.room('#ecfdf5', '#d1fae5') + `<g transform="translate(300 50)"><rect width="300" height="170" rx="14" fill="#1e293b"/>${vx.text(16, 26, '장비 현황', 13, '#e2e8f0')}` +
      Array.from({ length: 8 }, (_, i) => `<rect x="${16 + (i % 4) * 70}" y="${42 + Math.floor(i / 4) * 60}" width="58" height="48" rx="8" fill="${i === 5 ? '#f87171' : i === 2 ? '#fbbf24' : '#4ade80'}" ${i === 5 ? 'class="v-alarm"' : ''}/>` +
        vx.text(45 + (i % 4) * 70, 72 + Math.floor(i / 4) * 60, `${i + 1}호기`, 11, '#0f172a', 'middle')).join('') + `</g>` +
      chibi({ x: 190, y: 290, ...P.ee, pose: 'think' }) },
  { time: '09:00', title: '장비 정지 알람!', cap: '6호기 정지 알람! 뛰지 말고, 빠르게 걸어가서 상태부터 확인',
    svg: () => vb.room('#fff1f2', '#fecdd3') + `<rect class="v-alarm" width="640" height="360" fill="#fecaca" opacity=".25"/>` + vb.tool(380, 140, { lamp: 'red', glow: false }) +
      vx.alert(460, 70) + chibi({ x: 200, y: 290, ...P.ee, pose: 'up', anim: 'v-shake' }) },
  { time: '11:00', title: '소모품 교체', cap: '전원 차단·잠금(LOTO) 확인 후, 정해진 절차(SOP)대로 부품 교체',
    svg: () => vb.room() + vb.tool(330, 140, { glow: false, open: true, screen: false }) +
      `<g transform="translate(480 200)"><rect width="34" height="22" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/>${vx.text(17, 15, 'LOTO', 9, '#854d0e', 'middle')}</g>` +
      `<g transform="translate(60 70)"><rect width="110" height="130" rx="10" fill="#fff" stroke="${VC.line}" stroke-width="2"/><rect x="35" y="-8" width="40" height="16" rx="5" fill="#94a3b8"/>` +
      [0, 1, 2].map(i => `<rect x="14" y="${28 + i * 32}" width="16" height="16" rx="4" fill="none" stroke="#94a3b8" stroke-width="2"/><g class="v-pop" style="animation-delay:${.6 + i * .8}s"><path d="M16 ${36 + i * 32}l5 5 9 -10" stroke="#22c55e" stroke-width="3" fill="none" stroke-linecap="round"/></g><rect x="40" y="${32 + i * 32}" width="54" height="7" rx="3" fill="#cbd5e1"/>`).join('') + `</g>` +
      chibi({ x: 250, y: 290, ...P.ee, pose: 'work' }) + vb.spark(410, 90, .4) },
  { time: '13:00', title: '부품 재고 챙기기', cap: '다음 정비에 쓸 부품을 미리 확인. 없으면 장비가 오래 멈춰요 📦',
    svg: () => vb.room('#ecfdf5', '#d1fae5') + `<g transform="translate(330 60)">` + [0, 1, 2].map(r => `<rect x="0" y="${r * 72 + 62}" width="270" height="8" rx="4" fill="#94a3b8"/>` +
        [0, 1, 2, 3].map(c => (r === 0 && c === 3) ? '' : `<rect x="${12 + c * 64}" y="${r * 72 + 18}" width="52" height="44" rx="6" fill="${['#fde68a', '#bfdbfe', '#fbcfe8', '#bbf7d0'][(r + c) % 4]}" stroke="#94a3b8"/>`).join('')).join('') +
      `<g class="v-float"><rect x="204" y="-10" width="52" height="44" rx="6" fill="#bbf7d0" stroke="#94a3b8"/></g></g>` +
      chibi({ x: 200, y: 290, ...P.ee, pose: 'thumb' }) + vb.bubble(60, 50, 200, '포커스 링 재고 OK!', 'v-pop', .8) },
  { time: '15:00', title: 'CS엔지니어와 협업', cap: '원인이 어려운 고장은 장비회사 CS엔지니어와 같이 분석해요',
    svg: () => vb.room() + vb.tool(420, 140, { screen: false, lamp: 'yellow' }) + chibi({ x: 170, y: 290, ...P.ee }) + chibi({ x: 300, y: 290, ...P.cs, pose: 'think', delay: .3 }) +
      vb.bubble(40, 58, 200, '로그 같이 볼까요?', 'v-pop', .3) + vb.bubble(300, 90, 220, 'RF 매칭 쪽 같아요', 'v-pop', 1.6, 'right') },
  { time: '17:30', title: '인수인계 · 퇴근', cap: '야간조에게 오늘 장비 이력을 꼼꼼히 넘겨주고 퇴근 👋',
    svg: () => vb.room('#e0e7ff', '#c7d2fe') + vx.moon(560, 50) + vb.spark(470, 60, .2, '#fff') + vb.spark(600, 120, .9, '#fff') +
      chibi({ x: 230, y: 290, ...P.ee, pose: 'wave' }) + chibi({ x: 420, y: 290, boot: '#818cf8', tag: 'EE', flip: true, delay: .4 }) +
      `<g class="v-pass"><rect x="300" y="200" width="34" height="42" rx="5" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/><path d="M307 214h20M307 222h14M307 230h18" stroke="#b45309" stroke-width="2"/></g>` +
      vb.bubble(40, 50, 250, '6호기 이력 꼭 봐 주세요!', 'v-pop', .5) }
];

/* ---------- 수율 엔지니어 ---------- */
const VLOG_YE = [
  { time: '08:30', title: '수율 리포트 확인', cap: '어제 수율이 살짝 떨어졌어요. 왜일까? 탐정 모드 ON 🕵️',
    svg: () => vb.room('#fffbeb', '#fde68a') + vx.desk(140, 400) + vx.monitor(290, 90, 230, 146, (w, h) => vs.bars(w, h, [.8, .82, .79, .84, .83, .66])) +
      chibi({ x: 200, y: 300, ...P.ye, pose: 'think' }) + vb.bubble(40, 58, 180, '수율이 ↓ 했네', 'v-pop', .8) },
  { time: '10:00', title: '웨이퍼맵 분석', cap: '불량(빨강)이 가장자리에 몰려 있네? 모양이 곧 힌트예요!',
    svg: () => vb.room('#fffbeb', '#fde68a') + wmap(440, 150, 105) + `<circle class="v-glow" cx="440" cy="150" r="92" fill="none" stroke="#f59e0b" stroke-width="5" stroke-dasharray="10 8"/>` +
      chibi({ x: 200, y: 290, ...P.ye, pose: 'thumb' }) + vb.bubble(50, 58, 200, '가장자리만 불량!', 'v-pop', 1) },
  { time: '11:30', title: '지나온 장비 추적', cap: '불량 웨이퍼들이 거쳐 간 장비를 추적했더니… 식각 3호기!',
    svg: () => vb.room() + vx.desk(130, 420) + vx.monitor(280, 76, 260, 160, vs.trace) + chibi({ x: 190, y: 300, ...P.ye }) + vx.magnifier(570, 150, .2) },
  { time: '13:30', title: '공정팀과 회의', cap: '데이터를 들고 공정·설비팀과 회의. 원인 후보를 함께 좁혀요',
    svg: () => vb.room('#fffbeb', '#fde68a') + vx.board(370, 60, 230, 160, (w, h) => wmap(60, 70, 56) + vx.text(140, 60, '→ 식각', 16, '#b91c1c') + vx.text(140, 86, '3호기?', 16, '#b91c1c')) +
      chibi({ x: 150, y: 290, ...P.ye, pose: 'thumb' }) + chibi({ x: 280, y: 290, ...P.pe, flip: true, delay: .3 }) + vb.bubble(150, 58, 220, '가장자리 조건 확인해 볼게요', 'v-pop', 1, 'right') },
  { time: '15:30', title: '불량 분석', cap: '분석 장비로 확대해 보니 가장자리 막이 덜 깎였어요 🔬',
    svg: () => vb.room() + `<g transform="translate(330 120)"><rect x="0" y="150" width="120" height="16" rx="8" fill="#64748b"/>
        <path d="M96 150V64q0 -24 -24 -24" stroke="#94a3b8" stroke-width="18" fill="none" stroke-linecap="round"/>
        <g transform="rotate(-25 46 46)"><rect x="32" y="4" width="28" height="78" rx="9" fill="#cbd5e1" stroke="${VC.line}" stroke-width="1.5"/><rect x="34" y="-14" width="24" height="22" rx="6" fill="#94a3b8"/></g>
        <rect x="52" y="84" width="14" height="22" rx="4" fill="#64748b"/><rect x="14" y="112" width="92" height="10" rx="5" fill="#94a3b8"/><rect x="38" y="105" width="44" height="7" rx="2" fill="#c7d2fe"/></g>` +
      `<g class="v-pop" style="animation-delay:.6s"><circle cx="545" cy="150" r="58" fill="#1f2937" stroke="#fff" stroke-width="5"/><rect x="495" y="160" width="100" height="36" fill="#6b7280"/><rect x="505" y="130" width="30" height="30" fill="#d1d5db"/><rect x="555" y="142" width="30" height="18" fill="#d1d5db"/><circle class="v-alarm" cx="570" cy="138" r="7" fill="#f87171"/></g>` +
      chibi({ x: 220, y: 290, ...P.ye, pose: 'think' }) },
  { time: '17:30', title: '개선 확인 · 퇴근', cap: '조치 후 수율 회복! 숫자가 올라가면 정말 뿌듯해요 ✨',
    svg: () => vb.room('#fffbeb', '#fde68a') + vx.board(350, 60, 250, 160, (w, h) => vs.bars(w, h, [.8, .66, .72, .83, .86], '#22c55e')) +
      chibi({ x: 200, y: 290, ...P.ye, pose: 'up' }) + vb.spark(110, 110, 0) + vb.spark(300, 90, .5, '#f9a8d4') + vb.heart(260, 140, .3) + vb.heart(140, 160, 1) }
];

/* ---------- 패키지·테스트 엔지니어 ---------- */
const VLOG_PKG = [
  { time: '08:00', title: '후공정 라인 점검', cap: '칩을 포장·시험하는 후공정 라인으로 출근! 오늘 생산 계획 확인',
    svg: () => vb.room('#f5f3ff', '#ddd6fe') + `<rect x="40" y="226" width="580" height="16" rx="8" fill="#64748b"/>` +
      `<g class="v-belt">${Array.from({ length: 8 }, (_, i) => `<rect x="${-40 + i * 80}" y="206" width="34" height="20" rx="4" fill="#1e1b4b"/>`).join('')}</g>` +
      [360, 500].map(x => `<rect x="${x}" y="110" width="110" height="96" rx="14" fill="#f8fafc" stroke="${VC.line}" stroke-width="2"/><rect x="${x + 20}" y="128" width="70" height="30" rx="6" fill="#ddd6fe"/>`).join('') +
      chibi({ x: 180, y: 300, ...P.pkg, pose: 'wave' }) },
  { time: '09:30', title: '와이어 본딩 확인', cap: '머리카락보다 가는 금속선으로 칩과 기판을 연결했는지 확인',
    svg: () => vb.room('#f5f3ff', '#ddd6fe') + `<circle cx="440" cy="150" r="112" fill="#fff" stroke="#c4b5fd" stroke-width="6"/><rect x="345" y="190" width="190" height="24" rx="4" fill="#4c1d95"/><rect x="395" y="120" width="90" height="70" rx="6" fill="#1e1b4b"/>` +
      [0, 1, 2].map(i => `<path class="pa-wire" d="M${402 + i * 12} 128q-${40 + i * 10} -30 -${50 + i * 8} 62" stroke="#fbbf24" stroke-width="2.5" fill="none"/><path class="pa-wire" d="M${478 - i * 12} 128q${40 + i * 10} -30 ${50 + i * 8} 62" stroke="#fbbf24" stroke-width="2.5" fill="none"/>`).join('') +
      chibi({ x: 190, y: 290, ...P.pkg, pose: 'think' }) + vx.magnifier(575, 250, .5) },
  { time: '11:00', title: '휨(warpage) 측정', cap: '열을 받으면 칩이 휠 수 있어요. 휘는 정도가 기준 안인지 측정!',
    svg: () => vb.room() + vx.desk(320, 280, 236) + `<g class="v-warp"><path d="M360 222q100 -22 200 0v10q-100 -22 -200 0z" fill="#4c1d95"/></g>` +
      `<g transform="translate(400 70)"><rect width="120" height="90" rx="14" fill="#fff" stroke="${VC.line}" stroke-width="2"/><path d="M22 66a38 38 0 0 1 76 0" fill="none" stroke="#e2e8f0" stroke-width="9"/><path d="M22 66a38 38 0 0 1 30 -36" fill="none" stroke="#4ade80" stroke-width="9"/><g class="v-needle"><rect x="58" y="34" width="4" height="33" rx="2" fill="#334155"/></g>${vx.text(60, 84, '기준 이내', 11, '#16a34a', 'middle')}</g>` +
      chibi({ x: 200, y: 300, ...P.pkg }) },
  { time: '13:30', title: '최종 테스트', cap: '완성된 칩을 하나하나 테스트해서 합격·불합격으로 분류해요',
    svg: () => vb.room('#f5f3ff', '#ddd6fe') + `<rect x="300" y="80" width="170" height="150" rx="18" fill="#f8fafc" stroke="${VC.line}" stroke-width="2"/><rect x="322" y="100" width="126" height="56" rx="8" fill="#1e293b"/>${vx.text(385, 134, 'TEST', 16, '#4ade80', 'middle')}` +
      `<rect x="490" y="200" width="60" height="44" rx="8" fill="#bbf7d0"/>${vx.text(520, 228, 'PASS', 12, '#166534', 'middle')}<rect x="560" y="200" width="60" height="44" rx="8" fill="#fecaca"/>${vx.text(590, 228, 'FAIL', 12, '#991b1b', 'middle')}` +
      `<g class="v-chip"><rect x="505" y="150" width="30" height="20" rx="4" fill="#1e1b4b"/></g>` + chibi({ x: 190, y: 290, ...P.pkg, pose: 'thumb' }) },
  { time: '15:30', title: '신뢰성 시험', cap: '뜨겁게, 차갑게를 수백 번 반복! 오래 써도 괜찮은지 시험해요',
    svg: () => vb.room() + `<rect x="330" y="70" width="190" height="200" rx="18" fill="#f8fafc" stroke="${VC.line}" stroke-width="2"/><rect x="352" y="96" width="146" height="100" rx="10" class="v-temp"/>` +
      `<g transform="translate(560 90)"><rect x="-8" y="0" width="16" height="120" rx="8" fill="#fff" stroke="${VC.line}" stroke-width="2"/><circle cy="130" r="14" class="v-temp"/><rect x="-4" y="30" width="8" height="96" rx="4" class="v-temp v-therm"/></g>` +
      vx.text(425, 236, '고온 ↔ 저온', 14, VC.ink, 'middle') + chibi({ x: 200, y: 290, ...P.pkg, pose: 'think' }) },
  { time: '17:30', title: '출하 · 퇴근', cap: '포장 완료! 세상으로 출발하는 칩들 안녕~ 우리도 퇴근 🚚',
    svg: () => vx.sunset() + `<g class="v-truck"><rect x="380" y="200" width="130" height="80" rx="10" fill="#f8fafc" stroke="${VC.line}" stroke-width="2"/><rect x="510" y="226" width="54" height="54" rx="10" fill="#c4b5fd"/><circle cx="420" cy="284" r="13" fill="#334155"/><circle cx="530" cy="284" r="13" fill="#334155"/>${vx.text(445, 248, 'CHIPS', 14, '#7c3aed', 'middle')}</g>` +
      chibi({ x: 200, y: 300, suit: false, shirt: '#c4b5fd', pose: 'wave' }) + vb.heart(280, 140, .3) + vb.spark(90, 90, .6, '#fff') }
];

/* ---------- 직무 정보 ---------- */
const VLOGS = {
  cs: { name: 'CS 엔지니어', where: '장비회사', ...P.cs, scenes: VLOG_CS,
    one: '고객사 팹에서 우리 회사 장비를 설치하고, 정비하고, 고쳐요.',
    does: ['장비 설치·셋업', '예방 정비(PM)와 부품 교체', '알람·고장 대응과 원인 분석', '고객사와 일정·이슈 소통'],
    skills: ['장비 구조 이해(진공·RF·가스)', '침착한 문제 해결', '기록 습관과 소통'] },
  pe: { name: '공정 엔지니어', where: '반도체 제조사(팹)', ...P.pe, scenes: VLOG_PE,
    one: '공정 조건(레시피)을 관리하고 개선해서 원하는 모양과 품질을 만들어요.',
    does: ['SPC 차트로 공정 상태 감시', '계측·단면 결과 분석', '조건 실험(DOE)과 레시피 개선', '설비·수율팀과 이슈 해결'],
    skills: ['공정 원리(물리·화학)', '데이터 분석', '논리적인 원인 추적'] },
  ee: { name: '설비 엔지니어', where: '반도체 제조사(팹)', ...P.ee, scenes: VLOG_EE,
    one: '팹 안의 장비들이 멈추지 않고 잘 돌아가도록 관리해요.',
    does: ['장비 가동률·상태 관리', '고장 대응과 소모품 교체', '부품 재고·정비 일정 관리', '장비회사 CS엔지니어와 협업'],
    skills: ['기계·전기 기초', '안전 의식', '빠른 판단과 꼼꼼함'] },
  ye: { name: '수율 엔지니어', where: '반도체 제조사(팹)', ...P.ye, scenes: VLOG_YE,
    one: '불량이 왜 생겼는지 데이터로 추적해서 양품 비율(수율)을 높여요.',
    does: ['수율·불량 데이터 모니터링', '웨이퍼맵 패턴 분석', '원인 공정·장비 추적', '분석 의뢰와 개선 확인'],
    skills: ['통계·데이터 분석', '8대 공정 전체 이해', '끈기와 협업'] },
  pkg: { name: '패키지·테스트 엔지니어', where: '후공정 회사·부서', ...P.pkg, scenes: VLOG_PKG,
    one: '완성된 칩을 포장하고 시험해서 믿고 쓸 수 있는 제품으로 만들어요.',
    does: ['본딩·몰딩 공정 관리', '휨·접합 품질 측정', '최종 테스트와 등급 분류', '신뢰성 시험'],
    skills: ['재료·열·기계 이해', '품질 데이터 분석', '꼼꼼함'] }
};
const vlogAvatar = k => el('span', { class: 'vlog-ava', 'aria-hidden': 'true', html: `<svg viewBox="-40 -128 80 134">${chibi({ x: 0, y: 0, boot: VLOGS[k].boot, tag: VLOGS[k].tag, anim: '' })}</svg>` });

/* ---------- 플레이어 ---------- */
function renderVlog(box, key = 'cs') {
  const V = VLOGS[key] || VLOGS.cs, S = V.scenes;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCENE_MS = 5500;
  let i = 0, t = 0, playing = !reduce;
  const stage = el('div', { class: 'vlog-stage' });
  const timeChip = el('span', { class: 'vlog-time' });
  const caption = el('p', { class: 'vlog-cap', 'aria-live': 'polite' });
  const bar = el('div', { class: 'vlog-bar' }, el('span', {}));
  const playBtn = el('button', { class: 'btn small', 'aria-label': '재생 또는 일시정지' });
  const chips = el('div', { class: 'vlog-chips', role: 'group', 'aria-label': '장면 선택' });
  box.append(el('div', { class: 'vlog' },
    el('div', { class: 'vlog-screen' }, stage,
      el('div', { class: 'vlog-top' }, el('span', { class: 'vlog-rec' }, el('i', {}), 'REC'), el('b', {}, `${V.name}의 하루 🎬`), timeChip),
      caption, bar),
    el('div', { class: 'vlog-controls' },
      el('button', { class: 'btn small', 'aria-label': '이전 장면', onclick: () => go(i - 1) }, '◀'),
      playBtn,
      el('button', { class: 'btn small', 'aria-label': '다음 장면', onclick: () => go(i + 1) }, '▶'),
      chips)));
  S.forEach((s, k) => chips.append(el('button', { class: 'chip', onclick: () => go(k) }, s.time)));

  function show() {
    const s = S[i];
    stage.innerHTML = `<svg viewBox="0 0 640 360" role="img" aria-label="${s.time} ${s.title} 장면">${s.svg()}</svg>`;
    timeChip.textContent = s.time;
    caption.textContent = `${s.title} · ${s.cap}`;
    [...chips.children].forEach((c, k) => { c.classList.toggle('active', k === i); c.setAttribute('aria-pressed', String(k === i)); });
  }
  function go(k) { i = (k + S.length) % S.length; t = 0; show(); }
  function setPlay(p) { playing = p; playBtn.textContent = p ? '❚❚ 일시정지' : '▶ 재생'; }
  playBtn.onclick = () => setPlay(!playing);
  setPlay(playing); show();
  let seen = false;
  const timer = setInterval(() => {
    if (box.isConnected) seen = true; else if (seen) return clearInterval(timer);
    if (playing) { t += 100; if (t >= SCENE_MS) go(i + 1); }
    bar.firstChild.style.width = `${((i + t / SCENE_MS) / S.length) * 100}%`;
  }, 100);
}

/* ---------- 브이로그 페이지 ---------- */
function renderVlogPage(root, sub) {
  const key = VLOGS[sub] ? sub : 'cs', V = VLOGS[key];
  const player = el('div', {});
  root.append(el('div', { class: 'container', style: 'padding-bottom:60px' },
    el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Engineer Vlog'),
      el('h1', {}, '엔지니어들의 ', el('em', {}, '하루 브이로그')),
      el('p', { class: 'lead' }, '반도체는 여러 엔지니어가 한 팀이 되어 만들어요. 방진복 캐릭터를 따라 직무별 하루를 구경해 보세요.')),
    el('nav', { class: 'vlog-picks', 'aria-label': '엔지니어 선택' }, Object.entries(VLOGS).map(([k, v]) =>
      el('a', { href: '#/vlog/' + k, class: 'vlog-pick' + (k === key ? ' active' : ''), 'aria-current': k === key ? 'page' : null },
        vlogAvatar(k), el('span', {}, el('b', {}, v.name), el('small', {}, v.where))))),
    player,
    el('div', { class: 'card vlog-info' },
      el('div', {}, el('p', { class: 'kicker', style: 'margin:0' }, V.where), el('h2', {}, V.name), el('p', { class: 'summary' }, V.one)),
      el('div', { class: 'vlog-info-grid' },
        el('div', {}, el('h3', {}, '주로 하는 일'), el('ul', {}, V.does.map(d => el('li', {}, d)))),
        el('div', {}, el('h3', {}, '있으면 좋은 역량'), el('ul', {}, V.skills.map(d => el('li', {}, d))))),
      el('div', { class: 'row-actions' },
        el('a', { class: 'btn primary', href: '#/path' }, '진로 가이드에서 직무 비교하기 →'),
        key === 'cs' ? el('a', { class: 'btn', href: '#/career' }, 'CS엔지니어 하루 자세히 보기') : null)),
    el('p', { class: 'note-small' }, '회사·부서마다 실제 일과는 달라요. 직무를 이해하기 쉽게 만든 예시 장면이에요.')));
  renderVlog(player, key);
  requestAnimationFrame(() => {
    const nav = root.querySelector('.vlog-picks'), on = nav && nav.querySelector('.active');
    if (on) nav.scrollLeft = on.offsetLeft - nav.offsetLeft - 16;
  });
}
