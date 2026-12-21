window.products.trip = ({t, ic, esc}) => {
  const btn = (id, label, glyph='', cl='tr-btn', attrs='') =>
    `<button class="${cl}" data-do="${id}" ${attrs}>${glyph?ic(glyph,17):''}${label}</button>`;
  const primary = (id,label,glyph,attrs) => btn(id,label,glyph,'tr-btn tr-action',attrs);
  const header = (icon,title,side) => `<div class="tr-head"><b>${ic(icon,20)}${title}</b>${side}</div>`;
  const footer=(left,right)=>`<div class="tr-foot"><div>${left}</div>${right}</div>`;
  const tag = (text,cl='')=>`<span class="tr-tag ${cl}">${text}</span>`;
  const image=i=>`<img class="tr-img" alt="" src="assets/trip-lake${i}.svg" draggable="false">`;
  const closeBtn=()=>btn('close',t('Back','返回'),'left','tr-btn tr-back');
  const sheet=(id,title,body,end)=>`<div class="tr-mask" data-key="tr-overlay-${id}"><div class="tr-sheet">${header('file',title,closeBtn())}<div class="tr-sheet-content">${body}</div>${end}</div></div>`;
  const photoNames=[t('A morning at the lake','湖边的早晨'),t('Sunset hike','日落徒步'),t('Above the treeline','林线上的风景')];
  const posts=[
    [t('When is the last train tonight?','今晚末班车几点开？'),t('Which stations are you traveling between?','请问你要从哪一站坐到哪一站？'),t('Route missing','缺少出发站和到达站'),t('Ask for the route before giving a time.','先询问出发站和到达站，再查时刻。')],
    [t('Is the museum open on Monday?','博物馆周一开门吗？'),t('Which museum and city are you visiting?','请问是哪座城市的哪家博物馆？'),t('Venue missing','缺少具体场馆'),t('Confirm the venue before looking up hours.','先确认是哪家博物馆，再查开放时间。')],
    [t('Can I bring a bike on the bus?','公交车上可以带自行车吗？'),t('Which bus route are you planning to take?','请问你打算乘坐哪条公交线路？'),t('Operator missing','缺少公交线路'),t('Check the bus operator’s policy first.','先核对公交公司的携带规定。')]
  ];
  const photoReview=s=>{
    const prompts=[[t('AI-generated?','是否 AI 生成？'),t('Likely','可能')],[t('Real person?','是否为真人？'),t('Likely','可能')],[t('Visual artifacts?','有异常细节吗？'),t('None','未发现')]];
    const labels=[t('Face detected','检测到人脸'),t('Selected face','选定的人脸'),t('Prompt check','交叉核验'),t('Original checked','已核验原图')];
    const title=[t('Inspect face','检查人脸'),t('Compare prompts','核对提示词'),t('Check original','高清核验'),t('View evaluation','查看评测')];
    const hints=[t('AI flag','模型初筛'),t('Face crop','人脸裁剪'),t('Conflicting answers','结果有冲突'),t('Needs review','需人工复核')];
    const stage=s.phase;
    const row=(label,val,k)=>`<div class="tr-check" data-key="tr-check${k}" style="--i:${k}"><span>${label}</span><strong>${val}</strong></div>`;
    const promptList=stage<2?[
      [t('First pass','初筛结果'),t('Flagged','已标记')],[t('Resolution','原图尺寸'),'4032 × 3024'],[t('Post source','图片来源'),'Trip.com']
    ]:stage===2?prompts:[
      [t('Original image','原图分辨率'),'4032 × 3024'],[t('AI evidence','AI 生成证据'),t('Unclear','存疑')],[t('Next step','下一步'),t('CQA queue','人工队列')]
    ];
    return header('shield',t('Image review','图片复核'),tag('#TR-1048'))+
      `<div class="tr-inspection">
        <button class="tr-photo ${s.zoom?'tr-cropped':''} ${stage===3?'tr-hd':''}" data-do="photo" aria-label="${t('Toggle face crop','切换人脸裁剪')}">
          ${image(0)}<span class="tr-reticle"></span>
          <span class="tr-glass">${ic(s.zoom?'minus':'zoom',17)}${s.zoom?'1×':'2×'}</span>
          <span class="tr-caption">${ic('image',15)} IMG_1048.JPG</span>
          ${stage===3?'<i class="tr-scan" data-key="tr-hi"></i>':''}
        </button>
        <div class="tr-metadata">
          <div class="tr-sub">${ic(stage===3?'checkCircle':'spark',18)}${labels[stage]}</div>
          <div class="tr-checks" data-key="tr-r${stage}">${promptList.map(([a,b],i)=>row(a,b,i)).join('')}</div>
        </div>
      </div>`+
      footer(tag(hints[stage],stage>=3?'tr-pass':'tr-warn'),primary(['inspect','prompts','verify','report'][stage],title[stage],['zoom','layers','eye','chart'][stage]))+
      (s.modal==='report'?report():'');
  };
  const report=()=>{
    const metrics=[[t('False flags','真人误判'),17,5,17],[t('Precision','精确率'),79.0,89.6,100],[t('Recall','召回率'),51.6,34.7,100]];
    const bar=(a,i,m)=>`<div><b>${i?a.toFixed(1)+'%':a}</b><span class="tr-meter"><i style="width:${100*a/m}%"></i></span></div>`;
    return sheet('report',t('Offline test','离线评测'),
      `<div class="tr-info">${ic('database',16)}${t('358 labeled face clusters','358 个已标注人脸分组')}</div>
       <div class="tr-result"><span></span><span>${t('Initial','初筛')}</span><span>${t('Recheck','复核')}</span></div>
       ${metrics.map(([k,a,b,m],i)=>`<div class="tr-result"><span>${k}</span>${bar(a,i,m)}${bar(b,i,m)}</div>`).join('')}`,
       footer(t('Recall fell by 16.9 points','召回率降低 16.9 个百分点'),btn('reset',t('Start over','重新核验'),'refresh')));
  };
  const queue=s=>{
    const chosen=s.chosen.length, saved=s.saved.length, full=saved===3;
    const photo=i=>`<div class="tr-item ${s.chosen.includes(i)?'tr-on':''} ${s.saved.includes(i)?'tr-done':''}">
      ${s.saved.includes(i)?ic('checkCircle',22):btn('pick'+i,s.chosen.includes(i)?ic('check',16):'','','tr-box','aria-pressed="'+s.chosen.includes(i)+'" aria-label="'+t('Select ','选择')+photoNames[i]+'"')}
      <button class="tr-source" data-do="article${i}">${image(i)}<span><b>${photoNames[i]}</b><small>${i===1?'Ctrip':'Trip.com'} · #${1048+i}</small></span></button>
      ${tag(s.saved.includes(i)?t('Submitted','已提交'):t('Pending','待复核'),s.saved.includes(i)?'tr-pass':'')}${ic('right',16)}</div>`;
    let modal='';
    if(s.modal==='source'){
      const i=s.article;
      modal=sheet('source',t('Original post','查看原帖'),
       `<div class="tr-original">${image(i)}</div><b>${photoNames[i]}</b><div class="tr-info">${i===1?'Ctrip':'Trip.com'} · ${t('Travel journal','旅行日记')} · #${1048+i}</div>`,
       footer(t('Original photo','高清原图'),s.saved.includes(i)?tag(t('Submitted','已提交'),'tr-pass'):primary('savePhoto',s.chosen.includes(i)?t('Deselect','取消选择'):t('Select for batch','加入批量操作'),'check')));
    }
    if(s.modal==='confirm'||s.modal==='roles'){
      const confirm=s.modal==='confirm';
      modal=sheet('review',confirm?t('Batch review','批量复核'):t('Permissions','权限管理'),
        `<div class="tr-info">${ic('user',17)}${t('Current role · Reviewer','当前角色 · 审核员')}</div>
         <div class="tr-perm">${ic('checkCircle',21)}<div><b>${t('Submit decisions','提交复核结果')}</b><small>${t('Reviewer access','审核员可操作')}</small></div></div>
         <div class="tr-perm">${ic('lock',21)}<div><b>${t('Take down posts','下线文章')}</b><small>${t('Manager approval required','需要管理员批准')}</small></div></div>`,
        confirm?footer(t(chosen+' selected','已选 '+chosen+' 项'),primary('confirm',t('Confirm','确认提交'),'check')):footer('',primary('closeRoles',t('Return to queue','返回队列'),'list')));
    }
    return header('layers',t('CQA queue','CQA 审核队列'),btn('roles',t('Reviewer','审核员'),'shield','tr-btn tr-back'))+
      `<div class="tr-list">
        <div class="tr-count"><b>${t('Photo reports','图片举报')} · ${3-saved}</b>${!full?btn('all',chosen===3-saved?t('Clear','取消全选'):t('Select all','全选'),'','tr-all'):tag(t('All done','已完成'),'tr-pass')}</div>
        ${[0,1,2].map(photo).join('')}
      </div>`+
      footer(saved&&!chosen?tag(t(saved+' submitted','已提交 '+saved+' 项'),'tr-pass'):t(chosen+' selected','已选 '+chosen+' 项'),
        full?btn('reset',t('Start over','重置'),'refresh'):primary('review',t('Batch review','批量复核'),'checkCircle',chosen?'':'disabled'))+modal;
  };
  const threads=s=>{
    const selected=s.post>=0,step=s.reply;
    const ask=selected?posts[s.post]:null;
    const inbox=posts.map(([question],i)=>`<button class="tr-post ${s.post===i?'tr-picked':''}" data-do="post${i}">
       <span class="tr-avatar">${['M','N','L'][i]}</span><span><small>${['@may','@nora','@leo'][i]}</small><b>${question}</b></span>${ic('right',17)}</button>`).join('');
    let body='';
    if(ask){
      body=`<div class="tr-thread">
       <div class="tr-q">${ic('message',17)}<b>${ask[0]}</b></div>
       <div class="tr-analysis" data-key="tr-intent">${tag(ask[2],'tr-warn')}<span>${ask[3]}</span></div>
       ${step>=1?`<div class="tr-draft" data-key="tr-draft"><small>${ic('spark',15)}${t('First reply draft','首评草稿')}</small><span>${ask[1]}</span></div>`:''}
       ${step>=2?`<div class="tr-verified" data-key="tr-verified">${ic('checkCircle',17)}${t('No unverified claims','未发现未经核实的信息')}</div>`:''}
       ${step>=3?`<div class="tr-approved" data-key="tr-approved">${ic('user',20)}<span><b>${t('Awaiting human review','等待人工审核')}</b><small>${t('Not posted to Threads','尚未发布到 Threads')}</small></span></div>`:''}
       </div>`;
    }
    return header('message',t('Threads inbox','Threads 咨询'),tag(t('Travel','旅行咨询')))+
      (!selected?`<div class="tr-list"><div class="tr-count"><b>${t('Questions · 3','旅行提问 · 3')}</b><span>${t('Newest first','最新优先')}</span></div>${inbox}</div>`:body)+
      (!selected?footer(t('Select a question to check','选择一条提问进行分析'),tag(t('Draft only','仅生成草稿'))):
       footer(btn('inbox',t('Inbox','返回'),'left','tr-btn tr-back'),step===3?btn('nextPost',t('Next post','下一条'),'right'):
       primary(['draft','facts','send'][step],[t('Draft reply','生成草稿'),t('Check facts','核验事实'),t('Send for review','提交人工审核')][step],['spark','shield','send'][step])));
  };
  const initial=ch=>({ch,phase:0,zoom:false,modal:'',article:0,chosen:[],saved:[],post:-1,reply:0});
  return {
    titles:[t('AI detection','AI 检测'),t('Review queue','审核队列'),t('Threads','旅行问答')],
    plan:[
      [{do:'photo',note:t('Inspect the face flagged by the detector.','放大被初筛标记的人脸。')},
       {do:'prompts',note:t('Ask several prompts about the same face.','对同一张人脸交叉提问，比较结论。')},
       {do:'verify',note:t('Resolve conflicting checks using the original.','初筛结果冲突，调取高清原图再次核实。')},
       {do:'report',note:t('Compare precision and recall on the same 358 clusters.','在同一批 358 个人脸分组上比较精确率与召回率。'),wait:2800}],
      [{do:'article0',note:t('Open the original post to check context.','查看原文，核对图片的上下文。')},
       {do:'savePhoto',note:t('Add the checked photo to a batch.','将已核对的图片加入批量操作。')},
       {do:'pick1',note:t('Select a second case from Ctrip.','再选择一条来自携程的记录。')},
       {do:'review',note:t('Check who can submit a review or remove a post.','确认哪些角色能提交复核，哪些能下线文章。')},
       {do:'confirm',note:t('Submit both reviews and update the queue.','一次提交两项复核，查看队列状态变化。'),wait:1950}],
      [{do:'post0',note:t('Check if the request has enough information.','先判断信息是否足够回答旅客的问题。')},
       {do:'draft',note:t('Ask for the route before quoting a timetable.','先问清出发站和到达站，避免编造时刻。')},
       {do:'facts',note:t('Check the draft for unsupported claims.','检查草稿中是否包含未经核实的信息。')},
       {do:'send',note:t('Leave the final decision to a human reviewer.','将草稿送交人工审核，保留最后的决定权。'),wait:2150}]
    ],
    initial,
    act(s,k){
      const select=i=>{if(s.saved.includes(i))return;s.chosen=s.chosen.includes(i)?s.chosen.filter(x=>x!==i):[...s.chosen,i]};
      if(k==='close'||k==='closeRoles'){s.modal='';return}
      if(k==='reset'){Object.assign(s,initial(s.ch));return}
      if(k==='photo'){s.zoom=!s.zoom;s.phase=Math.max(1,s.phase)}
      if(k==='inspect'){s.zoom=true;s.phase=1}
      if(k==='prompts')s.phase=2;
      if(k==='verify'){s.phase=3;s.zoom=false}
      if(k==='report')s.modal='report';
      if(k.startsWith('article')){s.article=+k.slice(7);s.modal='source'}
      if(k==='savePhoto'){select(s.article);s.modal=''}
      if(k.startsWith('pick'))select(+k.slice(4));
      if(k==='all')s.chosen=s.chosen.length===3-s.saved.length?[]:[0,1,2].filter(i=>!s.saved.includes(i));
      if(k==='roles')s.modal='roles';
      if(k==='review'&&s.chosen.length)s.modal='confirm';
      if(k==='confirm'){s.saved=s.saved.concat(s.chosen);s.chosen=[];s.modal=''}
      if(k.startsWith('post')){s.post=+k.slice(4);s.reply=0}
      if(k==='inbox'){s.post=-1;s.reply=0}
      if(k==='nextPost'){s.post=(s.post+1)%posts.length;s.reply=0}
      if(k==='draft')s.reply=1;
      if(k==='facts')s.reply=2;
      if(k==='send')s.reply=3;
    },
    view(s){
      const screen=[photoReview,queue,threads][s.ch](s);
      if(!s.modal)return `<div class="trip-ui">${screen}</div>`;
      const k=screen.indexOf('<div class="tr-mask"');
      return `<div class="trip-ui">${screen.slice(0,k).replaceAll('<button ','<button inert ')}${screen.slice(k)}</div>`;
    }
  };
};
