// 페이지: 홈 · 공정 한눈에 · 식각 배우기 · 장비 해부도 + 라우터
const ICONS = {
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'
};
const icon = name => el('span', { class: 'icon', 'aria-hidden': 'true', html: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>` });

// 쉬운 설명 / 심화 설명 (모든 페이지 공통 설정)
const getLevel = () => store.get('level', 'easy');
function levelToggle(onChange) {
  const box = el('div', { class: 'seg', role: 'group', 'aria-label': '설명 수준' });
  [['easy', '쉬운 설명'], ['deep', '심화 설명']].forEach(([v, label]) => box.append(el('button', {
    'aria-pressed': String(getLevel() === v),
    onclick: () => { store.set('level', v); onChange(); }
  }, label)));
  return box;
}

/* ================= 홈 ================= */
const HERO_SVG = (() => {
  const ions = [108, 120, 132, 268, 280, 292].map((x, i) =>
    `<circle class="ion" cx="${x}" cy="60" r="3.2" fill="#67e8f9" style="animation-delay:${(i * 0.27).toFixed(2)}s;filter:drop-shadow(0 0 4px #22d3ee)"/>`).join('');
  return `<svg viewBox="0 0 400 300" role="img" aria-label="플라즈마 이온이 감광액 사이로 떨어져 산화막을 깎아내는 식각 원리 애니메이션">
  <defs>
    <radialGradient id="hpg" cx="50%" cy="0%" r="85%"><stop offset="0" stop-color="#c084fc" stop-opacity=".95"/><stop offset=".55" stop-color="#7c3aed" stop-opacity=".3"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient>
    <linearGradient id="hox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22d3ee" stop-opacity=".6"/><stop offset="1" stop-color="#0e7490" stop-opacity=".6"/></linearGradient>
  </defs>
  <rect class="plasma-glow" x="0" y="0" width="400" height="150" fill="url(#hpg)"/>
  <text x="16" y="26" fill="#e9d5ff" font-size="12" font-family="Space Grotesk" letter-spacing="3">PLASMA · ION</text>
  ${ions}
  <rect x="20" y="220" width="360" height="62" rx="4" fill="#2a2550"/>
  <rect x="20" y="170" width="360" height="50" fill="url(#hox)"/>
  <rect x="20" y="150" width="80" height="20" fill="#f472b6"/>
  <rect x="140" y="150" width="120" height="20" fill="#f472b6"/>
  <rect x="300" y="150" width="80" height="20" fill="#f472b6"/>
  <rect class="trench" x="100" y="170" width="40" height="50" fill="#0c0a1a"/>
  <rect class="trench" x="260" y="170" width="40" height="50" fill="#0c0a1a"/>
  <text x="200" y="164" text-anchor="middle" fill="#3b0a24" font-size="11" font-weight="700">감광액(PR)</text>
  <text x="30" y="200" fill="#ecfeff" font-size="12" font-weight="700">산화막</text>
  <text x="30" y="258" fill="#c7c2ee" font-size="12">실리콘 기판</text>
</svg>`;
})();

function renderHome(root) {
  const hero = el('section', { class: 'hero' },
    el('div', { class: 'blob b1' }), el('div', { class: 'blob b2' }), el('div', { class: 'blob b3' }),
    el('div', { class: 'container' },
      el('div', { class: 'hero-grid' },
        el('div', {},
          el('p', { class: 'eyebrow' }, el('span', { class: 'dot' }), 'Semiconductor · 8 Processes'),
          el('h1', {}, '칩을 새기다'),
          el('p', { class: 'en' }, 'Carve the Chip'),
          el('p', { class: 'tagline', html: '머리카락 굵기의 <strong>수천 분의 1</strong>. 모래 속 규소가 <strong>8대 공정</strong>을 거쳐 칩이 되기까지.<br>고등학생부터 장비회사 신입사원까지, 클릭 몇 번으로 반도체 공정과 엔지니어의 세계를 열어 보세요.' }),
          el('div', { class: 'cta' },
            el('a', { class: 'btn-neon', href: '#/process' }, '8대 공정 시작하기 →'),
            el('a', { class: 'btn-ghost', href: '#/vlog' }, '엔지니어 브이로그 보기'))),
        el('figure', { class: 'etch-visual', style: 'margin:0' },
          el('figcaption', {}, el('span', {}, 'Etching · 식각 원리'), el('span', {}, 'Cross-section')),
          el('div', { html: HERO_SVG }))),
      el('div', { class: 'stats' },
        [[LEARN.process.length, '반도체 8대 공정'], [LEARN.etch.length, '식각 핵심 개념'], [LEARN.parts.length, '장비 부품 해부'], [ALARMS.length, '현장 알람 시나리오']]
          .map(([n, l]) => el('div', { class: 'stat' }, el('b', {}, String(n)), el('span', {}, l))))));

  const vlogBox = el('div', {});
  const vlogSec = el('section', { class: 'section' }, el('div', { class: 'container' },
    el('div', { class: 'section-head' }, el('p', { class: 'kicker' }, 'Engineer Vlog · NEW'), el('h2', {}, '반도체 엔지니어의 하루, 브이로그로 보기'),
      el('p', {}, '방진복 입은 캐릭터를 따라 CS·공정·설비·수율·패키지 엔지니어의 하루를 구경해요.')),
    el('div', { class: 'home-vlog' }, vlogBox,
      el('nav', { class: 'home-vlog-list', 'aria-label': '엔지니어 브이로그 목록' }, Object.entries(VLOGS).map(([k, v]) =>
        el('a', { class: 'vlog-pick', href: '#/vlog/' + k }, vlogAvatar(k), el('span', {}, el('b', {}, v.name + '의 하루'), el('small', {}, v.where))))))));
  renderVlog(vlogBox, 'cs');

  const personas = [
    { icon: 'compass', who: '고등학생 · 진로 탐색', title: '반도체가 뭔지 궁금해요', desc: '어려운 수식 없이, 비유와 그림으로 반도체가 만들어지는 과정을 따라가요.',
      steps: ['반도체 8대 공정 한눈에 보기', '공정 체험실에서 직접 깎아 보기', '식각이 뭐예요? (쉬운 설명)'], href: '#/process', go: '공정 여행 시작' },
    { icon: 'cap', who: '반도체학과 대학생', title: '수업 내용을 정리하고 싶어요', desc: '쉬운 설명과 심화 설명을 오가며 핵심 개념을 정리하고, 면접 포인트까지 챙겨요.',
      steps: ['공정별 심화 설명', '식각 핵심 개념 7가지 + 면접 포인트', '용어 퀴즈 → 면접 예상 질문 연습'], href: '#/etch', go: '식각 배우기' },
    { icon: 'wrench', who: '장비회사 신입사원', title: '현장 업무가 낯설어요', desc: '장비 구조를 익히고, 알람 대응부터 예방정비까지 CS엔지니어의 업무를 연습해요.',
      steps: ['장비 해부도로 구조 익히기', '알람 진단 · 점검 순서 연습', 'CS엔지니어의 하루 · 첫 달 체크리스트'], href: '#/equipment', go: '장비 해부도 보기' }
  ];
  const who = el('section', { class: 'section' }, el('div', { class: 'container' },
    el('div', { class: 'section-head' }, el('p', { class: 'kicker' }, 'Choose your path'), el('h2', {}, '당신은 어디서 출발하나요?'),
      el('p', {}, '같은 반도체라도 궁금한 건 다르니까. 나에게 맞는 길을 골라 보세요.')),
    el('div', { class: 'persona-grid' }, personas.map(p => el('a', { class: 'persona', href: p.href },
      icon(p.icon), el('span', { class: 'who' }, p.who), el('h3', {}, p.title), el('p', {}, p.desc),
      el('ol', {}, p.steps.map(s => el('li', {}, s))), el('span', { class: 'go' }, p.go + ' →'))))));

  const waferDies = [];
  for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) {
    const cx = 10 + x * 20 + 10, cy = 10 + y * 20 + 10;
    if ((cx - 110) ** 2 + (cy - 110) ** 2 > 88 ** 2) continue;
    const k = (x * 7 + y * 13) % 17;
    waferDies.push(`<rect x="${cx - 8}" y="${cy - 8}" width="16" height="16" rx="2" fill="${k === 3 ? '#f87171' : k % 4 === 0 ? '#4ade80' : 'rgba(28,24,56,.75)'}"/>`);
  }
  const banner = el('section', { class: 'section', style: 'padding-top:0' }, el('div', { class: 'container' },
    el('a', { class: 'lab-banner', href: '#/lab' },
      el('div', {},
        el('p', { class: 'kicker', style: 'margin:0;color:var(--pink)' }, 'Hands-on · NEW'),
        el('h2', {}, '손끝으로 웨이퍼를 깎아 보세요'),
        el('p', {}, '연마부터 패키징까지 8단계 미니 체험. 쓱쓱 문지르면 산화막이 깎이고, 이온이 들어가고, 마지막엔 나만의 칩이 완성돼요. 식각을 잘할수록 수율이 올라가요!'),
        el('span', { class: 'btn-neon' }, '공정 체험실 입장 →')),
      el('div', { class: 'wafer-mini', 'aria-hidden': 'true', html: `<svg viewBox="0 0 220 220"><defs><radialGradient id="wmg" cx="35%" cy="30%"><stop offset="0" stop-color="#e9e5ff"/><stop offset=".5" stop-color="#8b80c9"/><stop offset=".8" stop-color="#5b9fc9"/><stop offset="1" stop-color="#3b3470"/></radialGradient></defs><circle cx="110" cy="110" r="100" fill="url(#wmg)"/>${waferDies.join('')}</svg>` }))));

  const features = [
    ['01', '엔지니어 브이로그', 'CS·공정·설비·수율·패키지 엔지니어 5명의 하루를 애니메이션으로.', '#/vlog'],
    ['02', '공정 한눈에', '8대 공정마다 애니메이션, 진행 순서, 장비, 핵심 지표, 자주 생기는 문제까지.', '#/process'],
    ['03', '식각 배우기', '8대 공정 중 식각을 한 단계 더 깊이: 플라즈마, 선택비, 이방성.', '#/etch'],
    ['04', '장비 해부도', '식각 장비 속 부품 10개와 실제 장비 사진.', '#/equipment'],
    ['05', '용어 사전 · 퀴즈', `용어 ${GLOSSARY.terms.length}개를 카드로 익히고 10문제 퀴즈·오답 노트로 복습.`, '#/words'],
    ['06', '신입 직무 가이드', 'CS엔지니어의 하루, 첫 달 체크리스트, 안전 수칙과 LOTO 게임.', '#/career'],
    ['07', '면접 대비', '예상 질문 14개와 답변 틀, 60초 타이머, 퀴즈 오답으로 연습.', '#/career/interview'],
    ['08', '진로 가이드', '반도체 회사 지도, 직무 9가지 비교, 나에게 맞는 직무 테스트, 준비 로드맵.', '#/path'],
    ['09', '현장 도구', '알람 진단, 조치 기록, PM 대시보드로 실무 체험.', '#/tools']
  ];
  const what = el('section', { class: 'section', style: 'padding-top:0' }, el('div', { class: 'container' },
    el('div', { class: 'section-head' }, el('p', { class: 'kicker' }, 'What you can do'), el('h2', {}, '읽는 공부 말고, 눌러 보는 공부')),
    el('div', { class: 'feature-grid' }, features.map(([n, t, d, h]) => el('a', { class: 'feature', href: h },
      el('span', { class: 'num' }, n), el('h3', {}, t), el('p', {}, d))))));

  root.append(hero, vlogSec, who, banner, what);
}

/* ================= 공정 한눈에 ================= */
let procIdx = 0;
function renderProcess(root) {
  const wrap = el('div', { class: 'container', style: 'padding-bottom:60px' });
  root.append(wrap);
  function draw() {
    wrap.innerHTML = '';
    const p = LEARN.process[procIdx];
    wrap.append(el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Process Map'),
      el('h1', {}, '반도체는 이렇게 ', el('em', {}, '만들어져요')),
      el('p', { class: 'lead' }, '모래에서 칩이 되기까지 8단계. 동그라미를 눌러 각 공정의 원리, 진행 순서, 장비, 핵심 지표, 자주 생기는 문제를 살펴보세요.')));

    wrap.append(el('div', { class: 'flow', role: 'tablist', 'aria-label': '8대 공정' }, LEARN.process.map((s, i) => el('button', {
      class: 'step' + (i === procIdx ? ' active' : ''), role: 'tab', 'aria-selected': String(i === procIdx),
      onclick: () => { procIdx = i; draw(); }
    }, el('span', { class: 'ball' }, String(s.no)), el('span', { class: 'lbl' }, s.name)))));
    const D = PROCESS_DETAIL[p.id];

    const lv = getLevel();
    wrap.append(el('div', { class: 'card glow', role: 'tabpanel' },
      el('div', { class: 'detail-top' },
        el('div', {}, el('div', { class: 'en' }, `Step ${p.no} · ${p.en}`), el('h2', {}, p.name)),
        levelToggle(draw)),
      el('div', { class: 'proc-body' },
        el('figure', { class: 'proc-fig' }, procAnim(p.id, p.name + ' 공정이 진행되는 애니메이션'),
          el('figcaption', {}, '▶ ', { wafer: '잉곳을 얇게 잘라 웨이퍼를 만들어요', oxidation: '뜨거운 산소 속에서 산화막(하늘색)이 자라요', photo: '감광액을 바르고 마스크 틈으로 빛을 쬐어 무늬를 새겨요', etch: '플라즈마 이온이 감광액(분홍) 사이 산화막을 깎아요', depo: '산화막이 가린 곳을 빼고 이온이 들어가요', metal: '홈에 구리(노랑)를 채우고 평평하게 연마해요', eds: '탐침이 칩마다 전기 검사를 해요', package: '칩을 기판에 올려 선을 잇고 감싸요' }[p.id])),
        el('div', {},
          el('div', { class: 'analogy' }, '💡 한 줄 비유: ' + p.analogy),
          el('p', { class: 'body-text' }, lv === 'easy' ? p.easy : p.deep))),
      el('div', { class: 'kw' }, p.keywords.map(k => el('span', {}, k))),
      el('div', { class: 'pd' },
        el('section', { class: 'pd-why' }, el('h3', {}, '🎯 왜 하나요?'), el('p', {}, D.why)),
        el('section', { class: 'pd-steps' }, el('h3', {}, '🔁 진행 순서'),
          el('ol', {}, D.steps.map(s => el('li', {}, s)))),
        el('div', { class: 'pd-grid' },
          el('section', {}, el('h3', {}, '🛠 주요 장비'), el('ul', { class: 'pd-tags' }, D.tools.map(s => el('li', {}, s)))),
          el('section', {}, el('h3', {}, '📏 핵심 지표'), el('ul', { class: 'pd-tags' }, D.metrics.map(s => el('li', {}, s)))),
          el('section', {}, el('h3', {}, '⚠️ 자주 생기는 문제'), el('ul', { class: 'pd-list' }, D.issues.map(s => el('li', {}, s)))),
          el('section', {}, el('h3', {}, '👷 이 공정과 함께하는 직무'), el('div', { class: 'pd-jobs' }, D.jobs.map(([k, n]) => el('a', { href: '#/vlog/' + k }, vlogAvatar(k), n + '의 하루 →'))))),
        el('details', { class: 'pd-point' }, el('summary', {}, '💬 면접 한 줄: ' + D.point[0]), el('p', {}, D.point[1]))),
      el('div', { class: 'row-actions' },
        el('button', { class: 'btn', disabled: procIdx === 0 ? '' : null, onclick: () => { procIdx--; draw(); } }, '← 이전 공정'),
        el('button', { class: 'btn', disabled: procIdx === LEARN.process.length - 1 ? '' : null, onclick: () => { procIdx++; draw(); } }, '다음 공정 →'),
        D.more ? el('a', { class: 'btn primary', href: D.more[0] }, D.more[1] + ' →') : null,
        el('a', { class: 'btn', href: '#/lab' }, '🎮 공정 직접 해 보기'))));
  }
  draw();
}

/* ================= 식각 배우기 ================= */
function profileSVG(left, right) {
  const ions = [372, 390, 408].map(x => `<line x1="${x}" y1="18" x2="${x}" y2="52" stroke="#67e8f9" stroke-width="2" marker-end="url(#arr)"/>`).join('');
  return `<svg viewBox="0 0 520 210" role="img" aria-label="${left}과 ${right}의 단면 비교 그림">
  <defs><marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#67e8f9"/></marker></defs>
  <g>
    <rect x="20" y="80" width="220" height="70" fill="#22d3ee" fill-opacity=".45"/>
    <rect x="20" y="150" width="220" height="28" fill="#2a2550"/>
    <rect x="20" y="64" width="80" height="16" fill="#f472b6"/><rect x="160" y="64" width="80" height="16" fill="#f472b6"/>
    <path d="M84 80 Q84 142 130 142 Q176 142 176 80 Z" fill="#0c0a1a"/>
    <text x="130" y="200" text-anchor="middle" fill="#e9e5ff" font-size="14" font-weight="700">${left}</text>
    <text x="70" y="100" text-anchor="middle" fill="#fecdd3" font-size="11">언더컷 ↘</text>
  </g>
  <g>
    ${ions}
    <rect x="280" y="80" width="220" height="70" fill="#22d3ee" fill-opacity=".45"/>
    <rect x="280" y="150" width="220" height="28" fill="#2a2550"/>
    <rect x="280" y="64" width="80" height="16" fill="#f472b6"/><rect x="420" y="64" width="80" height="16" fill="#f472b6"/>
    <rect x="360" y="80" width="60" height="70" fill="#0c0a1a"/>
    <text x="390" y="200" text-anchor="middle" fill="#e9e5ff" font-size="14" font-weight="700">${right}</text>
  </g>
</svg>`;
}

let topicId = LEARN.etch[0].id;
function renderEtch(root) {
  const wrap = el('div', { class: 'container' });
  root.append(wrap);
  function draw() {
    wrap.innerHTML = '';
    const read = store.get('read', []);
    const t = LEARN.etch.find(x => x.id === topicId);
    const idx = LEARN.etch.indexOf(t);
    const lv = getLevel();

    wrap.append(el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Learn Etching'),
      el('h1', {}, '식각, ', el('em', {}, '7가지면 충분해요')),
      el('p', { class: 'lead' }, '처음이라면 쉬운 설명으로, 시험·면접 준비라면 심화 설명으로. 다 읽었으면 "이해했어요"를 눌러 진도를 채워 보세요.')));

    const pct = Math.round(read.length / LEARN.etch.length * 100);
    const side = el('div', { class: 'topic-list' },
      el('div', { class: 'progress-box' },
        el('div', { class: 't' }, el('span', {}, '나의 학습 진도'), el('b', {}, `${read.length} / ${LEARN.etch.length}`)),
        el('div', { class: 'meter', role: 'progressbar', 'aria-valuenow': String(pct), 'aria-valuemin': '0', 'aria-valuemax': '100' }, el('span', { style: `width:${pct}%` }))),
      LEARN.etch.map((x, i) => el('button', {
        class: 'topic' + (x.id === topicId ? ' active' : '') + (read.includes(x.id) ? ' read' : ''),
        'aria-current': x.id === topicId ? 'true' : null,
        onclick: () => { topicId = x.id; draw(); }
      }, el('span', { class: 'ck', 'aria-hidden': 'true' }, read.includes(x.id) ? '✓' : String(i + 1)), x.title)));

    const isRead = read.includes(t.id);
    const content = el('article', { class: 'card glow' },
      el('div', { class: 'detail-top' }, el('div', {}, el('div', { class: 'en' }, `Topic ${idx + 1} / ${LEARN.etch.length}`), el('h2', {}, t.title)), levelToggle(draw)),
      el('p', { class: 'summary' }, t.summary),
      t.figure ? el('figure', { class: 'figure' }, el('div', { html: t.figure === 'wetdry' ? profileSVG('습식 → 등방성', '건식 → 이방성') : profileSVG('등방성', '이방성') }),
        el('figcaption', {}, '분홍: 마스크(PR) · 하늘: 식각할 막 · 남색: 기판 · 검은 부분: 깎인 곳')) :
        el('figure', { class: 'figure topic-fig' }, art({ what: 'etch', plasma: 'plasma', selectivity: 'selectivity', rate: 'uniformity', endpoint: 'epd' }[t.id] || 'etch', 'topic-art', t.title + ' 그림'),
          el('figcaption', {}, { what: '감광액(분홍)이 없는 곳만 이온이 깎아요', plasma: '이온(+)·전자(−)·라디칼(노랑)이 섞인 상태', selectivity: '산화막은 많이, 감광액은 조금 깎여야 좋아요', rate: '웨이퍼 어디서나 같은 속도로 깎이면 균일도가 좋아요', endpoint: '신호가 뚝 떨어지는 순간이 끝점이에요' }[t.id] || '')),
      t.formula ? el('div', { class: 'formula' }, t.formula) : null,
      el('p', { class: 'body-text' }, lv === 'easy' ? t.easy : t.deep),
      el('div', { class: 'kw' }, t.keywords.map(k => el('span', {}, k))),
      el('div', { class: 'tip' }, el('b', {}, '🎯 면접 포인트'), t.interview),
      el('div', { class: 'row-actions' },
        el('button', { class: 'btn' + (isRead ? '' : ' primary'), 'aria-pressed': String(isRead), onclick: () => {
          const cur = new Set(store.get('read', []));
          if (cur.has(t.id)) cur.delete(t.id); else { cur.add(t.id); if (idx < LEARN.etch.length - 1) topicId = LEARN.etch[idx + 1].id; toast(cur.size === LEARN.etch.length ? '🎉 식각 핵심 개념 7개를 모두 학습했어요!' : `"${t.title}" 학습 완료!`); }
          store.set('read', [...cur]); draw();
        } }, isRead ? '✓ 이해했어요 (취소)' : '이해했어요 → 다음'),
        el('a', { class: 'btn', href: '#/equipment' }, '장비에서 확인하기')));

    wrap.append(el('div', { class: 'learn' }, side, content));
  }
  draw();
}

/* ================= 장비 해부도 ================= */
function chamberSVG() {
  const T = (x, y, s, opt = '') => `<text x="${x}" y="${y}" text-anchor="middle" fill="#e9e5ff" font-size="13" font-weight="600" ${opt}>${s}</text>`;
  const holes = Array.from({ length: 15 }, (_, i) => `<line x1="${222 + i * 14}" y1="128" x2="${222 + i * 14}" y2="136" stroke="#c4b5fd" stroke-opacity=".6" stroke-width="2"/>`).join('');
  const hots = LEARN.parts.map(p => `<g class="hot" data-part="${p.id}" tabindex="0" role="button" aria-label="${p.no}번 ${p.name}">
      <circle class="halo" cx="${p.x}" cy="${p.y}" r="14" stroke-width="2"/><circle class="ring" cx="${p.x}" cy="${p.y}" r="14"/>
      <text x="${p.x}" y="${p.y + 4.5}" text-anchor="middle">${p.no}</text></g>`).join('');
  return `<svg viewBox="0 0 640 470" role="group" aria-label="식각 장비 단면 해부도. 번호를 눌러 부품 설명을 보세요.">
  <defs><radialGradient id="cpg"><stop offset="0" stop-color="#e879f9" stop-opacity=".95"/><stop offset=".5" stop-color="#a855f7" stop-opacity=".55"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient></defs>
  <g class="part-shape" data-part="gas">
    <rect x="30" y="20" width="130" height="44" rx="10" fill="#1c1838" stroke="#a855f7" stroke-width="2"/>${T(95, 47, '가스 · MFC')}
    <path d="M160 42 H320 V112" fill="none" stroke="#a855f7" stroke-width="3" stroke-dasharray="6 4"/>
  </g>
  <rect x="170" y="80" width="300" height="290" rx="20" fill="#0f0c22" stroke="#4c4580" stroke-width="3"/>
  ${T(462, 74, '공정 챔버 (진공)', 'text-anchor="end" fill="#aaa5cc" font-size="12"')}
  <rect class="part-shape" data-part="liner" x="184" y="94" width="272" height="262" rx="14" fill="none" stroke="#7d74b8" stroke-width="2" stroke-dasharray="7 6"/>
  <g class="part-shape" data-part="shower"><rect x="210" y="112" width="220" height="16" rx="3" fill="#7c74b8"/>${holes}</g>
  <ellipse class="part-shape plasma-glow" data-part="plasma" cx="320" cy="190" rx="114" ry="42" fill="url(#cpg)"/>
  ${T(320, 238, '웨이퍼', 'font-size="11" fill="#e0e7ff"')}
  <rect x="240" y="243" width="160" height="7" rx="2" fill="#e0e7ff"/>
  <g class="part-shape" data-part="ring"><rect x="224" y="242" width="16" height="10" rx="2" fill="#f472b6"/><rect x="400" y="242" width="16" height="10" rx="2" fill="#f472b6"/></g>
  <g class="part-shape" data-part="esc"><rect x="228" y="252" width="184" height="44" rx="6" fill="#3b3470"/>${T(320, 279, 'ESC (정전척)')}</g>
  <g class="part-shape" data-part="he">
    <path d="M320 296 V400" stroke="#22d3ee" stroke-width="3" stroke-dasharray="4 4"/>
    <rect x="290" y="400" width="60" height="32" rx="8" fill="#1c1838" stroke="#22d3ee" stroke-width="2"/>${T(320, 421, 'He')}
  </g>
  <g class="part-shape" data-part="rf">
    <rect x="20" y="250" width="110" height="40" rx="10" fill="#1c1838" stroke="#fbbf24" stroke-width="2"/>${T(75, 275, '매칭')}
    <rect x="20" y="322" width="110" height="40" rx="10" fill="#1c1838" stroke="#fbbf24" stroke-width="2"/>${T(75, 347, 'RF 제너레이터', 'font-size="12"')}
    <path d="M75 322 V290" stroke="#fbbf24" stroke-width="3"/>
    <path d="M130 270 H200 V274 H228" fill="none" stroke="#fbbf24" stroke-width="3"/>
  </g>
  <g class="part-shape" data-part="oes">
    <rect x="466" y="172" width="10" height="34" rx="2" fill="#22d3ee" fill-opacity=".75"/>
    <path d="M476 189 H565 V150" fill="none" stroke="#22d3ee" stroke-width="2" stroke-dasharray="3 3"/>
    <rect x="510" y="110" width="110" height="40" rx="10" fill="#1c1838" stroke="#22d3ee" stroke-width="2"/>${T(565, 135, 'OES 분광기', 'font-size="12"')}
  </g>
  <g class="part-shape" data-part="vacuum">
    <path d="M430 370 V404" stroke="#94a3b8" stroke-width="10"/>
    <circle cx="430" cy="386" r="12" fill="#1c1838" stroke="#94a3b8" stroke-width="2"/><line x1="421" y1="386" x2="439" y2="386" stroke="#94a3b8" stroke-width="3"/>
    <rect x="396" y="404" width="68" height="30" rx="8" fill="#1c1838" stroke="#94a3b8" stroke-width="2"/>${T(430, 424, 'TMP', 'font-size="12"')}
    <path d="M464 419 H510" stroke="#94a3b8" stroke-width="4"/>
    <rect x="510" y="404" width="110" height="30" rx="8" fill="#1c1838" stroke="#94a3b8" stroke-width="2"/>${T(565, 424, '드라이펌프', 'font-size="12"')}
  </g>
  ${hots}
</svg>`;
}

let partId = 'plasma';
function renderEquipment(root) {
  const wrap = el('div', { class: 'container' });
  root.append(wrap);
  wrap.append(el('section', { class: 'page-head' },
    el('p', { class: 'kicker' }, 'Equipment Anatomy'),
    el('h1', {}, '식각 장비 ', el('em', {}, '속을 열어 보면')),
    el('p', { class: 'lead' }, '건식 식각 장비의 단면을 단순화한 그림이에요. 번호를 누르면 부품의 역할, 쉬운 비유, 고장 났을 때의 증상이 나와요. 관련 알람을 누르면 현장 도구로 이어져요.')));

  const svgBox = el('div', { html: chamberSVG() });
  const list = el('div', { class: 'part-list', role: 'group', 'aria-label': '부품 목록' });
  const info = el('div', { class: 'card glow', 'aria-live': 'polite' });
  wrap.append(el('div', { class: 'anatomy' }, el('div', {}, el('div', { class: 'chamber-wrap' }, svgBox), list), info));

  function select(id) {
    partId = id;
    svgBox.querySelectorAll('.hot').forEach(h => h.classList.toggle('sel', h.dataset.part === id));
    svgBox.querySelectorAll('.part-shape').forEach(s => s.classList.toggle('hl', s.dataset.part === id));
    list.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.part === id)));
    const p = LEARN.parts.find(x => x.id === id);
    info.innerHTML = '';
    info.append(
      el('div', { class: 'en' }, `Part ${p.no} / ${LEARN.parts.length}`),
      el('div', { class: 'part-head' },
        el('div', {}, el('h2', { style: 'margin:2px 0 10px;font-size:28px' }, p.name), el('p', { class: 'summary' }, p.role)),
        art({ gas: 'mfc', shower: 'showerhead', plasma: 'plasma', rf: 'rf', esc: 'esc', ring: 'focusring', he: 'he', vacuum: 'turbo', oes: 'epd', liner: 'chamber' }[p.id], 'part-art')),
      el('ul', { class: 'info-list' },
        el('li', {}, el('span', { class: 'k' }, '💡 쉬운 비유'), p.analogy),
        el('li', {}, el('span', { class: 'k' }, '🔬 자세히'), p.detail),
        el('li', {}, el('span', { class: 'k' }, '⚠️ 고장 나면 이런 증상'), p.symptoms.join(' · '))),
      el('h3', { style: 'font-size:13px;letter-spacing:.1em;color:var(--dim);margin:0 0 8px' }, '관련 알람 (현장 도구로 이동)'),
      el('div', { class: 'alarm-links' }, p.alarms.map(aid => el('a', { href: '#/tools/diag/' + aid }, `${aid} · ${alarmById(aid)?.name || ''}`))),
      PART_PHOTO[p.id] ? photoFigure(PHOTOS[PART_PHOTO[p.id]], 'part-photo') : null);
  }

  LEARN.parts.forEach(p => list.append(el('button', { 'data-part': p.id, onclick: () => select(p.id) }, `${p.no}. ${p.name}`)));
  svgBox.querySelectorAll('.hot').forEach(h => {
    h.addEventListener('click', () => select(h.dataset.part));
    h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(h.dataset.part); } });
  });
  select(partId);

  wrap.append(el('section', { class: 'section', style: 'padding-top:40px' },
    el('div', { class: 'section-head' }, el('p', { class: 'kicker' }, 'Real photos'), el('h2', {}, '실제 장비는 이렇게 생겼어요'),
      el('p', {}, '위 그림은 구조를 단순화한 거예요. 실제 연구실·팹의 장비 사진으로 감을 잡아 보세요.')),
    el('div', { class: 'photo-grid' }, ['rie', 'backend', 'plasma', 'turbo', 'mfc', 'wafer', 'cleanroom'].map(k => photoFigure(PHOTOS[k])))));
}

// 사진 + 출처(작가 · 라이선스 · 원본 링크)
function photoFigure(ph, cls = '') {
  const link = (href, text) => el('a', { href, target: '_blank', rel: 'noopener noreferrer' }, text);
  return el('figure', { class: 'photo ' + cls },
    el('img', { src: ph.src, alt: ph.title + ' 사진', loading: 'lazy', referrerpolicy: 'no-referrer' }),
    el('figcaption', {}, el('b', {}, ph.title), ph.cap,
      el('span', { class: 'credit' }, '사진: ', link(ph.page, ph.by), ' · ', ph.licUrl ? link(ph.licUrl, ph.lic) : ph.lic, ' · 위키미디어 공용')));
}

/* ================= 라우터 ================= */
const PAGES = {
  '': [renderHome, '칩을 새기다 · Carve the Chip'],
  process: [renderProcess, '공정 한눈에 · 칩을 새기다'],
  etch: [renderEtch, '식각 배우기 · 칩을 새기다'],
  equipment: [renderEquipment, '장비 해부도 · 칩을 새기다'],
  lab: [renderLab, '공정 체험실 · 칩을 새기다'],
  words: [renderWords, '용어 사전 · 퀴즈 · 칩을 새기다'],
  career: [renderCareer, '직무 가이드 · 면접 · 칩을 새기다'],
  vlog: [renderVlogPage, '엔지니어 브이로그 · 칩을 새기다'],
  path: [renderPath, '진로 가이드 · 칩을 새기다'],
  tools: [renderTools, '현장 도구 · 칩을 새기다']
};
let firstRoute = true;
function route() {
  const [page = '', sub, param] = location.hash.replace(/^#\/?/, '').split('/');
  const [render, title] = PAGES[page] || PAGES[''];
  const app = $('#app');
  app.innerHTML = '';
  render(app, sub, param);
  document.title = title;
  document.querySelectorAll('#mainnav a').forEach(a => {
    const on = a.dataset.route === page;
    a.classList.toggle('active', on);
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  });
  if (!firstRoute) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
  firstRoute = false;
}
window.addEventListener('hashchange', route);
route();
