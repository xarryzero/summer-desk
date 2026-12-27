/* 《雨停以前》本地阅读引擎，沿用 Skydive v1.3 的存档格式。
   双人场景用 actor、face 分别放两位角色。auto 前缀保留给剧情自动分流。 */
(function (root, create) {
  'use strict';
  const api = create();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.SkyEngine = api;
})(globalThis, function () {
  'use strict';

  const MAX_BYTES = 2 * 1024 * 1024;
  const MAX_STEPS = 8192;
  const ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,47}$/;
  const LAYERS = ['bg', 'actor', 'face', 'cg'];
  const encoder = new TextEncoder();
  const indexes = new WeakMap();
  const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
  const emptyScene = () => ({ bg: null, actor: null, face: null, cg: null });
  const label = word => word.length < 50 ? word : word.slice(0, 48) + '…';

  function check(valid, path, reason) {
    if (!valid) throw new Error(path + ' ' + reason + '。');
  }
  function dictionary(obj, path) {
    check(obj !== null && typeof obj === 'object' && !Array.isArray(obj), path, '需要一组带字段名的值');
  }
  function fields(obj, path, required, optional = []) {
    dictionary(obj, path);
    for (const key of required) check(own(obj, key), path, '缺少字段 ' + key);
    for (const key of Object.keys(obj)) {
      check(required.includes(key) || optional.includes(key), path, '含有不支持的字段「' + label(key) + '」');
    }
  }
  function list(arr, path, min, max) {
    check(Array.isArray(arr) && arr.length >= min && arr.length <= max, path, '需要一个包含 ' + min + ' 至 ' + max + ' 项的数组');
  }
  function integer(x, path, min, max) {
    check(Number.isSafeInteger(x) && x >= min && x <= max, path, '应为 ' + min + ' 至 ' + max + ' 的整数');
  }
  function string(s, path, limit, allowBlank = false, multiline = false) {
    check(typeof s === 'string' && s.length <= limit && (allowBlank || s.trim().length > 0),
      path, '请填写' + (allowBlank ? '' : '非空') + '文字，长度不超过 ' + limit);
    check(!/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\uD800-\uDFFF]/u.test(s), path, '含有无效字符');
    if (!multiline) check(!/[\t\r\n\u2028\u2029]/.test(s), path, '请使用单行文字');
  }
  function id(value, path) {
    check(typeof value === 'string' && ID.test(value) && !own(Object.prototype, value) && value !== 'prototype',
      path, '需要有效编号。请用英文字母或数字开头，限 48 位字母、数字、下划线或短横线，避开保留字');
  }

  // 解析器错误消息可能引用原文，诊断位置始终限制在文件内。
  function location(src, i) {
    i = Math.min(src.length, i);
    let line = 1, start = 0;
    for (let j = 0; j < i; j++) {
      if (src[j] !== '\r' && src[j] !== '\n') continue;
      if (src[j] === '\r' && src[j + 1] === '\n') j++;
      line++;
      start = j + 1;
    }
    return '第 ' + line + ' 行第 ' + (i - start + 1) + ' 列';
  }
  // 某些浏览器在无效字面量或意外截断时不报告行列。
  function unknownToken(src) {
    for (let i = 0; i < src.length; i++) {
      if (src[i] === '"') {
        while (++i < src.length && src[i] !== '"') if (src[i] === '\\') i++;
      } else if (/[0-9-]/.test(src[i])) {
        while (i + 1 < src.length && /[0-9eE+.-]/.test(src[i + 1])) i++;
      } else if (src.startsWith('true', i) || src.startsWith('null', i)) i += 3;
      else if (src.startsWith('false', i)) i += 4;
      else if (!/[\x20\r\n\t{}\[\]:,]/.test(src[i])) return i;
    }
    return src.length;
  }
  // 在创建对象前限制嵌套深度，并拒绝会被 JSON.parse 静默覆盖的重复字段。
  function inspectKeys(src, title) {
    const stack = [];
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (c === '{' || c === '[') {
        stack.push(c === '{' ? new Set() : null);
        check(stack.length <= 16, title, '层级过多，请按数据格式检查嵌套');
      } else if (c === '}' || c === ']') {
        stack.pop();
      } else if (c === '"') {
        const start = i;
        while (++i < src.length && src[i] !== '"') if (src[i] === '\\') i++;
        const keys = stack[stack.length - 1];
        if (!keys) continue;
        let p = i + 1;
        while (p < src.length && /\s/.test(src[p])) p++;
        if (src[p] !== ':') continue;
        let key;
        try { key = JSON.parse(src.slice(start, i + 1)); }
        catch { return; } // 语法错误交给后续完整解析，提供准确的行列。
        if (keys.has(key)) throw new Error(title + ' ' + location(src, start) + ' 的字段「' + label(key) + '」重复。');
        keys.add(key);
      }
    }
  }
  function parse(input, title) {
    let src;
    try {
      src = typeof input === 'string' ? input : JSON.stringify(input);
    } catch {
      throw new Error(title + ' 无法转换为 JSON，请重新选择文件。');
    }
    check(typeof src === 'string' && src.trim().length > 0, title, '内容为空，请重新选择文件');
    check(src.length <= MAX_BYTES && encoder.encode(src).length <= MAX_BYTES, title, '超过 2 MiB，请缩小文件');
    src = src.replace(/^\uFEFF/, '');
    inspectKeys(src, title);
    let result;
    try {
      result = JSON.parse(src);
    } catch (err) {
      const position = /position (\d+)/i.exec(err.message);
      const line = /line (\d+) column (\d+)/i.exec(err.message);
      const at = position ? location(src, Number(position[1])) :
        line ? '第 ' + line[1] + ' 行第 ' + line[2] + ' 列' : location(src, unknownToken(src));
      throw new Error(title + ' ' + at + ' 附近无法解析为 JSON，请检查引号、逗号和括号。');
    }
    return result;
  }

  function imagePath(value, path) {
    string(value, path, 240);
    const parts = value.split('/');
    const directory = parts.shift();
    const file = parts.pop() || '';
    check(directory === 'art', path, '请使用相对 index.html 的 art/ 路径');
    const ext = /\.(?:png|jpe?g|webp|avif|gif|svg)$/i.exec(file);
    check(ext, path, '请指定 PNG、JPG、JPEG、WebP、AVIF、GIF 或 SVG 图片');
    parts.push(file.slice(0, -ext[0].length));
    for (const part of parts) {
      check(/^[A-Za-z0-9_\-\u3400-\u9FFF][ A-Za-z0-9_\-\u3400-\u9FFF]{0,63}$/.test(part) &&
        !part.endsWith(' ') && !/^(?:con|prn|aux|nul|com\d|lpt\d)$/i.test(part),
        path, '路径不安全或名称不合规。仅可使用本地图片子目录、普通文件名和正斜杠');
    }
  }
  function assetMap(assets) {
    dictionary(assets, '作品.assets');
    check(Object.keys(assets).length <= 512, '作品.assets', '最多可声明 512 张图片');
    for (const [key, value] of Object.entries(assets)) {
      const at = '作品.assets.' + label(key);
      id(key, at);
      imagePath(value, at);
    }
  }
  function scalar(value, path) {
    if (typeof value === 'string') string(value, path, 256, true);
    else check(typeof value === 'boolean' || Number.isSafeInteger(value), path, '请使用布尔值、安全整数或单行字符串');
  }
  function variables(map) {
    dictionary(map, '作品.variables');
    check(Object.keys(map).length <= 64, '作品.variables', '最多可声明 64 个变量');
    for (const [key, value] of Object.entries(map)) {
      const at = '作品.variables.' + label(key);
      id(key, at);
      scalar(value, at);
    }
  }
  function assignedValue(vars, key, value, path) {
    id(key, path);
    check(own(vars, key), path, '引用了未声明的变量「' + key + '」');
    scalar(value, path);
    check(typeof value === typeof vars[key], path, '值的类型与变量「' + key + '」不一致');
  }
  function conditions(when, vars, path) {
    list(when, path, 1, 64);
    when.forEach((cond, i) => {
      const at = path + '[' + i + ']';
      fields(cond, at, ['var', 'op', 'value']);
      assignedValue(vars, cond.var, cond.value, at);
      check(['==', '!=', '<', '<=', '>', '>='].includes(cond.op), at + '.op', '比较符无效');
      check(['==', '!='].includes(cond.op) || typeof cond.value === 'number', at + '.op', '只有整数支持大小比较');
    });
  }
  function satisfies(vars, choice) {
    return !choice.when || choice.when.every(cond => {
      const a = vars[cond.var], b = cond.value;
      switch (cond.op) {
        case '==': return a === b;
        case '!=': return a !== b;
        case '<': return a < b;
        case '<=': return a <= b;
        case '>': return a > b;
        case '>=': return a >= b;
      }
    });
  }
  function target(to, path, index) {
    id(to, path);
    check(index.has(to), path, '找不到目标节点「' + to + '」');
  }
  function edge(action, path, book, index) {
    target(action.to, path + '.to', index);
    if (own(action, 'set')) {
      dictionary(action.set, path + '.set');
      for (const [key, value] of Object.entries(action.set)) {
        assignedValue(book.variables, key, value, path + '.set.' + label(key));
      }
    }
    if (own(action, 'add')) {
      dictionary(action.add, path + '.add');
      for (const [key, delta] of Object.entries(action.add)) {
        const at = path + '.add.' + label(key);
        assignedValue(book.variables, key, delta, at);
        check(Number.isSafeInteger(delta), at, '只允许整数增量');
        check(!action.set || !own(action.set, key), at, '同一变量不能同时赋值和累加');
      }
    }
  }

  // 自动分流也要写入历史，以便读档时重算条件，但不能让它抢占玩家的回退点。
  const automatic = key => typeof key === 'string' && key.startsWith('auto');

  function validateNode(n, i, book, index) {
    const path = '作品.nodes[' + i + ']（' + n.id + '）';
    string(n.text, path + '.text', 65536, false, true);
    if (!own(n, 'name')) n.name = '';
    if (!own(n, 'chapter')) n.chapter = book.title;
    string(n.name, path + '.name', 64, true);
    string(n.chapter, path + '.chapter', 128);
    if (own(n, 'reply')) {
      const r=n.reply;
      fields(r, path+'.reply', ['after','name','text'], []);
      string(r.after, path+'.reply.after', 64);
      check(index.has(r.after), path+'.reply.after', '分支来源无效');
      string(r.name, path+'.reply.name', 64);
      string(r.text, path+'.reply.text', 65536, false, true);
    }
    if (own(n, 'scene')) {
      fields(n.scene, path + '.scene', [], LAYERS);
      check(n.scene.actor !== null || !n.scene.face, path + '.scene.face', '双人场景须同时设置第一位角色');
      for (const [layer, key] of Object.entries(n.scene)) {
        if (key === null) continue;
        const at = path + '.scene.' + layer;
        id(key, at);
        check(own(book.assets, key), at, '图片「' + key + '」尚未在 assets 中声明');
      }
    }
    check(['next', 'choices', 'end'].filter(k => own(n, k)).length === 1, path, '请在 next、choices、end 中指定且只指定一项');
    if (own(n, 'next')) target(n.next, path + '.next', index);
    if (own(n, 'end')) check(n.end === true, path + '.end', '结束标记必须为 true');
    if (own(n, 'choices')) {
      list(n.choices, path + '.choices', 1, 32);
      const seen = new Set();
      n.choices.forEach((choice, j) => {
        const at = path + '.choices[' + j + ']';
        fields(choice, at, ['id', 'label', 'to'], ['when', 'set', 'add']);
        id(choice.id, at + '.id');
        check(!seen.has(choice.id), at + '.id', '选项编号「' + choice.id + '」重复');
        seen.add(choice.id);
        string(choice.label, at + '.label', 512, false, true);
        if (own(choice, 'when')) conditions(choice.when, book.variables, at + '.when');
        edge(choice, at, book, index);
      });
      check(n.choices.some(c => !c.when), path + '.choices', '至少保留一个不带条件的选项，以免全部选项隐藏');
      if (n.choices.some(c => automatic(c.id))) {
        check(n.choices.every((c, j) => automatic(c.id) &&
          Boolean(c.when) === (j < n.choices.length - 1)), path + '.choices', '自动分流应按优先级排列，末项为唯一无条件去向');
      }
    }
    if (own(n, 'timer')) {
      check(own(n, 'choices'), path + '.timer', '倒计时只能用于选择节点');
      fields(n.timer, path + '.timer', ['seconds', 'to'], ['set', 'add']);
      integer(n.timer.seconds, path + '.timer.seconds', 1, 3600);
      edge(n.timer, path + '.timer', book, index);
    }
  }

  // 有无立绘只有两种情况，每个节点最多检查两次，即使有回流也能结束。
  function checkActors(index, start) {
    const stack = [[start, false]], seen = [new Set(), new Set()];
    while (stack.length) {
      const [key, hadActor] = stack.pop();
      const visited = seen[Number(hadActor)];
      if (visited.has(key)) continue;
      visited.add(key);
      const n = index.get(key), changes = n.scene || {};
      const actor = own(changes, 'actor') ? changes.actor !== null : hadActor;
      check(actor || !changes.face, '节点「' + key + '」.scene.face', '缺少第一位角色，请同时指定 actor');
      if (n.next) stack.push([n.next, actor]);
      if (n.choices) for (const c of n.choices) stack.push([c.to, actor]);
      if (n.timer) stack.push([n.timer.to, actor]);
    }
  }
  function freeze(value) {
    if (value && typeof value === 'object') {
      for (const sub of Object.values(value)) freeze(sub);
      Object.freeze(value);
    }
    return value;
  }
  function canonical(value) {
    if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
    if (value === null || typeof value !== 'object') return JSON.stringify(value);
    return '{' + Object.keys(value).sort().map(k => JSON.stringify(k) + ':' + canonical(value[k])).join(',') + '}';
  }
  async function compile(input) {
    const book = parse(input, '作品');
    fields(book, '作品', ['format', 'id', 'title', 'start', 'nodes'], ['assets', 'variables']);
    check(book.format === 1, '作品.format', '版本不受支持，请使用版本 1');
    id(book.id, '作品.id');
    string(book.title, '作品.title', 128);
    if (!own(book, 'assets')) book.assets = {};
    if (!own(book, 'variables')) book.variables = {};
    assetMap(book.assets);
    variables(book.variables);
    list(book.nodes, '作品.nodes', 1, 8192);
    const index = new Map();
    book.nodes.forEach((n, i) => {
      const at = '作品.nodes[' + i + ']';
      fields(n, at, ['id', 'text'], ['chapter', 'name', 'scene', 'next', 'choices', 'end', 'timer', 'reply']);
      id(n.id, at + '.id');
      check(!index.has(n.id), at + '.id', '节点编号「' + n.id + '」重复');
      index.set(n.id, n);
    });
    target(book.start, '作品.start', index);
    book.nodes.forEach((n, i) => validateNode(n, i, book, index));
    checkActors(index, book.start);
    check(globalThis.crypto && globalThis.crypto.subtle, '浏览器', '无法校验作品版本，请使用支持本地文件的新版浏览器打开 index.html');
    const digest = await globalThis.crypto.subtle.digest('SHA-256', encoder.encode(canonical(book)));
    book.fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    indexes.set(book, index);
    return freeze(book);
  }

  function get(book, key) {
    const index = indexes.get(book);
    check(index && index.has(key), '阅读位置', '与当前作品不符，请重新载入作品或存档');
    return index.get(key);
  }
  // 按已经验证的路线重现当时的说法。不会把显示文本或额外变量塞进存档。
  function dialogue(n,visited) {
    if (!n.reply || !visited(n.reply.after)) return n;
    return Object.freeze({...n, text:n.reply.text, name:n.reply.name, played:n.reply.after});
  }
  function node(book, state) {
    return dialogue(get(book, state.nodeId), id=>state.history.some(h=>h.nodeId===id));
  }
  function options(book, state) {
    const n = node(book, state);
    if (!n.choices) return [];
    if (automatic(n.choices[0].id)) return [n.choices.find(c => satisfies(state.vars, c))];
    return n.choices.filter(c => satisfies(state.vars, c));
  }
  function enter(state, n) {
    state.nodeId = n.id;
    delete state.atBoundary;
    state.page = 0;
    state.offset = 0;
    state.remainingMs = n.timer ? n.timer.seconds * 1000 : null;
    if (n.scene) {
      if (own(n.scene, 'actor') && n.scene.actor !== state.scene.actor) state.scene.face = null;
      Object.assign(state.scene, n.scene);
    }
    return state;
  }
  function start(book) {
    return enter({
      vars: { ...book.variables }, scene: emptyScene(), history: [], path: []
    }, get(book, book.start));
  }
  function clone(state) {
    return {
      nodeId: state.nodeId, page: state.page, offset: state.offset, remainingMs: state.remainingMs,
      ...(state.atBoundary ? { atBoundary: true } : {}),
      vars: { ...state.vars }, scene: { ...state.scene },
      history: state.history.slice(), path: state.path.slice()
    };
  }

  // 只有重放时才在临时状态上就地推进。历史条目不可变，可安全地在快照间共享。
  function step(book, state, choiceId, timedOut) {
    const n = node(book, state);
    check(state.history.length < MAX_STEPS, '本次记录', '已达 8192 步，请回退到较早的选择或读取较早的存档');
    let action;
    if (timedOut) {
      check(choiceId === null && n.timer, '倒计时', '当前节点没有可用的超时动作');
      action = n.timer;
    } else if (choiceId !== null) {
      action = options(book, state).find(c => c.id === choiceId);
      check(action, '选项', '当前不可用，请重新选择');
    } else {
      check(n.next, '当前段落', n.end ? '已结束，可返回标题或回退到上一处选择' : '需要先选择一个选项');
    }
    // 多页选择需记住当时最后一页的起点。普通段落和单页选择沿用旧记录结构。
    const row = { nodeId: n.id, choiceId, timedOut };
    if (action && state.page > 0) {
      row.page = state.page;
      row.offset = state.offset;
    }
    state.history.push(Object.freeze(row));
    if (action) {
      if (!automatic(choiceId)) state.path.push(timedOut ? '@timeout' : choiceId);
      if (action.set) Object.assign(state.vars, action.set);
      if (action.add) {
        for (const [key, amount] of Object.entries(action.add)) {
          const sum = state.vars[key] + amount;
          check(Number.isSafeInteger(sum), '变量 ' + key, '累加后超出安全整数范围');
          state.vars[key] = sum;
        }
      }
    }
    return enter(state, get(book, action ? action.to : n.next));
  }
  function next(book, state) {
    return step(book, clone(state), null, false);
  }
  function choose(book, state, choiceId) {
    id(choiceId, '选项编号');
    return step(book, clone(state), choiceId, false);
  }
  function expire(book, state) {
    return step(book, clone(state), null, true);
  }
  function history(book, state) {
    const prior=new Set();
    return state.history.map(row => {
      const n = dialogue(get(book, row.nodeId), id=>prior.has(id));
      prior.add(row.nodeId);
      return {
        nodeId: n.id, name: n.name, text: n.text, timedOut: row.timedOut,
        choice: row.choiceId === null || automatic(row.choiceId) ? null : n.choices.find(c => c.id === row.choiceId).label
      };
    });
  }

  // 从初始状态按已验证的边重建。存档中的变量、路径和图片永远不直接写进运行状态。
  function replay(book, rows, count) {
    const state = start(book);
    for (let i = 0; i < count; i++) {
      const row = rows[i];
      const at = '存档.state.history[' + i + ']';
      fields(row, at, ['nodeId', 'choiceId', 'timedOut'], ['page', 'offset']);
      check(row.nodeId === state.nodeId, at, '与前一段的去向不符');
      check(typeof row.timedOut === 'boolean', at + '.timedOut', '应为布尔值');
      if (row.choiceId !== null) id(row.choiceId, at + '.choiceId');
      if (own(row, 'page') || own(row, 'offset')) {
        const n = node(book, state);
        check(n.choices && row.page > 0, at, '只有多页选择可以带页码与页首位置');
        checkPosition(n, row, at);
        state.page = row.page;
        state.offset = row.offset;
      }
      try {
        step(book, state, row.choiceId, row.timedOut);
      } catch (err) {
        throw new Error(at + ' 无法重现这一步。' + err.message);
      }
    }
    return state;
  }
  function rewind(book, state, count) {
    integer(count, '回放步数', 0, state.history.length);
    return replay(book, state.history, count);
  }
  function back(book, state) {
    for (let i = state.history.length - 1; i >= 0; i--) {
      const row = state.history[i];
      if (row.timedOut || (row.choiceId !== null && !automatic(row.choiceId))) {
        const restored = replay(book, state.history, i);
        if (row.page) {
          restored.page = row.page;
          restored.offset = row.offset;
        }
        return restored;
      }
    }
    throw new Error('还没有选过选项，请先继续阅读。');
  }

  const characterRuns = new WeakMap();
  function checkPosition(n, state, path) {
    integer(state.page, path + '.page', 0, n.text.length - 1);
    integer(state.offset, path + '.offset', 0, n.text.length - 1);
    check(!/[\uDC00-\uDFFF]/.test(n.text.charAt(state.offset)), path + '.offset', '文字位置无效');
    check(state.page <= state.offset && (state.page > 0 || state.offset === 0), path + '.page', '页码与文字位置不符');
    if (state.offset && typeof Intl.Segmenter === 'function') {
      if (!characterRuns.has(n)) {
        const seg = new Intl.Segmenter('zh-CN', { granularity: 'grapheme' });
        characterRuns.set(n, seg.segment(n.text));
      }
      const run = characterRuns.get(n);
      check(run.containing(state.offset)?.index === state.offset, path + '.offset', '页首截断了组合字符或换行，请选择其他存档');
    }
  }
  function checkCursor(n, state) {
    checkPosition(n, state, '存档.state');
    if (own(state, 'atBoundary')) {
      check(state.atBoundary === true && (n.choices || n.end), '存档.state.atBoundary', '当前节点没有可恢复的选项或结束标记');
    }
    if (n.timer) integer(state.remainingMs, '存档.state.remainingMs', 0, n.timer.seconds * 1000);
    else check(state.remainingMs === null, '存档.state.remainingMs', '当前段落不应有计时');
  }
  function save(book, state) {
    const n = node(book, state);
    checkCursor(n, state);
    const copy = clone(state);
    copy.history = copy.history.map(row => ({ ...row }));
    return {
      format: 1, workId: book.id, fingerprint: book.fingerprint,
      savedAt: Date.now(), chapter: n.chapter, state: copy
    };
  }
  function matches(snapshot, expected) {
    if (Array.isArray(expected)) return Array.isArray(snapshot) && snapshot.length === expected.length &&
      expected.every((item, i) => item === snapshot[i]);
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) return false;
    const keys = Object.keys(expected);
    return Object.keys(snapshot).length === keys.length &&
      keys.every(key => own(snapshot, key) && snapshot[key] === expected[key]);
  }
  function load(book, input) {
    const record = parse(input, '存档');
    fields(record, '存档', ['format', 'workId', 'fingerprint', 'savedAt', 'chapter', 'state']);
    check(record.format === 1, '存档.format', '存档版本不兼容，请选择版本 1 的存档');
    check(record.workId === book.id, '存档.workId', '属于其他作品，请导入对应作品或更换存档');
    check(record.fingerprint === book.fingerprint, '存档.fingerprint', '作品内容已变更，请使用保存时的作品文件');
    integer(record.savedAt, '存档.savedAt', 0, 8640000000000000);
    const raw = record.state;
    fields(raw, '存档.state', ['nodeId', 'page', 'offset', 'remainingMs', 'vars', 'scene', 'history', 'path'], ['atBoundary']);
    list(raw.history, '存档.state.history', 0, MAX_STEPS);
    list(raw.path, '存档.state.path', 0, raw.history.length);
    const restored = replay(book, raw.history, raw.history.length);
    const n = node(book, restored);
    check(raw.nodeId === n.id, '存档.state.nodeId', '阅读位置与历史不符，请选择其他存档');
    check(record.chapter === n.chapter, '存档.chapter', '章节与阅读位置不符');
    for (const key of ['vars', 'scene', 'path']) {
      check(matches(raw[key], restored[key]), '存档.state.' + key, '记录与所选路线不符，请选择其他存档');
    }
    checkCursor(n, raw);
    if (raw.atBoundary) restored.atBoundary = true;
    restored.page = raw.page;
    restored.offset = raw.offset;
    restored.remainingMs = raw.remainingMs;
    return restored;
  }

  return Object.freeze({ compile, start, node, dialogue, options, next, choose, expire, back, rewind, history, save, load });
});
