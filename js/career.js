// 직무 가이드 · 면접 대비
const C = window.CAREER;
const CAREER_TABS = [['day', 'CS엔지니어의 하루'], ['month', '첫 달 체크리스트'], ['safety', '안전 수칙'], ['interview', '면접 대비']];

function renderCareer(root, sub = 'day') {
  if (!CAREER_TABS.some(t => t[0] === sub)) sub = 'day';
  const body = el('div', {});
  root.append(el('div', { class: 'container' },
    el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Career Guide · 신입·취준생용'),
      el('h1', {}, '직무 ', el('em', {}, '가이드 · 면접')),
      el('p', { class: 'lead' }, '장비회사 CS엔지니어가 실제로 어떤 하루를 보내는지, 첫 달에 무엇을 익혀야 하는지, 면접에서 무엇을 묻는지 정리했어요. 회사·고객사마다 다를 수 있는 일반적인 예시예요.')),
    el('nav', { class: 'tabs', 'aria-label': '직무 가이드 메뉴' },
      CAREER_TABS.map(([id, label]) => el('a', { href: '#/career/' + id, class: id === sub ? 'active' : null, 'aria-current': id === sub ? 'page' : null }, label))),
    body));
  ({ day: renderDay, month: renderMonth, safety: renderSafety, interview: renderInterview })[sub](body);
}

/* ---------- 하루 ---------- */
const DAY_ART = { '준비': 'cleanroom', '공유': 'sop', '소통': 'meet', '정비': 'pm', '휴식': 'food', '트러블슈팅': 'alarm', '기록': 'sop' };
function renderDay(body) {
  renderVlog(body, 'cs');
  body.append(el('p', { class: 'note-small', style: 'margin:-12px 0 24px' }, '다른 엔지니어의 하루도 궁금하다면 ', el('a', { href: '#/vlog' }, '엔지니어 브이로그 →')));
  body.append(el('h2', { class: 'section-title' }, '시간별로 자세히 보기'));
  body.append(el('ol', { class: 'timeline' }, C.day.map((s, i) => el('li', {},
    el('div', { class: 'tl-time' }, s.time),
    el('div', { class: 'card tl-card' },
      art(i === 5 ? 'season' : DAY_ART[s.tag], 'tl-art'),
      el('span', { class: 'tag' }, s.tag),
      el('h3', {}, s.title), el('p', {}, s.d),
      s.link ? el('a', { class: 'btn small', href: s.link }, '직접 연습해 보기 →') : null)))));
}

/* ---------- 첫 달 ---------- */
function renderMonth(body) {
  const done = new Set(store.get('monthChecks', []));
  const total = C.month.reduce((n, w) => n + w.items.length, 0);
  const bar = el('div', { class: 'word-progress', style: 'margin-bottom:18px' });
  const drawBar = () => {
    bar.innerHTML = '';
    bar.append(el('span', {}, `완료 ${done.size} / ${total}`), el('div', { class: 'gauge', style: 'flex:1' }, el('div', { class: 'fill', style: `width:${done.size / total * 100}%` })));
  };
  drawBar();
  body.append(bar, el('div', { class: 'month-grid' }, C.month.map((w, wi) => el('section', { class: 'card' },
    art(['interlock', 'chamber', 'pm', 'cs'][wi], 'month-art'),
    el('div', { class: 'en' }, w.week), el('h3', { style: 'margin:4px 0 12px' }, w.title),
    el('ul', { class: 'checklist' }, w.items.map((it, ii) => {
      const key = `${wi}-${ii}`;
      const cb = el('input', { type: 'checkbox', checked: done.has(key) ? '' : null });
      cb.onchange = () => { cb.checked ? done.add(key) : done.delete(key); store.set('monthChecks', [...done]); drawBar(); };
      return el('li', {}, el('label', {}, cb, el('span', {}, it)));
    }))))));
  body.append(el('p', { class: 'note' }, '체크 상태는 이 브라우저에 저장돼요. 신입이라면 실제 첫 달에, 취준생이라면 "입사하면 이렇게 하겠다"는 면접 답변 재료로 써 보세요.'));
}

/* ---------- 안전 ---------- */
function renderSafety(body) {
  const RULE_ART = ['sop', 'loto', 'meet', 'goggles', 'interlock', 'alarm'];
  body.append(el('div', { class: 'rule-grid' }, C.safety.rules.map(([t, d], i) => el('div', { class: 'card rule' },
    art(RULE_ART[i], 'rule-art'),
    el('span', { class: 'num' }, String(i + 1).padStart(2, '0')), el('h3', {}, t), el('p', {}, d)))));

  // LOTO 순서 맞히기
  const game = el('section', { class: 'card glow', style: 'margin-top:22px' });
  body.append(game);
  let picked, order;
  const reset = () => { picked = []; order = shuffle(C.safety.loto.map((_, i) => i)); draw(); };
  function draw() {
    game.innerHTML = '';
    const doneAll = picked.length === C.safety.loto.length;
    game.append(el('div', { class: 'en' }, 'Mini game'), el('h2', { style: 'margin:4px 0 6px' }, 'LOTO 순서 맞히기'),
      el('p', { class: 'mission' }, doneAll ? '완벽해요! 정비 전에는 꼭 이 순서를 지켜요.' : '정비를 시작하기 전 안전 절차예요. 먼저 해야 할 것부터 순서대로 누르세요.'),
      el('ol', { class: 'loto-picked' }, picked.map(i => el('li', {}, C.safety.loto[i]))),
      el('div', { class: 'loto-opts' }, order.filter(i => !picked.includes(i)).map(i => el('button', {
        class: 'quiz-opt', onclick: e => {
          if (i === picked.length) { picked.push(i); draw(); if (picked.length === C.safety.loto.length) toast('LOTO 완료! 안전하게 정비할 수 있어요.'); }
          else { e.currentTarget.classList.add('wrong'); toast('순서가 달라요. 지금 가장 먼저 해야 할 일은?'); }
        }
      }, C.safety.loto[i]))),
      el('div', { class: 'row-actions' }, el('button', { class: 'btn', onclick: reset }, '처음부터')));
  }
  reset();
}

/* ---------- 면접 대비 ---------- */
const iv = { cat: 'all', fromWrong: false, idx: 0, list: null, reveal: false };

// 퀴즈 오답을 "설명해 보세요" 질문으로 바꾸기
function wrongQuestions() {
  return store.get('quizWrong', []).map(id => {
    if (id.startsWith('q')) {
      const q = GLOSSARY.quiz[+id.slice(1)];
      return q && { cat: 'wrong', q: q.q.replace(/\?$/, '') + '? 이유와 함께 답해 보세요.', why: '퀴즈에서 틀렸던 문제예요.', frame: ['정답: ' + q.a[q.c], '근거: ' + q.x], keys: [q.a[q.c].split(' ')[0]] };
    }
    const term = GLOSSARY.terms.find(t => t.t === id.slice(2));
    return term && { cat: 'wrong', q: `“${term.t}”에 대해 설명해 보세요.`, why: '퀴즈에서 틀렸던 용어예요. 정의 → 왜 중요한지 → 예시 순서로 말해 보세요.',
      frame: ['정의: ' + term.d, '중요성: 공정·장비에서 어떤 문제와 연결되는지', '예시: 이 앱의 체험실·장비 해부도에서 본 장면으로 한 문장'], keys: [term.t.split(' ')[0], term.en.split(/[ ,]/)[0]] };
  }).filter(Boolean).filter((q, i, a) => a.findIndex(o => o.q === q.q) === i);
}

function ivList() {
  if (iv.fromWrong) return wrongQuestions();
  return C.interview.qs.filter(q => iv.cat === 'all' || q.cat === iv.cat);
}

function renderInterview(body) {
  if (!iv.list) iv.list = shuffle(ivList());
  const practiced = new Set(store.get('ivDone', []));
  const wrongN = wrongQuestions().length;
  const chips = el('div', { class: 'chips' });
  [{ id: 'all', name: '전체' }, ...C.interview.cats].forEach(c => chips.append(el('button', {
    class: 'chip' + (!iv.fromWrong && iv.cat === c.id ? ' active' : ''), 'aria-pressed': String(!iv.fromWrong && iv.cat === c.id),
    onclick: () => { Object.assign(iv, { cat: c.id, fromWrong: false, idx: 0, reveal: false, list: null }); redraw(); }
  }, c.name)));
  chips.append(el('button', {
    class: 'chip' + (iv.fromWrong ? ' active' : ''), 'aria-pressed': String(iv.fromWrong), disabled: wrongN ? null : '',
    title: wrongN ? '' : '퀴즈에서 틀린 문제가 생기면 열려요',
    onclick: () => { Object.assign(iv, { fromWrong: true, idx: 0, reveal: false, list: null }); redraw(); }
  }, `퀴즈 오답으로 연습 (${wrongN})`));
  body.append(chips, el('div', { class: 'word-progress', style: 'margin-bottom:16px' },
    el('span', {}, `연습한 기본 질문 ${C.interview.qs.filter(q => practiced.has(q.q)).length} / ${C.interview.qs.length}`)));

  const list = iv.list;
  if (!list.length) return body.append(el('div', { class: 'empty' }, '질문이 없어요.'));
  const q = list[iv.idx % list.length];
  const key = 'ivAns:' + q.q;
  const card = el('section', { class: 'card glow quiz' });
  body.append(card);

  const area = el('textarea', { rows: 6, placeholder: '여기에 답변을 적거나, 소리 내어 말한 뒤 핵심만 적어 보세요. (자동 저장)', 'aria-label': '내 답변' });
  area.value = store.get(key, '');
  const timerBox = el('span', { class: 'quiz-score' }, '1:00');
  const timerBtn = el('button', { class: 'btn small' }, '⏱ 60초 말하기');
  let left = 60, tid = null;
  timerBtn.onclick = () => {
    if (tid) { clearInterval(tid); tid = null; timerBtn.textContent = '⏱ 60초 말하기'; return; }
    left = 60; timerBtn.textContent = '■ 멈추기';
    tid = setInterval(() => {
      if (!timerBox.isConnected) return clearInterval(tid);
      left--; timerBox.textContent = `0:${String(Math.max(0, left)).padStart(2, '0')}`;
      if (left <= 0) { clearInterval(tid); tid = null; timerBtn.textContent = '⏱ 60초 말하기'; toast('60초 끝! 결론부터 말했는지 확인해 보세요.'); }
    }, 1000);
  };

  const feedback = el('div', {});
  const drawFeedback = () => {
    feedback.innerHTML = '';
    if (!iv.reveal) return;
    const text = area.value.toLowerCase();
    const hit = q.keys.filter(k => text.includes(k.toLowerCase()));
    feedback.append(el('div', { class: 'frame' },
      el('h3', {}, '답변 틀'), el('ol', {}, q.frame.map(f => el('li', {}, f))),
      el('h3', {}, '꼭 들어가면 좋은 키워드 ', el('span', { class: 'note', style: 'margin:0' }, `${hit.length} / ${q.keys.length} 포함`)),
      el('div', { class: 'chips' }, q.keys.map(k => el('span', { class: 'chip' + (hit.includes(k) ? ' active' : '') }, (hit.includes(k) ? '✓ ' : '') + k))),
      q.link ? el('a', { class: 'btn small', href: q.link }, '관련 내용 복습하기 →') : null));
  };
  area.oninput = () => { store.set(key, area.value); drawFeedback(); };

  card.append(
    el('div', { class: 'quiz-head' },
      el('span', { class: 'en' }, `Q ${iv.idx % list.length + 1} / ${list.length} · ${iv.fromWrong ? '퀴즈 오답' : (C.interview.cats.find(c => c.id === q.cat) || {}).name}`),
      timerBox),
    el('div', { class: 'quiz-qrow' }, el('h2', { class: 'quiz-q' }, q.q),
      art({ job: 'cs', tech: 'plasma', case: 'alarm', self: 'meet', wrong: 'sop' }[q.cat], 'quiz-art')),
    el('p', { class: 'note' }, '🎯 면접관이 보는 것: ', q.why),
    area,
    el('div', { class: 'row-actions' },
      timerBtn,
      el('button', { class: 'btn' + (iv.reveal ? '' : ' primary'), onclick: () => {
        iv.reveal = !iv.reveal;
        if (iv.reveal && !iv.fromWrong) { practiced.add(q.q); store.set('ivDone', [...practiced]); }
        redraw();
      } }, iv.reveal ? '답변 틀 숨기기' : '답변 틀 보기'),
      el('button', { class: 'btn', onclick: () => { iv.idx++; iv.reveal = false; redraw(); } }, '다음 질문 →')),
    feedback);
  drawFeedback();

  function redraw() { if (tid) clearInterval(tid); body.innerHTML = ''; renderInterview(body); }
}
