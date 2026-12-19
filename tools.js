(() => {
  'use strict';

  const field = (body, id) => body.querySelector('#' + id);

  function enableCopy(body, input, status) {
    const button = field(body, 'copy-text');
    button.onclick = async () => {
      if (!input.value) {
        status.textContent = '还没有可以复制的内容。';
        return;
      }
      try {
        await navigator.clipboard.writeText(input.value);
        status.textContent = '已复制到剪贴板。';
      } catch {
        input.focus();
        input.select();
        status.textContent = '已选中内容，请手动复制。';
      }
    };
  }

  function hashTool(body, expectedValue) {
    body.innerHTML = `
      <div class="form-stack">
        <p class="hint">文件只在当前浏览器中读取。为避免内存占用过高，单个文件限 128 MB。</p>
        <label class="field">选择文件<input type="file" id="hash-file"></label>
        <label class="field">SHA-256
          <textarea id="hash-value" rows="3" readonly spellcheck="false" placeholder="选好文件后自动计算"></textarea>
        </label>
        ${expectedValue
          ? '<label class="field">发布包校验值<textarea id="hash-reference" rows="3" readonly spellcheck="false"></textarea></label>'
          : '<label class="field">预期校验值（选填）<input id="hash-reference" type="text" autocomplete="off" spellcheck="false" placeholder="粘贴 64 位十六进制校验值进行比对"></label>'}
        <p class="result" id="hash-match" role="status"></p>
        <div class="form-actions">
          <button type="button" class="primary" id="copy-text" disabled>复制校验值</button>
          <span class="hint" id="hash-status" role="status"></span>
        </div>
      </div>`;
    const fileInput = field(body, 'hash-file');
    const digest = field(body, 'hash-value');
    const reference = field(body, 'hash-reference');
    const result = field(body, 'hash-match');
    const status = field(body, 'hash-status');
    const copy = field(body, 'copy-text');
    enableCopy(body, digest, status);
    if (expectedValue) {
      document.getElementById('tool-title').textContent = '校验 security-fix.zip';
      body.querySelector('.hint').textContent = '选择下载的 ZIP 原文件，浏览器会在本地比对 SHA-256，不上传文件。';
      reference.value = expectedValue;
    }

    function compare() {
      const expected = reference.value.trim().toLowerCase();
      result.textContent = '';
      if (!expected || !digest.value) return;
      if (!/^[\da-f]{64}$/.test(expected)) {
        result.textContent = '请检查预期校验值，它应由 64 个数字或字母 a 至 f 组成。';
      } else {
        result.textContent = digest.value === expected ? '校验值一致。' : '校验值不一致。';
      }
    }
    reference.oninput = compare;
    fileInput.onchange = async () => {
      const file = fileInput.files[0];
      copy.disabled = true;
      status.textContent = digest.value = '';
      compare();
      if (!file) return;
      if (file.size > 128 * 1024 * 1024) {
        status.textContent = '请改选不超过 128 MB 的文件。';
        return;
      }
      if (!window.crypto?.subtle) {
        status.textContent = '浏览器未提供校验功能，请使用新版浏览器通过 HTTPS 打开本站。';
        return;
      }
      status.textContent = '正在计算…';
      try {
        const buffer = await window.crypto.subtle.digest('SHA-256', await file.arrayBuffer());
        if (fileInput.files[0] !== file) return;
        digest.value = Array.from(new Uint8Array(buffer), byte =>
          byte.toString(16).padStart(2, '0')).join('');
        copy.disabled = false;
        status.textContent = '计算完成。';
        compare();
      } catch {
        if (fileInput.files[0] === file) status.textContent = '读取失败，请重新选择文件。';
      }
    };
  }

  // Validate syntax separately. Changing only whitespace preserves large integers and key order.
  function formatJSON(text, pretty) {
    JSON.parse(text);
    const compact = text.replace(/"(?:[^"\\]|\\.)*"|\s+/g, token => token[0] === '"' ? token : '');
    if (!pretty) return compact;
    let depth = 0;
    const newline = () => '\n' + '  '.repeat(Math.min(depth, 80));
    return compact.replace(/"(?:[^"\\]|\\.)*"|\{\}|\[\]|[{}[\],:]/g, token => {
      switch (token) {
        case '{': case '[': depth++; return token + newline();
        case '}': case ']': depth--; return newline() + token;
        case ',': return ',' + newline();
        case ':': return ': ';
        default: return token;
      }
    });
  }

  function jsonTool(body) {
    body.innerHTML = `
      <div class="form-stack">
        <label class="field">JSON 内容
          <textarea id="json-text" rows="10" spellcheck="false" autocomplete="off" placeholder='粘贴 JSON，例如 {"name":"SECURITY","items":[1,2]}'></textarea>
        </label>
        <div class="form-actions">
          <button type="button" class="primary" id="json-pretty">格式化</button>
          <button type="button" class="secondary" id="json-minify">压缩</button>
          <button type="button" class="secondary" id="copy-text">复制</button>
          <button type="button" class="secondary" id="json-clear">清空</button>
        </div>
        <p id="json-status" class="hint" role="status"></p>
      </div>`;
    const input = field(body, 'json-text');
    const status = field(body, 'json-status');
    const update = pretty => {
      if (!input.value.trim()) {
        status.textContent = '请先输入 JSON 内容。';
        return;
      }
      try {
        input.value = formatJSON(input.value, pretty);
        status.textContent = pretty ? '已按两格缩进格式化。' : '已压缩。';
      } catch (error) {
        const position = error.message.match(/position (\d+)/);
        status.textContent = position
          ? 'JSON 格式有误，请检查第 ' + (Number(position[1]) + 1) + ' 个字符附近的内容。'
          : 'JSON 格式有误，请检查双引号、逗号和括号。';
      }
    };
    field(body, 'json-pretty').onclick = () => update(true);
    field(body, 'json-minify').onclick = () => update(false);
    field(body, 'json-clear').onclick = () => {
      input.value = status.textContent = '';
      input.focus();
    };
    input.oninput = () => { status.textContent = ''; };
    enableCopy(body, input, status);
  }

  function timeTool(body) {
    body.innerHTML = `
      <div class="form-stack">
        <label class="field">Unix 时间戳
          <input id="time-number" type="text" autocomplete="off" spellcheck="false" placeholder="输入秒或毫秒">
        </label>
        <label class="field">时间戳单位
          <select id="time-unit">
            <option value="auto">自动识别（12 位及以上按毫秒）</option>
            <option value="s">秒</option>
            <option value="ms">毫秒</option>
          </select>
        </label>
        <label class="field">本地时间 <span class="hint" id="time-zone"></span>
          <input type="datetime-local" step="0.001" id="time-local" autocomplete="off">
        </label>
        <p class="result" role="status" id="time-result"></p>
        <div class="form-actions"><button type="button" class="primary" id="time-now">当前时间</button></div>
        <p class="hint">修改时间戳或本地时间后自动转换。</p>
      </div>`;
    const stamp = field(body, 'time-number');
    const local = field(body, 'time-local');
    const unit = field(body, 'time-unit');
    const result = field(body, 'time-result');
    field(body, 'time-zone').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
    function display(date, source) {
      const ms = date.getTime();
      if (!Number.isFinite(ms) || date.getFullYear() < 1 || date.getFullYear() > 9999) {
        if (source === stamp) local.value = '';
        else stamp.value = '';
        result.textContent = '请输入有效时间，支持本地年份 1 至 9999，精度为毫秒。';
        return;
      }
      if (source !== stamp) {
        const asMs = unit.value === 'ms' || (unit.value === 'auto' && Math.abs(ms) >= 1e11);
        stamp.value = String(asMs ? ms : ms / 1000);
      }
      if (source !== local) {
        const parts = [date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds()]
          .map(number => String(number).padStart(2, '0'));
        local.value = String(date.getFullYear()).padStart(4, '0') + '-' + parts.slice(0, 2).join('-') +
          'T' + parts.slice(2).join(':') + '.' + String(date.getMilliseconds()).padStart(3, '0');
      }
      result.textContent = 'UTC ' + date.toISOString().replace('T', ' ').replace('Z', '') +
        '\n' + ms / 1000 + ' 秒\n' + ms + ' 毫秒';
    }
    stamp.oninput = unit.onchange = () => {
      const value = stamp.value.trim();
      const asMs = unit.value === 'ms' || (unit.value === 'auto' && /^[+-]?\d{12,}$/.test(value));
      const valid = asMs ? /^[+-]?\d+$/ : /^[+-]?\d+(?:\.\d{1,3})?$/;
      display(new Date(valid.test(value) ? Math.round(Number(value) * (asMs ? 1 : 1000)) : NaN), stamp);
    };
    local.oninput = () => display(new Date(local.value), local);
    field(body, 'time-now').onclick = () => display(new Date());
    display(new Date());
  }

  function countTool(body) {
    body.innerHTML = `
      <div class="form-stack">
        <label class="field">待统计文本
          <textarea rows="8" id="count-text" autocomplete="off" spellcheck="false" placeholder="输入或粘贴文本，自动统计"></textarea>
        </label>
        <p class="result" role="status" id="count-result"></p>
        <p class="hint">字符按 Unicode 码点计数，换行统一按 LF 计算。</p>
        <div class="form-actions"><button type="button" class="secondary" id="count-clear">清空</button></div>
      </div>`;
    const input = field(body, 'count-text');
    const result = field(body, 'count-result');
    function update() {
      const text = input.value;
      let chars = 0, nonSpace = 0, han = 0, lines = text ? 1 : 0;
      for (const char of text) {
        chars++;
        if (!/\s/.test(char)) nonSpace++;
        if (/\p{Script=Han}/u.test(char)) han++;
        if (char === '\n') lines++;
      }
      result.textContent = '字符 ' + chars + '　不含空白 ' + nonSpace + '\n汉字 ' + han +
        '　行数 ' + lines + '\nUTF-8 字节数 ' + new TextEncoder().encode(text).length;
    }
    input.oninput = update;
    field(body, 'count-clear').onclick = () => {
      input.value = '';
      update();
      input.focus();
    };
    update();
  }

  const tools = new Map([
    ['hash', ['文件 SHA-256 校验', hashTool]],
    ['json', ['JSON 格式化', jsonTool]],
    ['time', ['Unix 时间戳转换', timeTool]],
    ['count', ['文本统计', countTool]],
  ]);

  window.openLocalTool = (id, expectedValue) => {
    if (!tools.has(id)) return;
    const modal = document.getElementById('tool-dialog');
    const body = document.getElementById('tool-body');
    const [title, render] = tools.get(id);
    document.getElementById('tool-title').textContent = title;
    render(body, expectedValue);
    modal.addEventListener('close', () => {
      if (!modal.open) body.replaceChildren();
    }, { once: true });
    modal.showModal();
    body.querySelector('textarea, input').focus({ preventScroll: true });
  };
})();
