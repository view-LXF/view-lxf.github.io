(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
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
    a.setAttribute('aria-label', caption==='下载 ZIP'?'下载 ZIP · '+name:a.title);
    a.append(icon('download'));
    if (caption) a.append(el('span','',caption));
    return a;
  }
  const pdf = id => 'downloads/lessons/' + id + '.pdf';

  const {lessons} = window.academy;
  function setMode(mode) {
    root.dataset.theme=mode==='night'?'night':'day';
    const dark=root.dataset.theme==='night';
    for(const button of [$('mode'),$('view-mode')]){
      button.title=dark?'切换浅色模式':'切换深色模式';
      button.setAttribute('aria-label',button.title);
      button.replaceChildren(icon(dark?'sun':'moon'));
    }
  }
  setMode(root.dataset.theme);
  $('mode').onclick=$('view-mode').onclick=()=>{
    setMode(root.dataset.theme==='night'?'day':'night');
    write('theme',root.dataset.theme);
  };
  window.addEventListener('storage',e=>{
    if(e.key==='beacon.theme')setMode(e.newValue);
  });
  function menu(open){
    $('menu').hidden=!open;
    $('more').setAttribute('aria-expanded',String(open));
    if(open)$('menu').firstElementChild.focus({preventScroll:true});
  }
  $('more').onclick=()=>menu($('menu').hidden);
  document.addEventListener('click',e=>{
    if(!e.target.closest('#more'))menu(false);
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('#more,#menu'))menu(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!$('menu').hidden){menu(false);$('more').focus();e.preventDefault();}
  });
  $('settings').onclick=()=>{
    try{$('enable-intro').checked=localStorage.getItem('beacon.intro')!=='off';}
    catch{$('enable-intro').checked=true;}
    $('motion-description').textContent=matchMedia('(prefers-reduced-motion: reduce)').matches?
      '设备已开启减少动态效果，自动播放已暂停。':'打开新标签页或刷新时播放，可按 Esc 跳过。';
    const completed=lessons.filter(l=>read('lessons').includes(l.id)).length;
    $('summary').textContent='已完成 '+completed+' / '+lessons.length+' 课';
    $('reset').disabled=!completed;
    $('preferences').showModal();
  };
  $('enable-intro').onchange=e=>write('intro',e.target.checked?'on':'off');
  $('replay').onclick=()=>{$('preferences').close();window.playIntro();};
  $('about').onclick=$('help-link').onclick=()=>$('about-dialog').showModal();
  $('reset').onclick=()=>$('reset-dialog').showModal();
  $('confirm-reset').onclick=()=>{
    if(write('lessons','[]')) {
      $('reset-dialog').close();
      $('preferences').close();
      dispatchEvent(new CustomEvent('lesson-update',{detail:'cleared'}));
      notify('已清除学习进度');
    }
  };
  for(const button of document.querySelectorAll('.close')){
    button.onclick=()=>button.closest('dialog').close();
  }
  const sampleURL=filename=>'#file/'+encodeURIComponent(filename);
  function fileRow(filename) {
    const file=window.samples[filename];
    const line=anchor('',sampleURL(filename),'file-row');
    line.append(el('span','',file.title),el('small','',filename),icon('eye'));
    return line;
  }
  function bookmarked(id){return read('saved').includes(id);}
  function updateBookmark(button,id,name){
    const active=bookmarked(id);
    button.title=(active?'取消收藏':'收藏')+name;
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(active));
    button.onclick=()=>{
      const saved=new Set(read('saved'));
      const removed=saved.delete(id);
      if(!removed)saved.add(id);
      if(write('saved',JSON.stringify([...saved]))){
        updateBookmark(button,id,name);
        notify(removed?'已取消收藏':'已加入收藏');
        dispatchEvent(new Event('saves-changed'));
      }
    };
  }
  document.querySelector('.skip-main').onclick=e=>{e.preventDefault();$('main').focus();};
  window.beacon={ $, el, anchor, icon, control, download, pdf, fileRow, notify, read, write, updateBookmark, sampleURL };
})();
