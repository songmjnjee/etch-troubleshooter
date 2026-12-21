// 진로 가이드: 회사·직무 지도 / 직무 테스트 / 준비 로드맵
const PATH_TABS = [['map', '회사·직무 지도'], ['test', '나에게 맞는 직무'], ['road', '준비 로드맵']];
const CO_ICON = { fab: '🏭', equip: '🔧', mat: '🧪', osat: '📦', design: '💻' };

function renderPath(root, sub = 'map') {
  if (!PATH_TABS.some(t => t[0] === sub)) sub = 'map';
  const body = el('div', {});
  root.append(el('div', { class: 'container', style: 'padding-bottom:60px' },
    el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Career Path'),
      el('h1', {}, '반도체, ', el('em', {}, '어디서 무엇을 할까?')),
      el('p', { class: 'lead' }, '반도체 회사의 종류와 직무를 한눈에 보고, 나에게 맞는 직무를 찾아 준비 로드맵까지 세워 보세요.')),
    el('nav', { class: 'tabs', 'aria-label': '진로 가이드 메뉴' },
      PATH_TABS.map(([id, label]) => el('a', { href: '#/path/' + id, class: id === sub ? 'active' : null, 'aria-current': id === sub ? 'page' : null }, label))),
    body,
    el('p', { class: 'note-small' }, '일반적인 경향을 정리한 자료예요. 직무 이름·업무·요건은 회사마다 다르니 채용 공고를 꼭 확인하세요.')));
  ({ map: pathMap, test: pathTest, road: pathRoad })[sub](body);
}

function jobAvatar(k) {
  return VLOGS[k] ? vlogAvatar(k) : el('span', { class: 'vlog-ava job-ava', 'aria-hidden': 'true' }, PATH.jobs[k].name[0]);
}
function jobCard(k, extra) {
  const j = PATH.jobs[k];
  return el('article', { class: 'job-card', id: 'job-' + k },
    el('div', { class: 'job-head' }, jobAvatar(k), el('div', {}, el('h3', {}, j.name), el('small', {}, j.where))),
    extra || null,
    el('p', { class: 'job-one' }, j.one),
    el('dl', {},
      el('dt', {}, '관련 전공'), el('dd', {}, j.majors),
      el('dt', {}, '도움 되는 과목'), el('dd', {}, j.subjects),
      el('dt', {}, '이런 사람에게'), el('dd', {}, j.fit)),
    j.vlog ? el('a', { class: 'btn small', href: '#/vlog/' + j.vlog }, '🎬 하루 브이로그 보기') : null);
}

function pathMap(body) {
  let sel = null;
  const grid = el('div', { class: 'job-grid' });
  const chips = el('div', { class: 'co-grid', role: 'group', 'aria-label': '회사 종류 선택' });
  function draw() {
    chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === sel)));
    const co = PATH.companies.find(c => c.id === sel);
    grid.innerHTML = '';
    Object.keys(PATH.jobs).forEach(k => { if (!co || co.jobs.includes(k)) grid.append(jobCard(k)); });
    hint.textContent = co ? `${co.name}에서 만날 수 있는 대표 직무 ${co.jobs.length}개` : `전체 직무 ${Object.keys(PATH.jobs).length}개 · 위에서 회사 종류를 누르면 걸러져요`;
  }
  PATH.companies.forEach(c => chips.append(el('button', { class: 'co-card', 'data-id': c.id, onclick: () => { sel = sel === c.id ? null : c.id; draw(); } },
    el('span', { class: 'co-ico', 'aria-hidden': 'true' }, CO_ICON[c.icon]),
    el('b', {}, c.name), el('small', {}, c.en), el('span', { class: 'co-d' }, c.d))));
  const hint = el('p', { class: 'note-small', 'aria-live': 'polite' });
  body.append(el('h2', { class: 'section-title' }, '① 반도체 회사는 이렇게 나뉘어요'), chips,
    el('h2', { class: 'section-title', style: 'margin-top:28px' }, '② 직무 살펴보기'), hint, grid,
    el('h2', { class: 'section-title', style: 'margin-top:32px' }, '③ 장비회사 vs 반도체 제조사'),
    el('div', { class: 'table-wrap' }, el('table', { class: 'cmp' },
      el('thead', {}, el('tr', {}, el('th', {}, ''), el('th', {}, '🔧 장비회사'), el('th', {}, '🏭 반도체 제조사'))),
      el('tbody', {}, PATH.compare.map(([a, b, c]) => el('tr', {}, el('th', {}, a), el('td', {}, b), el('td', {}, c)))))));
  draw();
}

function pathTest(body) {
  const T = PATH.test;
  let i = 0, picks = [];
  const box = el('div', { class: 'card test-card' });
  body.append(box);
  const saved = store.get('pathResult', null);
  function q() {
    box.innerHTML = '';
    const t = T[i];
    box.append(el('div', { class: 'en' }, `Q${i + 1} / ${T.length}`),
      el('div', { class: 'pbar' }, el('span', { style: `width:${(i / T.length) * 100}%` })),
      el('h2', {}, t.q),
      el('div', { class: 'test-opts' }, t.a.map(([label, keys], n) => el('button', { class: 'btn', onclick: () => { picks.push(keys); i++; i < T.length ? q() : result(); } }, `${n + 1}. ${label}`))),
      i > 0 ? el('button', { class: 'btn small', style: 'margin-top:14px', onclick: () => { i--; picks.pop(); q(); } }, '← 이전 질문') : null);
    box.querySelector('.test-opts button').focus({ preventScroll: true });
  }
  function result(keys) {
    if (!keys) {
      const score = {};
      picks.flat().forEach(k => score[k] = (score[k] || 0) + 1);
      keys = Object.entries(score).sort((a, b) => b[1] - a[1]).slice(0, 2).map(e => e[0]);
      store.set('pathResult', keys);
    }
    box.innerHTML = '';
    box.append(el('p', { class: 'kicker', style: 'margin:0' }, 'Result'), el('h2', {}, '이런 직무가 잘 어울릴 것 같아요!'),
      el('div', { class: 'job-grid' }, keys.map((k, n) => jobCard(k, el('span', { class: 'rank' }, n === 0 ? '🥇 1순위' : '🥈 2순위')))),
      el('p', { class: 'note-small' }, '재미로 보는 간단한 테스트예요. 여러 직무의 브이로그를 보고 직접 비교해 보세요.'),
      el('div', { class: 'row-actions' },
        el('button', { class: 'btn primary', onclick: () => { i = 0; picks = []; q(); } }, '다시 하기'),
        el('a', { class: 'btn', href: '#/path/road' }, '준비 로드맵 보기 →')));
  }
  if (saved) {
    box.append(el('h2', {}, '지난번 결과가 있어요'),
      el('p', { class: 'summary' }, saved.map(k => PATH.jobs[k]?.name).filter(Boolean).join(' · ')),
      el('div', { class: 'row-actions' },
        el('button', { class: 'btn primary', onclick: () => q() }, '테스트 다시 하기'),
        el('button', { class: 'btn', onclick: () => result(saved) }, '결과 자세히 보기')));
  } else {
    box.append(el('h2', {}, '5개 질문으로 알아보는 나의 반도체 직무'),
      el('p', { class: 'summary' }, '정답은 없어요. 가장 끌리는 것을 골라 주세요.'),
      el('button', { class: 'btn primary', onclick: () => q() }, '시작하기 →'));
  }
}

function pathRoad(body) {
  const checks = store.get('pathChecks', {});
  const total = PATH.road.reduce((n, r) => n + r.items.length, 0);
  const bar = el('span', {}), count = el('b', {});
  const upd = () => { const n = Object.values(checks).filter(Boolean).length; bar.style.width = `${(n / total) * 100}%`; count.textContent = `${n} / ${total}`; };
  body.append(el('div', { class: 'road-top' }, el('span', {}, '내 준비 현황 '), count, el('div', { class: 'pbar' }, bar)),
    el('ol', { class: 'road' }, PATH.road.map((r, ri) => el('li', {},
      el('div', { class: 'road-stage' }, el('span', { class: 'road-ico', 'aria-hidden': 'true' }, r.icon), el('h3', {}, r.stage)),
      el('ul', { class: 'checklist' }, r.items.map((it, ii) => {
        const id = `${ri}-${ii}`;
        return el('li', {}, el('label', {},
          el('input', { type: 'checkbox', checked: checks[id] ? '' : null, onchange: e => { checks[id] = e.target.checked; store.set('pathChecks', checks); upd(); } }),
          el('span', {}, it)));
      }))))),
    el('div', { class: 'row-actions' },
      el('a', { class: 'btn primary', href: '#/career/interview' }, '면접 대비 하러 가기 →'),
      el('a', { class: 'btn', href: '#/words' }, '용어 퀴즈로 기초 다지기')));
  upd();
}
