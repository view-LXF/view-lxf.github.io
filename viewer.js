(() => {
  'use strict';
  const { $, el, anchor, icon, pdf, sampleURL } = window.beacon;
  const { lessons } = window.academy;
  const byId=new Map(lessons.map(l=>[l.id,l]));
  const modal=$('viewer'), viewport=$('viewport'), content=$('document-content');
  let objectURL;
  let lib, task, doc, renderTask, textTask, generation=0, drawing=0, timer;
  let page=1, scale=100, lastWidth=0;
  const valid=(kind,key)=>kind==='pdf'?(key==='handbook'||byId.has(key)):
    kind==='file'&&(Object.hasOwn(window.samples,key)||Object.hasOwn(window.legacyText,key));
  function status(message){
    $('view-status').textContent=message;
    $('view-status').hidden=!message;
  }
  function setTitle(title,url,link){
    document.title=title+' · SECURITY';
    $('view-title').textContent=title;
    $('view-title').title=title;
    $('view-download').href=url;
    $('view-download').download=url.split('/').pop().split('?')[0];
    $('view-download').title='下载 '+$('view-download').download;
    $('view-text').hidden=!link;
    if(link)$('view-text').href=link;
  }
  function tableCSV(data,title){
    const scroll=el('div','table-scroll');
    const table=el('table');
    table.setAttribute('aria-label',title);
    // These bundled examples have no quoted fields or embedded newlines.
    for(const [i,line] of data.trim().split(/\r?\n/).entries()){
      const row=(i===0?table.createTHead():table.tBodies[0]||table.createTBody()).insertRow();
      for(const [j,value] of line.split(',').entries()){
        const cell=el(i===0?'th':'td','',value);
        if(!i)cell.scope='col';
        else cell.dataset.field=table.tHead.rows[0].cells[j].textContent;
        row.append(cell);
      }
    }
    scroll.append(table);
    scroll.tabIndex=0;
    return scroll;
  }
  function archive(key){
    const source=window.legacyText[key];
    const data=new Blob([source.text],{type:'text/plain;charset=utf-8'});
    objectURL=URL.createObjectURL(data);
    const article=el('article','sample-sheet legacy');
    const heading=el('div','sample-heading');
    heading.append(el('strong','',source.name),el('small','',data.size+' 字节'));
    const raw=el('pre');
    for(const line of source.text.split(/\r?\n/)){
      if(line.startsWith('https://view-lxf.github.io/')){
        const url=sourceLink(line);
        const title=byId.get(url.slice(8))?.title||'继续学习';
        raw.append(anchor(title,url,'sub-link'));
      }else raw.append(line);
      raw.append('\n');
    }
    const pair=key==='old-checks'?'old-notes':'old-checks';
    const links=el('div','sample-lessons');
    links.append(anchor('分开查看练习文件','#samples'),anchor(window.legacyText[pair].title,sampleURL(pair)));
    article.append(heading,el('p','',source.desc),raw,links);
    setTitle(source.title,objectURL,'');
    $('view-download').download=source.name;
    $('view-download').title='下载 '+source.name;
    content.replaceChildren(article);
    status('');
  }
  function file(key,path){
    if(Object.hasOwn(window.legacyText,key)){archive(key);return;}
    const sample=window.samples[key];
    const article=el('article','sample-sheet');
    const heading=el('div','sample-heading');
    heading.append(el('strong','',key),el('small','',sample.size+' 字节'));
    article.append(heading,el('p','',sample.desc));
    if(key.endsWith('.csv')){
      const raw=el('details','raw');
      raw.append(el('summary','','原始 CSV'),el('pre','',sample.text));
      article.append(tableCSV(sample.text,sample.title),raw);
    }else if(key==='note-example.zip'){
      article.append(el('h3','','包内文件 · notes-v1.txt'),el('pre','',window.samples['notes-v1.txt'].text));
    }else article.append(el('pre','',sample.text));
    if(key.endsWith('.json')){
      const format=el('button','text-button json-open','用 JSON 工具打开');
      format.prepend(icon('braces'));
      format.onclick=()=>{
        window.openLocalTool('json');
        $('json-text').value=sample.text;
        $('json-pretty').click();
      };
      article.append(format);
    }
    const linked=lessons.filter(l=>l.files?.includes(key));
    if(linked.length){
      const related=el('div','sample-lessons');
      related.append(el('h3','','相关课程'));
      for(const l of linked){
        const a=anchor(l.title,'#lesson/'+l.id+(path?.ids.includes(l.id)?'/'+path.id:''));
        a.append(icon('arrow-right'));
        related.append(a);
      }
      article.append(related);
    }
    setTitle(sample.title,sample.url,'');
    content.replaceChildren(article);
    status('');
  }
  function paintTools(){
    $('page-input').value=page;
    $('page-input').max=doc.numPages;
    $('pages-total').textContent=doc.numPages;
    $('pages').hidden=doc.numPages===1;
    $('page-back').disabled=page===1;
    $('page-next').disabled=page===doc.numPages;
    $('zoom-in').disabled=scale>=300;
    $('zoom-out').disabled=scale<=50;
    $('zoom-fit').textContent=scale+'%';
  }
  function sourceLink(raw){
    try{
      const u=new URL(raw);
      if(u.protocol!=='https:')return '';
      if(u.hostname!=='view-lxf.github.io')return u.href;
      if(u.pathname==='/learn.html')return '#lesson/'+(u.hash.slice(1)||'resume');
      if(u.pathname==='/'&&/^#[a-zA-Z0-9./_-]+$/.test(u.hash))return u.hash;
      const key=u.pathname.split('/').pop();
      if(u.pathname.startsWith('/downloads/samples/')&&valid('file',key))return sampleURL(key);
      if(u.pathname==='/downloads/security-fix.zip')return '#skill/overview';
      if(u.pathname==='/downloads/study-examples.zip')return '#file/old-notes';
      return '#learn';
    }catch{return '';}
  }
  async function targetPage(pdfDoc,dest){
    if(!dest)return 0;
    try{
      const resolved=typeof dest==='string'?await pdfDoc.getDestination(dest):dest;
      const ref=resolved?.[0];
      if(ref==null)return 0;
      const index=Number.isInteger(ref)?ref:await pdfDoc.getPageIndex(ref);
      return index>=0&&index<pdfDoc.numPages?index+1:0;
    }catch{return 0;}
  }
  async function links(sheet,view,surface,job){
    const pdfDoc=doc;
    const list=await sheet.getAnnotations({intent:'display'});
    if(job!==drawing)return;
    for(const annotation of list){
      let url=annotation.url&&sourceLink(annotation.url);
      // Preserve the reading route when following the PDF's own article links.
      const [,lessonId,route]=retrySource;
      if(route&&url==='#lesson/'+lessonId)url+='/'+route.id;
      const number=url?0:await targetPage(pdfDoc,annotation.dest);
      if(job!==drawing)return;
      if((!url&&!number)||!annotation.rect)continue;
      const [x1,y1,x2,y2]=annotation.rect;
      const [sx,ky,kx,sy,tx,ty]=view.transform;
      const l=x1*sx+y1*kx+tx, t=x1*ky+y1*sy+ty;
      const r=x2*sx+y2*kx+tx, b=x2*ky+y2*sy+ty;
      const a=number?el('button','pdf-annotation'):anchor('',url,'pdf-annotation');
      if(number){
        a.type='button';
        a.dataset.page=number;
        a.onclick=()=>{viewport.focus({preventScroll:true});turn(number);};
      }
      const label=number?'跳到第 '+number+' 页':annotation.contentsObj?.str||annotation.titleObj?.str||url;
      a.title=label;
      a.setAttribute('aria-label',label);
      Object.assign(a.style,{left:Math.min(l,r)+'px',top:Math.min(t,b)+'px',width:Math.abs(l-r)+'px',height:Math.abs(t-b)+'px'});
      surface.append(a);
    }
  }
  function stopDrawing(){
    ++drawing;
    renderTask?.cancel();
    textTask?.cancel();
    textTask=renderTask=null;
  }
  let retrySource;
  function error(){
    $('view-controls').hidden=true;
    const empty=el('div','empty');
    empty.append(el('h2','','暂时无法显示 PDF'),el('p','','可切换到网页阅读，或重新加载原版。'));
    const retry=el('button','secondary','重新加载');
    retry.onclick=()=>open(...retrySource);
    empty.append(retry);
    content.replaceChildren(empty);
    status('');
  }
  async function draw(reset=false){
    if(!doc||!modal.open)return;
    stopDrawing();
    const job=drawing;
    paintTools();
    const y=reset?0:viewport.scrollTop/Math.max(1,viewport.scrollHeight);
    status('正在排版…');
    try{
      const sheet=await doc.getPage(page);
      if(job!==drawing)return;
      lastWidth=viewport.clientWidth;
      const target=Math.min(860,Math.max(180,lastWidth-(lastWidth<580?20:68)));
      const base=sheet.getViewport({scale:1});
      const view=sheet.getViewport({scale:target*scale/100/base.width});
      const ratio=Math.min(Math.max(1.5,window.devicePixelRatio||1),2,Math.sqrt(12500000/(view.width*view.height)));
      const surface=el('div','sheet');
      surface.style.width=view.width+'px';
      surface.style.height=view.height+'px';
      surface.style.setProperty('--total-scale-factor',view.scale);
      const canvas=el('canvas');
      canvas.setAttribute('aria-hidden','true');
      canvas.width=Math.ceil(view.width*ratio);
      canvas.height=Math.ceil(view.height*ratio);
      surface.append(canvas);
      const task=renderTask=sheet.render({canvasContext:canvas.getContext('2d',{alpha:false}),
        viewport:view,transform:[ratio,0,0,ratio,0,0]});
      await task.promise;
      if(job!==drawing)return;
      renderTask=null;
      content.replaceChildren(surface);
      viewport.scrollTop=y*viewport.scrollHeight;
      viewport.scrollLeft=0;
      status('');
      // The text layer makes the existing typeset pages selectable and searchable.
      const layer=el('div','page-text');
      surface.append(layer);
      links(sheet,view,surface,job).catch(()=>{});
      const overlay=textTask=new lib.TextLayer({textContentSource:sheet.streamTextContent(),container:layer,viewport:view});
      await overlay.render().catch(()=>{});
      if(job===drawing)textTask=null;
    }catch(err){
      if(job!==drawing||err.name==='RenderingCancelledException')return;
      if(content.querySelector('canvas')&&!renderTask)return;
      error();
    }
  }

  function dispose(){
    if(objectURL){URL.revokeObjectURL(objectURL);objectURL=null;}
    ++generation;
    clearTimeout(timer);
    stopDrawing();
    doc=null;
    if(task)task.destroy().catch(()=>{});
    task=null;
    content.replaceChildren();
    viewport.scrollTo(0,0);
    status('');
  }
  function close(){
    dispose();
    modal.close();
  }
  async function open(kind,key,path){
    if(!valid(kind,key))return;
    dispose();
    const instance=generation;
    const isPDF=kind==='pdf';
    modal.classList.toggle('pdf-view',isPDF);
    $('view-controls').hidden=true;
    if(!modal.open)modal.showModal();
    viewport.focus({preventScroll:true});
    if(!isPDF){file(key,path);return;}
    retrySource=[kind,key,path];
    const book=key==='handbook';
    const url=(book?'downloads/study-guide.pdf':pdf(key))+'?v=6';
    setTitle(book?'新手学堂学习手册':byId.get(key).title+' · PDF',url,book?'#learn':'#lesson/'+key+(path?'/'+path.id:''));
    status('正在打开 PDF…');
    page=1;
    scale=100;
    try{
      lib=lib||await import('./assets/pdf-lib.js?v=4');
      if(instance!==generation)return;
      lib.GlobalWorkerOptions.workerSrc=new URL('assets/pdf-worker.js?v=4',location.href).href;
      task=lib.getDocument({url:new URL(url,location.href).href,isEvalSupported:false,useWasm:false});
      const result=await task.promise;
      if(instance!==generation)return;
      doc=result;
      $('view-controls').hidden=false;
      draw(true);
    }catch(err){
      if(instance===generation)error();
    }
  }
  function turn(n){
    if(!doc)return;
    page=Math.max(1,Math.min(doc.numPages,Math.round(n)||1));
    draw(true);
  }
  $('page-back').onclick=()=>turn(page-1);
  $('page-next').onclick=()=>turn(page+1);
  $('page-input').onchange=e=>turn(e.target.valueAsNumber);
  $('page-input').onkeydown=e=>{if(e.key==='Enter')e.target.blur();};
  $('zoom-in').onclick=()=>{scale=Math.min(300,scale+25);draw();};
  $('zoom-out').onclick=()=>{scale=Math.max(50,scale-25);draw();};
  $('zoom-fit').onclick=()=>{scale=100;draw();};
  modal.addEventListener('keydown',e=>{
    if(!doc||e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==='ArrowLeft'&&page>1){e.preventDefault();turn(page-1);}
    else if(e.key==='ArrowRight'&&page<doc.numPages){e.preventDefault();turn(page+1);}
  });
  addEventListener('resize',()=>{
    clearTimeout(timer);
    if(doc&&Math.abs(lastWidth-viewport.clientWidth)>2)timer=setTimeout(()=>draw(),140);
  });
  function leave(){modal.dispatchEvent(new Event('leave-preview'));}
  $('view-close').onclick=leave;
  modal.oncancel=e=>{e.preventDefault();leave();};
  modal.addEventListener('click',e=>{
    if(e.target!==modal)return;
    const box=modal.getBoundingClientRect();
    if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)leave();
  });
  window.viewer={open,close,valid};
})();
