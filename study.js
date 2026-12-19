(() => {
  'use strict';
  const { $, el, icon, anchor, notify, read: list, write, fileRow, pdf, showNav } = window.beacon;
  const { tracks, lessons } = window.academy;
  const byId = new Map(lessons.map(l => [l.id, l]));
  const KEY = 'beacon.lessons';
  let current;
  function number(n) { return String(n).padStart(2, '0'); }
  function temporary() { $('storage-note').textContent = '浏览器存储不可用，进度仅本页有效'; }
  function read() {
    try {
      const list = JSON.parse(localStorage.getItem(KEY));
      if (Array.isArray(list)) return new Set(list.filter(id => byId.has(id)));
    } catch (err) { if (!(err instanceof SyntaxError)) temporary(); }
    return new Set();
  }
  let done = read();
  function progress() {
    const {track, id} = current;
    $('progress').max = lessons.length;
    $('progress').value = done.size;
    $('summary').textContent = done.size === lessons.length ? '已完成全部 ' + done.size + ' 课' :
      '已完成 ' + done.size + ' / ' + lessons.length + ' 课';
    $('track-score').textContent = track.lessons.filter(l => done.has(l.id)).length + ' / ' + track.lessons.length;
    $('passed').hidden = !done.has(id);
    $('reset').disabled = !done.size;
    for (const [i, item] of track.lessons.entries()) {
      const finished = done.has(item.id);
      const entry = $('outline').children[i];
      entry.classList.toggle('finished', finished);
      entry.setAttribute('aria-label', item.title + (finished ? '，已完成' : ''));
      entry.firstChild.replaceChildren(finished ? icon('check') : number(i + 1));

    }
  }
  function showOutline() {
    const {track, id} = current;
    $('track-title').textContent = track.name;
    for (const tab of $('tracks').children) {
      if (tab.hash === '#' + track.id) tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
    $('outline').replaceChildren();

    for (const item of track.lessons) {
      const lesson = anchor(item.title, '#' + item.id, 'chapter');
      lesson.prepend(el('span', 'chapter-number'));
      if (item.id === id) lesson.setAttribute('aria-current','page');
      $('outline').append(lesson);

    }

    progress();
  }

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
    const {id, app, files, sample, command, refs, track} = current;
    $('pdf').href=pdf(id);
    $('pdf').download=current.title+'.pdf';
    $('pdf').title='下载本课 PDF';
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
      $('sample').append(el('h3','',label),el('code','',content));
      if (/^[0-9a-f]{64}$/.test(content)) {
        const launch=el('button','text-button','打开文件校验');
        launch.prepend(icon('file-check-2'));
        launch.onclick=()=>{window.openLocalTool('hash');$('hash-reference').value=content;};
        $('sample').append(launch);
      }
    }
    $('command').replaceChildren();
    if (command) $('command').append(el('h3','','可选练习 · Python 3.9 或更高版本'),el('code','',command));
    $('references').replaceChildren(...refs.map(([name,url])=>{
      const link=anchor(name,url);
      link.append(icon(url.startsWith('https:')?'arrow-up-right':'chevron-right'));
      return link;
    }));
    const seq=track.lessons;
    $('related-lessons').replaceChildren(...[1,2].map(n=>{
      const next=seq[(current.index+n)%seq.length];
      const link=anchor(next.title,'#'+next.id);
      link.append(icon('chevron-right'));
      return link;
    }));
    const narrow=matchMedia('(max-width:1120px)').matches;
    if (narrow) $('resources').after($('lesson-files'));
    else $('reference-panel').prepend($('lesson-files'));
    showBookmark();
  }
  function showBookmark(){
    const status=list('saved').includes('lesson-'+current.id);
    const toggle=$('bookmark-lesson');
    toggle.setAttribute('aria-pressed',String(status));
    toggle.title=status?'取消收藏':'收藏本课';
    toggle.setAttribute('aria-label',toggle.title);
  }
  $('bookmark-lesson').onclick=()=>{
    const id='lesson-'+current.id;
    const saved=new Set(list('saved'));
    const remove=saved.delete(id);
    if (!remove) saved.add(id);
    if (write('saved',JSON.stringify([...saved]))) notify(remove?'已取消收藏':'已加入我的收藏');
    showBookmark();
  };
  $('copy-link').onclick=async()=>{
    try { await navigator.clipboard.writeText(location.href); notify('已复制本课链接'); }
    catch { notify('可在地址栏复制本课链接'); }
  };
  $('article-menu').onclick=showNav;
  matchMedia('(max-width:1120px)').addEventListener('change',()=>materials());
  function pageNav() {
    const index = lessons.indexOf(current);
    const prev = lessons[index-1];
    const next = lessons[index+1];
    const left = anchor(prev ? '上一课' : '全部课程', prev ? '#' + prev.id : './#learn', 'text-button');
    const right = anchor(next ? '下一课' : '回到目录', next ? '#' + next.id : './#learn', 'primary');
    left.prepend(icon('arrow-left'));
    right.append(icon('arrow-right'));
    if (prev) left.title = prev.title;
    if (next) right.title = next.title;
    $('pager').replaceChildren(left, right);
  }
  function render(move) {
    const key = location.hash.slice(1);
    const track = tracks.find(t => t.id === key);
    const start = track ? byId.get(track.lessons[0].id) : lessons.find(item => !done.has(item.id));
    current = byId.get(key) || start || lessons[0];
    if (key !== current.id) history.replaceState(null, '', '#' + current.id);
    showOutline();
    const practice = current.track.id === 'practice';
    document.title = current.title + ' · 新手学堂 · 网安灯塔';
    $('position').textContent = current.track.name + '  /  第 ' + number(current.index + 1) + ' 课';
    $('lesson-title').textContent = current.title;
    $('intro').textContent = current.intro;
    materials();
    $('steps').replaceChildren(...current.steps.map(([heading, text]) => {
      const item = el('li');
      item.append(el('h3', '', heading), el('p', '', text));
      return item;
    }));
    $('check-title').textContent = practice ? '参考答案' : '完成检查';
    $('check').textContent = current.check;
    $('show-answer').hidden = !practice;
    reveal(!practice);
    quiz();
    pageNav();
    if (move) {
      $('lesson-title').focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  }
  for (const track of tracks) {
    const tab = anchor(track.name, '#' + track.id, 'track');
    tab.prepend(icon(track.icon));
    $('tracks').append(tab);
  }
  $('reset').onclick = () => $('reset-dialog').showModal();
  $('confirm-reset').onclick = () => {
    done.clear();
    try { localStorage.removeItem(KEY); } catch { temporary(); }
    $('reset-dialog').close();
    render(true);
  };
  window.addEventListener('storage', e => {
    if (!e.key || e.key === 'beacon.saved') showBookmark();
    if (!e.key || e.key === KEY) {
      done = read();
      progress();
      if (!done.has(current.id)) quiz();
    }
  });
  window.addEventListener('hashchange', () => {
    if ($('tool-dialog').open) $('tool-dialog').close();
    render(true);
  });
  window.addEventListener('pageshow',e=>{if(e.persisted){done=read();progress();showBookmark();}});
  render(false);
})();
