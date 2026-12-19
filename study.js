(() => {
  'use strict';
  const { $, el, icon, anchor, notify, read, updateBookmark, download, fileRow } = window.beacon;
  const { tracks, lessons } = window.academy;
  const manuals = window.manual;
  const byId = new Map(lessons.map(l => [l.id, l]));
  const KEY = 'beacon.lessons';
  let current, done, project;
  const number=n=>String(n).padStart(2,'0');
  const completed=()=>new Set(read('lessons').filter(id=>byId.has(id)));
  function temporary(){notify('浏览器存储不可用，本次进度未保存');}
  function progress() {
    $('passed').hidden=!!project||!done.has(current.id);
  }
  function refresh(reset=false){
    done=completed();
    if(!current&&!project)return;
    progress();
    updateBookmark($('bookmark-lesson'),project?'manual-'+project.key:'lesson-'+current.id,project?.title||current.title);
    if(reset && !project)quiz();
  }
  function outline(){
    const body=$('outline');
    body.replaceChildren();
    const chapter=(name,url,active,i,passed=false)=>{
      const link=anchor(name,url,'chapter');
      const num=el('span','chapter-number',number(i+1));
      if(passed)num.replaceChildren(icon('check'));
      link.prepend(num);
      if(active)link.setAttribute('aria-current','page');
      link.onclick=()=>$('outline-dialog').close();
      body.append(link);
    };
    for(const track of tracks){
      body.append(el('h3','',track.name));
      track.lessons.forEach((l,i)=>chapter(l.title,'#lesson/'+l.id,current?.id===l.id,i,done.has(l.id)));
    }
    body.append(el('h3','','项目文档'));
    manuals.forEach((doc,i)=>chapter(doc.title,'#skill/'+doc.key,doc===project,i));
    $('outline-dialog').showModal();
    const active=body.querySelector('[aria-current]');
    active?.focus({preventScroll:true});
    active?.scrollIntoView({block:'center'});
  }
  $('outline-toggle').onclick=outline;
  $('copy-link').onclick=async()=>{
    try{await navigator.clipboard.writeText(location.href);notify('已复制本篇链接');}
    catch{notify('可在地址栏复制本篇链接');}
  };
  function quiz() {
    const [question, choices, correct, explanation] = current.quiz;
    const options = $('choices');
    const feedback = $('feedback');
    $('question').textContent = question;
    $('retry').hidden = true;
    feedback.replaceChildren();
    options.replaceChildren();
    choices.forEach((text, i) => {
      const button = el('button', 'choice', text);
      button.prepend(el('span', '', 'ABC'[i]));
      button.setAttribute('aria-pressed', 'false');
      button.onclick = () => {
        if (button.getAttribute('aria-disabled') === 'true') return;
        const passed = i === correct;
        for (const choice of options.children) {
          choice.setAttribute('aria-pressed', String(choice === button));
          choice.classList.remove('wrong');
          if (passed) choice.setAttribute('aria-disabled', 'true');
        }
        button.classList.add(passed ? 'correct' : 'wrong');
        feedback.className = passed ? 'correct' : 'wrong';
        feedback.replaceChildren(el('strong', '', passed ? '回答正确' : '再想一想'), el('p', '', explanation));
        if (passed) {
          $('retry').hidden = false;
          done=completed();
          done.add(current.id);
          try { localStorage.setItem(KEY, JSON.stringify([...done])); } catch { temporary(); }
          progress();
        }
      };
      options.append(button);
    });
  }
  $('retry').onclick = () => {
    quiz();
    $('choices').firstChild.focus();
  };
  function reveal(open) {
    $('answer').hidden = !open;
    $('show-answer').setAttribute('aria-expanded', String(open));
    $('show-answer').querySelector('span').textContent = open ? '收起思路与参考答案' : '查看思路与参考答案';
  }
  $('show-answer').onclick = () => reveal($('answer').hidden);

  function materials() {
    const {id, app, files, sample, command, refs} = current;
    $('pdf').href='#pdf/'+id;
    $('resources').replaceChildren();
    if (app) {
      const link = anchor(refs[0][0],refs[0][1],'primary');
      link.append(icon('arrow-up-right'));
      $('resources').append(link);
    }
    $('files').replaceChildren(...(files || []).map(fileRow));
    $('lesson-files').hidden=!files?.length;
    $('sample').replaceChildren();
    if (sample) {
      const [label,content]=sample;
      $('sample').append(el('h2','',label),el('code','',content));
      if (/^[0-9a-f]{64}$/.test(content)) {
        const launch=el('button','text-button','打开文件校验');
        launch.prepend(icon('file-check-2'));
        launch.onclick=()=>{window.openLocalTool('hash');$('hash-reference').value=content;};
        $('sample').append(launch);
      }
    }
    $('command').replaceChildren();
    if (command) $('command').append(el('h2','','可选练习 · Python 3.9 或更高版本'),el('code','',command));
    $('references').replaceChildren(...refs.map(([name,url])=>{
      const link=anchor(name,url==='./#downloads'?'#skill/overview':url);
      link.append(icon(url.startsWith('https:')?'arrow-up-right':'chevron-right'));
      return link;
    }));
  }
  function pager(){
    const list=project?manuals:lessons;
    const at=list.indexOf(project||current);
    const endpoint=project?'#learn/project':'#learn';
    function next(doc,up){
      const url=doc?project?'#skill/'+doc.key:'#lesson/'+doc.id:endpoint;
      const link=anchor('',url,'page-link');
      const label=el('small','',up?'上一篇':'下一篇');
      if(up)label.prepend(icon('arrow-left'));else label.append(icon('arrow-right'));
      link.append(label,el('span','',doc?doc.title:project?'项目文档':'学习文库'));
      return link;
    }
    $('pager').replaceChildren(next(list[at-1],true),next(list[at+1],false));
  }
  function showProject(){
    $('position').textContent='项目文档　/　security-fix';
    $('lesson-title').textContent=project.full;
    const bar=el('div','manual-actions');
    const how=el('button','secondary','安装与使用');
    how.onclick=()=>window.openSkillGuide();
    const pack=download('security-fix.zip','downloads/security-fix.zip','下载 ZIP','text-button');
    bar.append(how,pack);
    const copy=el('div','markdown');
    // Static, reviewed HTML from the same release as the downloadable package.
    copy.innerHTML=project.html;
    $('manual-copy').replaceChildren(bar,copy);
  }
  function showCourse(){
    const practice=current.track.id==='practice';
    $('position').textContent=current.track.name+'　/　第 '+number(current.index+1)+' 课';
    $('lesson-title').textContent=current.title;
    $('intro').textContent=current.intro;
    materials();
    $('steps').replaceChildren(...current.steps.map(([heading,text])=>{
      const item=el('li');
      item.append(el('h2','',heading),el('p','',text));
      return item;
    }));
    $('check-title').textContent=practice?'参考答案':'完成检查';
    $('check').textContent=current.check;
    $('show-answer').hidden=!practice;
    reveal(!practice);
    quiz();
  }
  function render(kind,key){
    project=kind==='skill'?manuals.find(d=>d.key===key):null;
    current=project?null:byId.get(key);
    $('manual-copy').hidden=!project;
    $('course-copy').hidden=!!project;
    $('pdf').hidden=!!project;
    if(project)showProject();else showCourse();
    refresh();
    pager();
    document.title=$('lesson-title').textContent+' · SECURITY';
    $('lesson-title').focus({preventScroll:true});
  }
  window.study={render,refresh};
})();
