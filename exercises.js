(() => {
  'use strict';
  const {el,icon}=window.beacon;
  const sample=name=>window.samples[name].text.trim();
  // All rows come from the reviewed, comma-free practice fixtures.
  const rows=name=>sample(name).split('\n').slice(1).map(line=>line.split(','));
  const pick=(label,options,key,hint)=>({type:'select',label,options,answer:options[key],hint});
  const tick=(label,answer,hint,initial=false)=>({type:'checkbox',label,answer,hint,initial});
  const count=(label,answer,hint)=>({type:'number',label,answer,hint});
  const select=(label,options,key,hint)=>pick(label,options.split('|'),key,hint);
  const available=['只允许本次','保持关闭'];
  const decision=['可以提交','暂缓提交'];
  const origins=['同源','不同源'];
  const styleRows=rows('web-load.csv');
  const rollout=JSON.parse(sample('rollout.json')).events;
  const grants=rows('roles.csv');
  const fields=sample('report.txt').split(' | ');
  const digest=sample('SHA256SUMS.txt').split('\n').map(line=>line.split('  '));
  const inventory=JSON.parse(sample('inventory.json'));
  const tasks={
    'first-page':{
      prompt:'把这条新网址拆成三部分。假设地址是 https://library.example.org/books/43?lang=en。',
      items:[
        select('浏览器使用的协议','https|library.example.org|lang=en',0,'查看双斜线前的部分。'),
        select('服务器的主机名','/books/43|library.example.org|https',1,'主机名在双斜线之后、路径开始之前。'),
        select('只保留路径','/books/43?lang=en|lang=en|/books/43',2,'问号之后是查询参数，不属于路径。')
      ],
      pass:'你已经分出了协议、主机名和路径。这里的 lang=en 是查询参数。'
    },
    'local-network':{
      prompt:'同一台 192.0.2.18/24 的电脑，假设只有本地直连网络和默认路由。为每个目标选择第一站。',
      items:[
        select('打印机 · 192.0.2.51','直接送达|交给默认网关',0,'/24 表示前三段相同即可判定同一子网。'),
        select('资料库 · 198.51.100.7','直接送达|交给默认网关',1,'资料库的网络前缀与电脑不同。'),
        select('新设备 · 192.0.2.188','直接送达|交给默认网关',0,'最后一段改变，仍然可以在同一个 /24 里。')
      ],
      pass:'两台本地设备直接通信。去资料库的数据按题设交给 192.0.2.1。'
    },
    'dns-cache':{
      prompt:'换一组时间。缓存收到答案时 TTL 为 180 秒，期间没有刷新和提前清除。请填剩余秒数，到期填 0。',
      items:[
        count('经过 45 秒',135,'用 180 减去已经过的 45 秒。'),
        count('经过 2 分 20 秒',40,'2 分 20 秒共 140 秒。'),
        count('经过 3 分 05 秒',0,'到期后剩余时间为 0，不继续计负数。')
      ],
      pass:'剩余 135 秒、40 秒、0 秒。计时从这份答案进入缓存时开始。'
    },
    'http-status':{
      prompt:'假设这些都是页面的 GET 请求。为三项响应各写一句简短说明。',
      items:['/guide/ · 200','/assets/site.css · 304','/assets/logo.svg · 404'].map((label,i)=>
        select(label,'可以复用缓存|这次请求成功|未找到请求的资源',[1,0,2][i],
          ['200 表示本次请求成功。','304 需要联系有条件的缓存请求来理解。','404 针对请求的资源，不代表整站无法使用。'][i])),
      pass:'正文请求成功，样式沿用缓存，图标需要再核对路径。'
    },
    'https':{
      prompt:'报名只需要昵称。按现有信息判断能否提交，任何一项没有核实就先停下。',
      items:[
        pick('已从活动主办方确认网址，连接正常，只要昵称',decision,0,'本例中网址、连接和资料用途都已确认。'),
        pick('连接正常，但活动方没有确认这个陌生网址',decision,1,'连接加密不能替代对主办方的独立确认。'),
        pick('地址正确，浏览器提示连接安全问题',decision,1,'保留浏览器保护，先向组织者核实情况。'),
        pick('地址正确，临时要求提供无关的证件照片',decision,1,'活动只要求昵称，额外材料的用途尚不清楚。')
      ],
      pass:'地址、连接和资料用途需要分别确认。三者都满足本例要求的只有第一项。'
    },
    'same-origin':{
      prompt:'以 https://class.example.org/ 为基准，逐行比较协议、主机名和有效端口。',
      items:[
        pick('https://class.example.org:443/a',origins,0,'443 是 HTTPS 的默认端口。'),
        pick('https://img.example.org/a',origins,1,'即使同属 example.org，主机名也不同。'),
        pick('https://class.example.org/a?unit=2',origins,0,'路径和查询参数不参与源的比较。'),
        pick('https://class.example.org:8443/a',origins,1,'显式的 8443 与默认的 443 不同。')
      ],
      pass:'第一、三项同源。第二项改变主机名，第四项改变端口。'
    },
    'account':{
      prompt:'挑出适合写在普通提醒清单里的内容。这里只做模拟选择，无需填写个人资料。',
      items:[
        tick('服务商官方帮助页面的网址',true,'官方帮助入口有助于走正规恢复流程。'),
        tick('完整的备用登录码',false,'备用码应放在受保护的位置。'),
        tick('定期核对备用方式的日期',true,'日期可以提醒你复查，不涉及秘密值。'),
        tick('当前账号的完整密码',false,'普通提醒清单不适合保存密码。')
      ],
      pass:'清单可以提醒自己何时复查、去哪查说明，秘密值应单独妥善保管。'
    },
    'site-permissions':{
      prompt:'在已确认的会议网站上只做一次语音发言，既不展示画面，也不接收消息提醒。按需选择。',
      items:['麦克风','摄像头','位置','通知'].map((label,i)=>
        pick(label,available,i===0?0:1,['语音发言要用到麦克风。','不展示画面，无需摄像头。','位置与本次发言无关。','题目不需要消息提醒。'][i])),
      pass:'只临时开放麦克风即可。这里的练习不会请求或更改任何设备权限。'
    },
    'hash-check':{
      prompt:'选出能让两次文件比对结果有可比性的操作。',
      items:[
        tick('先核实清单来源和文件版本',true,'对照值必须对应目标文件的版本。'),
        tick('用文本编辑器另存一遍样本，再与原始摘要比较',false,'另存时编码或换行可能发生变化。'),
        tick('两边使用相同的摘要算法',true,'不同算法的输出不能直接比较。'),
        tick('只比较开头四位就认定内容相同',false,'应比较完整的摘要。')
      ],
      pass:'先核对来源与版本，保留原始字节，再使用同一算法比较完整结果。'
    },
    'updates':{
      prompt:'模拟记录显示“Windows 更新 · 等待重启”和“Windows 安全中心 · 无需执行操作”。这份交接表该怎么填？',
      items:[
        select('系统更新','等待重启|全部完成|下载失败',0,'先单独看 Windows 更新给出的状态。'),
        select('安全中心','已关闭|所有风险已消除|当前未提示操作',2,'只描述界面实际显示的状态。'),
        select('下一步','暂不保存文件，立即关机|保存工作，安排重启并复查',1,'需要保留手头的工作，并在重启后重新核对。')
      ],
      pass:'两处状态能同时成立。安排好重启，再检查更新页面的最终状态。'
    },
    'backup-basics':{
      prompt:'要保住今天的笔记，还要能取回昨天的版本。选出构成这次备份检查的必要动作。',
      items:[
        tick('确认备份是否保留历史版本',true,'只有最新内容无法还原昨天的笔记。'),
        tick('把还原结果写到新位置',true,'另存便于同时保留今天的版本。'),
        tick('确认界面显示同步完成，就当作还原通过',false,'同步状态没有提供实际还原证据。'),
        tick('打开恢复出的文件，和昨天的记录核对',true,'需要实际读取并核对内容。')
      ],
      pass:'你已经检查了版本保留、还原位置和内容。日常备份还要考虑独立存储。'
    },
    'event-time':{
      prompt:'从 events.csv 中勾出属于 StudyBackup 任务 B17 的全部记录，保留原始 UTC 时间。',
      items:rows('events.csv').map(([time,app,level,id,msg])=>tick(
        time.slice(11,19)+' · '+app+' / '+id+' · '+msg,id==='B17'&&app==='StudyBackup',
        id==='B17'?'检查 '+time.slice(11,19)+' 这一行的来源和编号。':'C24 属于另一个应用，不能放进 B17 的时间线。')),
      pass:'共有 4 条。02:09 启动，02:10 出现警告，02:12 目标恢复，02:13 记录复制完成。'
    },
    'missing-style':{
      prompt:'逐行标出这次加载的结果。对照发布清单，找出出错的文件名。',
      items:styleRows.map(([path,kind,code])=>
        select(path+' · '+code,'加载成功|需要核对路径|复用缓存',({200:0,404:1,304:2})[code],
          code==='404'?'请求里的 site.css 在发布清单里出现了吗？':code==='304'?'图标可以沿用已缓存的版本。':path+' 得到 200，请求已成功。')),
      pass:'需要核对 /assets/site.css。它和清单中的 main.css 名称不同，图标的 304 并不表示图标丢失。'
    },
    'merge-time':{
      prompt:'给每条记录选一个序号，1 表示最早。再计算收到反馈至服务恢复的间隔。',
      items:[...rollout.map(({event,time})=>
        select(event+' · '+time,'1|2|3|4',({start:0,deployed:1,notice:2,restored:3})[event],
          ({start:'开始时间是北京时间 15 日 23:58。',deployed:'部署在北京时间 16 日 00:01 完成。',notice:'收到反馈的时间是北京时间 16 日 00:04。',restored:'服务在北京时间 16 日 00:12 恢复。'})[event])),
        count('反馈至恢复（分钟）',8,'按同一时区用恢复时刻减去反馈时刻，别从部署开始算。')],
      pass:'北京时间 23:58 开始，次日 00:01 部署完成，00:04 收到反馈，00:12 恢复。反馈到恢复共 8 分钟。'
    },
    'role-map':{
      prompt:'下表已填入 roles.csv 的初始分配。勾选表示允许，请按分工修正，保留仍然需要的权限。',
      grid:{roles:['作者','校对','发布员'],actions:['阅读','修改','发布']},
      items:grants.flatMap(([role,...cells],i)=>cells.map((granted,j)=>{
        const allow=[[true,true,false],[true,false,false],[true,false,true]][i][j];
        const label=['作者','校对','发布员'][i]+' · '+['阅读','修改','发布'][j];
        return tick(label,allow,label+(allow?'是职责所需的权限。':'超出了本期职责。'),granted==='yes');
      })),
      pass:'调整了 3 处。去掉作者的发布权，补回发布员的阅读权，去掉发布员的修改权。'
    },
    'dependency-check':{
      prompt:'下面列出实际版本。对照 inventory.json 里的 direct 和 dependencies，为每个包归类。',
      items:inventory.resolved.map(({name,version})=>{
        const requested=inventory.direct[name];
        const key=requested==null?2:version===requested?0:1;
        return select(name+' · '+version,'直接依赖，版本相同|直接依赖，版本不同|间接依赖',key,
          requested?name+' 的申请版本是 '+requested+'。':'到 demo-layout 的 dependencies 里找找这个包。');
      }),
      pass:'待确认项为 demo-notes。记录为 1.7.0，申请的是 1.8.0。demo-palette 由 demo-layout 引入。'
    },
    'independent-check':{
      prompt:'把已知事实和仍需核实的说法分开。只勾选能从题目中确认的事实。',
      items:[
        tick('自己确实在等一个包裹',true,'题干已经说明你正在等包裹。'),
        tick('快递公司已确认地址有误',false,'目前只有短信这样声称，订单渠道还没有确认。'),
        tick('短信要求 20 分钟内付款',true,'可以确认短信写了付款期限，不代表期限真实。'),
        tick('这条短信对应的正是自己的订单',false,'短信中连运单号都没有，不能据此匹配订单。')
      ],
      pass:'能确定的是等包裹和收到限时付款要求。用平时打开的订单应用独立核实情况。'
    },
    'share-image':{
      prompt:'把截图改写成简短的求助文字。只勾选要保留的软件与故障信息，下面会实时生成预览。',
      items:[
        tick('StudyNotes 2.1',true,'版本有助于复现同一产品环境。'),
        tick('个人头像',false,'头像和此次错误无关。'),
        tick('保存失败',true,'保留具体现象，方便理解错误编号。'),
        tick('邮箱地址',false,'本例不需要联系方式。'),
        tick('E104',true,'E104 是本次故障的错误编号。'),
        tick('旁边窗口的聊天记录',false,'聊天内容与保存失败无关。')
      ],
      preview:(values,items)=>items.filter((_,i)=>values[i]).map(x=>x.label).join(' · '),
      pass:'只保留软件版本、现象和错误编号即可。这里生成的内容没有发送给任何人。'
    },
    'restore-copy':{
      prompt:'分别打开两份笔记。填写昨天的物品和今天的地点，再决定把还原副本放在哪里。',
      items:[
        select('昨天要带的文件夹','green|blue|red',1,'打开 notes-v1.txt，查看 Bring 开头的句子。'),
        select('今天的会议室','B12|A01|C08',2,'今天的地点以 notes-v2.txt 为准。'),
        select('还原副本的去处','新的还原目录|覆盖今天的笔记|覆盖备份原件',0,'保留两个原始版本，另找一个空目录。')
      ],
      pass:'昨天是蓝色文件夹，今天在 C08 开会。使用新目录可以保留两个原始版本。'
    },
    'mismatched-file':{
      prompt:'对照上面的完整摘要，给每一行选择匹配的文件名。可打开 SHA256SUMS.txt 逐位复核。',
      mono:true,
      items:[...digest].reverse().map(([value,name])=>
        pick(value,digest.map(row=>row[1]),digest.findIndex(row=>row[1]===name),'查看清单中以 '+value.slice(0,8)+' 开头的那一行，再核对余下的全部字符。')),
      pass:'两份笔记各有自己的摘要。确认文件版本，再判断不匹配的原因。'
    },
    'avatar-rules':{
      prompt:'只判断“格式”和“大小”两项，假设格式已经过确认。选出同时符合产品约定的所有图片。',
      items:[
        tick('JPEG · 1.5 MiB',true,'JPEG 在允许列表里，大小也在限制内。'),
        tick('PNG · 2 MiB',true,'“最多 2 MiB”允许恰好 2 MiB。'),
        tick('PNG · 2.1 MiB',false,'这一项超出约定的大小上限。'),
        tick('GIF · 0.4 MiB',false,'GIF 没有列在本期的允许格式中。')
      ],
      pass:'JPEG 1.5 MiB 和 PNG 2 MiB 符合这两条约定。实际保存还要检查权限和其他规则。'
    },
    'private-files':{
      prompt:'为社团的每个角色分配刚好够用的资料范围。',
      items:['申请人小周','审批老师','社团统计员'].map((label,i)=>
        select(label,'仅总人数|本人的申请|分配给自己的申请|全部申请原件',[1,2,0][i],
          ['小周只需要查看自己的申请。','审批范围应限定在分配的任务中。','统计员只需知道总人数。'][i])),
      pass:'申请人看本人的申请，老师看获分配的申请，统计员只看汇总结果。'
    },
    'redact-report':{
      prompt:'从 report.txt 勾选要移除的字段。请保留这次求助必需的五项信息，并观察分享预览。',
      items:fields.map((field,i)=>tick(field,i>=5,[
        '需要时间来定位事件。','保留软件名与版本。','本例中的任务代号 B17 可用于关联事件。',
        'WARN 描述事件级别。','保留备份目标不可用的现象。','联系邮箱与该问题无关。','私人文件名不需要出现在求助信息里。'
      ][i])),
      preview:values=>fields.filter((_,i)=>!values[i]).join(' | '),
      pass:'分享预览剩下时间、软件版本、任务代号、级别和现象。示例原文件保持不变。'
    },
    'read-tests':{
      prompt:'阅读 results.xml，按实际用例填写数量。没有对应结果的项目填 0。',
      items:[
        count('通过',3,'4 条用例中有 1 条未执行。'),
        count('失败',0,'查看 failures 的值，跳过不属于失败。'),
        count('错误',0,'查看 errors 的值。'),
        count('跳过',1,'remove_avatar 包含 skipped 节点。')
      ],
      pass:'4 条中 3 条通过，1 条跳过。头像删除仍需实际执行并保留通过记录。'
    }
  };

  function makeField(item,i){
    const field=el(item.type==='select'?'select':'input','exercise-input');
    field.id='exercise-item-'+i;
    if(item.type==='select'){
      const placeholder=new Option('请选择','',true,true);
      field.add(placeholder);
      for(const value of item.options)field.add(new Option(value,value));
    }else{
      field.type=item.type;
      if(item.type==='checkbox')field.defaultChecked=item.initial;
      else{
        field.min='0';
        field.inputMode='numeric';
        field.placeholder='填写数字';
      }
    }
    return field;
  }
  function fieldList(task,inputs){
    const list=el('div','exercise-items');
    task.items.forEach((item,i)=>{
      const label=el('label','exercise-line'+(item.type==='checkbox'?' exercise-check':''));
      const copy=el('span',task.mono?'field-digest':'',item.label);
      label.htmlFor=inputs[i].id;
      if(item.type==='checkbox')label.append(inputs[i],copy);
      else label.append(copy,inputs[i]);
      list.append(label);
    });
    return list;
  }
  function grid(task,inputs){
    const table=el('table','exercise-grid');
    table.setAttribute('aria-label','编辑部权限分配');
    const {roles,actions}=task.grid;
    const head=table.createTHead().insertRow();
    for(const name of ['岗位',...actions]){
      const th=el('th','',name);
      th.scope='col';
      head.append(th);
    }
    const body=table.createTBody();
    roles.forEach((name,i)=>{
      const row=body.insertRow();
      const th=el('th','',name);
      th.scope='row';
      row.append(th);
      actions.forEach((_,j)=>{
        const n=i*actions.length+j;
        const label=el('label');
        const field=inputs[n];
        field.setAttribute('aria-label',task.items[n].label);
        label.append(field);
        row.insertCell().append(label);
      });
    });
    return table;
  }
  function value(field){
    return field.type==='checkbox'?field.checked:field.type==='number'?field.valueAsNumber:field.value;
  }
  function mount(node,lesson){
    node.replaceChildren();
    const task=tasks[lesson.id];
    node.hidden=!task;
    if(!task)return;
    const heading=el('h2','','动手练习');
    heading.id='exercise-title';
    const prompt=el('p','exercise-prompt',task.prompt);
    prompt.id='exercise-prompt';
    const form=el('form');
    form.noValidate=true;
    form.autocomplete='off';
    form.setAttribute('aria-labelledby','exercise-prompt');
    const inputs=task.items.map(makeField);
    form.append(task.grid?grid(task,inputs):fieldList(task,inputs));
    const preview=el('pre','exercise-preview');
    const action=el('div','exercise-actions');
    const submit=el('button','primary','检查结果');
    submit.type='submit';
    const reset=el('button','text-button','重置');
    reset.type='button';
    action.append(submit,reset);
    const status=el('div','exercise-status');
    status.setAttribute('role','status');
    status.setAttribute('aria-atomic','true');
    if(task.preview){
      const box=el('div','preview-copy');
      box.append(el('strong','','分享预览'),preview);
      form.append(box);
    }
    function update(){
      for(const field of inputs){
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
      }
      status.replaceChildren();
      status.classList.remove('passed');
      if(task.preview)preview.textContent=task.preview(inputs.map(value),task.items)||'还没有保留任何内容';
    }
    form.oninput=update;
    reset.onclick=()=>{
      form.reset();
      update();
      inputs[0].focus();
    };
    form.onsubmit=event=>{
      event.preventDefault();
      update();
      const issues=[];
      inputs.forEach((field,i)=>{
        const item=task.items[i];
        if(value(field)===item.answer)return;
        field.setAttribute('aria-invalid','true');
        const link=anchorFor(field,item.hint);
        link.id='exercise-hint-'+i;
        field.setAttribute('aria-describedby',link.id);
        const line=el('li');
        line.append(link);
        issues.push(line);
      });
      const summary=el('strong','',issues.length?'还有 '+issues.length+' 处需要核对':'全部正确');
      if(!issues.length){
        status.classList.add('passed');
        summary.prepend(icon('check'));
        status.append(summary,el('p','',task.pass));
      }else{
        const list=el('ul');
        list.append(...issues);
        status.append(summary,list);
      }
      const clearance=innerWidth<=860?86:30;
      if(status.getBoundingClientRect().bottom>innerHeight-clearance){
        status.scrollIntoView({block:'nearest'});
      }
    };
    form.append(action,status);
    node.append(heading,prompt,form);
    update();
  }
  function anchorFor(field,hint){
    const button=el('button','hint-jump',hint);
    button.type='button';
    button.title='回到对应输入项';
    button.onclick=()=>{
      field.scrollIntoView({block:'center'});
      field.focus({preventScroll:true});
    };
    return button;
  }
  window.exercises={
    mount,
    searchText(id){
      const task=tasks[id];
      return task?[task.prompt,...task.items.map(item=>item.label)].join(' '):'';
    }
  };
})();
