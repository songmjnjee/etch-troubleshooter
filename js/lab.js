// 공정 체험실: 8대 공정을 손으로 직접 해 보는 미니 시뮬레이션
// 단면을 120 x 70 칸의 격자로 보고, 칸마다 재료(실리콘, 산화막, 감광액 등)를 저장한다.
const LAB = { COLS: 120, ROWS: 70, SURF: 46 };
const M = { E: 0, SI: 1, OX: 2, PR: 3, EXP: 4, DOP: 5, MET: 6, RGH: 7 };
const MCOLOR = { 1: '#4b4380', 7: '#9d94dd', 2: '#22d3ee', 3: '#f472b6', 4: '#fde68a', 5: '#4ade80', 6: '#fbbf24' };
const LEGEND = [[1, '실리콘'], [2, '산화막'], [3, '감광액'], [4, '빛 받은 감광액'], [5, '도핑 영역'], [6, '금속']];
const OPENINGS = [[30, 45], [75, 90]];
const inOpening = x => OPENINGS.some(([a, b]) => x >= a && x < b);
// 식각 속도(한 번 문지를 때 칸이 깎일 확률). 파워를 올리면 빨라지지만 선택비가 떨어지고 손상이 커진다.
const RF_LEVELS = [
  { name: '낮음', ox: .22, pr: .012, si: .035 },
  { name: '보통', ox: .45, pr: .035, si: .08 },
  { name: '높음', ox: .75, pr: .11, si: .2 }
];
const WET_RATE = { ox: .5, pr: .01, si: .005 };

const LAB_STEPS = [
  { id: 'polish', name: '웨이퍼 연마', proc: 0,
    mission: '웨이퍼 표면이 울퉁불퉁해요. 마우스(또는 손가락)로 표면을 쓱쓱 문질러 거울처럼 매끈하게 만드세요.',
    tip: '실제로는 잉곳을 얇게 자른 뒤 연마해서 거울면 웨이퍼를 만들어요. 표면이 평평해야 이후 공정이 정확해져요.' },
  { id: 'oxide', name: '산화', proc: 1,
    mission: '"가열" 버튼을 길게 눌러 산화막을 키우세요. 막대가 초록색 목표 구간에 들어왔을 때 손을 떼면 성공!',
    tip: '산화막 두께는 온도와 시간으로 조절해요. 너무 얇으면 전기를 막지 못하고, 너무 두꺼우면 식각이 오래 걸려요.' },
  { id: 'photo', name: '포토', proc: 2,
    mission: '① 감광액을 바르고 ② 마스크를 좌우로 끌어 + 표시를 겹치게 정렬한 뒤 ③ 빛을 쬐고 ④ 현상하세요.',
    tip: '마스크가 조금만 어긋나도 회로가 틀어져요. 실제 노광 장비는 나노미터 수준으로 정렬(오버레이)해요.' },
  { id: 'etch', name: '식각', proc: 3, star: true,
    mission: '감광액이 없는 구멍 부분을 문질러 산화막을 깎아내세요. "끝점 신호"가 켜지면 멈추는 게 포인트! 너무 문지르면 아래 실리콘이 상해요.',
    tip: '감광액은 잘 안 깎이고 산화막은 잘 깎이죠? 이게 선택비예요. "습식" 모드로 바꾸면 옆으로도 깎이는 언더컷을 직접 볼 수 있어요.' },
  { id: 'implant', name: '이온주입', proc: 4,
    mission: '① 남은 감광액을 제거하고 ② 웨이퍼 위를 문질러 이온을 쏘세요. 산화막이 없는 곳에만 이온이 들어가요.',
    tip: '산화막이 가림막 역할을 해서 원하는 곳에만 불순물이 들어가요. 실제로는 붕소·인 같은 이온을 가속해 주입해요.' },
  { id: 'metal', name: '금속 배선', proc: 5,
    mission: '초록색 단자 A에서 단자 B까지 드래그해서 금속 선을 그려 연결하세요.',
    tip: '수많은 소자를 금속 선으로 이어야 칩이 동작해요. 실제로는 구리를 채우고 연마하는 다마신 공정을 많이 써요.' },
  { id: 'eds', name: 'EDS 검사', proc: 6,
    mission: '탐침(프로브)을 웨이퍼 위로 쓱쓱 움직여 모든 칩을 검사하세요. 앞에서 식각을 잘했을수록 불량이 적어요!',
    tip: '전체 칩 중 양품의 비율을 수율이라고 해요. 수율은 반도체 회사의 수익과 직결되는 가장 중요한 지표 중 하나예요.' },
  { id: 'package', name: '패키징', proc: 7,
    mission: '양품 칩을 끌어서 오른쪽 패키지 기판의 점선 자리에 올려놓으세요.',
    tip: '패키징은 칩을 보호하고 기기와 연결하는 단계예요. HBM처럼 칩을 쌓는 첨단 패키징이 점점 중요해지고 있어요.' }
];

/* ---------- 상태와 격자 도우미 ---------- */
let lab = null;
const gi = (x, y) => y * LAB.COLS + x;
const inGrid = (x, y) => x >= 0 && x < LAB.COLS && y >= 0 && y < LAB.ROWS;
const getM = (x, y) => inGrid(x, y) ? lab.g[gi(x, y)] : -1;
const setM = (x, y, v) => { if (inGrid(x, y)) lab.g[gi(x, y)] = v; };
const oxTop = () => LAB.SURF - (lab.res.oxide || 0);
const isDone = () => !!lab.done[lab.step];
const pct = v => Math.round(Math.max(0, Math.min(1, v || 0)) * 100) + '%';

function newLab() {
  const { COLS, ROWS, SURF } = LAB;
  const g = new Uint8Array(COLS * ROWS);
  for (let y = SURF; y < ROWS; y++) for (let x = 0; x < COLS; x++) g[gi(x, y)] = M.SI;
  const ph = Math.random() * 6;
  for (let x = 0; x < COLS; x++) {
    const h = Math.round(2.4 + 1.4 * Math.sin(x * 0.35 + ph) + 0.9 * Math.sin(x * 0.9 + ph * 2) + (Math.random() - .5));
    for (let k = 1; k <= Math.max(1, Math.min(h, 5)); k++) g[gi(x, SURF - k)] = M.RGH;
  }
  return { step: 0, done: [], g, res: {}, s: {}, parts: [], hover: null };
}
function countM(test) {
  let n = 0;
  for (let y = 0; y < LAB.ROWS; y++) for (let x = 0; x < LAB.COLS; x++) if (test(lab.g[gi(x, y)], x, y)) n++;
  return n;
}
function circleCells(cx, cy, r, fn) {
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++)
    for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++)
      if (inGrid(x, y) && (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 <= r * r) fn(x, y);
}
// 빠르게 문질러도 빈틈이 없도록 이전 점과 현재 점 사이를 촘촘히 채움
function strokePoints(a, b, step, fn) {
  if (!a) return fn(b.x, b.y);
  const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / step));
  for (let i = 1; i <= n; i++) fn(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n);
}
function topSolid(x) { for (let y = 0; y < LAB.ROWS; y++) if (lab.g[gi(x, y)] !== M.E) return y; return -1; }
function spawn(x, y, color, ty) {
  if (lab.parts.length > 260) return;
  lab.parts.push(ty == null
    ? { x, y, vx: (Math.random() - .5) * 18, vy: -Math.random() * 14, life: .5, color }
    : { x, y: 0, vx: 0, vy: 90 + Math.random() * 40, ty, life: 2, color });
}

/* ---------- 단계별 동작 ---------- */
const IMPL = {
  polish: {
    r: 3.6,
    brush: { min: 2, max: 8, label: '연마 패드 크기' },
    setup() { lab.s = { total: countM(m => m === M.RGH) || 1, prog: 0 }; },
    move(p, last) {
      strokePoints(last, p, 1, (x, y) => circleCells(x, y, IMPL.polish.r, (cx, cy) => {
        if (lab.g[gi(cx, cy)] === M.RGH && Math.random() < .5) { setM(cx, cy, M.E); if (Math.random() < .1) spawn(cx, cy, '#e9e5ff'); }
      }));
    },
    tick() {
      if (isDone()) return;
      lab.s.prog = 1 - countM(m => m === M.RGH) / lab.s.total;
      if (lab.s.prog >= .97) this.auto();
    },
    auto() { lab.g.forEach((m, i) => { if (m === M.RGH) lab.g[i] = M.E; }); lab.s.prog = 1; markDone('연마 완료! 거울처럼 매끈해졌어요.'); },
    stats() { return [['연마 진행률', pct(lab.s.prog)]]; }
  },

  oxide: {
    setup() { lab.s = { t: 0, hold: false }; },
    tick(dt) {
      const s = lab.s;
      if (isDone()) return;
      if (s.hold) { s.t += dt * 2.6; if (s.t >= 16) { s.t = 16; this.release(); } }
      const th = Math.round(s.t);
      for (let y = LAB.SURF - 16; y < LAB.SURF; y++) for (let x = 0; x < LAB.COLS; x++) lab.g[gi(x, y)] = y >= LAB.SURF - th ? M.OX : M.E;
      if (s.fill) s.fill.style.width = (s.t / 16 * 100) + '%';
    },
    press() { if (!isDone()) { lab.s.hold = true; lab.s.btn?.classList.add('active'); } },
    release() {
      const s = lab.s;
      if (!s.hold) return;
      s.hold = false; s.btn?.classList.remove('active');
      if (s.t >= 8 && s.t < 11.5) {
        lab.res.oxide = Math.round(s.t); s.t = lab.res.oxide;
        for (let y = LAB.SURF - 16; y < LAB.SURF; y++) for (let x = 0; x < LAB.COLS; x++) lab.g[gi(x, y)] = y >= LAB.SURF - s.t ? M.OX : M.E;
        markDone(`산화 성공! 산화막 두께 ${lab.res.oxide * 10}nm (게임 단위)`); }
      else { toast(s.t < 8 ? '너무 얇아요! 조금 더 오래 눌러 보세요.' : '너무 두꺼워요! 조금 일찍 떼 보세요.'); s.t = 0; }
    },
    controls(box) {
      const s = lab.s;
      s.fill = el('div', { class: 'fill' });
      box.append(el('div', { class: 'gauge', 'aria-hidden': 'true' }, el('div', { class: 'zone', style: `left:${8 / 16 * 100}%;width:${3.5 / 16 * 100}%` }), s.fill),
        el('div', { class: 'note', style: 'margin:0' }, '초록색 구간 = 목표 두께'));
      s.btn = el('button', { class: 'btn primary hold', disabled: isDone() ? '' : null }, '🔥 가열 (길게 누르기)');
      s.btn.onpointerdown = e => { e.preventDefault(); this.press(); };
      ['onpointerup', 'onpointerleave', 'onpointercancel'].forEach(k => s.btn[k] = () => this.release());
      s.btn.onkeydown = e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); this.press(); } };
      s.btn.onkeyup = e => { if (e.key === ' ' || e.key === 'Enter') this.release(); };
      box.append(s.btn);
    },
    stats() { return [['현재 두께', `${Math.round(lab.s.t * 10)}nm`], ['목표', '80 ~ 110nm']]; }
  },

  photo: {
    setup() { lab.s = { phase: 'coat', coat: -1, off: -24, beam: -1, dev: -1, aligned: false }; },
    tick(dt) {
      const s = lab.s, top = oxTop();
      if (s.coat >= 0 && s.coat < 1) {
        s.coat = Math.min(1, s.coat + dt * 1.4);
        const half = s.coat * 60;
        for (let y = top - 6; y < top; y++) for (let x = 0; x < LAB.COLS; x++) if (Math.abs(x + .5 - 60) <= half) setM(x, y, M.PR);
        if (s.coat >= 1) { s.phase = 'align'; renderPanel(); }
      }
      if (s.beam >= 0 && s.beam < 1) {
        s.beam = Math.min(1, s.beam + dt * 1.1);
        if (s.beam >= 1) {
          for (let y = top - 6; y < top; y++) for (let x = 0; x < LAB.COLS; x++) if (inOpening(x) && getM(x, y) === M.PR) setM(x, y, M.EXP);
          s.phase = 'develop'; renderPanel();
        }
      }
      if (s.dev >= 0 && s.dev < 1) {
        s.dev = Math.min(1, s.dev + dt * 1.5);
        const rows = Math.ceil(s.dev * 6);
        for (let y = top - 6; y < top - 6 + rows; y++) for (let x = 0; x < LAB.COLS; x++) if (getM(x, y) === M.EXP) setM(x, y, M.E);
        if (s.dev >= 1) { lab.g.forEach((m, i) => { if (m === M.EXP) lab.g[i] = M.E; }); s.phase = 'done'; markDone('패턴 완성! 이제 식각할 차례예요.'); }
      }
    },
    down(p) { if (lab.s.phase === 'align') lab.s.drag = p.x; },
    move(p) {
      const s = lab.s;
      if (s.phase !== 'align' || s.drag == null) return;
      this.shift(p.x - s.drag); s.drag = p.x;
    },
    up() { lab.s.drag = null; this.checkAlign(); },
    shift(d) { const s = lab.s; if (s.phase === 'align') s.off = Math.max(-40, Math.min(40, s.off + d)); },
    checkAlign() {
      const s = lab.s;
      if (s.phase !== 'align') return;
      const ok = Math.abs(s.off) < 1.5;
      if (ok) s.off = 0;
      if (ok !== s.aligned) { s.aligned = ok; if (ok) toast('정렬 완료! 이제 빛을 쬐세요.'); renderPanel(); }
    },
    controls(box) {
      const s = lab.s;
      box.append(
        el('button', { class: 'btn' + (s.phase === 'coat' ? ' primary' : ''), disabled: s.phase === 'coat' && s.coat < 0 ? null : '', onclick: () => { s.coat = 0; renderPanel(); } }, '① 감광액 바르기 (스핀 코팅)'),
        el('div', { class: 'row-actions', style: 'margin:0' },
          el('button', { class: 'btn small', disabled: s.phase === 'align' ? null : '', 'aria-label': '마스크 왼쪽으로', onclick: () => { this.shift(-1); this.checkAlign(); } }, '◀'),
          el('span', { class: 'note', style: 'margin:0' }, s.aligned ? '② 정렬 완료 ✓' : '② 마스크를 끌거나 ◀ ▶로 정렬'),
          el('button', { class: 'btn small', disabled: s.phase === 'align' ? null : '', 'aria-label': '마스크 오른쪽으로', onclick: () => { this.shift(1); this.checkAlign(); } }, '▶')),
        el('button', { class: 'btn' + (s.phase === 'align' && s.aligned ? ' primary' : ''), disabled: s.phase === 'align' && s.aligned ? null : '', onclick: () => { s.phase = 'expose'; s.beam = 0; renderPanel(); } }, '③ 빛 쬐기 (노광)'),
        el('button', { class: 'btn' + (s.phase === 'develop' ? ' primary' : ''), disabled: s.phase === 'develop' && s.dev < 0 ? null : '', onclick: () => { s.dev = 0; renderPanel(); } }, '④ 현상하기'));
    },
    draw(ctx, c) {
      const s = lab.s, top = oxTop();
      if (!['align', 'expose', 'develop'].includes(s.phase)) return;
      const my = 4, mh = 4;
      // 빛 기둥
      if (s.beam > 0 && s.beam < 1) {
        ctx.fillStyle = `rgba(196,181,253,${0.15 + 0.35 * Math.sin(s.beam * Math.PI)})`;
        OPENINGS.forEach(([a, b]) => ctx.fillRect((a + s.off) * c, (my + mh) * c, (b - a) * c, (top - 6 - my - mh) * c));
      }
      if (s.phase === 'develop' && s.dev >= 0) return;
      // 마스크
      ctx.fillStyle = '#6b63a8';
      let x0 = -40;
      OPENINGS.forEach(([a, b]) => { ctx.fillRect(x0 * c, my * c, (a + s.off - x0) * c, mh * c); x0 = b + s.off; });
      ctx.fillRect(x0 * c, my * c, (LAB.COLS + 40 - x0) * c, mh * c);
      ctx.fillStyle = 'rgba(253,230,138,.35)'; // 빛이 통과하는 구멍
      OPENINGS.forEach(([a, b]) => ctx.fillRect((a + s.off) * c, my * c, (b - a) * c, mh * c));
      ctx.strokeStyle = '#a855f7'; ctx.lineWidth = Math.max(1, c * .25);
      ctx.strokeRect(-40 * c + s.off * c, my * c, (LAB.COLS + 80) * c, mh * c);
      // 정렬 표시(+)
      const plus = (x, y, col) => { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, c * .4); ctx.beginPath(); ctx.moveTo((x - 1.5) * c, y * c); ctx.lineTo((x + 1.5) * c, y * c); ctx.moveTo(x * c, (y - 1.5) * c); ctx.lineTo(x * c, (y + 1.5) * c); ctx.stroke(); };
      const ok = s.aligned ? '#4ade80' : '#f472b6';
      [10, 110].forEach(x => { plus(x, top - 9, '#22d3ee'); plus(x + s.off, my + mh / 2, ok); });
      ctx.fillStyle = '#aaa5cc'; ctx.font = `${Math.max(10, c * 2.2)}px "Noto Sans KR"`;
      ctx.fillText('마스크', 2 * c, (my - 1) * c);
    },
    stats() { const s = lab.s; return [['단계', { coat: '감광액 바르기', align: '마스크 정렬', expose: '노광 중', develop: '현상', done: '완료' }[s.phase]], ['정렬 오차', s.phase === 'coat' ? '-' : `${Math.abs(Math.round(s.off))}칸`]]; }
  },

  etch: {
    r: 4.5, // 브러시 반지름(칸)
    brush: { min: 1.5, max: 9, label: '식각 크기 (플라즈마 영역)' },
    setup() {
      lab.s = { mode: 'dry', power: 1, snap: lab.g.slice(), initPR: countM(m => m === M.PR) || 1, siLost: 0, under: 0, cleared: false,
        initOx: countM((m, x) => m === M.OX && inOpening(x)) || 1, prog: 0 };
    },
    removable(x, y, wet) {
      const up = getM(x, y - 1);
      if (!wet) return y === 0 || up === M.E;
      return [[0, -1], [1, 0], [-1, 0], [0, 1]].some(([dx, dy]) => getM(x + dx, y + dy) === M.E);
    },
    move(p, last) {
      if (isDone()) return;
      const s = lab.s, wet = s.mode === 'wet';
      strokePoints(last, p, 1.2, (x, y) => {
        const cand = [];
        // 습식은 약품이 넓게 퍼져서 마스크 아래까지 옆으로 파고듦(언더컷)
        circleCells(x, y, wet ? this.r + 3.5 : this.r, (cx, cy) => {
          const m = lab.g[gi(cx, cy)];
          if (m !== M.E && this.removable(cx, cy, wet)) cand.push([cx, cy, m]);
        });
        for (const [cx, cy, m] of cand) {
          const P = wet ? WET_RATE : RF_LEVELS[s.power];
          const pr = m === M.OX ? P.ox : m === M.PR ? P.pr : (m === M.SI || m === M.DOP) ? P.si : 0;
          if (Math.random() < pr) {
            setM(cx, cy, M.E);
            if (m === M.SI) s.siLost++;
            if (m === M.OX && !inOpening(cx)) s.under++;
          }
        }
        if (Math.random() < .5) spawn(x + (Math.random() - .5) * 8, 0, wet ? '#7dd3fc' : '#e879f9', y);
      });
    },
    score() {
      const s = lab.s;
      const prLoss = 1 - countM(m => m === M.PR) / s.initPR;
      let sc = 100 - Math.min(35, s.siLost * .6) - Math.min(25, prLoss * 100 * .8) - Math.min(40, s.under * .4);
      if (!s.cleared) sc -= 30;
      sc = Math.max(0, Math.round(sc));
      return { sc, prLoss, grade: sc >= 90 ? 'S' : sc >= 75 ? 'A' : sc >= 60 ? 'B' : 'C' };
    },
    tick() {
      if (isDone()) return;
      const s = lab.s;
      const left = countM((m, x) => m === M.OX && inOpening(x));
      s.prog = 1 - left / s.initOx;
      // 구멍 속 산화막이 95% 이상 제거되면 끝점 검출 (구석 몇 칸 때문에 과식각하지 않도록)
      if (!s.cleared && left <= Math.max(3, s.initOx * .05)) { s.cleared = true; toast('끝점 검출! 지금 멈추면 완벽해요.'); renderPanel(); }
    },
    finish(auto) {
      const s = lab.s;
      // 끝점 이후 짧은 과식각(over etch)으로 구멍 속 잔여 산화막 정리
      for (let y = oxTop(); y < LAB.SURF; y++) for (let x = 0; x < LAB.COLS; x++) if (inOpening(x) && getM(x, y) === M.OX) setM(x, y, M.E);
      s.prog = 1;
      const r = this.score();
      lab.res.etch = { score: r.sc, grade: r.grade, siLost: s.siLost, under: s.under, prLoss: r.prLoss, mode: s.mode, power: s.power, auto };
      let msg = `식각 완료! 등급 ${r.grade} (${r.sc}점)`;
      if (s.under > 20) msg += ' · 패턴 밖까지 깎였어요';
      else if (s.siLost > 25) msg += ' · 과식각으로 실리콘이 상했어요';
      markDone(msg);
    },
    auto() {
      const top = oxTop();
      lab.g.set(lab.s.snap);
      for (let y = top; y < LAB.SURF; y++) for (let x = 0; x < LAB.COLS; x++) if (inOpening(x) && getM(x, y) === M.OX) setM(x, y, M.E);
      Object.assign(lab.s, { siLost: 0, under: 0, cleared: true, prog: 1 });
      this.finish(true);
    },
    controls(box) {
      const s = lab.s;
      const seg = el('div', { class: 'seg', role: 'group', 'aria-label': '식각 방식' },
        [['dry', '건식 (플라즈마)'], ['wet', '습식 (약품)']].map(([v, label]) => el('button', {
          'aria-pressed': String(s.mode === v), disabled: isDone() ? '' : null, onclick: () => { s.mode = v; renderPanel(); }
        }, label)));
      box.append(seg);
      if (s.mode === 'dry') box.append(el('div', { class: 'ctl-label' }, 'RF 파워'),
        el('div', { class: 'seg', role: 'group', 'aria-label': 'RF 파워' },
          RF_LEVELS.map((lv, i) => el('button', {
            'aria-pressed': String(s.power === i), disabled: isDone() ? '' : null, onclick: () => { s.power = i; renderPanel(); }
          }, lv.name))));
      box.append(
        el('div', { class: 'lamp' + (s.cleared ? ' on' : '') }, s.cleared ? '끝점 신호: 검출! 이제 멈추세요' : '끝점 신호: 대기 중'),
        el('div', { class: 'row-actions', style: 'margin:0' },
          el('button', { class: 'btn' + (s.cleared ? ' primary' : ''), disabled: s.cleared && !isDone() ? null : '', onclick: () => this.finish(false) }, '식각 완료'),
          el('button', { class: 'btn', disabled: isDone() ? '' : null, onclick: () => { const { mode, power } = s; lab.g.set(s.snap); this.setup(); Object.assign(lab.s, { mode, power }); renderPanel(); } }, '처음부터 다시 깎기')));
    },
    stats() {
      const s = lab.s, r = this.score();
      const P = s.mode === 'wet' ? WET_RATE : RF_LEVELS[s.power];
      return [['선택비 (산화막 : 감광액)', `${Math.round(P.ox / P.pr)} : 1`], ['구멍 속 산화막 제거', pct(s.prog)], ['감광액 손실', pct(r.prLoss)], ['실리콘 손상', `${s.siLost}칸`], ['패턴 밖 손상', `${s.under}칸`], ['예상 등급', s.cleared ? `${r.grade} (${r.sc}점)` : '끝점 전']];
    }
  },

  implant: {
    r: 5,
    brush: { min: 2, max: 10, label: '이온 빔 폭' },
    setup() { lab.s = { phase: 'strip', strip: -1, targets: [], prog: 0 }; },
    tick(dt) {
      const s = lab.s, top = oxTop();
      if (s.strip >= 0 && s.strip < 1) {
        s.strip = Math.min(1, s.strip + dt * 1.6);
        const rows = Math.ceil(s.strip * 6);
        for (let y = top - 6; y < top - 6 + rows; y++) for (let x = 0; x < LAB.COLS; x++) if ([M.PR, M.EXP].includes(getM(x, y))) setM(x, y, M.E);
        if (s.strip >= 1) {
          lab.g.forEach((m, i) => { if (m === M.PR || m === M.EXP) lab.g[i] = M.E; });
          s.targets = [];
          for (let x = 0; x < LAB.COLS; x++) { const y = topSolid(x); if (y >= 0 && getM(x, y) === M.SI) s.targets.push(x); }
          s.phase = 'implant'; renderPanel();
        }
      }
      if (s.phase === 'implant' && !isDone()) {
        const hit = s.targets.filter(x => getM(x, topSolid(x)) === M.DOP).length;
        s.prog = s.targets.length ? hit / s.targets.length : 1;
        if (s.prog >= .9) this.auto();
      }
    },
    move(p, last) {
      const s = lab.s;
      if (s.phase !== 'implant' || isDone()) return;
      strokePoints(last, p, 1.5, (x) => {
        for (let cx = Math.floor(x - this.r); cx <= x + this.r; cx++) {
          if (cx < 0 || cx >= LAB.COLS || Math.random() > .22) continue;
          const y0 = topSolid(cx);
          if (y0 < 0) continue;
          const m = getM(cx, y0);
          if (m === M.SI || m === M.DOP) { for (let k = 0; k < 3; k++) if (getM(cx, y0 + k) === M.SI) setM(cx, y0 + k, M.DOP); spawn(cx, 0, '#86efac', y0); }
          else if (Math.random() < .3) spawn(cx, 0, '#94a3b8', y0);
        }
      });
    },
    auto() {
      const s = lab.s;
      s.targets.forEach(x => { const y0 = topSolid(x); for (let k = 0; k < 3; k++) if (getM(x, y0 + k) === M.SI) setM(x, y0 + k, M.DOP); });
      s.prog = 1; markDone('이온주입 완료! 트랜지스터 단자가 생겼어요.');
    },
    controls(box) {
      const s = lab.s;
      box.append(el('button', { class: 'btn' + (s.phase === 'strip' ? ' primary' : ''), disabled: s.phase === 'strip' && s.strip < 0 ? null : '', onclick: () => { s.strip = 0; renderPanel(); } }, '① 감광액 제거 (애싱)'),
        el('div', { class: 'note', style: 'margin:0' }, s.phase === 'implant' ? '② 이제 웨이퍼 위를 문질러 이온을 쏘세요' : '② 감광액을 먼저 제거하세요'));
    },
    stats() { const s = lab.s; return [['이온주입 진행률', s.phase === 'implant' ? pct(s.prog) : '-']]; }
  },

  metal: {
    r: 1.7,
    brush: { min: 1, max: 4, label: '배선 굵기' },
    setup() {
      const pick = side => {
        const cols = [];
        for (let x = 0; x < LAB.COLS; x++) if ((side === 'L' ? x < 60 : x >= 60) && getM(x, topSolid(x)) === M.DOP) cols.push(x);
        const x = cols.length ? cols[Math.floor(cols.length / 2)] : (side === 'L' ? 37 : 82);
        return { x, y: topSolid(x) };
      };
      lab.s = { snap: lab.g.slice(), A: pick('L'), B: pick('R') };
    },
    move(p, last) {
      if (isDone()) return;
      strokePoints(last, p, .6, (x, y) => circleCells(x, y, this.r, (cx, cy) => { if (getM(cx, cy) === M.E) setM(cx, cy, M.MET); }));
      if (this.connected()) markDone('연결 성공! 전기가 흐르는 회로가 됐어요.');
    },
    connected() {
      const { COLS, ROWS } = LAB, seen = new Uint8Array(COLS * ROWS), q = [];
      const N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      const touches = (x, y, left) => N4.some(([dx, dy]) => getM(x + dx, y + dy) === M.DOP && (left ? x + dx < 60 : x + dx >= 60));
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (lab.g[gi(x, y)] === M.MET && touches(x, y, true)) { seen[gi(x, y)] = 1; q.push([x, y]); }
      while (q.length) {
        const [x, y] = q.pop();
        if (touches(x, y, false)) return true;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx, ny = y + dy;
          if (getM(nx, ny) === M.MET && !seen[gi(nx, ny)]) { seen[gi(nx, ny)] = 1; q.push([nx, ny]); }
        }
      }
      return false;
    },
    auto() {
      const { A, B } = lab.s, yTop = oxTop() - 4;
      const line = (x0, y0, x1, y1) => strokePoints({ x: x0, y: y0 }, { x: x1, y: y1 }, .5, (x, y) => circleCells(x, y, 1.6, (cx, cy) => { if (getM(cx, cy) === M.E) setM(cx, cy, M.MET); }));
      line(A.x + .5, A.y - 1, A.x + .5, yTop); line(A.x + .5, yTop, B.x + .5, yTop); line(B.x + .5, yTop, B.x + .5, B.y - 1);
      if (this.connected()) markDone('연결 성공! 전기가 흐르는 회로가 됐어요.');
    },
    controls(box) { box.append(el('button', { class: 'btn', disabled: isDone() ? '' : null, onclick: () => lab.g.set(lab.s.snap) }, '지우고 다시 그리기')); },
    draw(ctx, c) {
      if (isDone()) return;
      const t = performance.now() / 400;
      [['A', lab.s.A], ['B', lab.s.B]].forEach(([label, p]) => {
        const bob = Math.sin(t) * .6;
        ctx.fillStyle = '#4ade80'; ctx.font = `700 ${Math.max(12, c * 3)}px "Space Grotesk"`; ctx.textAlign = 'center';
        ctx.fillText(`단자 ${label} ▼`, (p.x + .5) * c, (p.y - 12 + bob) * c);
        ctx.textAlign = 'start';
      });
    },
    stats() { return [['연결 상태', isDone() ? '연결됨 ✓' : '연결 안 됨']]; }
  },

  eds: {
    view: 'wafer',
    setup() {
      const dies = [], cx = 60, cy = 35, R = 32, d = 6;
      for (let y = cy - R; y < cy + R; y += d) for (let x = cx - R; x < cx + R; x += d)
        if ([[x, y], [x + d, y], [x, y + d], [x + d, y + d]].every(([a, b]) => (a - cx) ** 2 + (b - cy) ** 2 <= R * R)) dies.push({ x, y, tested: false, bad: false });
      const sc = lab.res.etch ? lab.res.etch.score : 70;
      const rate = .04 + (100 - sc) / 350;
      dies.forEach(dd => dd.bad = Math.random() < rate);
      if (!dies.some(dd => !dd.bad)) dies[0].bad = false;
      lab.s = { dies, cx, cy, R, d, rate };
    },
    move(p, last) {
      if (isDone()) return;
      const { dies, d } = lab.s, h = 2.5;
      strokePoints(last, p, 1, (px, py) => dies.forEach(dd => {
        if (!dd.tested && px + h > dd.x && px - h < dd.x + d && py + h > dd.y && py - h < dd.y + d) dd.tested = true;
      }));
      if (dies.every(dd => dd.tested)) this.finish();
    },
    finish() {
      const { dies } = lab.s, good = dies.filter(dd => !dd.bad).length;
      lab.res.yield = good / dies.length;
      markDone(`검사 완료! 수율 ${pct(lab.res.yield)}`);
    },
    auto() { lab.s.dies.forEach(dd => dd.tested = true); this.finish(); },
    draw(ctx, c, W, H) {
      const { dies, cx, cy, R, d } = lab.s;
      const g = ctx.createRadialGradient(cx * c - R * c * .4, cy * c - R * c * .4, 0, cx * c, cy * c, R * c * 1.1);
      g.addColorStop(0, '#d8d4f5'); g.addColorStop(.45, '#8b80c9'); g.addColorStop(.75, '#5b9fc9'); g.addColorStop(1, '#3b3470');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx * c, cy * c, (R + 1.2) * c, 0, Math.PI * 2); ctx.fill();
      dies.forEach(dd => {
        ctx.fillStyle = !dd.tested ? 'rgba(28,24,56,.82)' : dd.bad ? '#f87171' : '#4ade80';
        ctx.fillRect((dd.x + .4) * c, (dd.y + .4) * c, (d - .8) * c, (d - .8) * c);
        if (dd.tested && dd.bad) {
          ctx.strokeStyle = '#450a0a'; ctx.lineWidth = Math.max(1.5, c * .4); ctx.beginPath();
          ctx.moveTo((dd.x + 1.6) * c, (dd.y + 1.6) * c); ctx.lineTo((dd.x + d - 1.6) * c, (dd.y + d - 1.6) * c);
          ctx.moveTo((dd.x + d - 1.6) * c, (dd.y + 1.6) * c); ctx.lineTo((dd.x + 1.6) * c, (dd.y + d - 1.6) * c); ctx.stroke();
        }
      });
      const hv = lab.hover;
      if (hv && !isDone()) {
        ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = Math.max(2, c * .4);
        ctx.strokeRect((hv.x - 2.5) * c, (hv.y - 2.5) * c, 5 * c, 5 * c);
        ctx.beginPath(); for (let i = -2; i <= 2; i += 2) { ctx.moveTo((hv.x + i) * c, (hv.y - 2.5) * c); ctx.lineTo((hv.x + i * .4) * c, (hv.y - 9) * c); } ctx.stroke();
      }
    },
    stats() {
      const { dies } = lab.s, tested = dies.filter(dd => dd.tested), bad = tested.filter(dd => dd.bad).length;
      return [['검사한 칩', `${tested.length} / ${dies.length}`], ['발견한 불량', `${bad}개`], ['현재 수율', tested.length ? pct((tested.length - bad) / tested.length) : '-']];
    }
  },

  package: {
    view: 'package',
    setup() { lab.s = { chip: { x: 14, y: 28 }, size: 14, target: { x: 80, y: 27 }, tsize: 16, drag: null, phase: 'drag', anim: 0 }; },
    down(p) {
      const s = lab.s, c = s.chip;
      if (s.phase === 'drag' && p.x >= c.x && p.x <= c.x + s.size && p.y >= c.y && p.y <= c.y + s.size) s.drag = { dx: p.x - c.x, dy: p.y - c.y };
    },
    move(p) {
      const s = lab.s;
      if (!s.drag) return;
      s.chip.x = Math.max(0, Math.min(LAB.COLS - s.size, p.x - s.drag.dx));
      s.chip.y = Math.max(0, Math.min(LAB.ROWS - s.size, p.y - s.drag.dy));
    },
    up() {
      const s = lab.s;
      if (!s.drag) return;
      s.drag = null;
      const c = s.chip, t = s.target;
      if (Math.hypot(c.x + s.size / 2 - (t.x + s.tsize / 2), c.y + s.size / 2 - (t.y + s.tsize / 2)) < 7) this.snap();
    },
    snap() { const s = lab.s; s.chip.x = s.target.x + 1; s.chip.y = s.target.y + 1; s.phase = 'bond'; s.anim = 0; renderPanel(); },
    auto() { if (lab.s.phase === 'drag') this.snap(); },
    tick(dt) {
      const s = lab.s;
      if (s.phase === 'bond') { s.anim += dt * 1.1; if (s.anim >= 1) { s.phase = 'mold'; s.anim = 0; } }
      else if (s.phase === 'mold') { s.anim += dt * 1.4; if (s.anim >= 1) { s.phase = 'done'; s.anim = 1; markDone('🎉 나만의 칩 완성!'); } }
    },
    draw(ctx, c) {
      const s = lab.s, t = s.target, ch = s.chip;
      // 기판
      ctx.fillStyle = '#0f3d2e'; ctx.fillRect((t.x - 7) * c, (t.y - 7) * c, (s.tsize + 14) * c, (s.tsize + 14) * c);
      ctx.fillStyle = '#fbbf24';
      const pads = [];
      for (let i = 0; i < 6; i++) {
        const k = t.x - 2 + i * ((s.tsize + 4) / 5);
        pads.push([k, t.y - 4], [k, t.y + s.tsize + 4]);
        const k2 = t.y - 2 + i * ((s.tsize + 4) / 5);
        pads.push([t.x - 4, k2], [t.x + s.tsize + 4, k2]);
      }
      pads.forEach(([x, y]) => ctx.fillRect((x - .7) * c, (y - .7) * c, 1.4 * c, 1.4 * c));
      if (s.phase === 'drag') { ctx.setLineDash([c, c]); ctx.strokeStyle = '#22d3ee'; ctx.lineWidth = Math.max(1.5, c * .35); ctx.strokeRect(t.x * c, t.y * c, s.tsize * c, s.tsize * c); ctx.setLineDash([]); }
      // 칩
      ctx.fillStyle = '#1e1b3a'; ctx.fillRect(ch.x * c, ch.y * c, s.size * c, s.size * c);
      ctx.strokeStyle = 'rgba(251,191,36,.55)'; ctx.lineWidth = Math.max(1, c * .2);
      for (let i = 2; i < s.size; i += 2.5) { ctx.beginPath(); ctx.moveTo((ch.x + i) * c, (ch.y + 1.5) * c); ctx.lineTo((ch.x + i) * c, (ch.y + s.size - 1.5) * c); ctx.stroke(); }
      ctx.strokeStyle = '#c084fc'; ctx.lineWidth = Math.max(1.5, c * .3); ctx.strokeRect(ch.x * c, ch.y * c, s.size * c, s.size * c);
      // 와이어 본딩
      if (s.phase !== 'drag') {
        const k = s.phase === 'bond' ? s.anim : 1, cx = ch.x + s.size / 2, cy = ch.y + s.size / 2;
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = Math.max(1, c * .2);
        pads.forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo((cx + (x - cx) * .45) * c, (cy + (y - cy) * .45) * c); ctx.lineTo((cx + (x - cx) * (.45 + .55 * k)) * c, (cy + (y - cy) * (.45 + .55 * k)) * c); ctx.stroke(); });
      }
      // 몰딩
      if (s.phase === 'mold' || s.phase === 'done') {
        const a = s.phase === 'mold' ? s.anim : 1;
        ctx.globalAlpha = a; ctx.fillStyle = '#0b0a14';
        ctx.fillRect((t.x - 6) * c, (t.y - 6) * c, (s.tsize + 12) * c, (s.tsize + 12) * c);
        const g = ctx.createLinearGradient((t.x - 6) * c, 0, (t.x + s.tsize + 6) * c, 0);
        g.addColorStop(0, '#c084fc'); g.addColorStop(.5, '#22d3ee'); g.addColorStop(1, '#f472b6');
        ctx.fillStyle = g; ctx.font = `900 ${Math.max(12, c * 3.2)}px "Noto Sans KR"`; ctx.textAlign = 'center';
        ctx.fillText('칩을 새기다', (t.x + s.tsize / 2) * c, (t.y + s.tsize / 2 + 1) * c);
        ctx.font = `600 ${Math.max(9, c * 1.6)}px "Space Grotesk"`; ctx.fillStyle = '#aaa5cc';
        ctx.fillText(`ETCH ${lab.res.etch?.grade || '-'} · YIELD ${pct(lab.res.yield)}`, (t.x + s.tsize / 2) * c, (t.y + s.tsize / 2 + 5) * c);
        ctx.textAlign = 'start'; ctx.globalAlpha = 1;
      }
      ctx.fillStyle = '#aaa5cc'; ctx.font = `${Math.max(11, c * 2.2)}px "Noto Sans KR"`;
      ctx.fillText(s.phase === 'drag' ? '← 이 칩을 끌어서 옮기세요' : '', 30 * c, 26 * c);
      ctx.fillText('패키지 기판', (t.x - 5) * c, (t.y - 9) * c);
    },
    stats() { const s = lab.s; return [['단계', { drag: '칩 옮기기', bond: '와이어 본딩', mold: '몰딩', done: '완료' }[s.phase]]]; }
  }
};
const curStep = () => LAB_STEPS[lab.step];
const impl = () => IMPL[curStep().id];

/* ---------- 화면 ---------- */
let labEls = {};
function markDone(msg) {
  lab.done[lab.step] = true;
  toast(msg);
  renderPanel();
  renderLabSteps();
}

function renderLabSteps() {
  const box = labEls.steps;
  if (!box) return;
  box.innerHTML = '';
  LAB_STEPS.forEach((s, i) => box.append(el('span', {
    class: i === lab.step ? 'cur' : lab.done[i] ? 'ok' : '', 'aria-current': i === lab.step ? 'step' : null
  }, lab.done[i] && i !== lab.step ? '✓' : String(i + 1), ' ', s.name)));
}

function renderPanel() {
  const box = labEls.panel;
  if (!box) return;
  box.innerHTML = '';
  const st = curStep(), im = impl(), done = isDone();

  // 마지막 단계까지 끝나면 결과 화면
  if (lab.step === LAB_STEPS.length - 1 && done) return renderResult(box);

  box.append(
    el('div', { class: 'en' }, `Step ${lab.step + 1} / ${LAB_STEPS.length}`),
    el('h2', { style: 'margin:2px 0 10px;font-size:28px' }, st.name, st.star ? el('span', { class: 'nav-new', style: 'font-size:12px;vertical-align:6px' }, 'FOCUS') : null),
    el('p', { class: 'mission' }, done ? '✓ 완료했어요! 아래 "다음 공정"으로 넘어가세요.' : st.mission));
  const controls = el('div', { class: 'lab-controls' });
  if (im.brush && !done) controls.append(brushControl(im));
  im.controls?.(controls);
  if (controls.childNodes.length) box.append(controls);
  labEls.stats = el('ul', { class: 'lab-stats' });
  box.append(labEls.stats);
  updateStats(true);
  box.append(el('div', { class: 'tip' }, el('b', {}, '🏭 실제 공정에서는'), st.tip));
  box.append(el('div', { class: 'row-actions' },
    el('button', { class: 'btn' + (done ? ' primary' : ''), disabled: done ? null : '', onclick: () => { lab.step++; startStep(); } }, '다음 공정 →'),
    im.auto && !done ? el('button', { class: 'btn small', onclick: () => im.auto(), title: '마우스로 조작하기 어려울 때 사용하세요' }, '자동 진행') : null,
    el('a', { class: 'btn small', href: '#/process', onclick: () => { procIdx = st.proc; } }, '이 공정 설명 보기')));
}

// 브러시 크기 슬라이더 (키보드 [ ] 로도 조절)
function brushControl(im) {
  const b = im.brush, out = el('output', {}, '');
  const fmt = () => { out.textContent = `${(im.r * 2 * 10).toFixed(0)}nm`; };
  const input = el('input', { type: 'range', min: b.min, max: b.max, step: .5, value: im.r, 'aria-label': b.label });
  input.oninput = () => { im.r = +input.value; fmt(); };
  fmt();
  labEls.brush = input;
  return el('label', { class: 'brush' },
    el('span', { class: 'ctl-label' }, b.label, ' ', el('kbd', {}, '['), el('kbd', {}, ']')),
    el('div', { class: 'brush-row' }, input, out));
}

function nudgeBrush(d) {
  const im = impl();
  if (!im?.brush || isDone()) return;
  im.r = Math.max(im.brush.min, Math.min(im.brush.max, im.r + d));
  if (labEls.brush) { labEls.brush.value = im.r; labEls.brush.dispatchEvent(new Event('input')); }
}

let statsAt = 0;
function updateStats(force) {
  const now = performance.now();
  if (!labEls.stats || (!force && now - statsAt < 150)) return;
  statsAt = now;
  labEls.stats.innerHTML = '';
  (impl().stats?.() || []).forEach(([k, v]) => labEls.stats.append(el('li', {}, el('span', {}, k), el('b', {}, v))));
}

function renderResult(box) {
  const e = lab.res.etch || {}, y = lab.res.yield || 0;
  const best = store.get('labBest', null);
  const total = Math.round((e.score || 0) * .6 + y * 100 * .4);
  const isBest = !best || total > best.total;
  if (isBest) store.set('labBest', { total, grade: e.grade, yield: y });
  box.append(
    el('div', { class: 'en' }, 'Mission Complete'),
    el('h2', { style: 'margin:2px 0 6px;font-size:28px' }, '🎉 나만의 칩 완성!'),
    el('p', { class: 'mission' }, '모래 같은 웨이퍼에서 출발해 8개 공정을 모두 직접 해냈어요.'),
    el('div', { style: 'display:flex;align-items:center;gap:18px;margin-bottom:12px' },
      el('div', { class: 'result-grade' }, String(total)),
      el('div', {}, el('b', {}, '종합 점수'), el('div', { class: 'note', style: 'margin:0' }, '식각 점수 60% + 수율 40%'),
        el('div', { class: 'note', style: 'margin:0;color:var(--low)' }, isBest ? '🏆 최고 기록!' : `최고 기록 ${best.total}점`))),
    el('ul', { class: 'lab-stats' },
      [['연마', '완료 ✓'], ['산화막 두께', `${(lab.res.oxide || 0) * 10}nm`], ['포토 정렬', '완료 ✓'],
       ['식각 등급', `${e.grade || '-'} (${e.score ?? '-'}점${e.auto ? ', 자동' : ''}, ${e.mode === 'wet' ? '습식' : '건식'})`],
       ['이온주입 · 배선', '완료 ✓'], ['EDS 수율', pct(y)], ['패키징', '완료 ✓']]
        .map(([k, v]) => el('li', {}, el('span', {}, k), el('b', {}, v)))),
    el('div', { class: 'tip' }, el('b', {}, '💡 알고 있었나요?'), '식각에서 실리콘을 덜 상하게 하고 패턴 밖을 덜 깎을수록 수율이 올라가요. 실제 공장에서도 한 공정의 작은 실수가 최종 수율을 좌우해요.'),
    el('div', { class: 'row-actions' },
      el('button', { class: 'btn primary', onclick: () => { lab = newLab(); startStep(); } }, '다시 도전하기'),
      el('a', { class: 'btn', href: '#/etch' }, '식각 배우기'),
      el('a', { class: 'btn', href: '#/equipment' }, '장비 해부도')));
}

function startStep() {
  lab.parts = [];
  impl().setup();
  renderLabSteps();
  renderPanel();
  if (labEls.legend) labEls.legend.style.display = impl().view ? 'none' : '';
  if (labEls.canvas) labEls.canvas.style.cursor = impl().view === 'package' ? 'grab' : 'crosshair';
}

function drawLab(ctx, W, H) {
  const c = W / LAB.COLS, im = impl();
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1a1238'); bg.addColorStop(.65, '#0c0a1a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  if (im.view) { im.draw(ctx, c, W, H); }
  else {
    if (['etch', 'implant'].includes(curStep().id) && !isDone()) {
      const pg = ctx.createRadialGradient(W / 2, 0, 0, W / 2, 0, W * .55);
      pg.addColorStop(0, curStep().id === 'etch' ? 'rgba(232,121,249,.45)' : 'rgba(74,222,128,.3)'); pg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pg; ctx.fillRect(0, 0, W, H * .6);
    }
    for (const t of [1, 7, 5, 2, 3, 4, 6]) {
      ctx.fillStyle = MCOLOR[t];
      ctx.globalAlpha = t === 2 ? .88 : 1;
      for (let y = 0; y < LAB.ROWS; y++) for (let x = 0; x < LAB.COLS; x++) if (lab.g[gi(x, y)] === t) ctx.fillRect(x * c, y * c, c + .6, c + .6);
    }
    ctx.globalAlpha = 1;
    im.draw?.(ctx, c, W, H);
    // 붓 모양 커서
    const hv = lab.hover;
    if (hv && im.r && !isDone()) {
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = Math.max(1.5, c * .3);
      ctx.beginPath(); ctx.arc(hv.x * c, hv.y * c, im.r * c, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // 입자
  lab.parts.forEach(p => { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x * c, p.y * c, Math.max(1.5, c * .45), 0, Math.PI * 2); ctx.fill(); });
}

function renderLab(root) {
  if (!lab) lab = newLab();
  const wrap = el('div', { class: 'container' });
  root.append(wrap);
  wrap.append(el('section', { class: 'page-head' },
    el('p', { class: 'kicker' }, 'Hands-on Fab · 공정 체험실'),
    el('h1', {}, '손끝으로 ', el('em', {}, '칩을 새겨 보세요')),
    el('p', { class: 'lead' }, '연마부터 패키징까지 8단계. 마우스나 손가락으로 쓱쓱 문지르면 표면이 깎이고, 이온이 들어가고, 칩이 완성돼요. 단면을 크게 단순화한 학습용 시뮬레이션이에요.')));

  labEls = {};
  labEls.steps = el('div', { class: 'lab-steps', 'aria-label': '진행 단계' });
  const canvas = el('canvas', { 'aria-label': '공정 단면 시뮬레이션 화면. 문지르거나 끌어서 조작합니다.', role: 'img' });
  labEls.canvas = canvas;
  labEls.legend = el('div', { class: 'legend' }, LEGEND.map(([t, n]) => el('span', {}, el('i', { style: `background:${MCOLOR[t]}` }), n)));
  labEls.panel = el('div', { class: 'card glow lab-panel', 'aria-live': 'polite' });
  wrap.append(labEls.steps, el('div', { class: 'lab' }, el('div', { class: 'stage' }, canvas, labEls.legend), labEls.panel));
  startStep();

  // 캔버스 크기 맞추기
  const ctx = canvas.getContext('2d');
  const fit = () => {
    const dpr = Math.min(2, window.devicePixelRatio || 1), w = canvas.clientWidth;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(w * dpr * LAB.ROWS / LAB.COLS);
  };
  new ResizeObserver(fit).observe(canvas);
  fit();

  // 포인터 조작 (마우스·터치·펜 공통)
  let pressed = false, last = null;
  const pt = e => { const r = canvas.getBoundingClientRect(); return { x: (e.clientX - r.left) / r.width * LAB.COLS, y: (e.clientY - r.top) / r.height * LAB.ROWS }; };
  canvas.onpointerdown = e => {
    e.preventDefault(); canvas.setPointerCapture(e.pointerId);
    pressed = true; const p = pt(e); lab.hover = p;
    impl().down?.(p); impl().move?.(p, null); last = p;
    if (impl().view === 'package' && lab.s.drag) canvas.style.cursor = 'grabbing';
  };
  canvas.onpointermove = e => { const p = pt(e); lab.hover = p; if (pressed) { impl().move?.(p, last); last = p; } };
  const end = () => { if (pressed) { pressed = false; last = null; impl().up?.(); if (impl().view === 'package') canvas.style.cursor = 'grab'; } };
  canvas.onpointerup = end; canvas.onpointercancel = end;
  canvas.onpointerleave = () => { lab.hover = null; };
  // 캔버스 위에서 휠을 굴려도 브러시 크기 조절
  canvas.addEventListener('wheel', e => { if (!impl().brush) return; e.preventDefault(); nudgeBrush(e.deltaY < 0 ? .5 : -.5); }, { passive: false });
  if (!window.__labKeys) {
    window.__labKeys = true;
    document.addEventListener('keydown', e => {
      if (!labEls.canvas?.isConnected || /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === '[') nudgeBrush(-.5); else if (e.key === ']') nudgeBrush(.5);
    });
  }

  // 애니메이션 루프 (페이지를 떠나면 자동 정지)
  let prev = performance.now();
  const loop = now => {
    if (!canvas.isConnected) return;
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    impl().tick?.(dt);
    lab.parts = lab.parts.filter(p => {
      p.life -= dt; p.x += (p.vx || 0) * dt; p.y += p.vy * dt;
      if (p.ty == null) p.vy += 40 * dt;
      return p.life > 0 && (p.ty == null || p.y < p.ty);
    });
    drawLab(ctx, canvas.width, canvas.height);
    updateStats();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
