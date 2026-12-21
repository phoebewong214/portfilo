window.products.netease=({t,ic,esc})=>{
  const yesterday=t('How many orders yesterday?','昨天有多少订单？');
  const week=t('Orders in the past week?','过去一周的订单量？');
  const name=t('Repeat buyers','回购用户');
  const names=[name,t('All active users','所有活跃用户')];
  const targets=[t('Social Ads','社交广告'),t('Search Ads','搜索广告')];
  const tags=[
    t('Paid in 30 days','近 30 天支付'),
    t('2+ purchases','购买至少两次'),
    t('Visited in 7 days','近 7 天访问'),
    t('Saved an item','收藏过商品')
  ];
  const fields=['sha256_email','sha256_phone'];
  const counts=[24000,12050,7640,4820,9820,6460,3567,2190,3840,2600,1190,766,2100,938,654,323];
  const fmt=x=>x.toLocaleString('en-US');
  function btn(k,txt,cls='',more=''){return '<button type="button" class="ne-btn '+cls+'" data-do="'+k+'" '+more+'>'+txt+'</button>'}
  const primary=(k,label,icon)=>btn(k,(icon?ic(icon):'')+label,'ne-primary');
  const option=(k,label,active,cls='')=>btn(k,label,cls+(active?' ne-on':''),'aria-pressed="'+!!active+'"');
  const iconBtn=(k,icon,label)=>btn(k,ic(icon,17),'ne-ico','aria-label="'+label+'" title="'+label+'"');
  function history(s,preview){
    const days=t(['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],['一','二','三','四','五','六','日']);
    const hourly=['00','04','08','12','16','20'];
    const weekly=preview||s.weekly;
    const placed=weekly?[168,223,214,256,197,299,271]:[10,11,52,83,69,46];
    const paid=weekly?[120,194,156,202,172,264,239]:[8,9,43,78,62,39];
    const current=s.metric==='paid'?paid:placed;
    const total=current.reduce((a,b)=>a+b,0);
    const axis=weekly?days:hourly, max=Math.max(...placed)*1.06;
    const bars=axis.map((x,i)=>'<div><div class="ne-stick" style="height:'+100*(preview?placed[i]:current[i])/max+'%;--d:'+i*42+'ms"><b style="height:'+(preview?100*paid[i]/placed[i]:100)+'%"></b>'+(preview?'':'<span>'+current[i]+'</span>')+'</div><small>'+x+'</small></div>').join('');
    return '<div class="ne-chart" data-key="graph-'+(preview?'all':s.metric+weekly)+'"><div class="ne-line"><strong>'+
      (preview?t('Order history','订单趋势'):fmt(total)+' '+(s.metric==='paid'?t('paid orders','笔已支付订单'):t('orders placed','笔已提交订单')))+'</strong>'+
      (preview?'<div class="ne-legend">'+t('Placed','已下单')+'<i></i>'+t('Paid','已支付')+'</div>':btn('sql','&lt;/&gt; SQL','ne-link'))+
      '</div><small>'+(weekly?t('Past week · by day','过去一周 · 按天'):t('Yesterday · 4-hour periods','昨天 · 每 4 小时分组'))+'</small>'+
      '<div class="ne-bars">'+bars+'</div></div>';
  }
  function chat(s){
    const askers='<div class="ne-suggest">'+btn('yday',yesterday)+btn('week',week)+'</div>';
    const column=s.metric==='paid'?'paid_at':'created_at';
    const sql='SELECT '+(s.weekly?'DATE':'HOUR')+'('+column+')'+(s.weekly?'':' DIV 4 * 4')+', COUNT(*)\nFROM orders\nWHERE DATE('+column+') '+(s.weekly?'&gt;= CURDATE()-INTERVAL 7 DAY':'= CURDATE()-INTERVAL 1 DAY')+
      (s.weekly?'\n  AND '+column+' &lt; CURDATE()':'')+'\nGROUP BY 1 ORDER BY 1';
    const prompt='<div class="ne-entry">'+ic('spark',22)+'<input type="text" data-do="query" aria-label="'+t('Order question','查询订单')+'" autocomplete="off" maxlength="82" placeholder="'+t('Ask about order counts…','输入订单量问题…')+'" value="'+esc(s.query)+'">'+
      btn('ask',ic('send',20),'ne-primary','aria-label="'+t('Ask','发送')+'"')+'</div>';
    let inside='';
    if(!s.asked)inside=history(s,true)+askers;
    else {
      inside='<div class="ne-bubble" data-key="bubble">'+esc(s.asked)+'</div>';
      if(s.unknown)inside+='<div class="ne-help">'+ic('message')+t('Try an order count for yesterday or the past week.','试试查询昨天或过去一周的订单量。')+'</div>'+askers;
      else{
        inside+='<div class="ne-metric '+(s.metric?'ne-picked':'')+'">'+ic('spark',20)+'<b>'+t('Count orders by','按什么口径统计？')+'</b>'+
          option('placed',t('Placed','下单时间'),s.metric==='placed')+option('paid',t('Paid','支付时间'),s.metric==='paid')+'</div>';
        if(!s.metric)inside+='<div class="ne-hint">'+ic('info',18)+'<div>'+t('The same order can be placed on Monday and paid on Tuesday. Which date matters?','同一笔订单，周一下单、周二支付，会分别算在不同的日期。你想看哪一种？')+'</div></div>';
        else if(s.ran&&!s.sql)inside+=history(s,false);
        else inside+='<div class="ne-lookup" data-key="lookup-'+s.metric+'"><div class="ne-line"><b>'+ic('database',16)+t('Metric library','指标知识库')+'</b>'+
          (s.ran?btn('chart',ic('chart',16)+t('Chart','查看图表'),'ne-link'):'<small>'+t('Definition found','已匹配定义')+'</small>')+'</div>'+
          '<div class="ne-definition">'+(s.metric==='paid'?t('Payment received','支付成功时间'):t('Order created','创建订单时间'))+'<code>'+column+'</code></div>'+
          '<div class="ne-sql">'+(s.ran?'<pre>'+sql+'</pre>':'<code>COUNT(*)</code><small>'+t('orders','订单表')+'</small>'+primary('run',t('Run query','运行查询'),'bolt'))+'</div></div>';
      }
    }
    return '<div class="ne-chat">'+inside+'</div>'+prompt;
  }
  function cdp(s){
    const count=counts[s.mask],total=counts[0],percent=Math.round(100*count/total);
    const selected=i=>!!(s.mask & (1<<i));
    function group(i,icon,title){
      const shown=s.folder===i;
      return '<div class="ne-tree">'+option('folder'+i,ic(icon,17)+title+ic(shown?'down':'right',16),shown,'ne-folder')+
       (shown?'<div class="ne-branch" data-key="folder'+i+'">'+[i*2,i*2+1].map(j=>option('tag'+j,'<span>'+ic('check',14)+'</span>'+tags[j],selected(j),'ne-tag')).join('')+'</div>':'')+'</div>';
    }
    const groups=[group(0,'bag',t('Purchases','购买行为')),group(1,'eye',t('Activity','活跃行为'))];
    const rows=tags.flatMap((tag,i)=>selected(i)?[btn('remove'+i,tag+ic('close',14),'ne-remove')]:[]).join('');
    const preview='<div class="ne-preview"><div class="ne-line"><b>'+t('Est. audience','预计覆盖')+'</b>'+ic('users',18)+'</div>'+
      '<div class="ne-total"><div><strong data-key="count'+count+'">'+fmt(count)+'</strong><small>'+t('of 24,000 users','共 24,000 人')+'</small></div>'+
      '<div class="ne-ring"><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18"/><circle cx="22" cy="22" r="18" pathLength="100" style="stroke-dasharray:'+percent+' 100"/></svg>'+percent+'%</div></div>'+
      '<div class="ne-line ne-criteria"><small>'+t('Match all','同时满足')+'</small>'+(s.mask?btn('clear',t('Reset','重置'),'ne-link'):'')+'</div>'+
      (rows||'<small class="ne-empty">'+t('No filters yet','暂无筛选条件')+'</small>')+'</div>';
    const dialog=s.saving?'<div class="ne-shade"><div class="ne-editor"><div class="ne-line"><strong>'+t('Save audience','保存人群')+'</strong>'+iconBtn('cancel','close',t('Cancel','取消'))+'</div><label>'+t('Segment name','人群名称')+'<input type="text" maxlength="24" data-do="name" value="'+esc(s.name)+'"></label><div class="ne-line"><span>'+fmt(count)+' '+t('users','人')+'</span>'+primary('confirm',t('Save','保存'),'check')+'</div></div></div>':'';
    return '<div class="ne-builder"><div class="ne-line ne-toolbar"><strong>'+(s.saved?ic('checkCircle')+esc(s.name):t('New segment','新建人群'))+'</strong>'+
      primary('save',s.saved?t('Rename','重命名'):t('Save segment','保存人群'),s.saved?'edit':'bookmark')+'</div>'+
      '<div class="ne-columns"><div class="ne-library"><div class="ne-line"><b>'+t('Tag library','标签库')+'</b>'+ic('layers',17)+'</div>'+
      option('popular',ic('sliders',15)+t('Popular first','热度优先'),s.hot,'ne-sort')+(s.hot?groups.reverse():groups).join('')+'</div>'+preview+'</div></div>'+dialog;
  }
  function ads(s){
    const size=s.src===0?'4,820':'9,820';
    const section=(src)=>{
      const k=src?'source':'dest',i=src?s.src:s.dest,vals=src?names:targets;
      return '<div class="ne-port"><small>'+ (src?t('Audience','人群包'):t('Destination','投放平台'))+'</small>'+
        btn(k,ic(src?'users':'globe',20)+'<b>'+(i<0?t('Select','请选择'):vals[i])+'</b>'+ic('down',16),'ne-open','aria-expanded="'+(s.open===k)+'"')+
        (s.open===k?'<div class="ne-options" data-key="'+k+'">'+vals.map((v,j)=>option(k+j,'<b>'+v+'</b>'+(src?'<small>'+['4,820','9,820'][j]+'</small>':ic(j?'search':'message',17)),i===j)).join('')+'</div>':'')+'</div>';
    };
    const ready=s.src>=0&&s.dest>=0;
    const map=s.field>=0;
    let panel='<div class="ne-msg">'+ic('link',24)+t('Choose a segment and an ad platform.','请选择人群与投放平台。')+'</div>';
    if(ready){
      panel='<div class="ne-line"><b>'+ic('layers',17)+t('Match identifiers','匹配标识符')+'</b><small>'+size+' '+t('users','人')+'</small></div>'+
      '<div class="ne-mapping">'+[0,1].map(i=>option('field'+i,'<span class="ne-radio"></span><code>'+fields[i]+'</code>'+ic('arrow',20)+'<b>'+ (i?t('Phone hash','手机哈希'):t('Email hash','邮箱哈希'))+'</b>',s.field===i,'ne-map')).join('')+'</div>';
    }
    return '<div class="ne-ads"><div class="ne-connect">'+section(true)+'<div class="ne-flow '+(s.sent?'ne-done':'')+'">'+ic('arrow',21)+'</div>'+section(false)+'</div>'+
      '<div class="ne-panel" data-key="'+(ready?'ready':'setup')+'">'+panel+'</div><div class="ne-bottom">'+
      (s.sent?'<div class="ne-success">'+ic('checkCircle',18)+t('Synced · '+size+' users','已同步 '+size+' 人')+'</div>'+iconBtn('reset','refresh',t('Start over','重新配置')):
       '<small>'+ (map?t('Mapping verified','映射已验证'):t('Awaiting mapping','等待字段映射'))+'</small>'+btn('sync',ic('upload',17)+t('Sync audience','同步人群'),'ne-primary',map?'':'disabled'))+
      '</div></div>';
  }
  return {
    titles:['ChatBI','EasyCDP','EasyTag'],
    plan:[
      [
       {do:'query',type:yesterday,note:t('Ask a question in a merchant’s own words','输入商家日常会问的问题')},
       {do:'ask',note:t('Detect two valid meanings of “orders”','按下单时间算，还是按付款时间算？')},
       {do:'paid',note:t('Look up the payment definition before writing SQL','查清已支付订单的定义，再生成 SQL')},
       {do:'run',note:t('Group paid orders by payment time','按支付时间汇总订单')},
       {do:'sql',note:t('Inspect which timestamp the query used','核对查询采用的时间字段')},
       {do:'chart',note:t('Return to the breakdown by time','返回分时订单量'),wait:1900}
      ],[
       {do:'popular',note:t('Sort tag groups by usage','按使用热度调整标签顺序')},
       {do:'folder0',note:t('Open the purchase history branch','展开购买行为标签')},
       {do:'tag0',note:t('Preview customers who paid in the last 30 days','看看近 30 天内付过款的用户有哪些')},
       {do:'tag1',note:t('Narrow the segment to repeat buyers','再加一个条件，只看回头客')},
       {do:'save',note:t('Check the audience size before saving','保存前确认人群规模')},
       {do:'confirm',note:t('Save the segment for ad delivery','将回购人群保存为投放人群包')}
      ],[
       {do:'source',note:t('Find a saved audience','选择已保存的人群包')},
       {do:'source0',note:t('Use the repeat buyer segment','选用回购用户')},
       {do:'dest',note:t('Choose an ad platform','查看可投放的广告平台')},
       {do:'dest0',note:t('Check the fields this destination accepts','查看平台支持的定向字段')},
       {do:'field0',note:t('Map hashed email IDs across systems','映射两个系统的邮箱哈希字段')},
       {do:'sync',note:t('Confirm delivery in the simulated ad account','在模拟广告账户中确认推送结果'),wait:2300}
      ]
    ],
    initial(ch){return {ch,query:'',asked:'',metric:'',sql:false,ran:false,weekly:false,unknown:false,mask:0,folder:-1,hot:false,saving:false,saved:false,name,open:'',src:-1,dest:-1,field:-1,sent:false}},
    act(s,key,value){
      if(key==='query'||key==='name'){s[key]=value;return}
      if(key==='ask'||key==='yday'||key==='week'){
        const q=key==='week'?week:key==='yday'?yesterday:s.query.trim()||yesterday;
        Object.assign(s,{asked:q,query:'',metric:'',sql:false,ran:false,weekly:/week|周|七天|7天/i.test(q),unknown:!/(orders?|订单|下单|支付)/i.test(q)||!/(yesterday|week|昨天|昨日|周|七天|7天)/i.test(q)});
      }else if(key==='paid'||key==='placed'){s.metric=key;s.ran=s.sql=false}
      else if(key==='run'){s.ran=true;s.sql=false}
      else if(key==='sql'||key==='chart'){s.sql=key==='sql'}
      else if(key==='popular'){s.hot=!s.hot}
      else if(key.startsWith('folder')){const i=+key.slice(-1);s.folder=s.folder===i?-1:i}
      else if(/^(tag|remove)[0-3]$/.test(key)||key==='clear'){
        s.mask=key==='clear'?0:s.mask^(1<<+key.slice(-1));s.saved=false;s.name=s.mask===3?name:t('Retail audience','零售人群');
      }else if(key==='save'||key==='cancel'){s.saving=key==='save'}
      else if(key==='confirm'){s.saved=true;s.saving=false;s.name=s.name.trim()||t('Retail audience','零售人群')}
      else if(key==='source'||key==='dest'){s.open=s.open===key?'':key}
      else if(/^(source|dest)[01]$/.test(key)){s[key.startsWith('source')?'src':'dest']=+key.slice(-1);s.field=-1;s.open='';s.sent=false}
      else if(key.startsWith('field')){s.field=+key.slice(-1);s.sent=false;s.open=''}
      else if(key==='sync'&&s.field>=0){s.sent=true;s.open=''}
      else if(key==='reset'){Object.assign(s,{src:-1,dest:-1,field:-1,sent:false,open:''})}
    },
    view(s){
      const titles=[t('Order explorer','订单查询'),t('Audience builder','人群圈选'),t('Ad delivery','广告触达')];
      return '<div class="netease-ui"><div class="ne-head"><span>'+ic(['database','users','send'][s.ch],18)+'</span><strong>'+titles[s.ch]+'</strong><small>'+t('Sample data','示例数据')+'</small></div><div class="ne-body" data-key="ne-'+s.ch+'">'+[chat,cdp,ads][s.ch](s)+'</div></div>';
    }
  };
};
