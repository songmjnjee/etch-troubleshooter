// 공통 도우미
const $ = (s, root = document) => root.querySelector(s);

// el('div', {class:'a', onclick: fn}, '텍스트', 자식요소...) — 텍스트는 항상 안전하게(textContent) 들어감
function el(tag, props = {}, ...kids) {
  const svg = ['svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'text', 'defs', 'linearGradient', 'radialGradient', 'stop', 'polygon', 'tspan'].includes(tag);
  const e = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') svg ? e.setAttribute('class', v) : (e.className = v);
    else if (k.startsWith('on')) e[k] = v;
    else if (k === 'value') e.value = v;
    else if (k === 'html') e.innerHTML = v; // 앱 내부의 정적 콘텐츠에만 사용
    else e.setAttribute(k, v);
  }
  kids.flat().forEach(c => c != null && e.append(c));
  return e;
}

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};
const today = () => new Date().toISOString().slice(0, 10);

let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
}

const ALARMS = window.ALARM_DATA.alarms;
const alarmById = id => ALARMS.find(a => a.id === id);
const PM = window.PM_DATA;
const LEARN = window.LEARN;
