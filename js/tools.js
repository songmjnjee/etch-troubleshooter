// 현장 도구: 알람 진단 · 조치 기록 · PM 대시보드
const TOOL_TABS = [['diag', '알람 진단'], ['log', '조치 기록'], ['pm', 'PM 대시보드']];

function renderTools(root, sub = 'diag', param) {
  if (!TOOL_TABS.some(t => t[0] === sub)) sub = 'diag';
  const body = el('div', { class: 'tool-body' });
  root.append(el('div', { class: 'container' },
    el('section', { class: 'page-head' },
      el('p', { class: 'kicker' }, 'Field Tools · 신입 CS엔지니어용'),
      el('h1', {}, '현장 ', el('em', {}, '도구')),
      el('p', { class: 'lead' }, '장비 알람이 떴을 때 원인을 좁히고, 조치를 기록하고, 예방정비(PM)를 관리하는 과정을 직접 연습해 보세요. 모든 알람은 가상 시나리오입니다.')),
    el('nav', { class: 'tabs', 'aria-label': '현장 도구 메뉴' },
      TOOL_TABS.map(([id, label]) => el('a', { href: '#/tools/' + id, class: id === sub ? 'active' : null, 'aria-current': id === sub ? 'page' : null }, label))),
    body));
  if (sub === 'diag') renderDiag(body, param);
  else if (sub === 'log') renderLog(body, param);
  else renderPM(body);
}

/* ---------- 알람 진단 ---------- */
const diag = { query: '', system: '전체', selected: ALARMS[0].id };
const checkKey = id => 'checks:' + id;

function renderDiag(body, param) {
  if (param && alarmById(param)) { diag.selected = param; diag.query = ''; diag.system = '전체'; }
  const search = el('input', { type: 'search', placeholder: '알람명·증상·부품 검색 (예: RF, 리크, 포커스링)', 'aria-label': '알람 검색', value: diag.query });
  const chips = el('div', { class: 'chips' });
  const list = el('div', { class: 'list' });
  const detail = el('div', { class: 'card glow' });
  body.append(el('div', { class: 'diag' }, el('aside', { class: 'diag-side' }, search, chips, list), detail));

  const systems = ['전체', ...new Set(ALARMS.map(a => a.system))];
  const matches = a => {
    if (diag.system !== '전체' && a.system !== diag.system) return false;
    const q = diag.query.trim().toLowerCase();
    return !q || [a.id, a.name, a.system, a.symptom, ...a.parts, ...a.causes.map(c => c.cause)].join(' ').toLowerCase().includes(q);
  };

  function drawChips() {
    chips.innerHTML = '';
    systems.forEach(s => chips.append(el('button', {
      class: 'chip' + (s === diag.system ? ' active' : ''), 'aria-pressed': String(s === diag.system),
      onclick: () => { diag.system = s; drawAll(); }
    }, s)));
  }
  function drawList() {
    list.innerHTML = '';
    const found = ALARMS.filter(matches);
    if (!found.length) return list.append(el('div', { class: 'empty' }, '검색 결과가 없습니다.'));
    found.forEach(a => list.append(el('button', {
      class: 'item' + (a.id === diag.selected ? ' active' : ''),
      onclick: () => { diag.selected = a.id; drawList(); drawDetail(); }
    },
      el('div', { class: 'id' }, a.id + ' · ', el('span', { class: 'badge ' + a.severity }, a.severity)),
      el('div', { class: 'name' }, a.name),
      el('div', { class: 'sys' }, a.system))));
  }
  function drawDetail() {
    detail.innerHTML = '';
    const a = alarmById(diag.selected);
    const done = store.get(checkKey(a.id), []);
    const pct = Math.round(done.length / a.checks.length * 100);
    detail.append(
      el('h2', { style: 'margin:0;font-size:26px' }, a.name),
      el('div', { class: 'meta' }, el('span', { class: 'badge ' + a.severity }, a.severity), el('span', {}, a.id), el('span', {}, a.system)),
      el('div', { class: 'symptom' }, '증상: ' + a.symptom));

    const causes = el('div');
    [...a.causes].sort((x, y) => y.likelihood - x.likelihood).forEach(c => causes.append(el('div', { class: 'cause' },
      el('div', { class: 'row' }, el('span', {}, c.cause), el('span', { 'aria-label': `예시 비율 ${c.likelihood}%` }, '예시 ' + c.likelihood + '%')),
      el('div', { class: 'bar' }, el('span', { style: `width:${c.likelihood}%` })))));
    detail.append(el('div', { class: 'blk' }, el('h3', {}, '예상 원인 · 예시 비율'),
      el('p', { class: 'note' }, '비율은 점검 우선순위를 보여 주기 위한 학습용 예시이며, 실제 고장 통계가 아닙니다.'),
      causes));

    const checks = el('div');
    a.checks.forEach((text, i) => {
      const cb = el('input', { type: 'checkbox' });
      cb.checked = done.includes(i);
      cb.onchange = () => {
        const cur = new Set(store.get(checkKey(a.id), []));
        cb.checked ? cur.add(i) : cur.delete(i);
        store.set(checkKey(a.id), [...cur]);
        drawDetail();
      };
      checks.append(el('label', { class: 'check' + (done.includes(i) ? ' done' : '') }, cb, el('span', { class: 'n' }, String(i + 1)), el('span', {}, text)));
    });
    detail.append(el('div', { class: 'blk' }, el('h3', {}, '점검 순서'),
      el('div', { class: 'progress' }, el('span', {}, `${done.length}/${a.checks.length} 완료`),
        el('div', { class: 'bar' }, el('span', { style: `width:${pct}%` })),
        el('button', { class: 'btn small', onclick: () => { store.set(checkKey(a.id), []); drawDetail(); } }, '초기화')),
      checks));
    detail.append(el('div', { class: 'blk' }, el('h3', {}, '관련 부품'), el('div', { class: 'parts' }, a.parts.map(p => el('span', { class: 'part' }, p)))));
    detail.append(el('div', { class: 'row-actions' },
      el('a', { class: 'btn primary', href: '#/tools/log/' + a.id }, '이 알람 조치 기록하기'),
      el('a', { class: 'btn', href: '#/equipment' }, '장비 해부도에서 위치 보기')));
  }
  function drawAll() { drawChips(); drawList(); drawDetail(); }

  search.oninput = () => {
    diag.query = search.value;
    const found = ALARMS.filter(matches);
    if (found.length && !found.some(a => a.id === diag.selected)) diag.selected = found[0].id;
    drawList(); drawDetail();
  };
  drawAll();
}

/* ---------- 조치 기록 ---------- */
let logFilter = '전체';
const getRecords = () => store.get('records', []);
const eqIds = PM.equipment.map(e => e.id);

function renderLog(body, preAlarm) {
  body.innerHTML = '';
  const page = el('div', { class: 'two' });
  body.append(page);

  const fDate = el('input', { type: 'date', value: today() });
  const fEq = el('select', {}, eqIds.map(id => el('option', { value: id }, id)));
  const fAlarm = el('select', {}, ALARMS.map(a => el('option', { value: a.id }, `${a.id} · ${a.name}`)));
  const fCause = el('select');
  const fAction = el('textarea', { rows: '4', placeholder: '예: 매칭 네트워크 튜닝 재설정 후 케이블 재체결, 더미 로드로 출력 확인' });
  const fMin = el('input', { type: 'number', min: '1', value: '60' });
  if (preAlarm && alarmById(preAlarm)) fAlarm.value = preAlarm;

  const fillCauses = () => {
    fCause.innerHTML = '';
    alarmById(fAlarm.value).causes.forEach(c => fCause.append(el('option', { value: c.cause }, c.cause)));
    fCause.append(el('option', { value: '기타' }, '기타 (조치 내용에 기재)'));
  };
  fAlarm.onchange = fillCauses; fillCauses();

  let fid = 0;
  const field = (label, node) => { node.id = 'f' + (++fid); return el('div', { class: 'field' }, el('label', { for: node.id }, label), node); };
  const submit = el('button', { class: 'btn primary', onclick: () => {
    const minutes = Number(fMin.value);
    if (!fAction.value.trim()) { fAction.focus(); return toast('조치 내용을 입력하세요.'); }
    if (!(minutes > 0)) { fMin.focus(); return toast('다운타임(분)을 입력하세요.'); }
    const rec = { id: Date.now(), date: fDate.value || today(), eq: fEq.value, alarmId: fAlarm.value, cause: fCause.value, action: fAction.value.trim(), minutes };
    store.set('records', [rec, ...getRecords()]);
    renderLog(body);
    toast(`${rec.eq} 조치 기록을 저장했습니다.`);
  } }, '기록 저장');

  page.append(el('div', { class: 'card' }, el('h3', { style: 'margin-top:0' }, '새 조치 기록'),
    field('날짜', fDate), field('장비', fEq), field('알람', fAlarm), field('확인된 원인', fCause),
    field('조치 내용', fAction), field('다운타임(분)', fMin), submit));

  const all = getRecords();
  const sel = el('select', { 'aria-label': '장비 필터', onchange: e => { logFilter = e.target.value; renderLog(body); } },
    ['전체', ...eqIds].map(id => el('option', { value: id }, id)));
  sel.value = logFilter;
  const list = el('div');
  const shown = all.filter(r => logFilter === '전체' || r.eq === logFilter).sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  if (!shown.length) list.append(el('div', { class: 'empty' }, '기록이 없습니다. 왼쪽에서 작성하거나 샘플 기록을 넣어 보세요.'));
  shown.forEach(r => {
    const a = alarmById(r.alarmId);
    list.append(el('div', { class: 'rec' },
      el('div', { class: 'top' }, el('strong', {}, `${r.eq} · ${a ? a.name : r.alarmId}`),
        el('button', { class: 'btn small danger', onclick: () => { store.set('records', getRecords().filter(x => x.id !== r.id)); renderLog(body); } }, '삭제')),
      el('div', { class: 'tag' }, `${r.date} · 원인: ${r.cause} · 다운타임 ${r.minutes}분`),
      el('div', { class: 'act' }, r.action)));
  });
  page.append(el('div', {},
    el('div', { class: 'toolbar' }, el('h3', { style: 'margin:0' }, `조치 이력 (${shown.length})`), sel,
      el('button', { class: 'btn small', onclick: () => { addSamples(); renderLog(body); toast('샘플 기록 6건을 넣었습니다.'); } }, '샘플 기록 넣기'),
      el('button', { class: 'btn small danger', onclick: () => { if (all.length && confirm('모든 조치 기록을 삭제할까요?')) { store.set('records', []); renderLog(body); } } }, '전체 삭제')),
    list));
}

function addSamples() {
  const d = n => { const t = new Date(); t.setDate(t.getDate() - n); return t.toISOString().slice(0, 10); };
  const mk = (i, days, eq, alarmId, cause, action, minutes) => ({ id: Date.now() + i, date: d(days), eq, alarmId, cause, action, minutes });
  store.set('records', [
    mk(1, 2, 'ETCH-02', 'RF-001', 'RF 케이블·커넥터 접촉 불량', 'RF 케이블 커넥터 재체결 및 접촉면 청소 후 더미 로드 출력 확인', 90),
    mk(2, 5, 'ETCH-01', 'PTC-001', '샤워헤드 홀 막힘·오염', '샤워헤드 세정 후 시즈닝 진행, 파티클 재측정 정상 확인', 240),
    mk(3, 9, 'ETCH-03', 'ESC-001', '포커스링 마모로 인한 실링 불량', '포커스링 교체 후 He 리크 체크 통과', 180),
    mk(4, 14, 'ETCH-02', 'PRS-001', '스로틀 밸브 이상·오염', '스로틀 밸브 세정 및 위치 캘리브레이션 수행', 150),
    mk(5, 21, 'ETCH-04', 'GAS-001', 'MFC 제로 드리프트 또는 캘리브레이션 틀어짐', 'MFC 제로 재설정 후 교차 비교로 편차 해소 확인', 60),
    mk(6, 26, 'ETCH-02', 'RF-001', '매칭 네트워크 커패시터 열화·튜닝 불량', '매칭 네트워크 튜닝 재설정, 커패시터 상태 점검', 120)
  ].concat(getRecords()));
}

/* ---------- PM 대시보드 ---------- */
const PERIOD_H = 720; // 최근 30일
function getPM() {
  const s = store.get('pm', null);
  if (s) return s;
  const init = {};
  PM.equipment.forEach(e => init[e.id] = { ...e.initial });
  return init;
}
const statusOf = r => r >= 0.9 ? 'danger' : r >= 0.7 ? 'warn' : 'ok';
const statusText = { ok: '정상', warn: '주의', danger: '교체 필요' };

function stats(records) {
  const since = new Date(); since.setDate(since.getDate() - 30);
  const recent = records.filter(r => new Date(r.date) >= since);
  const down = recent.reduce((s, r) => s + r.minutes, 0) / 60;
  return { n: recent.length, down, uptime: (PERIOD_H - down) / PERIOD_H * 100,
    mttr: recent.length ? down / recent.length : null, mtbf: recent.length ? (PERIOD_H - down) / recent.length : null };
}

function renderPM(body) {
  body.innerHTML = '';
  const pm = getPM();
  const records = getRecords();
  const total = stats(records);
  const ratio = (e, c) => (pm[e.id][c.name] || 0) / c.interval;
  const count = test => PM.equipment.reduce((n, e) => n + PM.consumables.filter(c => test(ratio(e, c))).length, 0);
  const fmt = (x, u) => x == null ? '-' : x.toFixed(1) + u;
  const kpi = (v, l) => el('div', { class: 'kpi' }, el('div', { class: 'v' }, v), el('div', { class: 'l' }, l));

  body.append(el('div', { class: 'kpis' },
    kpi(records.length ? total.uptime.toFixed(2) + '%' : '-', '평균 가동률 (최근 30일)'),
    kpi(fmt(total.mtbf, 'h'), 'MTBF · 고장 간 평균 시간'),
    kpi(fmt(total.mttr, 'h'), 'MTTR · 평균 수리 시간'),
    kpi(`${count(r => r >= .9)} / ${count(r => r >= .7 && r < .9)}`, '교체 필요 / 주의 소모품')));

  const cnt = {};
  records.forEach(r => cnt[r.alarmId] = (cnt[r.alarmId] || 0) + 1);
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 3);
  body.append(el('div', { class: 'card', style: 'margin-bottom:16px' }, el('h3', { style: 'margin-top:0' }, '최다 발생 알람 TOP 3'),
    top.length ? top.map(([id, n]) => el('div', {}, `${id} · ${alarmById(id)?.name || id} — ${n}회`))
      : el('div', { style: 'color:var(--muted)' }, '조치 기록이 쌓이면 표시됩니다. "조치 기록" 탭에서 샘플 기록을 넣어 보세요.')));

  const grid = el('div', { class: 'eqs' });
  PM.equipment.forEach(e => {
    const st = stats(records.filter(r => r.eq === e.id));
    grid.append(el('div', { class: 'card eq' },
      el('div', { class: 'head' }, el('h4', {}, e.id),
        el('button', { class: 'btn small', onclick: () => { PM.consumables.forEach(c => pm[e.id][c.name] = (pm[e.id][c.name] || 0) + 24); store.set('pm', pm); renderPM(body); } }, '가동 +24h')),
      el('div', { class: 'sub' }, `30일 다운타임 ${st.down.toFixed(1)}h · 알람 ${st.n}건 · 가동률 ${st.uptime.toFixed(2)}%`),
      PM.consumables.map(c => {
        const used = pm[e.id][c.name] || 0, r = used / c.interval, s = statusOf(r);
        return el('div', { class: 'cons' },
          el('span', {}, c.name),
          el('div', { class: 'bar ' + s }, el('span', { style: `width:${Math.min(100, r * 100)}%` })),
          el('span', { class: 'st ' + s }, `${statusText[s]} ${used}/${c.interval}h`),
          el('button', { class: 'btn small', onclick: () => { pm[e.id][c.name] = 0; store.set('pm', pm); renderPM(body); toast(`${e.id} ${c.name} 교체 완료`); } }, '교체 완료'));
      })));
  });
  body.append(grid, el('div', { class: 'toolbar', style: 'margin-top:16px' },
    el('button', { class: 'btn danger', onclick: () => { if (confirm('PM 가동시간을 초기값으로 되돌릴까요?')) { localStorage.removeItem('pm'); renderPM(body); } } }, 'PM 데이터 초기화')));
}
