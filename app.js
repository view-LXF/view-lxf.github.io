(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const catalog = window.directory;
  const items = new Map();
  const labels = new Map(catalog.groups.map(([id, name]) => [id, name]));
  for (const [group] of catalog.groups) {
    if (group === 'featured' || group === 'saved') continue;
    for (const [id, name, desc, mark, url, tags = ''] of catalog[group]) {
      items.set(id, { id, name, desc, mark, url, tags, group });
    }
  }

  const toast = $('toast');
  let noticeTimer;
  function notify(message) {
    clearTimeout(noticeTimer);
    toast.textContent = message;
    toast.classList.add('show');
    noticeTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }
  function read(key) {
    try {
      const val = JSON.parse(localStorage.getItem('beacon.' + key));
      if (Array.isArray(val)) return val;
    } catch {}
    return [];
  }
  function write(key, value) {
    try {
      localStorage.setItem('beacon.' + key, value);
      return true;
    } catch {
      notify('浏览器存储不可用，改动仅本次有效');
      return false;
    }
  }
  function webAddress(input) {
    const str = input.trim();
    if (!str || /[\s\\]/.test(str) || str.startsWith('/')) return null;
    try {
      const url = new URL(/^[a-z][\w+.-]*:/i.test(str) ? str : 'https://' + str);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
          !url.hostname || (!url.hostname.includes('.') && !url.hostname.includes(':') && url.hostname !== 'localhost')) return null;
      return url;
    } catch { return null; }
  }
  const saved = new Set(read('saved').filter(id => items.has(id)));
  let personal = read('personal').filter(item =>
    typeof item?.name === 'string' && typeof item.url === 'string' && webAddress(item.url)
  ).map(item => ({
    id: item.id, name: item.name, desc: item.desc || '', url: webAddress(item.url).href,
    group: 'saved', mark: 'personal'
  }));

  function drawTheme() {
    const isDark = document.documentElement.dataset.theme === 'night';
    const label = isDark ? '切换日间模式' : '切换夜间模式';
    $('theme').setAttribute('aria-label', label);
    $('theme').title = label;
    $('theme').querySelector('use').setAttribute('href', isDark ? '#i-sun' : '#i-moon');
  }
  $('theme').onclick = () => {
    const page = document.documentElement;
    page.dataset.theme = page.dataset.theme === 'night' ? 'day' : 'night';
    write('theme', page.dataset.theme);
    drawTheme();
  };
  drawTheme();

  const clockFormat = new Intl.DateTimeFormat('zh-CN', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function tick() {
    const now = new Date();
    const time = clockFormat.format(now);
    $('clock').textContent = time;
    $('clock').dateTime = time;
    $('date').textContent = (now.getMonth() + 1) + '月' + now.getDate() + '日　星期' + '日一二三四五六'[now.getDay()];
    $('year').textContent = now.getFullYear();
  }
  tick();
  setInterval(tick, 1000);
  document.addEventListener('visibilitychange', tick);

  function element(type, className, text) {
    const el = document.createElement(type);
    el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#i-' + name);
    svg.append(use);
    return svg;
  }

  const glyphs = {
    shield: 'shield-check', press: 'newspaper', landmark: 'landmark', tower: 'radio-tower',
    badge: 'badge-check', library: 'library', scale: 'scale', lock: 'lock-keyhole', list: 'list-checks',
    files: 'files', book: 'book-open', message: 'message-circle-warning', user: 'circle-user-round',
    globe: 'globe', hash: 'file-check-2', json: 'braces', time: 'clock-3', text: 'text-cursor-input',
    personal: 'link', aws: 'cloud', mdn: 'mdnwebdocs', skill: 'package-check',
    defender: 'shield-half', firewall: 'brick-wall', disk: 'lock-keyhole',
    everything: 'folder-search', events: 'file-clock'
  };
  function logo(mark) {
    const logo = element('span', 'mark mark-' + mark);
    logo.setAttribute('aria-hidden', 'true');
    if (['ibm', 'nist', 'iso'].includes(mark)) logo.textContent = mark.toUpperCase();
    else logo.append(icon(glyphs[mark] || mark));
    return logo;
  }

  const query = $('query');
  const engine = $('engine');
  const grid = $('grid');
  const downloadHash = '#downloads';
  let current = location.hash === downloadHash ? 'downloads' : 'featured';
  const archiveDigest = '6d7a990dea6a933d9695e6c802411214610244c24b65ad3ec5700f2942cd7772';
  for (const [id, name, symbol] of catalog.groups) {
    const button = element('button', 'category', name);
    button.prepend(icon(symbol));
    button.dataset.group = id;
    button.onclick = () => selectCategory(id);
    $('categories').append(button);
  }
  function selectCategory(id) {
    if (id === 'downloads' && location.hash !== downloadHash) {
      history.pushState(null, '', downloadHash);
    } else if (id !== 'downloads' && location.hash === downloadHash) {
      history.replaceState(null, '', location.href.split('#')[0]);
    }
    current = id;
    query.value = '';
    render();
  }
  window.addEventListener('hashchange', () => {
    selectCategory(location.hash === downloadHash ? 'downloads' : 'featured');
  });
  function favoriteButton(item) {
    const button = element('button', 'icon-button favorite');
    function update() {
      const active = saved.has(item.id);
      const label = (active ? '取消收藏' : '收藏') + item.name;
      button.setAttribute('aria-pressed', String(active));
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    update();
    button.append(icon('star'));
    button.onclick = () => {
      const remove = saved.has(item.id);
      if (remove) saved.delete(item.id);
      else saved.add(item.id);
      if (write('saved', JSON.stringify([...saved]))) notify(remove ? '已取消收藏' : '已加入我的收藏');
      update();
      if (current === 'saved' && !query.value.trim()) render();
    };
    return button;
  }
  function packagePanel(item) {
    const fragment = $('skill-template').content.cloneNode(true);
    fragment.querySelector('.package').append(favoriteButton(item));
    fragment.querySelector('#skill-manual').onclick = () => {
      $('copy-prompt').textContent = '复制';
      $('skill-dialog').showModal();
    };
    fragment.querySelector('#skill-verify').onclick = () => {
      window.openLocalTool('hash', archiveDigest);
    };
    return fragment;
  }
  $('copy-prompt').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('example-prompt').textContent);
      $('copy-prompt').textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents($('example-prompt'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('copy-prompt').textContent = '已选中，请手动复制';
    }
  };
  function card(item) {
    const wrap = element('article', 'card');
    const link = element(item.url ? 'a' : 'button', 'destination');
    if (item.url) {
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    } else if (item.id === 'security-fix') {
      link.onclick = () => {
        selectCategory('downloads');
        $('skill-download').focus({preventScroll: true});
        document.querySelector('.package').scrollIntoView({block: 'nearest'});
      };
    } else link.onclick = () => window.openLocalTool(item.id);
    const copy = element('span', 'copy');
    const desc = item.desc || new URL(item.url).hostname;
    const name = element('strong', 'name', item.name);
    if (item.id === 'security-fix') name.append(icon('download'));
    copy.append(name, element('span', 'desc', desc));
    link.title = item.name + ' · ' + desc;
    link.append(logo(item.mark), copy);
    wrap.append(link);
    if (item.group === 'saved') {
      const edit = element('button', 'icon-button favorite');
      edit.title = '编辑' + item.name;
      edit.setAttribute('aria-label', edit.title);
      edit.append(icon('pencil'));
      edit.onclick = () => editLink(item);
      wrap.append(edit);
    } else wrap.append(favoriteButton(item));
    return wrap;
  }
  function empty(isSearch) {
    const block = element('div', 'empty');
    const title = isSearch ? '没有找到相关资源' : '还没有收藏';
    const subtitle = isSearch ? '试试更短的关键词，或切换搜索引擎。' : '点击卡片上的星星，或添加自己的网址。';
    const button = element('button', 'secondary', isSearch ? '清空搜索' : '添加网址');
    button.onclick = isSearch ? clearSearch : () => editLink();
    block.append(icon(isSearch ? 'search-x' : 'folder-heart'), element('h2', '', title),
      element('p', 'hint', subtitle), button);
    return block;
  }
  function render() {
    const words = engine.value === 'local' ? query.value.toLowerCase().trim() : '';
    let matches;
    if (words) {
      const terms = words.split(/\s+/);
      matches = [...items.values(), ...personal].filter(item => {
        const searchText = [item.name, item.desc, item.tags, item.url, labels.get(item.group)].join(' ').toLowerCase();
        return terms.every(term => searchText.includes(term));
      });
    } else if (current === 'saved') {
      matches = [...personal, ...[...saved].reverse().map(id => items.get(id))];
    } else if (current === 'featured') {
      matches = catalog.featured.map(id => items.get(id));
    } else {
      matches = [...items.values()].filter(item => item.group === current);
    }
    for (const category of $('categories').children) {
      category.setAttribute('aria-pressed', String(!words && category.dataset.group === current));
    }
    $('clear').hidden = !query.value;
    $('results').hidden = !words;
    $('result-count').textContent = '找到 ' + matches.length + ' 项资源';
    const notes = {saved: '收藏和个人网址仅保存在当前浏览器。', tools: '以下工具均在本地运行，不上传文件或文本。'};
    $('footnote').hidden = !!words || !notes[current] || matches.length === 0;
    $('footnote').textContent = notes[current] || '';
    grid.replaceChildren(...matches.map(item =>
      current === 'downloads' && !words && item.id === 'security-fix' ? packagePanel(item) : card(item)
    ));
    if (!matches.length) grid.append(empty(!!words));
  }
  function clearSearch() {
    query.value = '';
    query.focus();
    render();
  }
  $('clear').onclick = $('back').onclick = clearSearch;
  query.addEventListener('input', render);
  const engines = {
    baidu: 'https://www.baidu.com/s?wd=',
    bing: 'https://www.bing.com/search?q=',
    google: 'https://www.google.com/search?q='
  };
  engine.onchange = () => {
    const name = engine.selectedOptions[0].textContent;
    $('provider-name').textContent = name;
    query.placeholder = engine.value === 'local' ? '搜索网站、工具或关键词' : '使用' + name + '搜索';
    query.focus();
    render();
  };
  $('search').onsubmit = e => {
    e.preventDefault();
    if (!query.value.trim()) { query.focus(); return; }
    if (engine.value === 'local') {
      render();
      grid.querySelector('.destination, .empty button')?.focus({ preventScroll: true });
      $('results').scrollIntoView({ block: 'nearest' });
    } else {
      window.open(engines[engine.value] + encodeURIComponent(query.value.trim()), '_blank', 'noopener,noreferrer');
    }
  };
  document.addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (e.key === '/' && e.target !== query) {
      e.preventDefault();
      query.focus();
      query.select();
    } else if (e.key === 'Escape' && query.value) clearSearch();
  });

  const dialog = $('bookmark-dialog');
  let editing;
  function editLink(item) {
    editing = item;
    $('bookmark-title').textContent = item ? '编辑网址' : '添加网址';
    $('name').value = item?.name || '';
    $('address').value = item?.url || '';
    $('description').value = item?.desc || '';
    $('remove').hidden = !item;
    $('form-error').textContent = '';
    dialog.showModal();
    $('name').focus();
  }
  $('add').onclick = () => editLink();
  $('bookmark').onsubmit = e => {
    e.preventDefault();
    const name = $('name').value.trim();
    const url = webAddress($('address').value);
    if (!name || !url) {
      $('form-error').textContent = !name ? '请填写网站名称。' : '请填写有效的 HTTP 或 HTTPS 网址。';
      $(!name ? 'name' : 'address').focus();
      return;
    }
    if (personal.some(item => item.url === url.href && item !== editing)) {
      $('form-error').textContent = '已添加过该网址，请在「我的收藏」中编辑。';
      return;
    }
    const item = {
      id: editing?.id || 'custom-' + Date.now(), group: 'saved', mark: 'personal',
      name, url: url.href, desc: $('description').value.trim()
    };
    if (editing) personal[personal.indexOf(editing)] = item;
    else personal.unshift(item);
    dialog.close();
    selectCategory('saved');
    if (write('personal', JSON.stringify(personal))) notify(editing ? '网址已更新' : '网址已加入我的收藏');
  };
  $('remove').onclick = () => {
    $('remove-message').textContent = '确定从我的收藏中删除「' + editing.name + '」吗？';
    $('remove-dialog').showModal();
  };
  $('confirm-remove').onclick = () => {
    personal = personal.filter(item => item !== editing);
    $('remove-dialog').close();
    dialog.close();
    render();
    if (write('personal', JSON.stringify(personal))) notify('网址已删除');
  };
  $('about').onclick = () => $('about-dialog').showModal();
  document.querySelectorAll('.close').forEach(button => {
    button.onclick = () => button.closest('dialog').close();
  });
  render();
})();
