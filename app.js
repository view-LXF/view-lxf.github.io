(() => {
  'use strict';
  const { $, el, anchor, icon, control, download, pdf, notify, read, write, preview, fileRow } = window.beacon;
  const element = el;
  const catalog = window.directory;
  const { lessons, tracks } = window.academy;
  const guides = new Map(lessons.filter(l => l.app).map(l => [l.app, l]));
  const courses = new Map(lessons.map(l => ['lesson-' + l.id, l]));
  const items = new Map();
  const groups = new Map(catalog.groups.map(([id, title, glyph]) => [id,{title, glyph}]));
  groups.set('reading', {title:'延伸阅读', glyph:'library'});
  for (const [group] of groups) {
    if (['featured', 'saved', 'reading'].includes(group)) continue;
    for (const [id,name,desc,mark,url,tags='',section,source] of catalog[group]) {
      const course = courses.get(id);
      const kind = group === 'learn' && !course ? 'reading' : group;
      items.set(id, {id, name, desc, mark, url, tags, section, source, group:kind, course});
    }
  }
  // Keep earlier bookmarks useful, pointing to the individual materials.
  const legacy = new Map([
    ['study-guide', {id:'study-guide', name:'单篇讲义目录', desc:'分别查看与下载各课 PDF', mark:'book', group:'learn', url:'#learn'}],
    ['study-examples', {id:'study-examples', name:'练习文件目录', desc:'单独预览与下载练习文件', mark:'files', group:'samples', url:'#samples'}]
  ]);
  const vendors = [...items.values()].filter(item => item.section);
  const primary = $('primary');
  const support = $('support');
  const query = $('query');
  const engine = $('engine');
  const digest = '6d7a990dea6a933d9695e6c802411214610244c24b65ad3ec5700f2942cd7772';
  const byGroup = id => [...items.values()].filter(v => v.group === id);
  const trackById = new Map(tracks.map(t => [t.id,t]));
  const groupsForNav = [
    ['', 'featured', 'saved'],
    ['工具', 'downloads', 'tools'],
    ['学习', 'learn', 'samples', 'reading'],
    ['参考', 'news', 'defense', 'standards']
  ];
  let current, section, done, saved, personal;
  let activeTrack = 'basics';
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

  function sync() {
    done = new Set(read('lessons').filter(id => courses.has('lesson-'+id)));
    saved = new Set(read('saved').filter(id => items.has(id) || legacy.has(id)));
    personal = read('personal').filter(v => typeof v?.id === 'string' && typeof v.name === 'string' &&
      typeof v.url === 'string' && webAddress(v.url)).map(v => ({
        id:v.id, name:v.name, url:webAddress(v.url).href, desc:String(v.desc || ''), group:'saved', mark:'personal'
      }));
  }
  sync();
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


  function buildNav() {
    for (const [caption, ...ids] of groupsForNav) {
      const nav = el('div','nav-block');
      if (caption) nav.append(el('span','nav-label', caption));
      for (const id of ids) {
        const {title, glyph} = groups.get(id);
        const link = anchor('', '#'+id,'category');
        link.dataset.group = id;
        link.title = title;
        link.setAttribute('aria-label',title);
        link.append(icon(glyph),el('span','',title));
        if (['learn','downloads','saved'].includes(id)) link.append(el('small','tally'));
        link.onclick = event => {
          if (event.ctrlKey || event.shiftKey || event.metaKey) return;
          event.preventDefault();
          selectCategory(id);
        };
        nav.append(link);
      }
      $('categories').append(nav);
    }
  }
  function counters() {
    for (const [group,num] of [['learn',lessons.length],['downloads',vendors.length],['saved',saved.size+personal.length]]) {
      const count = document.querySelector('[data-group="'+group+'"] .tally');
      count.textContent = num;
      count.hidden = !num;
    }
  }
  function route() {
    const [name, sub] = location.hash.slice(1).split('/');
    current = groups.has(name) ? name : 'featured';
    section = current === 'downloads' && catalog.software.some(s => s.id === sub) ? sub : '';
    if (current === 'learn') activeTrack = trackById.has(sub) ? sub : 'all';
    else if (current === 'featured') activeTrack = trackById.has(sub) ? sub : 'basics';
    query.value = '';
    render();
  }
  function selectCategory(id, sub='') {
    const path = id === 'featured' && !sub ? location.pathname :
      '#' + id + (sub ? '/' + sub : '');
    if (path !== (location.hash || location.pathname)) history.pushState(null,'',path);
    route();
    window.scrollTo(0,0);
  }
  function favoriteButton(item) {
    const button = control('', 'star', () => {
      const removed = saved.delete(item.id);
      if (!removed) saved.add(item.id);
      if (write('saved',JSON.stringify([...saved]))) notify(removed ? '已取消收藏' : '已加入我的收藏');
      counters();
      refresh();
      if (current === 'saved' && !words()) render();
    },'icon-button favorite');
    function refresh() {
      const active = saved.has(item.id);
      button.title = (active ? '取消收藏' : '收藏') + item.name;
      button.setAttribute('aria-label',button.title);
      button.setAttribute('aria-pressed',String(active));
    }
    refresh();
    return button;
  }
  function heading(text, url, caption, title=false) {
    const h = el('div', 'title-row');
    h.append(el(title ? 'h1' : 'h2','',text));
    if (url) {
      const link = anchor(caption,url,'more');
      link.append(icon('chevron-right'));
      h.append(link);
    }
    return h;
  }
  function destination(item) {
    if (item.group === 'samples' && item.url.startsWith('downloads/')) {
      return control('预览'+item.name, item.mark, () => preview(item.url.split('/').pop()), 'destination');
    }
    if (item.url) return anchor('',item.url,'destination');
    const btn = el('button','destination');
    btn.onclick = () => item.id === 'security-fix' ? showSkill() : window.openLocalTool(item.id);
    return btn;
  }
  function showSkill() {
    $('copy-prompt').textContent = '复制';
    $('skill-dialog').showModal();
  }
  $('manual-check').onclick = () => {
    $('skill-dialog').close();
    window.openLocalTool('hash',digest);
  };

  function row(item) {
    const box = el('div','resource');
    box.dataset.id = item.id;
    const link = destination(item);
    const copy = el('span','item-copy');
    const title = el('strong','item-title',item.name);
    if (item.course && done.has(item.course.id)) {
      const badge = el('span','finished');
      badge.append(icon('circle-check'));
      badge.title = '已完成';
      badge.setAttribute('aria-label','已完成');
      title.append(badge);
    }
    const file = item.group === 'samples' && item.url.startsWith('downloads/') ? item.url.split('/').pop() : null;
    const detail = file || item.desc || new URL(item.url).hostname;
    copy.append(title, el('span','item-desc',detail));
    link.title = item.name + ' · ' + detail;
    link.replaceChildren(logo(item.mark),copy);
    if (item.url && link.target === '_blank') link.append(icon('arrow-up-right'));
    const actions = el('div','item-actions');
    if (file) {
      actions.append(el('span','format',file.split('.').pop().toUpperCase()), download(file,item.url));
    } else if (item.course) {
      actions.append(download(item.name + '单篇 PDF',pdf(item.course.id),'PDF','pdf-action'));
    } else if (item.id === 'security-fix') {
      actions.append(download('security-fix ZIP','downloads/security-fix.zip','ZIP','pdf-action'));
    } else if (item.section) {
      if (guides.has(item.id)) actions.append(anchor('安装教程', 'learn.html#'+guides.get(item.id).id, 'text-button tutorial'));
      const official = anchor(item.source, item.url,'more vendor-link');
      official.append(icon('arrow-up-right'));
      actions.append(official);
    }
    actions.append(item.group === 'saved' ?
      control('编辑'+item.name,'pencil',()=>editLink(item)) : favoriteButton(item));
    box.append(link,actions);
    return box;
  }
  function list(data) {
    const block = el('div','rows');
    block.append(...data.map(row));
    return block;
  }
  function trackTabs() {
    const tabs = el('nav','tabs');
    tabs.setAttribute('aria-label','选择课程分类');
    for (const tab of [...(current==='learn' ? [{id:'all',name:'全部'}] : []), ...tracks]) {
      const a = anchor(tab.name, '#'+current+(tab.id==='all'?'':'/'+tab.id),'tab');
      if (activeTrack===tab.id) a.setAttribute('aria-current','page');
      tabs.append(a);
    }
    return tabs;
  }
  function coursesPane(isHome) {
    const panel = el('section','course-section');
    panel.append(heading('学习资料', isHome?'#learn':'#samples',isHome?'全部课程':'练习文件',!isHome));
    panel.append(trackTabs());
    for (const track of tracks) {
      if (activeTrack !== 'all' && activeTrack !== track.id) continue;
      if (activeTrack === 'all') panel.append(el('h3','subhead',track.name));
      panel.append(list(track.lessons.map(l => items.get('lesson-'+l.id))));
    }
    return panel;
  }
  function showHome() {
    const shortcuts = el('section','shortcuts');
    shortcuts.append(heading('常用工具','#downloads','下载中心',true));
    const rack = el('div','rack');
    for (const [key, label] of catalog.featured) {
      const item = items.get(key);
      const link = destination(item);
      link.title = item.name+' · '+item.desc;
      link.append(logo(item.mark),el('span','shortcut-label',label));
      rack.append(link);
    }
    shortcuts.append(rack);
    primary.append(shortcuts,coursesPane(true));
  }
  function downloads() {
    primary.append(heading('下载中心','#tools','实用工具',true));
    if (!section) {
      const feature = el('section','skill');
      const top = el('div','skill-head');
      top.append(logo('skill'),el('h2','','security-fix'),el('span','format','Codex Skill'),favoriteButton(items.get('security-fix')));
      const links=el('div','skill-actions');
      const down = download('security-fix ZIP','downloads/security-fix.zip','下载 ZIP','primary');
      down.id = 'skill-download';
      const manual = control('安装与使用','book-open',showSkill,'text-button');
      manual.id='skill-manual';
      manual.append('安装与使用');
      const verify = control('校验下载文件','file-check-2',()=>window.openLocalTool('hash',digest),'text-button');
      verify.id='skill-verify';
      verify.append('校验文件');
      links.append(down,manual,verify);
      feature.append(top,el('p','','整理已知修复工单，核对 JUnit 测试结果，生成中文交接报告。'),links);
      primary.append(feature);
    }
    const filters = el('nav','filters');
    filters.setAttribute('aria-label','软件分类');
    for (const {id,name} of [{id:'',name:'全部软件'},...catalog.software]) {
      const button = anchor(name, '#downloads'+(id?'/'+id:''),'filter');
      button.dataset.section = id;
      if (section === id) button.setAttribute('aria-current','page');
      filters.append(button);
    }
    primary.append(filters);
    for (const v of catalog.software) {
      if (section && v.id!==section) continue;
      const h=el('h3','subhead',v.name);
      h.append(el('span','',v.count));
      primary.append(h,list(vendors.filter(item=>item.section===v.id)));
    }
  }
  function updateClock(){
    const now=new Date();
    if (!$('clock')) return;
    $('clock').dateTime = now.toISOString();
    $('clock').textContent = [now.getHours(),now.getMinutes()].map(n => String(n).padStart(2,'0')).join(':');
    $('date').textContent = (now.getMonth()+1)+'月'+now.getDate()+'日　星期'+'日一二三四五六'[now.getDay()];
  }
  function continueStudy() {
    const next = lessons.find(l => !done.has(l.id));
    const section = el('section', 'continue');
    const title = heading('学习进度');
    const status = el('span','fraction');
    status.append(el('strong','',done.size), ' / '+lessons.length);
    title.append(status);
    const meter = el('progress');
    meter.max = lessons.length;
    meter.value = done.size;
    meter.setAttribute('aria-label','已完成课程');
    const current = next || lessons[0];
    const resume = anchor('', 'learn.html#'+current.id,'continue-link');
    resume.append(icon('circle-play'),el('span','',current.title),el('strong','',!next?'复习':done.size?'继续':'开始'));
    section.append(title,meter,resume);
    return section;
  }
  function samplesPane() {
    const section = el('section','recent-files');
    section.append(heading('练习文件','#samples','全部'));
    for (const sample of catalog.samples.slice(0,4)) section.append(fileRow(sample[4].split('/').pop()));
    return section;
  }
  function toolsPane() {
    const section = el('section','quick-tools');
    section.append(heading('实用工具','#tools','全部'));
    for (const item of byGroup('tools')) {
      const btn = destination(item);
      btn.append(logo(item.mark),el('span','',item.name),icon('chevron-right'));
      section.append(btn);
    }
    return section;
  }
  function sidebar(){
    support.replaceChildren();
    const clockPanel = el('section','harbor');
    clockPanel.innerHTML = window.harbor;
    support.append(clockPanel);
    updateClock();
    if (current === 'featured' || current === 'learn') {
      support.append(continueStudy(),samplesPane());
    } else if (current === 'samples') {
      support.append(continueStudy(),toolsPane());
    } else if (current === 'tools') {
      support.append(samplesPane());
    } else support.append(toolsPane(),continueStudy());
  }
  function words() {return engine.value === 'local' ? query.value.trim().toLowerCase() : '';}
  function matches(keywords) {
    const terms = keywords.split(/\s+/);
    return [...items.values(),...personal].filter(item=>{
      const text = [item.name,item.desc,item.tags,item.course?'课程 教程 PDF 讲义 单篇':'',item.url,groups.get(item.group).title].join(' ').toLowerCase();
      return terms.every(term => text.includes(term) || text.replace(/[\s.-]/g,'').includes(term.replace(/[\s.-]/g,'') || term));
    });
  }
  function empty(search) {
    const card=el('div','empty');
    const btn=el('button','secondary',search?'清空搜索':'添加网址');
    btn.onclick=search ? clearSearch : ()=>editLink();
    card.append(icon(search?'search-x':'star'),el('h2','',search?'没有找到相关资源':'还没有收藏'),
      el('p','hint',search?'换个更短的关键词试试。':'点击资料或工具旁的星标，下次就能在这里找到。'),btn);
    return card;
  }
  function render(){
    const key=words();
    for (const category of document.querySelectorAll('.category')){
      if (!key && category.dataset.group===current) category.setAttribute('aria-current','page');
      else category.removeAttribute('aria-current');
    }
    counters();
    $('clear').hidden = !query.value;
    $('shortcut').hidden = !!query.value;
    $('go').hidden = engine.value==='local';
    document.title = (key?'搜索':groups.get(current).title)+' · 网安灯塔';
    primary.replaceChildren();
    if (key) {
      const data=matches(key);
      const h=heading('搜索结果','','',true);
      const n=el('span','total',data.length+' 项');
      n.setAttribute('role','status');
      const reset=el('button','text-button','退出搜索');
      reset.id='back';
      reset.onclick=clearSearch;
      h.append(n,reset);
      primary.append(h,data.length?list(data):empty(true));
    } else if (current==='featured') showHome();
    else if (current==='learn') primary.append(coursesPane(false));
    else if (current==='downloads') downloads();
    else {
      const data = current==='saved' ? [...personal,...[...saved].reverse().map(id=>items.get(id)||legacy.get(id))] : byGroup(current);
      primary.append(heading(groups.get(current).title,'','',true));
      const hints={samples:'点文件名可预览内容，下载键只保存对应文件。',saved:'收藏和个人网址保存在当前浏览器。',tools:'文件和文本只在当前浏览器中处理。'};
      if (hints[current] && data.length) primary.append(el('p','caption',hints[current]));
      primary.append(data.length?list(data):empty(false));
    }
    sidebar();
    $('jump-up').hidden=scrollY<500;
  }
  function clearSearch() {
    query.value='';
    query.focus();
    render();
  }
  $('clear').onclick=clearSearch;
  query.oninput=()=>{render();window.scrollTo(0,0);};
  const engines={baidu:'https://www.baidu.com/s?wd=',bing:'https://www.bing.com/search?q=',google:'https://www.google.com/search?q='};
  engine.onchange=()=>{
    const label=engine.selectedOptions[0].textContent;
    $('provider-name').textContent=label;
    query.placeholder=engine.value==='local'?'搜索工具、教程、练习文件':'使用'+label+'搜索';
    render();
    query.focus();
  };
  $('search').onsubmit=e=>{
    e.preventDefault();
    if (!query.value.trim()) {query.focus();return;}
    if (engine.value==='local') {
      render();
      primary.querySelector('.destination, .empty button')?.focus();
    } else window.open(engines[engine.value]+encodeURIComponent(query.value.trim()),'_blank','noopener,noreferrer');
  };
  document.addEventListener('keydown',e=>{
    if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
    if (e.key==='/' && e.target!==query) {e.preventDefault();query.focus();query.select();}
    else if (e.key==='Escape' && query.value) clearSearch();
  });
  $('jump-up').onclick=()=>{window.scrollTo(0,0);$('main').focus({preventScroll:true});};
  window.addEventListener('scroll',()=>{$('jump-up').hidden=scrollY<500;},{passive:true});
  setInterval(updateClock,5000);
  window.addEventListener('hashchange',()=>{
    const before = current;
    const y = window.scrollY;
    route();
    const preserve = before === current && ['learn','featured'].includes(current);
    const top = preserve ? Math.min(y, document.querySelector('.course-section').offsetTop - document.querySelector('.toolbar').offsetHeight - 12) : 0;
    window.scrollTo(0,Math.max(0,top));
  });
  window.addEventListener('pageshow',event=>{if(event.persisted){sync();render();}});
  window.addEventListener('storage',event=>{
    if (['beacon.saved','beacon.personal','beacon.lessons',null].includes(event.key)) {sync();render();}
  });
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

  buildNav();
  route();
})();
