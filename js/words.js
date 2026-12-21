// 용어 사전 · 퀴즈
const G = window.GLOSSARY;
const WORD_TABS = [['dict', '용어 사전'], ['quiz', '퀴즈']];
const catName = id => (G.cats.find(c => c.id === id) || {}).name || '전체';
const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function renderWords(root, sub = 'dict') {
  if (!WORD_TABS.some(t => t[0] === sub)) sub = 'dict';
  const body = el('div', {});
  root.append(el('div', { class: 'container' },
    el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Glossary & Quiz'),
      el('h1', {}, '용어 ', el('em', {}, '사전 · 퀴즈')),
      el('p', { class: 'lead' }, `면접과 현장에서 자주 나오는 반도체 용어 ${G.terms.length}개. 카드로 익히고, 퀴즈로 확인하고, 틀린 문제는 오답 노트로 다시 풀어요.`)),
    el('nav', { class: 'tabs', 'aria-label': '용어 메뉴' },
      WORD_TABS.map(([id, label]) => el('a', { href: '#/words/' + id, class: id === sub ? 'active' : null, 'aria-current': id === sub ? 'page' : null }, label))),
    body));
  sub === 'quiz' ? renderQuiz(body) : renderDict(body);
}

/* ---------- 용어 사전 ---------- */
const dict = { query: '', cat: 'all', onlyNew: false };

function renderDict(body) {
  const known = new Set(store.get('glossKnown', []));
  const search = el('input', { type: 'search', placeholder: '용어·영문·설명 검색 (예: 선택비, RF, 수율)', 'aria-label': '용어 검색', value: dict.query });
  const chips = el('div', { class: 'chips' });
  const bar = el('div', { class: 'word-progress' });
  const grid = el('div', { class: 'word-grid' });
  body.append(el('div', { class: 'word-tools' }, search, chips, bar), grid);

  const save = () => store.set('glossKnown', [...known]);
  function drawChips() {
    chips.innerHTML = '';
    [{ id: 'all', name: '전체' }, ...G.cats].forEach(c => chips.append(el('button', {
      class: 'chip' + (dict.cat === c.id ? ' active' : ''), 'aria-pressed': String(dict.cat === c.id),
      onclick: () => { dict.cat = c.id; draw(); }
    }, c.name)));
    chips.append(el('button', {
      class: 'chip' + (dict.onlyNew ? ' active' : ''), 'aria-pressed': String(dict.onlyNew),
      onclick: () => { dict.onlyNew = !dict.onlyNew; draw(); }
    }, '안 외운 것만'));
  }
  function drawBar() {
    const n = G.terms.filter(t => known.has(t.t)).length, p = n / G.terms.length;
    bar.innerHTML = '';
    bar.append(el('span', {}, `외운 용어 ${n} / ${G.terms.length}`),
      el('div', { class: 'gauge', style: 'flex:1' }, el('div', { class: 'fill', style: `width:${p * 100}%` })));
  }
  function draw() {
    drawChips(); drawBar();
    grid.innerHTML = '';
    const q = dict.query.trim().toLowerCase();
    const list = G.terms.filter(t => (dict.cat === 'all' || t.cat === dict.cat) && (!dict.onlyNew || !known.has(t.t)) &&
      (!q || [t.t, t.en, t.d].join(' ').toLowerCase().includes(q)));
    if (!list.length) return grid.append(el('div', { class: 'empty' }, dict.onlyNew ? '이 분류는 다 외웠어요! 🎉' : '검색 결과가 없습니다.'));
    list.forEach(t => {
      const on = known.has(t.t);
      grid.append(el('article', { class: 'word-card' + (on ? ' known' : '') },
        el('div', { class: 'word-top' }, el('span', { class: 'tag' }, catName(t.cat)),
          el('button', {
            class: 'know', 'aria-pressed': String(on), 'aria-label': `${t.t} 외웠어요 표시`,
            onclick: () => { on ? known.delete(t.t) : known.add(t.t); save(); draw(); }
          }, on ? '✓ 외웠어요' : '외웠어요')),
        el('div', { class: 'word-body' }, art(TERM_ART[t.t], 'word-art'),
          el('div', {}, el('h3', {}, t.t), el('div', { class: 'en' }, t.en))),
        el('p', {}, t.d)));
    });
  }
  search.oninput = () => { dict.query = search.value; draw(); };
  draw();
}

/* ---------- 퀴즈 ---------- */
const QUIZ_LEN = 10;
let quiz = null; // 진행 중인 퀴즈 (탭을 오가도 유지)

// 문제 은행: 직접 만든 문제 + 용어 사전에서 자동 생성
function questionBank(cat) {
  const terms = G.terms.filter(t => cat === 'all' || t.cat === cat);
  const CAT_ART = { basic: 'wafer', process: 'expose', etch: 'dry', equip: 'chamber', quality: 'sop' };
  const bank = G.quiz.map((q, i) => ({ id: 'q' + i, cat: q.cat, q: q.q, a: q.a, c: q.c, x: q.x, art: CAT_ART[q.cat] })).filter(q => cat === 'all' || q.cat === cat);
  const pool = t => { // 오답 보기는 가능하면 같은 분류에서
    const same = G.terms.filter(o => o !== t && o.cat === t.cat), other = G.terms.filter(o => o !== t && o.cat !== t.cat);
    return shuffle(same).concat(shuffle(other)).slice(0, 3);
  };
  terms.forEach(t => {
    const wrong = pool(t);
    bank.push({ id: 'd:' + t.t, cat: t.cat, q: `다음 설명에 해당하는 용어는?\n“${t.d}”`, a: [t.t, ...wrong.map(o => o.t)], c: 0, x: `${t.t} (${t.en})` });
    bank.push({ id: 't:' + t.t, cat: t.cat, q: `“${t.t}”의 뜻으로 알맞은 것은?`, a: [t.d, ...wrong.map(o => o.d)], c: 0, x: `${t.t} (${t.en})`, art: TERM_ART[t.t] });
  });
  return bank;
}

function startQuiz(cat, onlyWrong) {
  let bank = questionBank(cat);
  if (onlyWrong) { const w = new Set(store.get('quizWrong', [])); bank = bank.filter(q => w.has(q.id)); }
  // 같은 용어가 두 번 나오지 않게
  const seen = new Set(), picked = [];
  for (const q of shuffle(bank)) {
    const key = q.id.replace(/^[dt]:/, 'term:');
    if (seen.has(key)) continue;
    seen.add(key); picked.push(q);
    if (picked.length === QUIZ_LEN) break;
  }
  quiz = {
    cat, onlyWrong, i: 0, score: 0, combo: 0, maxCombo: 0, answered: null, wrongList: [],
    qs: picked.map(q => { const order = shuffle(q.a.map((_, k) => k)); return { ...q, a: order.map(k => q.a[k]), c: order.indexOf(q.c) }; })
  };
}

function renderQuiz(body) {
  if (!quiz) return quizStart(body);
  if (quiz.i >= quiz.qs.length) return quizEnd(body);
  const q = quiz.qs[quiz.i], ans = quiz.answered;
  const wrap = el('div', { class: 'card glow quiz' });
  body.append(wrap);
  wrap.append(
    el('div', { class: 'quiz-head' },
      el('span', { class: 'en' }, `Q ${quiz.i + 1} / ${quiz.qs.length} · ${catName(q.cat)}`),
      el('span', { class: 'quiz-score' }, quiz.combo >= 2 ? `🔥 ${quiz.combo}연속 · ` : '', `${quiz.score}점`)),
    el('div', { class: 'gauge' }, el('div', { class: 'fill', style: `width:${quiz.i / quiz.qs.length * 100}%` })),
    el('div', { class: 'quiz-qrow' }, el('h2', { class: 'quiz-q' }, q.q), q.art ? art(q.art, 'quiz-art') : null));
  const opts = el('div', { class: 'quiz-opts', role: 'group', 'aria-label': '보기' });
  q.a.forEach((txt, k) => {
    let cls = 'quiz-opt';
    if (ans != null) { if (k === q.c) cls += ' right'; else if (k === ans) cls += ' wrong'; }
    opts.append(el('button', { class: cls, disabled: ans != null ? '' : null, onclick: () => answer(k) },
      el('span', { class: 'key' }, String(k + 1)), el('span', {}, txt)));
  });
  wrap.append(opts);
  if (ans != null) {
    const ok = ans === q.c;
    wrap.append(el('div', { class: 'quiz-feedback ' + (ok ? 'ok' : 'no'), role: 'status' },
      el('b', {}, ok ? '정답! ' : '아쉬워요. '), q.x),
      el('div', { class: 'row-actions' }, el('button', { class: 'btn primary', id: 'quiz-next', onclick: next },
        quiz.i + 1 < quiz.qs.length ? '다음 문제 →' : '결과 보기')));
    setTimeout(() => document.getElementById('quiz-next')?.focus(), 0);
  }
  wrap.append(el('p', { class: 'note' }, '키보드 1~4로 답하고 Enter로 넘어갈 수 있어요.'));

  function answer(k) {
    if (quiz.answered != null) return;
    quiz.answered = k;
    const wrong = new Set(store.get('quizWrong', []));
    if (k === q.c) { quiz.score += 10; quiz.combo++; quiz.maxCombo = Math.max(quiz.maxCombo, quiz.combo); wrong.delete(q.id); }
    else { quiz.combo = 0; quiz.wrongList.push(q); wrong.add(q.id); }
    store.set('quizWrong', [...wrong]);
    rerender();
  }
  function next() { quiz.i++; quiz.answered = null; rerender(); }
  quiz.keys = e => {
    if (/input|textarea/i.test(e.target.tagName)) return;
    const n = +e.key;
    if (quiz.answered == null && n >= 1 && n <= q.a.length) answer(n - 1);
  };
}

function rerender() { const body = document.querySelector('#app .tabs')?.nextElementSibling; if (body) { body.innerHTML = ''; renderQuiz(body); } }
document.addEventListener('keydown', e => { if (location.hash.startsWith('#/words/quiz') && quiz?.keys && quiz.i < quiz.qs.length) quiz.keys(e); });

function quizStart(body) {
  const best = store.get('quizBest', {}), wrongN = store.get('quizWrong', []).length;
  let cat = 'all';
  const chips = el('div', { class: 'chips' });
  const drawChips = () => {
    chips.innerHTML = '';
    [{ id: 'all', name: '전체' }, ...G.cats].forEach(c => chips.append(el('button', {
      class: 'chip' + (cat === c.id ? ' active' : ''), 'aria-pressed': String(cat === c.id), onclick: () => { cat = c.id; drawChips(); }
    }, c.name, best[c.id] != null ? ` · 최고 ${best[c.id]}` : '')));
  };
  drawChips();
  body.append(el('div', { class: 'card glow quiz' },
    el('h2', { style: 'margin-top:0' }, `${QUIZ_LEN}문제 퀴즈`),
    el('p', { class: 'mission' }, '용어 뜻 맞히기, 뜻 보고 용어 고르기, 장비 알람 상황 문제가 섞여 나와요. 연속으로 맞히면 콤보가 올라가요!'),
    el('div', { class: 'ctl-label' }, '분야 고르기'), chips,
    el('div', { class: 'row-actions' },
      el('button', { class: 'btn primary', onclick: () => { startQuiz(cat, false); rerender(); } }, '퀴즈 시작'),
      el('button', { class: 'btn', disabled: wrongN ? null : '', onclick: () => { startQuiz('all', true); rerender(); } }, `오답 노트 다시 풀기 (${wrongN})`))));
}

function quizEnd(body) {
  const { score, qs, maxCombo, wrongList, cat, onlyWrong } = quiz;
  const total = qs.length * 10, ratio = score / total;
  const best = store.get('quizBest', {});
  const isBest = !onlyWrong && (best[cat] == null || score > best[cat]);
  if (isBest) { best[cat] = score; store.set('quizBest', best); }
  const msg = ratio === 1 ? '만점! 면접 준비 끝 🏆' : ratio >= .8 ? '훌륭해요! 거의 다 왔어요' : ratio >= .5 ? '좋아요! 오답 노트로 한 번 더' : '용어 사전을 한 번 훑고 다시 도전해 봐요';
  body.append(el('div', { class: 'card glow quiz' },
    el('div', { class: 'en' }, 'Result'),
    el('div', { style: 'display:flex;align-items:center;gap:18px;margin:8px 0 14px' },
      el('div', { class: 'result-grade' }, String(score)),
      el('div', {}, el('b', {}, msg), el('div', { class: 'note', style: 'margin:0' }, `${total}점 만점 · 최고 콤보 ${maxCombo}`),
        isBest ? el('div', { class: 'note', style: 'margin:0;color:var(--low)' }, '🏆 이 분야 최고 기록!') : null)),
    wrongList.length ? el('div', {}, el('h3', {}, '틀린 문제'),
      el('ul', { class: 'wrong-list' }, wrongList.map(q => q.x.startsWith(q.a[q.c]) ? el('li', {}, el('b', {}, q.x)) : el('li', {}, el('b', {}, q.a[q.c]), ' — ', q.x)))) : null,
    el('div', { class: 'row-actions' },
      el('button', { class: 'btn primary', onclick: () => { startQuiz(cat, false); rerender(); } }, '다시 풀기'),
      el('button', { class: 'btn', onclick: () => { quiz = null; rerender(); } }, '분야 바꾸기'),
      el('a', { class: 'btn', href: '#/words/dict' }, '용어 사전 보기'))));
}
