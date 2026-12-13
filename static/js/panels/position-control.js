// 原生三轴位置控件：复刻 Position3DControl.tsx（输入 + 前缀拖拽）。
// MDUI 的 mdui-text-field 在 shadow DOM 里渲染真实 input，直接塞入 light DOM <input> 不会显示，
// 因此这里用 value 属性 + input 事件读取 event.target.value。
import { gLang } from '../i18n/index.js';
import { appEvents } from '../core/events.js';

const formatNum = n => Number(n).toFixed(1);
const allowedPartial = /^-?\d*(\.\d*)?$/;
const completeNumber = /^-?\d+(?:\.\d+)?$/;

export function mountPositionControl(element, options = {}) {
  const container = typeof element === 'string' ? document.querySelector(element) : element;
  if (!container) return null;
  let values = { x: options.x || 0, y: options.y || 0, z: options.z || 0 };
  const onChange = options.onPositionChange || options.onChange || (() => {});
  const ranges = {
    x: options.xRange || [-50, 50],
    y: options.yRange || [-20, 20],
    z: options.zRange || [-20, 20],
  };
  const step = options.step || 0.1;
  const disabled = options.disabled === true;
  const drafts = {};
  const fields = {};
  const prefixes = {};
  let disposed = false;
  let cleanupDrag = null;
  let languageOff = null;

  const emit = next => { values = { ...values, ...next }; onChange({ ...values }); };

  const renderAxis = (axis, color) => {
    const wrap = document.createElement('mdui-text-field');
    wrap.className = 'axis-input';
    wrap.setAttribute('variant', 'outlined');
    wrap.value = drafts[axis] ?? formatNum(values[axis]);
    if (disabled) wrap.setAttribute('disabled', '');

    const prefix = document.createElement('span');
    prefix.setAttribute('slot', 'prefix');
    const drag = document.createElement('span');
    drag.className = 'drag-axis';
    drag.textContent = axis.toUpperCase();
    drag.style.color = disabled ? 'rgb(var(--mdui-color-on-surface-variant))' : color;
    drag.style.cursor = disabled ? 'default' : 'ns-resize';
    drag.style.padding = '6px 4px';
    drag.style.minWidth = '20px';
    drag.style.textAlign = 'center';
    drag.style.fontWeight = '600';
    drag.title = gLang('dragToAdjust', { label: axis.toUpperCase() });

    const startDrag = (clientY, touch) => {
      if (disabled) return;
      const startValue = values[axis];
      const startY = clientY;
      document.body.style.userSelect = 'none';
      if (touch) {
        document.body.style.overflow = 'hidden';
        if ('vibrate' in navigator) navigator.vibrate(10);
      } else {
        document.body.style.cursor = 'ns-resize';
      }
      const update = y => {
        const delta = startY - y;
        const clamped = Math.max(ranges[axis][0], Math.min(ranges[axis][1], startValue + delta * 0.1));
        const next = Math.round(clamped / step) * step;
        drafts[axis] = formatNum(next);
        emit({ [axis]: next });
        if (fields[axis]) fields[axis].value = formatNum(next);
      };
      const move = e => update(e.clientY);
      const touchMove = e => { e.preventDefault(); update(e.touches[0].clientY); };
      const end = () => {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', end);
        document.removeEventListener('touchmove', touchMove);
        document.removeEventListener('touchend', end);
        document.body.style.userSelect = '';
        document.body.style.cursor = '';
        document.body.style.overflow = '';
        cleanupDrag = null;
      };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', end);
      document.addEventListener('touchmove', touchMove, { passive: false });
      document.addEventListener('touchend', end);
      cleanupDrag = end;
    };
    drag.addEventListener('mousedown', e => { e.preventDefault(); startDrag(e.clientY, false); });
    drag.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); startDrag(e.touches[0].clientY, true); }, { passive: false });
    prefix.append(drag);
    wrap.append(prefix);
    fields[axis] = wrap;
    prefixes[axis] = drag;

    wrap.addEventListener('focus', () => { if (drafts[axis] == null) drafts[axis] = formatNum(values[axis]); });
    wrap.addEventListener('input', event => {
      const raw = event.target?.value;
      if (typeof raw !== 'string' || disabled) return;
      if (!allowedPartial.test(raw)) { wrap.value = drafts[axis] ?? formatNum(values[axis]); return; }
      drafts[axis] = raw;
      if (completeNumber.test(raw)) emit({ [axis]: parseFloat(raw) });
    });
    wrap.addEventListener('blur', () => {
      const raw = drafts[axis] ?? formatNum(values[axis]);
      if (completeNumber.test(raw)) emit({ [axis]: parseFloat(raw) });
      delete drafts[axis];
      wrap.value = formatNum(values[axis]);
    });
    return wrap;
  };

  const render = () => {
    if (disposed) return;
    container.replaceChildren();
    const row = document.createElement('div');
    row.className = 'position-row';
    row.append(renderAxis('x', '#ff4d4f'), renderAxis('y', '#52c41a'), renderAxis('z', '#1890ff'));
    container.append(row);
  };
  render();

  languageOff = appEvents.on?.('language:change', () => {
    for (const axis of ['x', 'y', 'z']) {
      prefixes[axis].title = gLang('dragToAdjust', { label: axis.toUpperCase() });
    }
  });

  return {
    render,
    setValues(next) {
      values = { ...values, ...next };
      for (const axis of ['x', 'y', 'z']) {
        if (drafts[axis] == null && fields[axis]) fields[axis].value = formatNum(values[axis]);
      }
    },
    dispose() { disposed = true; cleanupDrag?.(); languageOff?.(); container.replaceChildren(); },
  };
}

export default mountPositionControl;
