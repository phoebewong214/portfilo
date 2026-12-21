window.products.omnibank=({t,ic})=>{
 const tx=[
  [t('Studio rent','工作室租金'),'10:21','2,300.00','2793','home'],
  [t('Harbor Supply','海港供应商'),'02:14','4,860.00','4821','bag'],
  [t('Reserve transfer','备用金转账'),'08:12','750.00','4007','card']
 ];
 const accounts=[t('Checking','活期账户'),t('Business','企业卡'),t('Savings','储蓄账户')];
 const reasons=[t('Amount','交易金额'),t('Time','支付时间'),t('Frequency','支付频率')];
 const mode=[t('Accounts','账户对账'),t('Signals','风险信号'),t('Models','模型对比')];
 const models=[t('Logistic regression','逻辑回归'),t('Random forest','随机森林')];
 const btn=(act,cl,html,pressed,attrs='')=>`<button type="button" data-do="${act}" class="ob-${cl}" ${pressed===undefined?'':'aria-pressed="'+!!pressed+'"'} ${attrs}>${html}</button>`;
 const mark=()=>`<svg class="ob-chip" viewBox="0 0 30 22" fill="none" aria-hidden="true"><rect x="1" y="1" width="28" height="20" rx="4" fill="#ffefcc"/><path d="M1 8H8V3M1 14H8V19M29 8H22V3M29 14H22V19M11 7H19V15H11Z" stroke="#a08251" stroke-width="1.2" fill="none"/></svg>`;
 const contours=`<svg class="ob-contours" viewBox="0 0 130 115" fill="none" aria-hidden="true">${Array.from({length:17},(_,k)=>`<ellipse cx="115" cy="99" rx="${21+k*4}" ry="${30+k*5.5}" transform="rotate(${25+k*1.7} 115 99)" fill="none" stroke="currentColor" stroke-width="0.9"/>`).join('')}</svg>`;
 function ledger(s){
  const n=s.on.filter(Boolean).length;
  const cards=accounts.map((name,i)=>btn('card'+i,'account',`
   ${contours}<span class="ob-cardtop">${mark()}<span class="ob-check">${s.on[i]?ic('check',14):''}</span></span>
   <b>${name}</b><span>•••• ${tx[i][3]}</span>`,s.on[i])).join('');
  const lines=[0,1,2].map(i=>{
   if(!s.on[i])return `<div class="ob-line ob-off" data-key="off${i}"><div class="ob-merchant"><i>${ic('card',17)}</i>${accounts[i]}</div><span>${t('Excluded','未选择')}</span><b>—</b></div>`;
   const [name,hr,cost,no,icon]=tx[i];
   return `<div class="ob-line ${i===1&&s.matched?'ob-flag':''}" data-key="ledger${i}"><div class="ob-merchant"><i>${ic(icon,17)}</i><span>${name}<small>${hr} · •••• ${no}</small></span></div><span class="ob-status">${s.matched?(i===1?ic('alert',15)+t('Review','待复核'):ic('checkCircle',15)+t('Matched','已匹配')):t('Pending','待匹配')}</span><b>$${cost}</b></div>`;
  }).join('');
  const total=tx.reduce((v,row,i)=>v+(s.on[i]?+row[2].replace(',',''):0),0);
  return `<div class="ob-cards">${cards}</div>
   <div class="ob-caption"><b>${t('Latest per account','各账户最近一笔')}</b><span>${n}/3 ${t('selected','已选择')}</span></div>
   <div class="ob-ledger">${lines}</div>
   <div class="ob-foot"><span>${!s.matched?t('Total','合计')+'  $'+total.toLocaleString('en-US'):s.on[1]?ic('alert',17)+t('1 missing receipt','1 笔缺少凭证'):ic('checkCircle',17)+t('All matched','均已匹配')}</span>
    ${s.matched&&s.on[1]?btn('inspect','main',ic('eye',16)+t('Review payment','查看交易')):s.matched?btn('reset','linebtn',t('Edit selection','更改选择')):btn('match','main',ic('link',16)+t('Match receipts','匹配凭证'),undefined,n?'':'disabled')}
   </div>`;
 }
 function payment(s){
  return `<div class="ob-payment">${btn('ledger','back',ic('left',21),undefined,'aria-label="'+t('Back to accounts','返回账户')+'"')}
   <div class="ob-payee"><b>${tx[1][0]}</b><small>${t('Business','企业卡')} •••• 4821</small></div>
   <div class="ob-payment-num"><b>$4,860.00</b><small>${t('Jun 18','6 月 18 日')} · 02:14</small></div>
  </div>`;
 }
 function signals(s){
  const values=['$4,860','02:14',t('6 in 10 min','10 分钟 6 笔')];
  const tabs=reasons.map((r,i)=>btn('signal'+i,'signal',`<span>${r}</span><b>${values[i]}</b>`,s.metric===i)).join('');
  const j=s.metric;
  const label=[t('Spend by payment','逐笔支付金额'),t('Payment time','支付时间分布'),t('Payment activity','支付活跃度')][j];
  const hint=[t('9× the usual $540','常规 $540 的 9 倍'),t('Usual hours 08–18','日常时段 08–18 时'),t('Normally 1 in 10 min','通常 10 分钟 1 笔')][j];
  const data=[
   [420,600,770,400,370,620,500,410,710,630,490,560,4860],
   [0,0,1,0,0,0,0,0,2,4,6,7,11,7,4,6,8,4,0,0,0,0,0,0],
   [1,0,1,1,0,2,1,0,1,1,1,6]
  ][j];
  const bars=data.map((val,i)=>`<span class="${(j===1?i===2:i===data.length-1)?'ob-now':''}" style="height:${val*100/Math.max(...data)}%;--ob-i:${i}"></span>`).join('');
  const terms=[[t('12 previous payments','此前 12 笔交易'),t('Now','当前')],['00:00','06:00','12:00','18:00','24:00'],['00:14','00:54','01:34','02:14']][j];
  return `<div class="ob-tabs">${tabs}</div>
   <div class="ob-panel ob-graph" data-key="plot-${j}">
   <div class="ob-charthead"><b>${label}</b><span>${hint}</span></div>
   <div class="ob-bars">${bars}</div>
   <div class="ob-ticks">${terms.map(x=>'<span>'+x+'</span>').join('')}</div>
   </div>
   <div class="ob-foot"><span><i></i>${t('Current','当前交易')}</span>${btn('compare','main',ic('chart',16)+t('Compare models','对比模型'))}</div>`;
 }
 const paths=[
  t('Above $3,000 and before 6 am','高于 $3,000 且早于 6 时'),
  t('More than 3 payments in 10 min','10 分钟超过 3 笔支付'),
  t('Amount below $5,000','付款金额低于 $5,000'),
  t('Over 3× usual and outside hours','超过常规 3 倍且非日常时段'),
  t('Before 7 am and over $2,000','早于 7 时且高于 $2,000')
 ];
 const tree=(i,s)=>{
  const left=(i%2)===0,branch=left?13:43,tip=left?5:51;
  return btn('tree'+i,'tree',`<svg class="ob-net" viewBox="0 0 56 42" aria-hidden="true">
   <path d="M28 4V10H13V20M28 10H43V20M13 20V28H5V38M13 28H21V38M43 20V28H35V38M43 28H51V38" fill="none" stroke="#667894" stroke-width="1.7"/>
   <path d="M28 4V10H${branch}V28H${tip}V38" fill="none" stroke="${i===2?'#76ddc3':'#ffca88'}" stroke-width="2.2"/>
   ${[[28,4],[13,20],[43,20],[5,38],[21,38],[35,38],[51,38]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.5" fill="${[28,branch,tip].includes(x)?(i===2?'#76ddc3':'#ffca88'):'#8799b3'}"/>`).join('')}
   </svg><span>${t('Tree','树')} ${i+1}</span>`,s.tree===i);
 };
 function model(s){
  const head=`<div class="ob-tabs ob-toggle">${models.map((v,i)=>btn('model'+i,'mode',v,s.model===i)).join('')}</div>`;
  const linear=`<div class="ob-charthead"><b>${t('Risk contributions','风险贡献值')}</b><span>${t('Review','建议复核')}</span></div>
    <div class="ob-factors">${reasons.map((r,i)=>`<div><span>${r}</span><i><b style="width:${[94,62,40][i]}%"></b></i><span>+${[2.1,1.4,.9][i]}</span></div>`).join('')}</div>
    <div class="ob-explain">${t('Base −3.4 plus signals = +1.0 log odds','基准 −3.4 与信号相加后，对数几率为 +1.0')}</div>`;
  const forest=`<div class="ob-charthead"><b>${t('Tree votes','决策树投票')}</b><span>${t('4 of 5 flag it','5 棵树中 4 棵预警')}</span></div>
    <div class="ob-trees">${paths.map((_,i)=>tree(i,s)).join('')}</div>
    <div class="ob-explain" data-key="path-${s.tree}">${ic(s.tree===2?'checkCircle':'alert',15)}${paths[s.tree]}</div>`;
  return head+`<div class="ob-panel ob-model" data-key="model-${s.model}">${s.model?forest:linear}</div>
   <div class="ob-foot">${s.queued?`<span class="ob-ok">${ic('checkCircle',17)}${t('In review queue','已进入复核队列')}</span>` : btn('inspect','linebtn',ic('bolt',16)+t('Signals','查看信号'))}
   ${s.queued?btn('undo','linebtn',t('Undo','撤销')):btn('queue','main',ic('user',16)+t('Send for review','提交人工复核'))}</div>`;
 }
 return {
  titles:mode,
  plan:[
   [{do:'card1',note:t('Include the business card in the ledger','把企业卡纳入对账范围')},
    {do:'card2',note:t('Bring the third account into the same view','把储蓄账户也放进同一份账本')},
    {do:'match',note:t('One payment has no matching receipt','对账后发现一笔付款缺少凭证'),wait:1950}],
   [{do:'inspect',note:t('The payment is nine times the usual amount','这笔付款是平常金额的 9 倍')},
    {do:'signal1',note:t('Check the time against normal trading hours','对照日常交易时段，检查付款时间')},
    {do:'signal2',note:t('Six payments were made within ten minutes','同一商户 10 分钟内付了 6 笔款')},
    {do:'compare',note:t('Trace how each signal contributes to the flag','查看每个信号对风险判断的贡献')}],
   [{do:'model1',note:t('Compare a weighted score with votes across trees','对比单个模型的加权评分和多棵树的投票')},
    {do:'tree2',note:t('One tree did not flag this amount','其中一棵树没有对这笔金额预警')},
    {do:'tree3',note:t('This tree considers both size and timing','这棵树同时考虑支付金额和时间')},
    {do:'queue',note:t('Send the payment to a person for review','把异常交易交给审核人员进一步核查'),wait:2200}]
  ],
  initial(ch){return {ch,on:[true,!!ch,!!ch],matched:!!ch,page:ch===2?'model':'ledger',model:0,tree:0,metric:0,queued:false}},
  act(s,key){
   if(/^card[012]$/.test(key)){const i=Number(key.at(-1));s.on[i]=!s.on[i];s.matched=false}
   else if(key==='match'&&s.on.some(Boolean))s.matched=true;
   else if(key==='reset')s.matched=false;
   else if(key==='ledger')s.page='ledger';
   else if(key==='inspect'){s.page='signals';s.metric=0}
   else if(/^signal[012]$/.test(key))s.metric=+key.at(-1);
   else if(key==='compare'){s.page='model';s.model=0}
   else if(/^model[01]$/.test(key))s.model=+key.at(-1);
   else if(/^tree[0-4]$/.test(key))s.tree=+key.at(-1);
   else if(key==='queue'||key==='undo')s.queued=key==='queue';
  },
  view(s){
   return `<div class="omnibank-ui"><div class="ob-firm"><b><span>J</span>Juniper Studio</b><small>${ic('database',15)}${t('Simulated data','模拟数据')}</small></div>
    ${s.page==='ledger'?ledger(s):payment(s)+(s.page==='signals'?signals(s):model(s))}</div>`;
  }
 };
};
