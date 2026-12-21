window.products.rallypoint = ({t,ic,esc}) => {
  const tr=t, forest='#104638', lime='#daff69';
  const players=[
    ['Alex','3.0','0.5','9 AM','09:00',18,38,'#ffb986'],
    ['Jo','4.0','1.4','10 AM','10:00',44,18,'#ccc4ff'],
    ['Kai','3.5','1.9','4 PM','16:00',31,70,'#ffe798'],
    ['Sam','3.5','3.2','9 AM','09:00',72,33,lime]
  ];
  const data=ix=>players[ix];
  const face=ix=>'<span class="rp-face" style="background:'+data(ix)[7]+'">'+data(ix)[0][0]+'</span>';
  const slot=(ix,j=0)=>t((j?'Sun · ':'Sat · ')+(j?'10 AM':data(ix)[3]),(j?'周日 10:00':'周六 '+data(ix)[4]));
  const miles=ix=>data(ix)[2]+t(' mi',' 英里');
  const cap=t('Chicago','芝加哥');
  const pin=ic('pin',17);
  const label=(x,y,txt)=>'<text x="'+x+'" y="'+y+'" transform="rotate(-10 '+x+' '+y+')" fill="#506c59" font-size="11" font-weight="600" letter-spacing=".7">'+txt+'</text>';
  // Illustrated neighborhood basemap. Pins live in the DOM, so a real visitor
  // can open any matching profile through the map or the adjacent list.
  const blocks=Array.from({length:130},(_,n)=>{
    const x=(n%10)*37-39,y=Math.floor(n/10)*31-31,k=(n*43)%11;
    return '<g transform="translate('+x+' '+y+')"><rect width="33" height="27" rx="2" fill="'+(k===3||k===8?'#b4d89e':k>4?'#d9e8d3':'#e3eada')+'"/>'+
     (k===3||k===8?'<g fill="#90c591"><circle cx="24" cy="19" r="4"/><circle cx="10" cy="10" r="6"/></g>':'<path fill="#b5cdae" opacity=".47" d="M3 3h7v8H3zm10 0h16v8H13z M3 14h13v9H3zm16 0h11v9H19z"/>')+'</g>';
  }).join('');
  const coast='M272 -10Q284 30 259 83T261 146Q254 188 226 208Q204 220 215 263T187 386';
  const boat=(x,y)=>'<path transform="translate('+x+' '+y+')" d="M0-9 0 3H-6Zm2 5 4 7H2ZM-7 5H8L4 8H-4Z" fill="#fdfbf1"/>';
  const roads='<svg aria-hidden="true" class="rp-basemap" viewBox="0 0 300 372" preserveAspectRatio="none"><rect width="300" height="372" fill="#fffef6"/><g transform="rotate(-10 150 186)">'+blocks+
   '<path d="M-42 123H336M-20 216H336M34-20V390M183-20V390M-33 313 249 -16" fill="none" stroke="#fffbec" stroke-width="8"/>'+
   label(82,175,'OLD TOWN')+label(36,338,'NEAR NORTH')+'</g>'+
   '<path d="'+coast+'" fill="none" stroke="#a5d492" stroke-width="56"/><path d="'+coast+'" fill="none" stroke="#fffcdd" stroke-width="34"/><path d="'+coast+'" fill="none" stroke="#c1d3ae" stroke-width="24"/><path d="'+coast+'" fill="none" stroke="#fdfcf1" stroke-width="1.8" stroke-dasharray="5 4"/><path d="'+coast+'H319V-10Z" fill="#9dd8e0"/>'+
   boat(278,169)+boat(251,326)+'<path d="M282 98h11M267 185h10m-37 63h21m18-6h13m-58 98h10" stroke="#d7f7f5" stroke-width="1.5"/>'+
   '<g transform="translate(142 227) rotate(-10)"><rect x="-36" y="-28" width="72" height="56" rx="6" fill="#8dcd93"/><rect x="-29" y="-15" width="58" height="30" fill="#177954" stroke="#fff"/><path d="M0 -16V16M-29 -11H29M-29 11H29M-14 -11V11M14 -11V11M-14 0H14" stroke="#fff" fill="none"/></g></svg>';
  const game='<svg class="rp-court" viewBox="0 0 300 372" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="372" fill="#107858"/><g transform="rotate(-18 150 186)">'+
   '<path d="M36-35H264V401H36Z" fill="#005743" stroke="#d9faed" stroke-width="2"/><path d="M62-35V401M238-35V401M62 83H238M62 291H238M150 83V291" stroke="#d5f7d9" stroke-width="2"/>'+
   '<path d="M15 193H285" stroke="#00271f" stroke-width="8" opacity=".5"/><path d="M15 186H285" stroke="#fbffef" stroke-width="4"/><path d="M16 184v10M284 184v10" stroke="#10382a" stroke-width="5"/>'+
   '<g transform="translate(152 177) rotate(38)"><ellipse rx="44" ry="58" cx="8" cy="8" fill="#092722" opacity=".31"/><path d="M-30 42 0 95 30 42M0 93V154" fill="none" stroke="#062c25" stroke-width="12"/><path d="M0 96V156" stroke="#fff7df" stroke-width="18"/><ellipse rx="44" ry="57" stroke="#cee879" stroke-width="9" fill="#184f47" fill-opacity=".44"/>'+
   Array.from({length:11},(_,i)=>{const x=(i-5)/5.8;const y=Math.sqrt(1-x*x);return '<path d="M'+x*43+' '+(-y*56)+'v'+(y*112)+'M'+(-y*43)+' '+x*56+'h'+(y*86)+'" fill="none" stroke="#effede" stroke-opacity=".7"/>'}).join('')+
   '<circle cx="75" cy="24" r="21" fill="#103f32" opacity=".5"/><circle cx="70" cy="16" r="21" fill="#dbff6a"/><path d="M49 14Q74 12 74 -5M66 37Q67 18 91 20" stroke="#f6fbdc" stroke-width="3" fill="none"/></g></g></svg>';
  function eligible(s) {
    return players.map((p,i)=>i).filter(i=>(!s.level||data(i)[1]===s.level)&&(!s.morning||i!==2));
  }
  function map(s,ids){
    const p=s.focus==null?null:data(s.focus);
    return '<div class="rp-map" data-key="blockmap"><div class="rp-tile">'+roads+'</div>'+
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="rp-route" aria-hidden="true">'+(p?'<path data-key="route-'+s.focus+'" pathLength="1" d="M58 79 Q60 64 44 61 T'+p[5]+' '+p[6]+'" fill="none" stroke="'+forest+'" stroke-width="1" stroke-linecap="round"/>':'')+'</svg>'+
      '<div class="rp-here"><span></span>'+tr('You','你')+'</div>'+
      ids.map(i=>'<button data-key="pin-'+i+'" data-do="pin'+i+'" class="rp-marker '+(s.focus===i?'rp-picked':'')+'" aria-label="'+t('View ','查看 ')+data(i)[0]+'" style="left:'+data(i)[5]+'%;top:'+data(i)[6]+'%">'+face(i)+data(i)[0]+'</button>').join('')+'</div>';
  }
  const info=(ico,a,b)=>'<div>'+ic(ico,16)+'<strong>'+a+'</strong><span>'+b+'</span></div>';
  const tap=(key,desc,ico,kind='rp-primary')=>'<button data-do="'+key+'" class="'+kind+'">'+(ico?ic(ico,17):'')+desc+'</button>';
  function results(s,ids) {
    return '<div data-key="matches" class="rp-results"><div class="rp-listhead"><b>'+t('Nearby players','附近的球友')+'</b><span>'+ids.length+' '+t(ids.length===1?'match':'matches','人匹配')+'</span></div>'+
      ids.map(i=>'<button data-key="person-'+i+'" data-do="player'+i+'" class="rp-row">'+face(i)+'<span><b>'+data(i)[0]+'</b><small>'+t('Level ','水平 ')+data(i)[1]+' · '+miles(i)+'</small></span><span class="rp-free">'+(s.invitations[i]!==undefined?ic('checkCircle',16)+t('Sent','已邀请'):slot(i))+'</span>'+ic('right',16)+'</button>').join('')+
      (ids.length===1?'<div class="rp-fit" data-key="fit">'+ic('checkCircle',18)+t('Your level and time both match.','水平相同，时间也合适。')+'</div>':'')+'</div>';
  }
  function profile(s){
    const i=s.focus, name=data(i)[0], match=data(i)[1]===(s.level||'3.5'), place=t('Lincoln Park Courts','林肯公园网球场');
    const namebar='<div class="rp-person"><button class="rp-back" aria-label="'+t('All players','所有球友')+'" data-do="all">'+ic('left',20)+'</button>'+face(i)+'<span><b>'+name+'</b><small>'+t('Tennis · Level ','网球 · 水平 ')+data(i)[1]+'</small></span></div>';
    if(s.confirm||s.sent)return '<div class="rp-profile">'+namebar+
      '<div class="rp-check" data-key="'+(s.sent?'sent':'confirm')+'"><div class="rp-status">'+ic(s.sent?'checkCircle':'calendar',26)+'</div><b>'+(s.sent?t('Invitation sent','邀请已发出'):t('Invite '+name+' to play?','邀请 '+name+' 打球？'))+'</b>'+
      '<span>'+slot(i,s.slot)+t(' · 60 min',' · 60 分钟')+'</span><span>'+place+'</span></div>'+
      (s.sent?tap('undo',t('Withdraw invitation','撤回邀请'),null,'rp-secondary'):('<div class="rp-actions">'+tap('back',t('Edit','修改'),null,'rp-secondary')+tap('send',t('Send invite','发送邀请'),'send')+'</div>'))+'</div>';
    return '<div class="rp-profile">'+namebar+
      '<div class="rp-detail"><button data-do="why" aria-expanded="'+s.why+'" class="rp-why">'+ic('spark',17)+t('Why this match?','为什么推荐这位球友？')+ic(s.why?'up':'down',15)+'</button>'+
      (s.why?'<div class="rp-reasons" data-key="reasons">'+
       info('trophy',data(i)[1],match?t('Same level','水平相同'):t('Level','球技水平'))+info('pin',miles(i),t('Distance','距离'))+info('clock',t('60 min','60 分钟'),t('Overlap','空闲重叠'))+'</div>':'')+
      '</div><div class="rp-times"><b>'+t('Choose a time','选择打球时间')+'</b><div class="rp-actions">'+[0,1].map(j=>'<button class="rp-option" aria-pressed="'+(s.slot===j)+'" data-do="time'+j+'">'+slot(i,j)+'</button>').join('')+'</div></div>'+
      (s.slot==null?'<span class="rp-disabled">'+t('Pick a time to invite','选好时间即可邀请')+'</span>':tap('invite',t('Invite '+name,'邀请 '+name),'calendar'))+'</div>';
  }
  function after(s){
    const placeholder=t('What went well today?','今天打得怎么样？');
    const checkin='<div class="rp-summary"><div>'+face(3)+'<span><b>'+t('Game with Sam','与 Sam 的球局')+'</b><small>'+t('Sat · 9 AM · 60 min','周六 · 09:00 · 60 分钟')+'</small></span></div></div>';
    const peer='<div class="rp-post">'+face(1)+'<div><b>Jo</b><small>'+t('A new doubles partner today!','今天认识了新的双打搭档！')+'</small></div><button class="rp-like" aria-label="'+t('Like post','点赞')+'" aria-pressed="'+s.like+'" data-do="like">'+ic('heart',18)+(s.like?'9':'8')+'</button></div>';
    let body='';
    if(s.posted&&!s.writing)body='<div class="rp-community" data-key="shared"><div class="rp-notice">'+ic('checkCircle',18)+t('Shared with your community','已发布到球友社区')+'</div><div class="rp-post rp-own"><span class="rp-face">P</span><div><b>'+t('You','你')+'</b><small>'+esc(s.text||t('Played tennis with Sam!','和 Sam 一起打了网球！'))+'</small><span class="rp-mood">'+(s.mood?t('Close game','势均力敌'):t('Great rally','精彩对拉'))+'</span></div><button data-do="edit" aria-label="'+t('Edit post','编辑动态')+'">'+ic('edit',18)+'</button></div>'+peer+'</div>';
    else if(s.writing)body='<div class="rp-writer" data-key="writing"><div class="rp-listhead"><b>'+t('New check-in','发布打卡')+'</b><button data-do="discard" aria-label="'+t('Close draft','关闭草稿')+'">'+ic('close',18)+'</button></div><input data-do="text" type="text" maxlength="65" aria-label="'+placeholder+'" placeholder="'+placeholder+'" value="'+esc(s.text)+'"/><div class="rp-actions">'+[t('Great rally','精彩对拉'),t('Close game','势均力敌')].map((txt,i)=>'<button class="rp-option" aria-pressed="'+(s.mood===i)+'" data-do="mood'+i+'">'+txt+'</button>').join('')+'</div>'+tap('post',t('Share check-in','分享打卡'),'send')+'</div>';
    else body='<div class="rp-community" data-key="land">'+tap('write',t('Check in after your game','打卡这场球局'),'edit')+'<b>'+t('Community','球友动态')+'</b>'+peer+'</div>';
    return '<div class="rp-map">'+game+'<span class="rp-location">'+pin+t('Lincoln Park','林肯公园')+'</span></div><div class="rp-side rp-after">'+checkin+body+'</div>';
  }
  function resetProfile(s,ix=null){
    Object.assign(s,{focus:ix,why:false,slot:s.invitations[ix]??null,confirm:false,sent:s.invitations[ix]!==undefined,options:false});
  }
  return {
    titles:[t('Find players','找球友'),t('Invite','约球'),t('Community','社区')],
    plan:[
      [{do:'level',note:t('Filter by the player’s own skill level.','先按自己的球技筛选。')},
       {do:'l35',note:t('Keep nearby players at level 3.5.','只看水平同为 3.5 的附近球友。')},
       {do:'am',note:t('Check who can play on Saturday morning.','筛选周六上午也有空的人。')},
       {do:'pin3',note:t('Open Sam’s profile from the map.','在地图上打开 Sam 的资料。')}],
      [{do:'why',note:t('Show the reasons behind the recommendation.','看看你和 Sam 为什么合拍。')},
       {do:'time0',note:t('Choose a time both players have free.','选一个两人都空闲的时间。')},
       {do:'invite',note:t('Check the court and time before sending.','确认球场和时间。')},
       {do:'send',note:t('Send the invitation to Sam.','向 Sam 发出邀请。')}],
      [{do:'write',note:t('Invite players to check in after a game.','球打完了，来打个卡吧。')},
       {do:'text',type:t('Practiced my backhand with Sam.','和 Sam 一起练了反手。'),note:t('Write a short note about the game.','写下这场球的感受。')},
       {do:'mood1',note:t('Add a tag for the type of game.','给这场球加上标签。')},
       {do:'post',note:t('See the check-in appear in the community.','把这条动态分享给球友。')},
       {do:'like',note:t('React to another player’s update.','看看其他球友的动态，点个赞。')}]
    ],
    initial(ch){
      const s={ch,invitations:{},level:ch?'3.5':'',morning:!!ch,like:false,text:'',mood:0,posted:false,writing:false};
      resetProfile(s,ch===1?3:null);
      return s;
    },
    act(s,key,value){
      if(key==='level'){s.options=!s.options;return}
      s.options=false;
      if(/^l(30|35|40|all)$/.test(key)){s.level=key==='lall'?'':key[1]+'.'+key[2];resetProfile(s)}
      if(key==='am'){s.morning=!s.morning;resetProfile(s)}
      if(/^(pin|player)[0-3]$/.test(key)){let ix=Number(key.slice(-1));resetProfile(s,s.focus===ix?null:ix)}
      if(key==='all')resetProfile(s);
      if(key==='why')s.why=!s.why;
      if(key==='time0'||key==='time1')s.slot=Number(key.slice(-1));
      if(key==='invite'&&s.slot!==null)s.confirm=true;
      if(key==='send'){s.invitations[s.focus]=s.slot;s.sent=true;s.confirm=false}
      if(key==='undo')delete s.invitations[s.focus];
      if(key==='back'||key==='undo'){s.sent=false;s.confirm=false}
      if(key==='write'||key==='edit'){s.draft={text:s.text,mood:s.mood};s.writing=true}
      if(key==='discard'){Object.assign(s,s.draft);s.writing=false}
      if(key==='text')s.text=String(value||'').slice(0,65);
      if(key==='post'){s.posted=true;s.writing=false}
      if(key==='mood0'||key==='mood1')s.mood=Number(key.slice(-1));
      if(key==='like')s.like=!s.like;
    },
    view(s){
      const ids=eligible(s);
      const options=['','3.0','3.5','4.0'].map(n=>'<button data-do="l'+(n?n.replace('.',''):'all')+'" aria-pressed="'+(s.level===n)+'">'+(n||t('Any level','不限水平'))+(s.level===n?ic('check',16):'')+'</button>').join('');
      const filters='<div class="rp-filters"><button data-do="level" aria-expanded="'+s.options+'" aria-pressed="'+!!s.level+'">'+t('Level','水平')+(s.level?' '+s.level:'')+ic('down',16)+'</button><button data-do="am" aria-pressed="'+s.morning+'">'+ic(s.morning?'check':'calendar',16)+t('Sat AM','周六上午')+'</button>'+(s.options?'<div class="rp-pop" data-key="levels">'+options+'</div>':'')+'</div>';
      return '<div class="rallypoint-ui"><div class="rp-toolbar"><b>'+pin+cap+'</b>'+(s.ch===2?'<span class="rp-done">'+ic('checkCircle',17)+t('Game completed','球局已结束')+'</span>':filters)+'</div><div class="rp-body">'+
       (s.ch===2?after(s):map(s,ids)+'<div class="rp-side">'+(s.focus==null?results(s,ids):profile(s))+'</div>')+'</div></div>';
    }
  }
};
