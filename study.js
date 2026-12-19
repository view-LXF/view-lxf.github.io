(() => {
  'use strict';
  const { tracks, lessons } = window.academy;
  const $ = id => document.getElementById(id);
  const byId = new Map(lessons.map(l => [l.id, l]));
  const KEY = 'beacon.lessons';
  let current;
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
  function anchor(text, url, name) {
    const link = el('a', name, text);
    link.href = url;
    if (url.startsWith('https://')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(icon('arrow-up-right'));
    }
    return link;
  }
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
  function drawTheme() {
    const dark = document.documentElement.dataset.theme === 'night';
    const button = $('theme');
    button.title = dark ? '切换日间模式' : '切换夜间模式';
    button.setAttribute('aria-label', button.title);
    button.replaceChildren(icon(dark ? 'sun' : 'moon'));
  }
  $('theme').onclick = () => {
    const page = document.documentElement;
    page.dataset.theme = page.dataset.theme === 'night' ? 'day' : 'night';
    try { localStorage.setItem('beacon.theme', page.dataset.theme); } catch { temporary(); }
    drawTheme();
  };
  drawTheme();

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
      $('jump-lesson').options[i].textContent = (finished ? '✓ ' : '') + number(i + 1) + '  ' + item.title;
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
    $('jump-lesson').replaceChildren();
    for (const item of track.lessons) {
      const lesson = anchor(item.title, '#' + item.id, 'chapter');
      lesson.prepend(el('span', 'chapter-number'));
      if (item.id === id) lesson.setAttribute('aria-current','page');
      $('outline').append(lesson);
      $('jump-lesson').add(new Option(item.title, item.id));
    }
    $('jump-lesson').value = id;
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
    const {app, material, sample, command, refs} = current;
    const box = $('resources');
    box.replaceChildren();
    if (app) {
      const [text, url] = refs[0];
      box.append(anchor(text, url, 'primary'));
    }
    if (material) {
      const link = anchor('练习包', 'downloads/study-examples.zip', 'material');
      link.download = 'study-examples.zip';
      link.prepend(icon('download'));
      link.append(el('span', '', material));
      box.append(link);
    }
    $('sample').replaceChildren();
    if (sample) {
      const [label, content] = sample;
      $('sample').append(el('h3', '', label), el('code', '', content));
      if (/^[0-9a-f]{64}$/.test(content)) {
        const launch = el('button', 'text-button', '打开文件校验');
        launch.prepend(icon('file-check-2'));
        launch.onclick = () => {
          window.openLocalTool('hash');
          $('hash-reference').value = content;
        };
        $('sample').append(launch);
      }
    }
    $('command').replaceChildren();
    if (command) {
      $('command').append(el('h3', '', '可选练习 · Python 3.9 或更高版本'), el('code', '', command));
    }
    $('references').replaceChildren(...refs.map(([name, url]) => anchor(name, url, 'text-button')));
  }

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
      document.querySelector('.course-bar').scrollIntoView({block:'start'});
    }
  }
  for (const track of tracks) {
    const tab = anchor(track.name, '#' + track.id, 'track');
    tab.prepend(icon(track.icon));
    $('tracks').append(tab);
  }
  $('jump-lesson').onchange = e => { location.hash = e.target.value; };
  document.querySelectorAll('.close').forEach(button => {
    button.onclick = () => button.closest('dialog').close();
  });
  $('reset').onclick = () => $('reset-dialog').showModal();
  $('confirm-reset').onclick = () => {
    done.clear();
    try { localStorage.removeItem(KEY); } catch { temporary(); }
    $('reset-dialog').close();
    render(true);
  };
  window.addEventListener('storage', e => {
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
  render(false);
})();
