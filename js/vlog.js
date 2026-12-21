// CS엔지니어 브이로그: 방진복 캐릭터가 나오는 장면 애니메이션 (직접 그린 SVG + CSS 애니메이션)
const VC = { line: '#94a3b8', suit: '#ffffff', skin: '#ffe4d6', eye: '#334155', blush: '#fda4af', mask: '#bfdbfe', blue: '#60a5fa', ink: '#1e3a5f' };

// 캐릭터. (x, y)는 발 아래 중심. pose: idle | wave | up | work | think | thumb
function chibi({ x, y, s = 1, suit = true, boot = VC.blue, shirt = '#93c5fd', pose = 'idle', flip = false, anim = 'v-bob', delay = 0 }) {
  // 팔 각도: 양수일수록 몸 바깥쪽으로 들어 올림
  const armL = pose === 'up' ? 150 : 22, armR = { up: 150, think: 165, thumb: 150 }[pose] ?? 22;
  const sleeve = suit ? VC.suit : shirt;
  const arm = (side, deg, cls = '', extra = '') => `<g transform="translate(${side * 24} -56)"><g class="${cls}" ${deg == null ? '' : `transform="rotate(${side < 0 ? deg : -deg})"`}>
    <rect x="-6" y="-2" width="12" height="30" rx="6" fill="${sleeve}" stroke="${VC.line}" stroke-width="1.5"/>${extra}</g></g>`;
  const wrenchTool = `<path d="M-2.5 24h5v16h-5z" fill="#64748b"/><circle cx="0" cy="44" r="6" fill="none" stroke="#64748b" stroke-width="4"/>`;
  const rightArm = pose === 'wave' ? arm(1, null, 'v-wave') : pose === 'work' ? arm(1, null, 'v-wrench', wrenchTool) : arm(1, armR);
  const wrench = '';
  const head = suit
    ? `<circle cx="0" cy="-90" r="31" fill="${VC.suit}" stroke="${VC.line}" stroke-width="1.5"/>
       <ellipse cx="0" cy="-88" rx="20" ry="15" fill="${VC.skin}"/>
       <g class="v-blink"><ellipse cx="-7" cy="-92" rx="2.8" ry="3.6" fill="${VC.eye}"/><ellipse cx="7" cy="-92" rx="2.8" ry="3.6" fill="${VC.eye}"/></g>
       <ellipse cx="-13" cy="-85" rx="4" ry="2.4" fill="${VC.blush}" opacity=".7"/><ellipse cx="13" cy="-85" rx="4" ry="2.4" fill="${VC.blush}" opacity=".7"/>
       <rect x="-16" y="-84" width="32" height="11" rx="5.5" fill="${VC.mask}"/>`
    : `<circle cx="0" cy="-88" r="25" fill="${VC.skin}"/>
       <path d="M-26 -90q2 -28 26 -28t26 28q-8 -12 -26 -13t-26 13z" fill="#5b4636"/>
       <g class="v-blink"><ellipse cx="-8" cy="-88" rx="2.8" ry="3.6" fill="${VC.eye}"/><ellipse cx="8" cy="-88" rx="2.8" ry="3.6" fill="${VC.eye}"/></g>
       <ellipse cx="-14" cy="-80" rx="4" ry="2.4" fill="${VC.blush}" opacity=".8"/><ellipse cx="14" cy="-80" rx="4" ry="2.4" fill="${VC.blush}" opacity=".8"/>
       <path d="M-5 -78q5 5 10 0" fill="none" stroke="${VC.eye}" stroke-width="2" stroke-linecap="round"/>`;
  const body = `<ellipse cx="0" cy="0" rx="28" ry="5" fill="#0f172a" opacity=".08"/>
    <rect x="-17" y="-20" width="13" height="20" rx="6" fill="${boot}"/><rect x="4" y="-20" width="13" height="20" rx="6" fill="${boot}"/>
    ${arm(-1, armL)}
    <rect x="-27" y="-64" width="54" height="50" rx="22" fill="${suit ? VC.suit : shirt}" stroke="${VC.line}" stroke-width="1.5"/>
    ${suit ? `<path d="M0 -62v40" stroke="#e2e8f0" stroke-width="2"/><rect x="5" y="-52" width="16" height="10" rx="3" fill="${boot}"/><text x="13" y="-44.5" font-size="7" font-weight="800" fill="#fff" text-anchor="middle">CS</text>` : ''}
    ${rightArm}${wrench}${head}`;
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><g class="${anim}" style="animation-delay:${delay}s">${body}</g></g>`;
}

const vb = {
  room: (wall = '#eef2ff', floor = '#dbe4ff') => `<rect width="640" height="360" fill="${wall}"/><rect y="290" width="640" height="70" fill="${floor}"/>` +
    Array.from({ length: 8 }, (_, i) => `<rect x="${12 + i * 80}" y="10" width="64" height="22" rx="6" fill="#fff" opacity=".8"/>`).join(''),
  tool: (x, y, { glow = true, open = false, lamp = 'green', screen = true } = {}) => `<g transform="translate(${x} ${y})">
    <rect x="0" y="0" width="160" height="150" rx="22" fill="#f8fafc" stroke="${VC.line}" stroke-width="2"/>
    ${open ? `<rect x="14" y="-34" width="132" height="24" rx="10" fill="#e2e8f0" stroke="${VC.line}" stroke-width="2" transform="rotate(-14 14 -10)"/>` : `<rect x="14" y="-14" width="132" height="18" rx="9" fill="#e2e8f0" stroke="${VC.line}" stroke-width="2"/>`}
    <circle cx="80" cy="66" r="34" fill="#ede9fe" stroke="${VC.line}" stroke-width="2"/>
    ${glow ? `<circle class="v-glow" cx="80" cy="66" r="24" fill="#c084fc"/>` : ''}
    <rect x="20" y="114" width="120" height="14" rx="7" fill="#e2e8f0"/>
    <g transform="translate(150 -40)"><rect x="-2" y="0" width="16" height="52" rx="8" fill="#e2e8f0"/>
      <circle cx="6" cy="10" r="5.5" fill="${lamp === 'red' ? '#f87171' : '#fecaca'}" class="${lamp === 'red' ? 'v-alarm' : ''}"/>
      <circle cx="6" cy="26" r="5.5" fill="#fde68a"/><circle cx="6" cy="42" r="5.5" fill="${lamp === 'green' ? '#4ade80' : '#bbf7d0'}" class="${lamp === 'green' ? 'v-glow' : ''}"/></g>
    ${screen ? `<rect x="-58" y="40" width="46" height="34" rx="6" fill="#1e293b"/><path d="M-52 64l8 -8 7 5 8 -12 8 6" fill="none" stroke="#4ade80" stroke-width="2"/>` : ''}
  </g>`,
  bubble: (x, y, w, text, cls = 'v-pop', delay = 0, tail = 'left') => `<g class="${cls}" style="animation-delay:${delay}s"><g transform="translate(${x} ${y})">
    <rect x="0" y="0" width="${w}" height="40" rx="20" fill="#fff" stroke="${VC.line}" stroke-width="1.5"/>
    <path d="M${tail === 'left' ? 24 : w - 24} 39l${tail === 'left' ? -8 : 8} 14 ${tail === 'left' ? 14 : -14} -14z" fill="#fff" stroke="${VC.line}" stroke-width="1.5"/>
    <rect x="${tail === 'left' ? 14 : w - 36}" y="36" width="22" height="5" fill="#fff"/>
    <text x="${w / 2}" y="26" font-size="15" font-weight="700" fill="${VC.ink}" text-anchor="middle">${text}</text></g></g>`,
  spark: (x, y, d = 0, c = '#fbbf24') => `<g class="v-twinkle" style="animation-delay:${d}s"><path transform="translate(${x} ${y})" d="M0 -10Q2 -2 10 0Q2 2 0 10Q-2 2 -10 0Q-2 -2 0 -10z" fill="${c}"/></g>`,
  heart: (x, y, d = 0) => `<g class="v-float" style="animation-delay:${d}s"><path transform="translate(${x} ${y})" d="M0 6C-10 -2 -8 -12 0 -7C8 -12 10 -2 0 6z" fill="#fb7185"/></g>`,
  sign: (x, y, t, bg = '#fff', c = VC.ink) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${t.length * 13 + 24}" height="30" rx="15" fill="${bg}" stroke="${VC.line}" stroke-width="1.5"/><text x="${(t.length * 13 + 24) / 2}" y="20" font-size="13" font-weight="800" fill="${c}" text-anchor="middle">${t}</text></g>`
};

const VLOG = [
  { time: '07:30', title: '출근 · 방진복 입기', cap: '방진복 입고 에어샤워 슝— 먼지야 안녕! 👋',
    svg: () => vb.room() + `<rect x="40" y="120" width="120" height="170" rx="14" fill="#e0e7ff" stroke="${VC.line}" stroke-width="2"/><path d="M100 124v162" stroke="${VC.line}" stroke-width="2"/><circle cx="90" cy="200" r="3" fill="${VC.line}"/><circle cx="110" cy="200" r="3" fill="${VC.line}"/>` +
      `<rect x="220" y="60" width="200" height="230" rx="30" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/>` + vb.sign(262, 70, 'AIR SHOWER', '#fff', '#0284c7') +
      Array.from({ length: 10 }, (_, i) => `<rect class="v-air" style="animation-delay:${(i % 5) * .2}s" x="${236 + (i % 5) * 40}" y="${110 + (i > 4 ? 30 : 0)}" width="4" height="22" rx="2" fill="#38bdf8" opacity=".7"/>`).join('') +
      chibi({ x: 320, y: 285, pose: 'up' }) + vb.spark(460, 120, 0) + vb.spark(500, 170, .6, '#38bdf8') + vb.spark(190, 100, 1.1, '#f9a8d4') },
  { time: '08:00', title: '인수인계', cap: '야간조 선배에게 인수인계 받는 중. 밤사이 무슨 일이 있었을까?',
    svg: () => vb.room() + chibi({ x: 230, y: 290, pose: 'idle' }) + chibi({ x: 420, y: 290, pose: 'thumb', flip: true, boot: '#a78bfa', delay: .4 }) +
      `<g class="v-pass"><rect x="300" y="200" width="34" height="42" rx="5" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/><path d="M307 214h20M307 222h14M307 230h18" stroke="#b45309" stroke-width="2"/></g>` +
      `<g class="v-float"><text x="470" y="150" font-size="22" font-weight="800" fill="#a78bfa">z</text><text x="486" y="130" font-size="16" font-weight="800" fill="#c4b5fd">z</text></g>` +
      `<path d="M560 60a22 22 0 1 0 22 30a18 18 0 1 1 -22 -30z" fill="#fde68a"/>` + vb.bubble(340, 70, 190, '3번 장비 알람 1건!', 'v-pop', .3, 'right') },
  { time: '08:30', title: '고객사 미팅', cap: '오늘 PM 일정 협의 완료! 장비는 9시부터 12시까지 ✔',
    svg: () => vb.room('#f0fdf4', '#dcfce7') + `<rect x="470" y="60" width="110" height="90" rx="12" fill="#fff" stroke="${VC.line}" stroke-width="2"/><rect x="470" y="60" width="110" height="24" rx="12" fill="#86efac"/>` +
      Array.from({ length: 6 }, (_, i) => `<circle cx="${490 + (i % 3) * 35}" cy="${102 + Math.floor(i / 3) * 26}" r="7" fill="${i === 1 ? '#4ade80' : '#e2e8f0'}"/>`).join('') +
      chibi({ x: 210, y: 290, pose: 'idle' }) + chibi({ x: 420, y: 290, pose: 'wave', flip: true, boot: '#34d399', delay: .3 }) +
      `<rect x="250" y="235" width="140" height="18" rx="9" fill="#cbd5e1"/><rect x="300" y="253" width="40" height="40" fill="#cbd5e1"/>` +
      vb.bubble(330, 110, 200, '9시부터 될까요?', 'v-pop', .2, 'right') + vb.bubble(90, 60, 220, '네! 3시간이면 돼요', 'v-pop', 1.4) },
  { time: '09:00', title: '예방 정비 (PM)', cap: '챔버 열고 포커스 링 교체! 반짝반짝 새것처럼 ✨',
    svg: () => vb.room() + vb.tool(330, 140, { glow: false, open: true, screen: false }) +
      `<g transform="translate(480 200)"><rect x="0" y="0" width="34" height="22" rx="4" fill="#fde047" stroke="#ca8a04" stroke-width="1.5"/><text x="17" y="15" font-size="9" font-weight="800" fill="#854d0e" text-anchor="middle">LOTO</text></g>` +
      `<g class="v-float"><ellipse cx="410" cy="100" rx="40" ry="12" fill="none" stroke="#f472b6" stroke-width="8"/></g>` +
      chibi({ x: 240, y: 290, pose: 'work' }) + vb.spark(370, 70, 0) + vb.spark(460, 80, .5, '#f9a8d4') + vb.spark(420, 130, 1, '#38bdf8') },
  { time: '12:00', title: '점심시간', cap: '방진복 벗고 밥 먹기! 든든하게 먹어야 오후도 힘내요 🍚',
    svg: () => vb.room('#fff7ed', '#fed7aa') + `<rect x="430" y="50" width="160" height="110" rx="16" fill="#bae6fd" stroke="#fdba74" stroke-width="4"/><circle cx="545" cy="90" r="20" fill="#fde047"/>` +
      chibi({ x: 240, y: 300, suit: false, shirt: '#93c5fd', pose: 'idle' }) +
      `<rect x="150" y="262" width="340" height="20" rx="10" fill="#fdba74"/><rect x="300" y="236" width="140" height="26" rx="8" fill="#fff" stroke="#fdba74" stroke-width="2"/>` +
      `<path d="M318 240q16 28 34 0z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/><circle cx="400" cy="248" r="10" fill="#fca5a5"/>` +
      `<g class="v-steam"><path d="M326 228q6 -10 0 -20M342 228q6 -10 0 -20" stroke="#cbd5e1" stroke-width="3" fill="none" stroke-linecap="round"/></g>` + vb.heart(290, 150) + vb.heart(320, 128, .7) },
  { time: '13:00', title: '시즈닝 · 장비 인계', cap: '더미 웨이퍼로 시즈닝 → 식각률 OK! 고객사에 장비 돌려주기',
    svg: () => vb.room() + vb.tool(300, 140) + `<g class="v-slide"><ellipse cx="380" cy="206" rx="34" ry="9" fill="#a5b4fc" stroke="#6366f1" stroke-width="1.5"/></g>` +
      `<g transform="translate(520 80)"><rect x="0" y="0" width="100" height="90" rx="14" fill="#fff" stroke="${VC.line}" stroke-width="2"/><path d="M20 66a30 30 0 0 1 60 0" fill="none" stroke="#e2e8f0" stroke-width="8"/><path d="M60 40a30 30 0 0 1 20 26" fill="none" stroke="#4ade80" stroke-width="8"/><g class="v-needle"><rect x="48" y="40" width="4" height="27" rx="2" fill="#334155"/></g><text x="50" y="84" font-size="11" font-weight="800" fill="#16a34a" text-anchor="middle">식각률 OK</text></g>` +
      chibi({ x: 170, y: 290, pose: 'thumb' }) + `<g class="v-pop" style="animation-delay:1.6s"><circle cx="230" cy="110" r="22" fill="#4ade80"/><path d="M219 110l8 8 14 -16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></g>` },
  { time: '14:30', title: '긴급 알람!', cap: '삐빅! RF 반사 전력 알람… 당황하지 말고 로그부터 확인!',
    svg: () => vb.room('#fff1f2', '#fecdd3') + `<rect class="v-alarm" width="640" height="360" fill="#fecaca" opacity=".25"/>` + vb.tool(360, 140, { lamp: 'red' }) +
      `<g class="v-shake"><circle cx="440" cy="70" r="26" fill="#f87171"/><text x="440" y="82" font-size="32" font-weight="900" fill="#fff" text-anchor="middle">!</text></g>` +
      `<rect x="150" y="210" width="110" height="70" rx="8" fill="#1e293b"/><path d="M160 260l14 -4 10 -30 10 40 12 -20 10 6 14 -2" fill="none" stroke="#f87171" stroke-width="2.5"/><rect x="140" y="280" width="130" height="8" rx="4" fill="#94a3b8"/>` +
      chibi({ x: 300, y: 300, pose: 'think', anim: 'v-shake' }) + `<g class="v-float"><path d="M330 168q8 12 0 16q-8 -4 0 -16z" fill="#7dd3fc"/></g>` },
  { time: '16:30', title: '조치 기록', cap: '원인과 조치를 꼼꼼히 기록! 다음 사람을 위한 선물이에요 🎁',
    svg: () => vb.room() + chibi({ x: 210, y: 300, pose: 'idle' }) +
      `<rect x="140" y="250" width="380" height="20" rx="10" fill="#cbd5e1"/><rect x="170" y="270" width="20" height="30" fill="#cbd5e1"/><rect x="470" y="270" width="20" height="30" fill="#cbd5e1"/>` +
      `<rect x="290" y="168" width="150" height="82" rx="8" fill="#334155"/><rect x="298" y="176" width="134" height="66" rx="4" fill="#f8fafc"/>` +
      [0, 1, 2, 3].map(i => `<rect class="v-type" style="animation-delay:${i * .7}s" x="306" y="${186 + i * 13}" width="${[100, 76, 110, 64][i]}" height="6" rx="3" fill="${['#60a5fa', '#94a3b8', '#94a3b8', '#4ade80'][i]}"/>`).join('') +
      `<rect x="460" y="224" width="26" height="26" rx="5" fill="#fca5a5"/><g class="v-steam"><path d="M468 218q5 -8 0 -16M478 218q5 -8 0 -16" stroke="#cbd5e1" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>` + vb.spark(290, 130, .3) + vb.spark(130, 110, .9, '#f9a8d4') },
  { time: '17:30', title: '퇴근', cap: '오늘도 무사고! 내일도 장비 잘 부탁해 👋',
    svg: () => `<defs><linearGradient id="vsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#fbcfe8"/></linearGradient></defs><rect width="640" height="360" fill="url(#vsky)"/>` +
      `<circle cx="500" cy="120" r="46" fill="#fb923c" opacity=".85"/><path d="M60 290V170q0 -20 20 -20h180q20 0 20 20v120z" fill="#c7d2fe"/>` +
      Array.from({ length: 6 }, (_, i) => `<rect x="${86 + (i % 3) * 60}" y="${176 + Math.floor(i / 3) * 50}" width="36" height="28" rx="6" fill="#fff" opacity=".8"/>`).join('') +
      `<rect y="290" width="640" height="70" fill="#a5b4fc"/>` + `<g class="v-walk">${chibi({ x: 320, y: 300, suit: false, shirt: '#f9a8d4', pose: 'wave' })}</g>` + vb.heart(560, 60, .2) + vb.spark(110, 80, .6, '#fff') }
];

function renderVlog(box) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SCENE_MS = 5500;
  let i = 0, t = 0, playing = !reduce, timer = null;
  const stage = el('div', { class: 'vlog-stage' });
  const timeChip = el('span', { class: 'vlog-time' });
  const caption = el('p', { class: 'vlog-cap', 'aria-live': 'polite' });
  const bar = el('div', { class: 'vlog-bar' }, el('span', {}));
  const playBtn = el('button', { class: 'btn small', 'aria-label': '재생 또는 일시정지' });
  const chips = el('div', { class: 'vlog-chips', role: 'group', 'aria-label': '장면 선택' });
  box.append(el('div', { class: 'vlog' },
    el('div', { class: 'vlog-screen' }, stage,
      el('div', { class: 'vlog-top' }, el('span', { class: 'vlog-rec' }, el('i', {}), 'REC'), el('b', {}, 'CS엔지니어의 하루 🎬'), timeChip),
      caption, bar),
    el('div', { class: 'vlog-controls' },
      el('button', { class: 'btn small', 'aria-label': '이전 장면', onclick: () => go(i - 1) }, '◀'),
      playBtn,
      el('button', { class: 'btn small', 'aria-label': '다음 장면', onclick: () => go(i + 1) }, '▶'),
      chips)));
  VLOG.forEach((s, k) => chips.append(el('button', { class: 'chip', onclick: () => go(k) }, s.time)));

  function show() {
    const s = VLOG[i];
    stage.innerHTML = `<svg viewBox="0 0 640 360" role="img" aria-label="${s.time} ${s.title} 장면">${s.svg()}</svg>`;
    timeChip.textContent = s.time;
    caption.textContent = `${s.title} · ${s.cap}`;
    [...chips.children].forEach((c, k) => { c.classList.toggle('active', k === i); c.setAttribute('aria-pressed', String(k === i)); });
  }
  function go(k) { i = (k + VLOG.length) % VLOG.length; t = 0; show(); }
  function setPlay(p) { playing = p; playBtn.textContent = p ? '❚❚ 일시정지' : '▶ 재생'; }
  playBtn.onclick = () => setPlay(!playing);
  setPlay(playing); show();
  timer = setInterval(() => {
    if (!stage.isConnected) return clearInterval(timer);
    if (playing) { t += 100; if (t >= SCENE_MS) go(i + 1); }
    bar.firstChild.style.width = `${((i + t / SCENE_MS) / VLOG.length) * 100}%`;
  }, 100);
}
