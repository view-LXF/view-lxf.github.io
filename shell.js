(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const small = matchMedia('(max-width: 900px)');
  let timer;
  function notify(text) {
    $('toast').textContent = text;
    $('toast').classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => $('toast').classList.remove('show'), 2200);
  }
  function read(key) {
    try {
      const value = JSON.parse(localStorage.getItem('beacon.' + key));
      if (Array.isArray(value)) return value;
    } catch {}
    return [];
  }
  function write(key, value) {
    try {
      localStorage.setItem('beacon.' + key, value);
      return true;
    } catch {
      notify('当前浏览器无法保存，设置仅在本页有效');
      return false;
    }
  }
  function el(tag, name, text) {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function icon(id) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const use = document.createElementNS(svg.namespaceURI, 'use');
    svg.setAttribute('class', 'icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#i-' + id);
    svg.append(use);
    return svg;
  }
  function anchor(text, url, cls) {
    const a = el('a', cls, text);
    a.href = url;
    if (/^https?:/i.test(url)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    }
    return a;
  }
  function control(label, glyph, handler, cls='icon-button') {
    const button = el('button', cls);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.append(icon(glyph));
    button.onclick = handler;
    return button;
  }
  function download(name, url, caption, cls='icon-button') {
    const a = anchor('', url, cls);
    a.download = url.split('/').pop();
    a.title = '下载' + name;
    a.setAttribute('aria-label', a.title);
    a.append(icon('download'));
    if (caption) a.append(el('span','',caption));
    return a;
  }
  const pdf = id => 'downloads/lessons/' + id + '.pdf';
  function setMode(mode) {
    root.dataset.theme = mode === 'day' ? 'day' : 'night';
    for (const k of ['day', 'night']) $(k).setAttribute('aria-pressed', String(k === root.dataset.theme));
  }
  setMode(root.dataset.theme);
  ['day','night'].forEach(mode => {
    $(mode).onclick = () => { setMode(mode); write('theme', mode); };
  });
  window.addEventListener('storage', event => {
    if (event.key === 'beacon.theme') setMode(event.newValue);
  });
  function drawer(open) {
    document.body.classList.toggle('drawer-open', open);
    $('veil').hidden = !open;
    $('sidebar').inert = small.matches && !open;
    document.querySelector('.canvas').inert = open;
    $('toggle-nav').setAttribute('aria-expanded',String(small.matches ? open : !root.dataset.narrow));
    if (open) $('dismiss-nav').focus();
  }
  function closeNav() {
    if (!document.body.classList.contains('drawer-open')) return;
    drawer(false);
    $('toggle-nav').focus({preventScroll:true});
  }
  function showNav() {
    if (small.matches) {drawer(true); return;}
    if (root.dataset.narrow) delete root.dataset.narrow;
    else root.dataset.narrow = 'true';
    write('narrow', root.dataset.narrow ? '1' : '0');
    drawer(false);
  }
  $('toggle-nav').onclick = showNav;
  $('dismiss-nav').onclick = $('veil').onclick = closeNav;
  $('sidebar').addEventListener('click', e => {
    if (e.target.closest('a')) closeNav();
  });
  document.addEventListener('keydown', e => {if (e.key === 'Escape') closeNav();});
  small.addEventListener('change', () => drawer(false));
  drawer(false);
  $('settings').onclick = () => {
    closeNav();
    try { $('enable-intro').checked = localStorage.getItem('beacon.intro') !== 'off'; }
    catch { $('enable-intro').checked = true; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      $('motion-description').textContent = '设备已开启减少动态效果，自动播放已暂停。';
    }
    $('preferences').showModal();
  };
  $('enable-intro').onchange = e => write('intro', e.target.checked ? 'on' : 'off');
  $('replay').onclick = () => {
    $('preferences').close();
    window.playIntro();
  };
  $('about').onclick = () => {closeNav(); $('about-dialog').showModal();};
  for (const id of ['about','settings']) $(id).setAttribute('aria-label',$(id).textContent.trim());
  $('related').addEventListener('click',e=>{if(e.target.closest('a')) $('sample-preview').close();});
  document.querySelectorAll('.close').forEach(button => {
    button.onclick = () => button.closest('dialog').close();
  });
  function preview(filename) {
    const file = window.samples[filename];
    $('sample-title').textContent = file.title;
    $('sample-meta').textContent = filename + '　' + file.size + ' B';
    document.querySelector('.file-source').textContent = file.text;
    const links = window.academy.lessons.filter(l => l.files?.includes(filename));
    $('related').replaceChildren(...links.map(l => anchor(l.title, 'learn.html#' + l.id,'text-button')));
    $('download-file').href = file.url;
    $('download-file').download = filename;
    $('sample-preview').showModal();
  }
  function sampleLink(filename, label) {
    const file = window.samples[filename];
    const button = el('button', 'file-label');
    const copy = el('span','file-caption');
    copy.append(el('strong','',label || file.title),el('small','',filename));
    button.append(icon(file.icon), copy);
    button.title = '预览' + filename;
    button.onclick = () => preview(filename);
    return button;
  }
  function fileRow(filename) {
    const file = window.samples[filename];
    const row = el('div','file-row');
    row.append(sampleLink(filename), download(filename, file.url));
    return row;
  }
  document.querySelector('.skip-main').onclick = e => {
    e.preventDefault();
    $('main').focus();
  };
  addEventListener('hashchange', () => $('sample-preview').close());
  window.beacon = { $, el, anchor, icon, control, download, pdf, preview, sampleLink, fileRow,
    notify, read, write, closeNav, showNav };
})();
