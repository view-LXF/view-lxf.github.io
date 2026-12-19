(() => {
  'use strict';
  const { $, el, anchor, icon, control, download, pdf, notify, read, write, updateBookmark, sampleURL } = window.beacon;
  const catalog = window.directory;
  const { lessons, tracks, paths } = window.academy;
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
  const query = $('query');
  const engine = $('engine');
  const digest = '6d7a990dea6a933d9695e6c802411214610244c24b65ad3ec5700f2942cd7772';
  const byGroup = id => [...items.values()].filter(v => v.group === id);
  const pathById = new Map(paths.map(path=>[path.id,path]));
  const currentPath = () => current==='learn' && !words() ? pathById.get(section) : null;
  const trackById = new Map(tracks.map(t => [t.id,t]));

  const manuals=window.manual;
  groups.set('project',{title:'项目文档'});
  for(const doc of manuals){
    const id='manual-'+doc.key;
    items.set(id,{id,group:'project',name:doc.title,desc:doc.desc,url:'#skill/'+doc.key,tags:'项目文档 security-fix Skill '+doc.key});
  }
  groups.set('games',{title:'游戏大厅'});
  for(const game of window.arcade.entries)items.set(game.id,game);
  const titles={learn:'学习文库',games:'游戏大厅',downloads:'工具导航',samples:'练习文件',reading:'参考资料',saved:'我的收藏'};
  const pageGroup=id=>['tools','downloads'].includes(id)?'downloads':
    ['reading','news','defense','standards'].includes(id)?'reading':
    ['saved','samples','games'].includes(id)?id:'learn';
  const filters={
    learn:[['','全部'],['paths','学习路线'], ...tracks.map(t=>[t.id,t.name]),['project','项目文档']],
    reading:[['reading','延伸阅读'],['news','安全资讯'],['defense','防护指南'],['standards','标准规范']],
    downloads:[['downloads','软件目录'],['tools','实用工具']],
    samples:[['','全部'],['notes','笔记'],['records','日志与报告'],['lists','配置清单'],['archive','解压示例']],
    games:[],
    saved:[['','全部'],['docs','文档'],['links','网址'],['games','游戏']]
  };
  let current='learn',section='',page='learn',done,saved,personal;
  let activeIndex=true,previousIndex='#learn';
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

  function flag(item) {
    const button=control('收藏','star',null,'icon-button favorite');
    updateBookmark(button,item.id,item.name);
    return button;
  }
  function number(index){return String(index+1).padStart(2,'0');}
  function row(item,index){
    const line=el('div','entry');
    line.dataset.id=item.id;
    const sample=item.group==='samples'&&item.url?.startsWith('downloads/');
    const file=sample?item.url.split('/').pop():'';
    const isCourse=!!item.course;
    const skill=item.id==='security-fix';
    const path=currentPath();
    const lessonURL=isCourse?item.course.id+(path?'/'+path.id:''):'';
    const url=sample?sampleURL(file):isCourse?'#lesson/'+lessonURL:skill?'#skill/overview':item.url;
    const link=url?anchor('',url,'entry-main'):el('button','entry-main');
    if(!url)link.onclick=()=>window.openLocalTool(item.id);
    const serial=el('span','ordinal',number(index));
    if(isCourse&&done.has(item.course.id)){
      serial.classList.add('complete');
      serial.title='已完成';
      serial.replaceChildren(icon('check'));
    }
    const title=el('span','entry-title',item.name);
    const sub=el('span','entry-desc',sample?file:item.desc||new URL(item.url,location.href).hostname);
    link.append(serial,title,sub);
    if(link.target==='_blank'){
      title.append(icon('arrow-up-right'));
      link.title='打开'+item.name+' · '+new URL(item.url).hostname;
    }else link.title='打开'+item.name;
    const buttons=el('div','entry-actions');
    if(isCourse){
      const open=anchor('PDF','#pdf/'+lessonURL,'pdf-link');
      open.setAttribute('aria-label','在线查看'+item.name+' PDF');
      open.title='在线查看 PDF';
      open.prepend(icon('file-text'));
      buttons.append(open);
    } else if(sample) {
      buttons.append(anchor('预览',url,'sub-link'));
    } else if(skill) {
      buttons.append(download('security-fix.zip','downloads/security-fix.zip','ZIP','pdf-link'));
    } else if(guides.has(item.id)) {
      buttons.append(anchor('安装教程','#lesson/'+guides.get(item.id).id,'sub-link'));
    } else if(item.group==='games'){
      buttons.append(anchor('开始游戏',url,'sub-link'));
    } else if(item.section){
      buttons.append(el('span','vendor-kind',item.source));
    } else if(item.group==='project'){
      buttons.append(el('span','vendor-kind','security-fix'));
    } else if(item.group==='tools') {
      buttons.append(el('span','vendor-kind','本地工具'));
    }
    buttons.append(item.group==='saved'?control('编辑'+item.name,'pencil',()=>editLink(item)):flag(item));
    line.append(link,buttons);
    return line;
  }
  function words(){return engine.value==='local'?query.value.trim().toLowerCase():'';}
  function matches(keywords) {
    const normalize=s=>s.toLowerCase().replace(/[\s._-]/g,'');
    const terms=keywords.split(/\s+/);
    const ranked=[];
    for(const item of [...items.values(),...personal]){
      const course=item.course;
      const project=item.group==='project'?manuals.find(d=>d.key===item.id.slice(7)):null;
      const example=item.group==='samples'?window.samples[item.url.split('/').pop()]:null;
      const url=item.url||'';
      const fields=[
        item.name,
        [item.desc,item.tags,groups.get(item.group).title,project?.full,
          course?'课程 讲义 PDF 学习手册 学习路线 '+paths.find(path=>path.ids.includes(course.id))?.title:'',url.split('/').pop()].join(' '),
        [course?.intro,course?.steps.flat(),course?.check,course?.quiz.flat(),course?.sample,
          course?.command,course?.refs.map(([name])=>name),course?.faq?.map(([q,a])=>q+' '+a),window.exercises.searchText(course?.id),
          project?.html.replace(/<[^>]+>/g,' '),example?.text,
          keywords.includes('://')?url:url.replace(/^https?:\/\//,'')].join(' ')
      ].map(value=>[value.toLowerCase(),normalize(value)]);
      let score=0;
      for(const term of terms){
        const word=normalize(term);
        const index=fields.findIndex(([raw,key])=>raw.includes(term)||(word&&key.includes(word)));
        if(index===-1){score=-1;break;}
        score+=[12,4,1][index];
      }
      if(score>0)ranked.push({item,score});
    }
    return ranked.sort((a,b)=>b.score-a.score).map(r=>r.item);
  }
  function resultSet(){
    if(words())return matches(words());
    if(current==='saved'){
      const savedItems=[...personal,...[...saved].reverse().map(id=>items.get(id)||legacy.get(id))];
      if(!section)return savedItems;
      const isDoc=v=>['project','samples','learn'].includes(v.group);
      return savedItems.filter(item=>section==='docs'?isDoc(item):section==='games'?item.group==='games':!isDoc(item)&&item.group!=='games');
    }
    if(current==='learn'){
      if(section==='paths')return [];
      if(currentPath())return currentPath().ids.map(id=>items.get('lesson-'+id));
      if(section==='project')return byGroup('project');
      if(trackById.has(section))return byGroup('learn').filter(r=>r.course.track.id===section);
      return [...byGroup('learn'),...byGroup('project')];
    }
    if(current==='samples'){
      const buckets={notes:['note-1','note-2','digest-data'],records:['web-data','rollout-data','events-data','test-data','log-data'],lists:['role-data','inventory-data'],archive:['zip-demo']};
      return byGroup('samples').filter(v=>!buckets[section]||buckets[section].includes(v.id));
    }
    if(current==='downloads' && section)return vendors.filter(i=>i.section===section);
    return byGroup(current);
  }
  function pathProgress(path){
    const passed=path.ids.filter(id=>done.has(id)).length;
    const progress=el('span','path-progress');
    const text=el('span','',passed+'/'+path.ids.length+' 课');
    text.setAttribute('aria-label','已完成 '+passed+' 课，共 '+path.ids.length+' 课');
    const meter=el('span','path-meter');
    meter.setAttribute('aria-hidden','true');
    for(const id of path.ids)meter.append(el('i',done.has(id)?'filled':''));
    progress.append(text,meter);
    return progress;
  }
  function pathList(list){
    list.classList.add('path-list');
    for(const [index,path] of paths.entries()){
      const line=anchor('','#learn/'+path.id,'entry path-row');
      const details=el('span','path-copy');
      details.append(el('span','entry-title',path.title),el('span','entry-desc',path.desc));
      line.append(el('span','ordinal',number(index)),details,pathProgress(path),icon('chevron-right'));
      list.append(line);
    }
  }
  function pathHeader(path){
    const intro=el('section','path-header');
    const head=el('div','path-top');
    const back=anchor('全部路线','#learn/paths','text-button');
    back.prepend(icon('arrow-left'));
    const next=path.ids.find(id=>!done.has(id));
    const caption=!next?'重新阅读':path.ids.some(id=>done.has(id))?'继续学习':'开始学习';
    const action=anchor(caption,'#lesson/'+(next||path.ids[0])+'/'+path.id,'text-button path-start');
    action.append(icon('arrow-right'));
    head.append(back,pathProgress(path),action);
    intro.append(head,el('h2','',path.title),el('p','',path.desc));
    return intro;
  }
  function tabs(){
    const block=el('div','bar');
    const nav=el('nav','tabs');
    nav.setAttribute('aria-label',titles[page]+'分类');
    const whole=['reading','downloads'].includes(page);
    if(!whole)nav.classList.add(page+'-tabs');
    const active=whole?current:currentPath()?'paths':section;
    const short={paths:'路线',basics:'入门',install:'安装',practice:'练习',project:'文档',records:'报告',lists:'清单',archive:'解压'};
    for(const [key,text] of filters[page]){
      const url=whole?key:page+(key?'/'+key:'');
      const link=anchor(text,'#'+url,'tab');
      if(!whole&&short[key]){
        link.replaceChildren(el('span','full-tab',text),el('span','short-tab',short[key]));
        link.setAttribute('aria-label',text);
      }
      if(active===key)link.setAttribute('aria-current','page');
      nav.append(link);
    }
    block.append(nav);
    if (current==='downloads'){
      const select=el('select','filter');
      select.setAttribute('aria-label','软件分类');
      for(const area of [{id:'',name:'全部分类'},...catalog.software])select.add(new Option(area.name,area.id));
      select.value=section;
      select.onchange=()=>{location.hash='#downloads'+(select.value?'/'+select.value:'');};
      block.append(select);
    }else if(page==='saved'){
      const add=control('添加网址','plus',()=>editLink(),'text-button compact-add');add.append('添加网址');block.append(add);
    }else if(page==='learn'&&section!=='paths'&&!currentPath()){
      const resume=anchor((done.size?'继续学习':'开始学习'),'#lesson/resume','resume');
      if(done.size)resume.prepend(el('span','fraction',done.size+'/'+lessons.length));
      if(done.size===lessons.length)resume.textContent='重新阅读';
      resume.append(icon('arrow-right'));
      block.append(resume);
    }
    return block;
  }

  function render(){
    const searching=!!words();
    $('headline').textContent=searching?'搜索结果':titles[page];
    $('continue-mobile').hidden=searching||page!=='learn'||section==='paths'||!!currentPath()||!done.size||done.size===lessons.length;
    $('clear').hidden=!query.value;
    $('shortcut').hidden=!!query.value;
    $('go').hidden=engine.value==='local';
    const inLobby=!searching&&current==='games';
    $('library').classList.toggle('in-arcade',inLobby);
    if(inLobby){window.arcade.show(primary,flag);return;}
    const list=el('div','entries');
    const matches=resultSet();
    if(searching){
      const bar=el('div','bar results-bar');
      const label=el('span','','找到 '+matches.length+' 项');
      label.setAttribute('role','status');
      const leave=el('button','text-button','退出搜索');
      leave.onclick=clearSearch;
      bar.append(label,leave);
      primary.replaceChildren(bar,list);
    }else{
      primary.replaceChildren(tabs(),list);
      if(current==='learn'&&section==='paths'){pathList(list);return;}
      if(currentPath())list.before(pathHeader(currentPath()));
    }
    if(!matches.length){
      const empty=el('div','empty');
      empty.append(el('h2','',searching?'没有匹配的结果':section==='docs'?'还没有收藏文档':section==='links'?'还没有收藏网址':section==='games'?'还没有收藏游戏':'这里还没有收藏'));
      empty.append(el('p','',searching?'换个关键词试试，或返回目录浏览。':'点击条目右侧的星标，随时从这里回来。'));
      const action=el('button','secondary',searching?'清空搜索':section==='docs'?'浏览文库':section==='games'?'浏览游戏':'添加网址');
      action.onclick=searching?clearSearch:section==='docs'?()=>location.hash='learn':section==='games'?()=>location.hash='games':()=>editLink();
      empty.append(action);
      list.append(empty);
    }
    matches.forEach((item,index)=>list.append(row(item,index)));
    if(!searching&&current==='samples'&&!section){
      const old=anchor('旧版练习说明',sampleURL('old-notes'),'legacy-link');
      old.append(icon('arrow-right'));
      primary.append(old);
    }
  }
  const engines={baidu:'https://www.baidu.com/s?wd=',bing:'https://www.bing.com/search?q=',google:'https://www.google.com/search?q='};
  function clearSearch(){
    query.value='';
    render();
    query.focus();
  }
  $('clear').onclick=clearSearch;
  query.oninput=render;
  engine.onchange=()=>{
    const label=engine.selectedOptions[0].textContent;
    $('provider-name').textContent=label;
    query.placeholder=engine.value==='local'?'搜索文档、工具、游戏和文件':'使用'+label+'搜索';
    render();
    query.focus();
  };
  $('search').onsubmit=e=>{
    e.preventDefault();
    if (!query.value.trim()) {query.focus();return;}
    if (engine.value==='local') {
      render();
      primary.querySelector('.entry-main, .empty button')?.focus();
    } else window.open(engines[engine.value]+encodeURIComponent(query.value.trim()),'_blank','noopener,noreferrer');
  };
  let wantSearch=false, indexY=0, underneath='', preview=false;
  let baseTitle='', hasReturn=false;
  history.scrollRestoration='manual';
  function goSearch(){
    if(activeIndex){
      query.focus();
      query.select();
    }else{
      wantSearch=true;
      location.hash=previousIndex;
    }
  }
  $('find').onclick=goSearch;
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||document.querySelector('dialog[open]')||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    if(e.target.closest('input:not(#query),textarea,select'))return;
    if(e.key==='/' && e.target!==query){e.preventDefault();goSearch();}
    else if(e.key==='Escape' && activeIndex && query.value)clearSearch();
    else if(e.key==='Escape' && !activeIndex)location.hash=previousIndex;
  });
  function markNav(key){
    for(const a of $('nav').children){
      if(a.hash==='#'+key)a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
  }
  function setPage(isIndex){
    activeIndex=isIndex;
    $('reader').hidden=isIndex;
    $('find').hidden=isIndex;
    $('library').hidden=!isIndex;
    document.body.classList.toggle('studying',!isIndex);
  }
  function directory(id,filter,restore){
    current=Object.hasOwn(titles,id)||['tools','news','defense','standards'].includes(id)?id:'learn';
    page=pageGroup(current);
    const valid=current==='learn'&&pathById.has(filter)?true:current==='downloads'?catalog.software.some(g=>g.id===filter):
      !['tools','reading','defense','news','standards'].includes(current)&&filters[page].some(([k])=>k===filter);
    section=valid?filter:'';
    previousIndex='#'+current+(section?'/'+section:'');
    if(!restore)query.value='';
    setPage(true);
    markNav(page);
    document.title=(currentPath()?.title||(section==='paths'?'学习路线':titles[page]))+' · SECURITY';
    render();
    window.scrollTo(0,restore?indexY:0);
    if(wantSearch){wantSearch=false;goSearch();}
  }
  function route(e){
    sync();
    for(const d of document.querySelectorAll('dialog[open]:not(#viewer)'))d.close();
    let hash=location.hash||'#learn';
    const [kind,raw,context]=hash.slice(1).split('/');
    let key='';
    try{key=decodeURIComponent(raw||'');}catch{}
    const path=pathById.get(context)?.ids.includes(key)?pathById.get(context):null;
    if(window.viewer.valid(kind,key)){
      if(!underneath){
        directory(kind==='file'?'samples':'learn',path?.id||'',false);
        underneath=previousIndex;
        baseTitle=document.title;
      }
      hasReturn=!!e&&!preview;
      preview=true;
      const origin=underneath.split('/');
      const readingPath=origin[0]==='#lesson'?pathById.get(origin[2]):origin[0]==='#learn'?pathById.get(origin[1]):null;
      window.viewer.open(kind,key,kind==='file'?readingPath:path);
      return;
    }
    if(preview){
      window.viewer.close();
      preview=false;
      document.title=baseTitle;
      if(hash===underneath)return;
    }
    if((kind==='lesson' && (key==='resume'||trackById.has(key)||courses.has('lesson-'+key)))||
       (kind==='skill' && manuals.some(doc=>doc.key===key))){
      if(activeIndex)indexY=scrollY;
      if(kind==='lesson'&&!courses.has('lesson-'+key)){
        const track=trackById.get(key);
        key=(track?.lessons[0]||lessons.find(l=>!done.has(l.id))||lessons[0]).id;
        hash='#lesson/'+key;
        history.replaceState(null,'',hash);
      }
      if(path&&kind==='lesson'){
        previousIndex='#learn/'+path.id;
      }else if(!underneath && kind==='skill'){
        previousIndex='#learn/project';
      }
      setPage(false);
      markNav('learn');
      $('go-back').href=previousIndex;
      $('go-back').querySelector('span').textContent=path?'返回路线':words()?'返回结果':
        '返回'+({learn:'文库',downloads:'工具',samples:'练习文件',saved:'收藏',reading:'参考资料',games:'游戏大厅'}[page]||'文库');
      window.study.render(kind,key,path,words());
      scrollTo(0,0);
    }else{
      const restore=!activeIndex&&previousIndex===hash;
      directory(kind,key,restore);
      if(previousIndex!==hash)history.replaceState(null,'',previousIndex);
      hash=previousIndex;
    }
    baseTitle=document.title;
    underneath=hash;
  }
  $('viewer').addEventListener('leave-preview',()=>{
    if(hasReturn){history.back();return;}
    history.replaceState(null,'',underneath);
    route();
  });
  $('view-text').onclick=event=>{
    event.preventDefault();
    if($('view-text').hash===underneath){
      $('viewer').dispatchEvent(new Event('leave-preview'));
    }else{
      history.replaceState(null,'',$('view-text').hash);
      route();
    }
  };
  for(const a of document.querySelectorAll('.brand, #nav a, .foot a[href^="#"]')){
    a.addEventListener('click',()=>{
      query.value='';
      if(a.hash===underneath || (a.hash==='#learn'&&!location.hash))route();
    });
  }
  window.addEventListener('hashchange',route);
  function refresh(event){
    sync();
    if(activeIndex){
      if(event?.type!=='saves-changed'||current==='saved')render();
    }else window.study.refresh(event?.detail==='cleared');
  }
  window.addEventListener('saves-changed',refresh);
  window.addEventListener('lesson-update',refresh);
  window.addEventListener('storage',e=>{
    if(['beacon.lessons','beacon.saved','beacon.personal',null].includes(e.key))refresh();
    else if(page==='games'&&['security.breakwater.v1','flaghunter.deadair.2'].includes(e.key))refresh();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh();});
  $('jump-up').onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
  window.addEventListener('scroll',()=>{$('jump-up').hidden=window.scrollY<580;},{passive:true});
  window.openSkillGuide=()=>{
    $('copy-prompt').textContent='复制';
    $('skill-dialog').showModal();
  };
  $('manual-check').onclick=()=>{
    $('skill-dialog').close();
    window.openLocalTool('hash',digest);
  };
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
    if (personal.some(item => item.url === url.href && item.id !== editing?.id)) {
      $('form-error').textContent = '已添加过该网址，请在「我的收藏」中编辑。';
      return;
    }
    const item = {
      id: editing?.id || 'custom-' + Date.now(), group: 'saved', mark: 'personal',
      name, url: url.href, desc: $('description').value.trim()
    };
    if (editing) personal[personal.findIndex(v=>v.id===editing.id)] = item;
    else personal.unshift(item);
    dialog.close();
    if (write('personal', JSON.stringify(personal))) {
      notify(editing ? '网址已更新' : '网址已加入我的收藏');
      query.value='';
      if(location.hash!=='#saved')location.hash='saved';
      else render();
    }
  };
  $('remove').onclick = () => {
    $('remove-message').textContent = '确定从我的收藏中删除「' + editing.name + '」吗？';
    $('remove-dialog').showModal();
  };
  $('confirm-remove').onclick = () => {
    personal = personal.filter(item => item.id !== editing?.id);
    $('remove-dialog').close();
    dialog.close();
    if (write('personal', JSON.stringify(personal))) notify('网址已删除');
    render();
  };

  if(document.getElementById('splash')&&/^#(pdf|file)\//.test(location.hash)){
    window.addEventListener('intro-finished',()=>{if(!underneath)route();},{once:true});
  }else route();
})();
