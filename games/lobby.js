(() => {
  'use strict';
  const {el,anchor,icon}=window.beacon;
  const games=[
    {slug:'breakwater',name:'雾港来电',english:'Breakwater IR',location:'岚湾港',time:'20:08',repo:'Breakwater-IR',
      type:'调查推理',scope:'六章剧情 · 七个训练频道',tags:'潮汐防线 电话 分支 交接 证据 时间线 案例 复盘 专项训练',
      desc:'林澈已经下班，港口却收到一张以她的名义签发的调度单。接起红色座机，核对六处记录，在交班前做出决定。',
      reading:['读懂一条事件记录','event-time'],database:'security.breakwater.v1'},
    {slug:'deadair',name:'断线之前',english:'Dead Air',time:'02:17',location:'星港旧渡口',repo:'DeadAir',
      type:'悬疑解谜',scope:'五段录音 · 四种结局',tags:'Flag Hunter 林满 七号闸 调频 自检 CTF 片段 回放 故事模式',
      desc:'失踪了 271 天的林澈从手台那头喊出你的名字。还剩十三分钟，找回被改写的值班记录，救出闸门里的六个人。',
      reading:['读懂 HTTP 状态码','http-status'],database:'flaghunter.deadair.2'}
  ];
  function stats(game){
    let data;
    try{data=JSON.parse(localStorage.getItem(game.database));}catch{}
    if(!data||typeof data!=='object')return ['开始游戏',''];
    if(game.slug==='deadair'){
      const live=typeof data.save?.part==='string'&&data.save.part!=='end';
      const endings=Array.isArray(data.seen)?Math.min(data.seen.length,4):0;
      return [live?'继续游戏':endings?'再次进入':'开始游戏',live?'线路已保存':endings?'已收录 '+endings+' / 4 个结局':''];
    }
    const stars=data?.best?.[data.expert?1:0];
    const n=Array.isArray(stars)?stars.filter(x=>x>0).slice(0,6).length:0;
    const active=data.run?.kind==='story'&&data.run.phase!=='result';
    const training=data.drill?.kind==='quiz'&&!data.drill.done;
    if(!active&&training)return ['进入游戏',data.drill.track===7?'番外已保存':'训练已保存'];
    if(!active&&n===6)return ['再次进入',(data.expert?'专家':'标准')+' · 已通关'];
    if(active&&Number.isInteger(data.run.level)&&data.run.level>=0&&data.run.level<6)return ['继续游戏',(data.run.expert?'专家':'标准')+' · 第 '+(data.run.level+1)+' 章'];
    return [data.run||n?'进入游戏':'开始游戏',n?(data.expert?'专家':'标准')+' · '+n+' / 6 章':data.run?'交班已记录':''];
  }
  function renderGame(game,entry,flag){
    const [cta,status]=stats(game);
    const art=anchor('',entry.url,'game-scene');
    art.setAttribute('aria-label',cta+' · '+game.name);
    const image=el('img');
    image.alt='';
    image.width=1000;image.height=563;
    image.src='games/'+game.slug+'-cover.webp';
    const copy=el('div','game-photo-text');
    const setting=el('span','game-setting',game.time+'　/　'+game.location);
    copy.append(setting,el('h2','',game.name),el('span','game-en',game.english.toUpperCase()));
    art.append(image,copy);
    const gameBody=el('article','game-feature');
    gameBody.dataset.id=entry.id;
    const label=el('div','game-label');
    label.append(el('strong','',game.type),el('span','',game.scope),flag(entry));
    const actions=el('div','game-actions');
    const play=anchor(cta,entry.url,'primary');
    play.setAttribute('aria-label',cta+' · '+game.name);
    play.prepend(icon('circle-play'));
    const repo=anchor('GitHub 仓库',game.repoURL,'text-button');
    repo.setAttribute('aria-label',game.name+' GitHub 仓库（需要仓库权限）');
    repo.title='需要仓库访问权限';
    repo.prepend(icon('github'));repo.append(icon('arrow-up-right'));
    actions.append(play,repo);
    if(status)art.append(el('span','game-state',status));
    gameBody.append(art,label,el('p','game-summary',game.desc),actions);
    return gameBody;
  }
  for(const game of games){
    game.repoURL='https://github.com/view-LXF/'+game.repo;
    game.id='game-'+game.slug;
  }
  const entries=games.map(game=>({id:game.id,name:game.name,group:'games',mark:'circle-play',
    desc:game.type+' · '+game.scope,url:'games/'+game.slug+'/',tags:[game.english,game.repo,game.location,game.tags,game.desc,'在线玩 游戏'].join(' ')}));
  function show(container,flag){
    const grid=el('div','game-library');
    for(const [i,game] of games.entries())grid.append(renderGame(game,entries[i],flag));
    const note=el('div','game-note');
    note.append(icon('info'),el('p','','无需登录即可游玩，进度分别保存在当前浏览器。仅访问源码仓库时需要 GitHub 权限。'));
    const lessons=el('nav','game-reading');
    lessons.setAttribute('aria-label','相关课程');
    lessons.append(el('h2','','相关课程'));
    for(const game of games){
      const link=anchor(game.reading[0],'#lesson/'+game.reading[1],'text-button');
      link.append(icon('arrow-right'));
      lessons.append(link);
    }
    container.replaceChildren(grid,note,lessons);
  }
  window.arcade={show,entries};
})();
