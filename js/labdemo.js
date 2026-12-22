// 공정 체험실 예시 애니메이션: 단계마다 "어떻게 조작하는지" 손가락이 직접 보여 줌 (직접 그린 SVG + CSS, 4초 반복)
const LD = { si: '#a5b4fc', ox: '#67e8f9', pr: '#f9a8d4', ink: '#1e3a5f', line: '#94a3b8' };
// 손가락 커서: (0,0)이 손끝
const ldHand = (cls, x, y) => `<g transform="translate(${x} ${y})"><g class="${cls}"><path d="M-4 4a4 4 0 0 1 8 0v12l11 2a5 5 0 0 1 4 6l-3 13a6 6 0 0 1 -6 4h-12a6 6 0 0 1 -5 -3l-7 -11a3.5 3.5 0 0 1 6 -4l4 4z" fill="#fff" stroke="#334155" stroke-width="2" stroke-linejoin="round"/><circle class="ld-tap" cx="0" cy="2" r="9" fill="none" stroke="#3f5bd6" stroke-width="2"/></g></g>`;
const ldText = (t, x = 160, y = 26) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="14" font-weight="800" fill="${LD.ink}">${t}</text>`;
const ldCheck = (x, y, cls = 'ld-ok') => `<g class="${cls}"><circle cx="${x}" cy="${y}" r="13" fill="#22c55e"/><path d="M${x - 6} ${y}l4 4 8 -9" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;

const LAB_DEMO = {
  polish: () => ldText('표면을 쓱쓱 문질러요') +
    `<rect x="40" y="100" width="240" height="34" rx="6" fill="${LD.si}"/>` +
    `<path class="ld-bumps" d="M40 101q15 -16 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0z" fill="#818cf8"/>` +
    `<rect class="ld-shine" x="60" y="106" width="200" height="4" rx="2" fill="#fff"/>` +
    ldHand('ld-rub', 70, 98),
  oxide: () => ldText('"가열"을 꾹 누르다가 초록 구간에서 떼요') +
    `<rect x="36" y="64" width="96" height="44" rx="22" fill="#fb923c"/><text x="84" y="92" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">가열</text>` +
    `<rect x="158" y="76" width="130" height="20" rx="10" fill="#e2e8f0"/><rect x="232" y="76" width="30" height="20" fill="#86efac"/>` +
    `<rect class="ld-fill" x="158" y="76" width="130" height="20" rx="10" fill="#22d3ee" opacity=".85"/>` +
    `<text x="247" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="#166534">목표</text>` + ldCheck(298, 60) +
    ldHand('ld-press', 112, 96),
  photo: () => ldText('마스크를 끌어 + 표시를 겹쳐요') +
    `<rect x="40" y="118" width="240" height="22" fill="${LD.si}"/><rect x="40" y="104" width="240" height="14" fill="${LD.ox}"/>` +
    `<rect class="ld-coat" x="40" y="94" width="240" height="10" fill="${LD.pr}"/>` +
    `<rect class="ld-expo" x="130" y="94" width="60" height="10" fill="#fde047"/>` +
    `<path d="M70 78v12M64 84h12" stroke="#16a34a" stroke-width="3"/>` +
    `<g class="ld-mask"><rect x="40" y="46" width="90" height="12" rx="3" fill="#475569"/><rect x="190" y="46" width="90" height="12" rx="3" fill="#475569"/><path d="M70 62v12M64 68h12" stroke="#2563eb" stroke-width="3"/>` +
    `<g class="ld-beam"><path d="M132 58h56l4 34h-64z" fill="#fde047" opacity=".7"/></g>${ldHand('', 236, 52)}</g>`,
  etch: () => ldText('구멍만 문지르고, 신호가 켜지면 멈춰요') +
    `<rect x="40" y="112" width="240" height="28" fill="${LD.si}"/><rect x="40" y="82" width="240" height="30" fill="${LD.ox}"/>` +
    `<rect x="130" y="82" width="60" height="30" fill="#f8fafc"/><rect class="ld-etch" x="130" y="82" width="60" height="30" fill="${LD.ox}"/>` +
    `<rect x="40" y="66" width="90" height="16" fill="${LD.pr}"/><rect x="190" y="66" width="90" height="16" fill="${LD.pr}"/>` +
    `<circle cx="292" cy="56" r="10" fill="#e2e8f0" class="ld-lamp"/><text x="292" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="${LD.ink}">끝점</text>` +
    ldHand('ld-rub-small', 145, 86),
  implant: () => ldText('① 감광액 제거 → ② 웨이퍼를 문질러요') +
    `<rect x="40" y="104" width="240" height="36" fill="${LD.si}"/><rect x="40" y="88" width="90" height="16" fill="${LD.ox}"/><rect x="190" y="88" width="90" height="16" fill="${LD.ox}"/>` +
    `<g class="ld-strip"><rect x="40" y="76" width="90" height="12" fill="${LD.pr}"/><rect x="190" y="76" width="90" height="12" fill="${LD.pr}"/></g>` +
    `<g class="ld-dots">${[140, 152, 164, 176, 146, 170].map((x, i) => `<circle cx="${x}" cy="${i < 4 ? 114 : 126}" r="3.5" fill="#16a34a"/>`).join('')}</g>` +
    ldHand('ld-rub-wide', 60, 70),
  metal: () => ldText('단자 A에서 B까지 끌어서 선을 그려요') +
    `<path class="ld-wire" d="M60 104Q160 44 260 104" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>` +
    `<circle cx="60" cy="104" r="13" fill="#22c55e"/><text x="60" y="109" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">A</text>` +
    `<circle cx="260" cy="104" r="13" fill="#22c55e"/><text x="260" y="109" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">B</text>` +
    ldHand('ld-draw', 60, 104),
  eds: () => {
    let dies = '', k = 0;
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
      dies += `<rect class="ld-die${k === 6 ? ' bad' : ''}" style="animation-delay:${(k * .15).toFixed(2)}s" x="${72 + c * 20}" y="${50 + r * 20}" width="16" height="16" rx="3" fill="#cbd5e1"/>`; k++;
    }
    return ldText('탐침을 웨이퍼 위로 움직여요', 160, 26) + `<circle cx="110" cy="88" r="52" fill="#e0e7ff" stroke="${LD.line}" stroke-width="2"/>${dies}` +
      `<rect x="200" y="64" width="16" height="16" rx="3" fill="#4ade80"/><text x="224" y="77" font-size="13" font-weight="700" fill="${LD.ink}">양품</text>` +
      `<rect x="200" y="92" width="16" height="16" rx="3" fill="#f87171"/><text x="224" y="105" font-size="13" font-weight="700" fill="${LD.ink}">불량</text>` +
      ldHand('ld-sweep', 78, 56);
  },
  package: () => ldText('양품 칩을 점선 자리로 끌어 놓아요') +
    `<rect x="190" y="110" width="100" height="14" rx="4" fill="#7c3aed"/><rect x="214" y="70" width="52" height="40" rx="5" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="6 5"/>` +
    `<g class="ld-carry"><rect x="50" y="70" width="52" height="40" rx="5" fill="#1e1b4b"/>${ldHand('', 82, 92)}</g>` + ldCheck(298, 60)
};

function labDemo(id) {
  const draw = LAB_DEMO[id];
  if (!draw) return null;
  const hidden = store.get('labDemoHide', false);
  const fig = el('figure', { class: 'lab-demo' + (hidden ? ' off' : '') },
    el('div', { class: 'lab-demo-svg', html: `<svg viewBox="0 0 320 150" role="img" aria-label="조작 방법 예시 애니메이션">${draw()}</svg>` }));
  const btn = el('button', { class: 'lab-demo-toggle', 'aria-expanded': String(!hidden), onclick: () => {
    const off = fig.classList.toggle('off');
    store.set('labDemoHide', off);
    btn.setAttribute('aria-expanded', String(!off));
    btn.textContent = off ? '▶ 예시 보기' : '예시 숨기기';
  } }, hidden ? '▶ 예시 보기' : '예시 숨기기');
  fig.append(el('figcaption', {}, el('span', {}, '🎬 예시 · 이렇게 해 보세요'), btn));
  return fig;
}
