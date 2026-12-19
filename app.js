(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const catalog = window.directory;
  const { tracks, lessons } = window.academy;
  const studyFiles = ['study-guide', 'study-examples'];
  const guides = new Map(lessons.filter(l => l.app).map(l => [l.app, l]));
  const items = new Map();
  const labels = new Map(catalog.groups.map(([id, name]) => [id, name]));
  for (const [group] of catalog.groups) {
    if (group === 'featured' || group === 'saved') continue;
    for (const [id, name, desc, mark, url, tags = '', section, source] of catalog[group]) {
      items.set(id, { id, name, desc, mark, url, tags, group, section, source });
    }
  }
  const vendors = [...items.values()].filter(item => item.section);
  const collection = new Map(catalog.software.map(({id}) => [id, vendors.filter(item => item.section === id)]));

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
    everything: 'folder-search', events: 'file-clock', 'save-drive': 'hard-drive-download', vmware: 'workstation'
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
  const onLibrary = () => /^#downloads(?:\/|$)/.test(location.hash);
  const activeSection = () => {
    const path = location.hash.split('/')[1];
    return collection.has(path) ? path : '';
  };
  const route = () => onLibrary() ? 'downloads' : location.hash === '#learn' ? 'learn' : 'featured';
  let current = route();
  const searchPrompt = '搜索 ' + items.size + ' 项工具与资源';
  query.placeholder = searchPrompt;
  const archiveDigest = '6d7a990dea6a933d9695e6c802411214610244c24b65ad3ec5700f2942cd7772';
  for (const [id, name, symbol] of catalog.groups) {
    const button = element('button', 'category', name);
    button.prepend(icon(symbol));
    button.dataset.group = id;
    button.onclick = () => selectCategory(id);
    $('categories').append(button);
  }
  function showCategory(id) {
    current = id;
    query.value = '';
    render();
  }
  function selectCategory(id, section = '') {
    const hash = id === 'learn' ? '#learn' : section ? '#downloads/' + section : '#downloads';
    if ((id === 'learn' || id === 'downloads') && location.hash !== hash) {
      history.pushState(null, '', hash);
    } else if (id !== 'downloads' && id !== 'learn' && route() !== 'featured') {
      history.replaceState(null, '', location.href.split('#')[0]);
    }
    showCategory(id);
  }
  window.addEventListener('hashchange', () => {
    showCategory(route());
  });
  function updateJump() { $('jump-up').hidden = window.scrollY < 490; }
  window.addEventListener('scroll', updateJump, {passive: true});
  $('jump-up').onclick = () => {
    window.scrollTo({top: 0});
    $('categories').querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
  };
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
  function card(item, showSource = false) {
    const wrap = element('article', 'card');
    if (item.section) wrap.dataset.vendor = item.id;
    const link = element(item.url ? 'a' : 'button', 'destination');
    if (item.url) {
      link.href = item.url;
      if (studyFiles.includes(item.id)) {
        link.download = item.url.split('/').pop();
      } else if (!item.url.startsWith('learn.html#')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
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
    if (item.id === 'security-fix' || studyFiles.includes(item.id)) name.append(icon('download'));
    copy.append(name, element('span', 'desc', desc));
    if (showSource && item.source) {
      const source = element('span', 'source-kind', item.source);
      source.append(icon('arrow-up-right'));
      copy.append(source);
      wrap.classList.add('software-card');
    }
    link.title = [item.name, desc, item.source].filter(Boolean).join(' · ');
    link.append(logo(item.mark), copy);
    wrap.append(link);
    if (showSource && guides.has(item.id)) {
      const guide = guides.get(item.id);
      const tutorial = element('a', 'tutorial text-button', '安装教程');
      tutorial.href = 'learn.html#' + guide.id;
      tutorial.setAttribute('aria-label', item.name + '安装教程');
      wrap.classList.add('has-guide');
      wrap.append(tutorial);
    }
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
  function titleRow(text) {
    const title = element('div', 'library-title');
    title.append(element('h2', '', text), element('span', 'total', vendors.length + ' 项'));
    return title;
  }
  function openSection(id) {
    selectCategory('downloads', id);
    const heading = $('library-header');
    heading.scrollIntoView({block: 'start'});
    heading.querySelector('[aria-pressed=true]').focus({preventScroll: true});
  }
  function buildIndex() {
    const index = $('software-index');
    const title = titleRow('软件工具速查');
    const more = element('button', 'text-button', '进入下载中心');
    more.append(icon('arrow-right'));
    more.onclick = () => openSection('');
    title.append(more);
    index.append(title);
    const rows = element('div', 'index-rows');
    for (const section of catalog.software) {
      const line = element('div', 'index-row');
      const button = element('button', 'index-label', section.name);
      button.prepend(icon(section.icon));
      button.title = '查看' + section.name + '分类';
      button.onclick = () => openSection(section.id);
      const links = element('div', 'index-links');
      for (const item of collection.get(section.id)) {
        const link = element('a', '', item.name);
        link.href = item.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.title = item.desc + ' · ' + item.source;
        links.append(link);
      }
      line.append(button, links);
      rows.append(line);
    }
    index.append(rows);
  }
  function renderLibrary() {
    const selected = activeSection();
    const fragment = document.createDocumentFragment();
    if (!selected) fragment.append(packagePanel(items.get('security-fix')));
    const header = element('div', 'library-header');
    header.id = 'library-header';
    const title = titleRow('软件工具库');
    const filters = element('div', 'filters');
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', '按用途筛选');
    const options = [{id: '', name: '全部', count: vendors.length}, ...catalog.software];
    for (const option of options) {
      const filter = element('button', 'filter', option.name);
      filter.append(element('span', '', option.count));
      filter.dataset.section = option.id;
      filter.setAttribute('aria-pressed', String(selected === option.id));
      filter.onclick = () => {
        const before = header.getBoundingClientRect().top;
        selectCategory('downloads', option.id);
        const after = $('library-header').getBoundingClientRect().top;
        window.scrollBy(0, after - Math.max(12, before));
        $('library-header').querySelector('[aria-pressed=true]').focus({preventScroll:true});
      };
      filters.append(filter);
    }
    if (selected) {
      const goSkill = element('button', 'text-button', '下载 security-fix');
      goSkill.prepend(icon('download'));
      goSkill.onclick = () => {
        selectCategory('downloads');
        $('skill-download').focus({preventScroll:true});
        document.querySelector('.package').scrollIntoView({block:'nearest'});
      };
      title.append(goSkill);
    }
    header.append(title, filters);
    fragment.append(header);
    for (const section of catalog.software) {
      if (selected && selected !== section.id) continue;
      const h3 = element('h3', 'section-heading', section.name);
      h3.prepend(icon(section.icon));
      fragment.append(h3, ...collection.get(section.id).map(item => card(item, true)));
    }
    grid.replaceChildren(fragment);
  }
  buildIndex();
  for (const track of tracks) {
    const entry = element('a', '', track.name);
    entry.prepend(icon(track.icon));
    entry.href = 'learn.html#' + track.id;
    $('course-links').append(entry);
  }
  function banner() {
    const done = new Set(read('lessons'));
    const count = lessons.filter(l => done.has(l.id)).length;
    $('course-total').textContent = count ? count + ' / ' + lessons.length + ' 课' : lessons.length + ' 课';
    $('resume').textContent = !count ? '开始学习' : count === lessons.length ? '复习课程' : '继续学习';
  }
  banner();
  window.addEventListener('pageshow', banner);
  window.addEventListener('storage', banner);
  function renderLessons() {
    const list = document.createDocumentFragment();
    for (const track of tracks) {
      const heading = element('h3', 'section-heading', track.name);
      heading.prepend(icon(track.icon));
      list.append(heading, ...track.lessons.map(l => card(items.get('lesson-' + l.id))));
    }
    const offline = element('div', 'material-pair');
    offline.append(...studyFiles.map(id => card(items.get(id))));
    const filesTitle = element('h3', 'section-heading', '配套资料');
    filesTitle.prepend(icon('files'));
    list.append(filesTitle, offline);
    const heading = element('h3', 'section-heading', '延伸阅读');
    heading.prepend(icon('library'));
    const links = catalog.learn.filter(row => !row[0].startsWith('lesson-') && !studyFiles.includes(row[0]));
    list.append(heading, ...links.map(row => card(items.get(row[0]))));
    grid.replaceChildren(list);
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
        return terms.every(term => searchText.includes(term) ||
          searchText.replace(/[\s.-]/g, '').includes(term.replace(/[\s.-]/g, '') || term));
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
    $('software-index').hidden = current !== 'featured' || !!words;
    $('academy').hidden = !!words || !['featured', 'learn'].includes(current);
    if (current === 'downloads' && !words) {
      renderLibrary();
    } else if (current === 'learn' && !words) {
      renderLessons();
    } else {
      grid.replaceChildren(...matches.map(item => card(item, !!words || current === 'saved')));
      if (!matches.length) grid.append(empty(!!words));
    }
    updateJump();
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
    query.placeholder = engine.value === 'local' ? searchPrompt : '使用' + name + '搜索';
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
