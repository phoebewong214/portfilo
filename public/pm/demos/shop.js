// The demo uses fictional catalog, audience and transaction data throughout.
// Actual post-launch lifts are kept in the case study, outside this simulator.
window.products.shop=({t,ic,esc})=>{
 const titles=[t('Titles','短标题'),t('Images','商品图'),t('Reasons','推荐理由'),t('Offers','营销权益')];
 const categories=[
  {sku:'headphones',name:t('Electronics','数码电子'),title:t('Blue wireless headphones','蓝色无线头戴耳机'),price:100,stars:'4.8',sold:'2,480',
   hint:t('Noise cancelling headphones','坐飞机用的降噪耳机'),
   tags:[
    [t('40h battery','40h 续航'),8240,962,79,/battery|40|续航|电量|电池/i,t('40h wireless headphones','40 小时长续航无线耳机')],
    [t('Noise control','降噪'),5930,845,126,/noise|quiet|flight|fly|anc\b|降噪|安静|航班|飞机/i,t('Noise-cancelling headphones','主动降噪头戴式耳机')],
    [t('Lightweight','轻量'),4280,706,64,/\blight|weight|comfort|轻|舒适/i,t('Lightweight wireless headphones','轻量舒适无线耳机')]
   ]},
  {sku:'dress',name:t('Womenswear','女装'),title:t('Teal midi dress','青绿色中长连衣裙'),price:68,stars:'4.9',sold:'936',
   hint:t('Wrap dress with a waist tie','系带收腰裹身裙'),
   tags:[
    [t('V-neck','V 领'),7180,976,102,/v.?neck|v.?领/i,t('V-neck teal midi dress','V 领青绿色中长裙')],
    [t('Midi length','中长款'),6320,721,79,/midi|length|中长|裙长/i,t('Midi dress in teal satin','中长款缎面连衣裙')],
    [t('Wrap fit','裹身收腰'),5500,836,159,/waist|wrap|tie|fit|裹|腰|系带/i,t('Tie-waist wrap dress','系带收腰裹身连衣裙')]
   ]},
  {sku:'seat',name:t('Home','家居百货'),title:t('Orange armchair','橙色布艺单人椅'),price:189,stars:'4.7',sold:'742',
   hint:t('Compact chair for a studio','适合小户型的单人椅'),
   tags:[
    [t('Color','颜色'),5410,726,51,/color|orange|橘|色|橙/i,t('Burnt orange lounge chair','焦糖橙布艺休闲椅')],
    [t('Compact','节省空间'),4710,818,118,/small|studio|space|size|compact|户型|尺寸|小|空间/i,t('Compact chair for small spaces','小户型省空间单人椅')],
    [t('Cushion','软垫'),3750,615,88,/soft|pillow|cushion|comfort|垫|舒适|靠枕|软/i,t('Cushioned reading chair','软垫靠背阅读椅')]
   ]}
 ];
 const visuals=[
  {sku:'serum',name:t('Beauty','美妆'),title:t('Hydrating serum · 30 ml','补水保湿精华液 · 30 ml'),price:32,stars:'4.9',sold:'1,356',
   format:t('Benefit image','功效卖点图'),why:t('What does the serum do?','这瓶精华有什么功效？'),options:[t('Hydration','补水保湿'),t('Light texture','轻盈质地')]},
  {...categories[2],name:t('Home','家居'),format:t('In context','场景氛围图'),why:t('How will it look in my living room?','这把椅子放进客厅是什么效果？'),options:[t('Daylight','日光客厅'),t('Evening','黄昏暖光')]},
  {...categories[1],name:t('Dresses','女装'),format:t('Virtual try-on','虚拟试穿图'),why:t('Where does the hem fall?','裙摆穿起来到哪里？'),options:[t('Full length','全身效果'),t('Waist detail','收腰细节')]},
  {sku:'shoe',name:t('Shoes','鞋类'),title:t('Retro running sneakers','拼色复古运动鞋'),price:85,stars:'4.8',sold:'1,279',
   format:t('Virtual try-on','虚拟试穿图'),why:t('How do they look with trousers?','这双鞋搭长裤，上脚是什么样？'),options:[t('Side view','侧面上脚'),t('Ankle detail','鞋口细节')]}
 ];
 // Each profile is an illustrative shopper. The observed behavior, not a
 // demographic rule, supplies the starting evidence choice.
 const people=[
  [t('Men','男性'),t('Saved several headphones for travel','收藏了多款旅行耳机'),2,t('Easy to pack for flights','出差收纳很方便')],
  [t('Women','女性'),t('Compared bestsellers in this category','反复对比本类目的热销款'),0,t('The controls are easy to use','按键操作很顺手')],
  [t('Office','白领'),t('Read reviews about calls in noisy offices','浏览了开放办公区通话评价'),1,t('Clear calls in a busy office','办公室里开会也听得清')],
  [t('Seniors','银发'),t('Searched for all-day comfort','搜索了久戴舒适的耳机'),1,t('Soft ear pads, even after hours','耳垫很软，久戴也舒服')]
 ];
 const evidence=s=>[
  ['bag',t('Sales','销量'),t('2,480 sold this month','本月已售 2,480 件')],
  ['message',t('Review','评价'),'“'+people[s.person][3]+'”'],
  ['heart',t('Saves','收藏'),t('Saved by 316 travel shoppers','316 位旅行买家已收藏')]
 ];
 // Group, last order, frequency, spend, AIPL, benefit, offer index,
 // estimated incremental contribution before incentive and monthly rate.
 const cohorts=[
  [t('New','新客'),t('No purchase','未下单'),0,0,t('Interest','兴趣'),t('First order','首单礼遇'),2,18,4],
  [t('Repeat','老客'),t('42d','42 天'),3,265,t('Purchase','购买'),t('Repeat order','复购优惠'),1,13,2.5],
  [t('Active','活跃'),t('4d','4 天'),9,842,t('Loyalty','忠诚'),t('Member perk','会员权益'),0,8,1.5],
  [t('At risk','潜在流失'),t('96d','96 天'),2,186,t('Purchase','购买'),t('Win-back','召回激励'),3,25,5]
 ];
 const benefits=[t('Free ship','包邮'),'5%','10%','15%'];
 const benefitCost=[4,5,10,15];
 const forecast=s=>{
  const group=cohorts[s.group],cost=benefitCost[s.deal];
  const roi=(group[7]-cost)/cost,months=cost/group[8];
  return {cost,roi,months,ok:roi>=.5&&months<=3};
 };
 function initial(ch){
  return {ch,cat:0,query:'',sorted:1,lead:0,ranked:false,image:0,style:0,person:0,signal:people[0][2],group:0,deal:cohorts[0][6],applied:false};
 }
 const match=(s,k)=>s.ranked&&categories[s.cat].tags[k][4].test(s.query);
 const order=s=>[0,1,2].sort((a,b)=>Number(match(s,b))-Number(match(s,a))||categories[s.cat].tags[b][s.sorted]-categories[s.cat].tags[a][s.sorted]);
 function rank(s,col=3){
  s.ranked=true;s.sorted=col;s.lead=order(s)[0];s.applied=false;
 }
 function act(s,key,value){
  const i=Number(key.slice(-1));
  switch(key.replace(/\d$/,'')){
   case 'cat':s.cat=i;s.query=categories[i].hint;rank(s);break;
   case 'query':s.query=value;s.ranked=false;break;
   case 'lookup':rank(s);break;
   case 'sort':rank(s,i);break;
   case 'tag':if(!s.ranked)rank(s,s.sorted);s.lead=i;s.applied=true;break;
   case 'image':s.image=i;s.style=0;s.applied=false;break;
   case 'style':s.style=i;s.applied=true;break;
   case 'person':s.person=i;s.signal=people[i][2];s.applied=true;break;
   case 'signal':s.signal=i;s.applied=true;break;
   case 'group':s.group=i;s.deal=cohorts[i][6];s.applied=false;break;
   case 'deal':s.deal=i;s.applied=false;break;
   case 'apply':
    if(s.ch===0&&!s.ranked&&!s.applied)rank(s);
    if(s.ch===3&&!forecast(s).ok){s.deal=cohorts[s.group][6];s.applied=false;break}
    s.applied=!s.applied;
    break;
  }
 }

 const button=(key,html,cls,on,label)=>`<button type="button" data-do="${key}" class="sh-${cls}"${on===undefined?'':` aria-pressed="${on}"`}${label?` aria-label="${label}" title="${label}"`:''}>${html}</button>`;
 const tabs=(key,items,active)=>`<div class="sh-options">${items.map((v,i)=>button(key+i,v,'tab',i===active)).join('')}</div>`;
 const head=txt=>`<div class="sh-head">${txt}<small>${ic('database',13)}${t('Sample data','模拟数据')}</small></div>`;
 const asset=(sku,cl='')=>`<img class="${cl}" src="assets/shop-${sku}.svg" alt="" draggable="false">`;
 const action=(s,copy,back=t('Compare original','查看原版'),icon='spark')=>button('apply',ic(s.applied?'refresh':icon,17)+(s.applied?back:copy),s.applied?'cta sh-undo':'cta');
 function photo(p,on,style=0){
  const sku=p.sku;
  const worn=sku==='shoe'||sku==='dress';
  return `<div data-key="photo-${sku}" class="sh-photo sh-${sku}${on?' sh-result':''}${style?' sh-alt':''}">
   <div class="sh-scene">${sku==='seat'?asset('room','sh-interior'):''}</div>
   ${asset(sku,'sh-main')}${worn?asset(sku+'-worn','sh-worn'):''}
   ${sku==='serum'?`<div class="sh-copy"><b>${style?t('Light<br>texture','轻盈<br>质地'):t('Deep<br>hydration','深层<br>补水')}</b><span>30 ml</span></div>`:''}
   ${on?'<i class="sh-light"></i>':''}
  </div>`;
 }
 function card(s){
  const p=s.ch===1?visuals[s.image]:categories[s.cat];
  const title=s.ch===0&&s.applied?p.tags[s.lead][5]:p.title;
  const discount=s.ch===3&&s.deal?benefitCost[s.deal]:0;
  let note='',symbol='',muted=false;
  if(s.ch===0){
   note=s.applied?t('AI short title','AI 短标题'):t('Original title','原始标题');
   symbol=s.applied?'spark':'tag';muted=!s.applied;
  }else if(s.ch===1){
   note=s.applied?p.format:t('Original photo','原始商品图');symbol=s.applied?'spark':'image';muted=!s.applied;
  }else if(s.ch===2){
   [symbol,,note]=s.applied?evidence(s)[s.signal]:['star','',t('Popular pick','人气好物')];muted=!s.applied;
  }else{
   note=(s.applied?t('Applied · ','已生效 · '):t('Preview · ','预览 · '))+(s.deal?t('Save $','立减 $')+discount:t('Free shipping','包邮'));
   symbol=s.applied?'checkCircle':'tag';
  }
  return `<div class="sh-side">
   <div class="sh-top"><span>${ic('bag',17)}${t('Shopper view','买家视角')}</span><small>${ic('eye',15)}${t('Preview','实时预览')}</small></div>
   <div class="sh-card">
    ${photo(p,s.ch===1&&s.applied,s.style)}
    <div class="sh-details">
     <div class="sh-name" data-key="name-${title}">${title}</div>
     <div class="sh-stars">${ic('star',14)}${p.stars}<i></i>${p.sold} ${t('sold','件已售')}</div>
     <div class="sh-price" data-key="price-${discount}">$${p.price-discount}${discount?`<s>$${p.price}</s>`:''}${s.ch===3?`<small>${s.deal?t('+$4 delivery','另付 $4 运费'):t('Free delivery','免运费')}</small>`:''}</div>
     <div class="sh-sticker${muted?' sh-muted':''}" data-key="reason-${esc(note)}">${ic(symbol,15)}<span>${note}</span></div>
    </div>
   </div>
  </div>`;
 }
 function words(s){
  const p=categories[s.cat],ids=order(s);
  const matches=ids.some(i=>match(s,i));
  return head(t('Short title generator','短标题生成'))+
   tabs('cat',categories.map(p=>p.name),s.cat)+
   `<div class="sh-search">${ic('search',16)}<input type="text" maxlength="64" data-do="query" autocomplete="off" aria-label="${t('Search query','买家搜索词')}" placeholder="${esc(p.hint)}" value="${esc(s.query)}">${button('lookup',t('Rank','排序')+ic('arrow',14),'go',undefined,t('Tag query and rank by orders','标注搜索意图并按成交排序'))}</div>
   <div class="sh-rank">
    <div class="sh-columns sh-grid"><span>${matches?t('Query tags','搜索词标签'):s.ranked?t('Category tags','品类标签'):t('Feature','决策因素')}</span>${[t('Views','浏览'),t('Clicks','点击'),t('Orders','成交')].map((l,i)=>button('sort'+(i+1),l+(s.sorted===i+1?ic('down',11):''),'col',s.sorted===i+1)).join('')}</div>
    <div class="sh-table">${p.tags.map((row,k)=>{
     const pos=ids.indexOf(k),chosen=s.lead===k;
     const bar=100*row[s.sorted]/Math.max(...p.tags.map(tag=>tag[s.sorted]));
     return `<button type="button" aria-pressed="${chosen}" data-do="tag${k}" class="sh-grid sh-row" style="transform:translateY(${pos*100}%)">
     <span>${match(s,k)?ic('tag',13):`<i>${pos+1}</i>`}${row[0]}</span>${row.slice(1,4).map((v,i)=>`<span class="${i+1===s.sorted?'sh-sort':''}">${v.toLocaleString('en-US')}<i style="width:${bar.toFixed(1)}%"></i></span>`).join('')}
     </button>`;
    }).join('')}</div>
   </div>`+action(s,t('Generate short title','生成短标题'));
 }
 function images(s){
  const p=visuals[s.image];
  return head(t('Image studio','商品图工作台'))+
   `<div class="sh-products">${visuals.map((item,i)=>button('image'+i,asset(item.sku)+item.name,'item',s.image===i)).join('')}</div>
    <div class="sh-question"><b>${ic('layers',16)}${p.format}</b><span>${p.why}</span></div>
    <div class="sh-variants">${p.options.map((label,i)=>button('style'+i,photo(p,true,i)+`<span>${label}</span>`,'variant',i===s.style)).join('')}</div>`+
    action(s,t('Generate image','生成商品图'),t('Show original photo','对比原图'));
 }
 function reasons(s){
  const profile=people[s.person];
  return head(t('Reason to buy','推荐理由生成'))+
   tabs('person',people.map(p=>p[0]),s.person)+
   `<div class="sh-profile" data-key="profile-${s.person}">${ic('user',19)}<span>${profile[1]}</span></div>
    <div class="sh-signals">${evidence(s).map(([icon,name,desc],i)=>button('signal'+i,ic(icon,16)+`<b>${name}</b><span>${desc}</span><i></i>`,'signal',s.signal===i)).join('')}</div>`+
   action(s,t('Generate reason','生成推荐理由'),t('Compare generic copy','对比通用文案'));
 }
 function offers(s){
  const g=cohorts[s.group],f=forecast(s);
  const roi=Math.round(f.roi*100);
  return head(t('Offer planner','智能营销策略'))+
   tabs('group',cohorts.map(v=>v[0]),s.group)+
   `<div class="sh-cohort" data-key="cohort-${s.group}"><div><b>${g[5]}</b><span>AIPL · ${g[4]}</span></div><div><b>RFM</b><span>${s.group?t('Last order ','距上次购买 '):''}${g[1]} · ${g[2]} ${t('orders','单')} · $${g[3]}</span></div></div>`+
   tabs('deal',benefits,s.deal)+
   `<div class="sh-cost${f.ok?'':' sh-warning'}">
     <div class="sh-numbers">${[
      [t('Incentive','权益成本'),'$'+f.cost],
      [t('Incr. LTV','增量 LTV'),'$'+g[7]],
      ['ROI',roi+'%'],
      [t('Payback','回本周期'),f.months.toFixed(1)+t(' mo',' 个月')]
     ].map(([label,value],i)=>`<div class="${i===2&&f.roi<.5||i===3&&f.months>3?'sh-red':''}"><span>${label}</span><b data-key="metric${i}-${value}">${value}</b></div>`).join('')}</div>
     <div class="sh-rule">${ic(f.ok?'checkCircle':'alert',15)}${f.ok?t('Within budget','符合预算'):t('Over budget','超出预算')}<span>ROI ≥ 50% · ${t('Payback ≤ 3 mo','回本 ≤ 3 个月')}</span></div></div>`+
    (f.ok?action(s,t('Apply offer','应用权益'),t('Undo offer','撤销应用'),'check'):button('apply',ic('sliders',17)+t('Adjust to fit budget','调整至预算内'),'cta'));
 }
 const editors=[words,images,reasons,offers];
 const step=(key,en,zh,wait)=>({do:key,note:t(en,zh),wait});
 const plan=[
  [
   {...step('query','Search for lightweight, noise-cancelling headphones','输入买家想要的耳机特性'),type:t('Lightweight noise cancelling headphones','轻便降噪耳机')},
   step('lookup','Tag the query, then rank matches by orders','标注轻量和降噪，再按成交量排序',1750),
   step('apply','Lead with noise cancellation in the short title','搜“降噪”的买家下单更多，标题先写降噪',1750),
   step('cat1','Switch to womenswear and compare fit with length','换到女装，对比版型与裙长',1150),
   step('apply','Show the wrap fit first','让收腰版型出现在标题最前面',1550),
   step('cat2','Look at searches for small apartments','切到家居，查看小户型买家的搜索',1050),
   step('apply','Call out the compact size','把省空间放在颜色前面',1700)
  ],[
   step('apply','Make hydration visible on the product image','先把美妆的补水卖点放上商品图',1750),
   step('image1','Switch to a chair and choose a setting','换到家居，给单人椅选择使用场景',1000),
   step('apply','Show the chair in a living room','把椅子放进日光下的客厅',1530),
   step('style1','Compare the same room in warm light','切换暖光，看看傍晚的效果',1200),
   step('image2','Switch from home goods to a dress','切换到女装，看裙摆落在哪里',1050),
   step('apply','Preview the length on a model','试穿后能看到上身比例和裙长',1650),
   step('image3','Select the same format for footwear','鞋类也用试穿来回答搭配问题',1050),
   step('apply','Check the sneaker with trousers','预览运动鞋搭长裤的效果',1800)
  ],[
   step('apply','Use saves to explain why travelers noticed it','结合旅行耳机收藏记录生成理由',1650),
   step('person1','For a bestseller comparison, show sales','买家在对比热销款，推荐理由展示销量',1650),
   step('person2','For work calls, surface a relevant review','白领关注开会通话，优先展示相关评价',1800),
   step('person3','For long wear, find evidence about comfort','想知道久戴夹不夹耳朵？看看买家怎么说',1800),
   step('signal0','Compare that review with a sales count','对比同一件商品的销量信息',1200),
   step('signal1','Return to the evidence that answers the question','换回能回答买家顾虑的佩戴体验',1650)
  ],[
   step('deal3','Test 15% off for a first purchase','尝试给新客首单优惠 15%',1650),
   step('apply','Reduce spend to meet both budget rules','回报不足，缩小折扣以满足预算',1650),
   step('apply','Apply the adjusted first-order coupon','应用调整后的首单券',1200),
   step('group1','Check purchase history for returning buyers','查看老客的购买记录和复购优惠',1550),
   step('group2','Offer delivery as an active member benefit','活跃用户可以改用会员包邮权益',1550),
   step('group3','Compare the payback on a win-back offer','给快流失的老客发券，多久能回本？',1750),
   step('apply','Apply the win-back coupon within budget','回本周期符合要求，应用召回券',2000)
  ]
 ];
 return {titles,initial,act,plan,view:s=>`<div class="shop-ui">${card(s)}<div class="sh-edit sh-edit-${s.ch}" data-key="editor-${s.ch}">${editors[s.ch](s)}</div></div>`};
};
