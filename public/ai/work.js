'use strict';
const portfolio=[
{
 id:'trip', title:['Trip.com','携程'], company:['Trip.com Group','携程集团'], role:['AI Product Intern','AI 产品经理实习生'], period:['Oct 2026 – Present','2026 年 10 月至今'], color:'#3658d9',
 headline:['When should AI ask a person to step in?','什么时候该把判断交还给人？'],
 summary:['A real photo can look synthetic. A plausible travel tip can be wrong. I worked with operations, ML and engineering to decide what the model could check and what needed a reviewer.','真实的旅行照片可能被模型误判，一条看似靠谱的旅行建议也可能答错。我和运营、算法及研发团队一起划定了两条边界，哪些信息可以交给模型验证，哪些判断需要人来做。'],
 parts:[
 ['Testing the cost of fewer false flags','误判少了，会漏掉多少？',
  'I examined real photos the detector had flagged as AI-generated. I designed a second pass that cross-checked several prompts, then inspected the face at higher resolution. On the same **358 labeled face clusters**, precision rose from **79.0% to 89.6%** and false positives fell from **17 to 5**. Recall also fell from **51.6% to 34.7%**. That made this a candidate for confirming a flag, with a clear cost if used for initial screening.',
  '我拆解了真人照片被判为 AI 生成的案例，设计了先用多组提示词交叉核验、再用高清原图复查的流程。在同一批 **358 个已标注人脸分组**上做离线评测，精确率从 **79.0% 升至 89.6%**，真人误判从 **17 例降到 5 例**。但召回率也从 **51.6% 降至 34.7%**。因此我重点评估了它在高置信度复核环节的价值，以及用它做初筛可能漏掉多少内容。'],
 ['Designing the review queue','审核员如何从一张图追溯到原帖',
  'For the CQA review tool, I wrote the requirements and prototyped how reviewers could open the original photo, trace it to a Ctrip or Trip.com article, and submit several decisions at once. I mapped review states and who could take content down. The proposal passed review and entered development planning.',
  '我为 CQA 假脸库管理模块撰写需求文档并制作交互原型。审核员可以查看高清原图，跳转到携程或 Trip.com 的原文，核对上下文后批量提交。我还梳理了复核和下线的状态流转，明确各角色的操作权限。方案通过评审，进入开发排期。'],
 ['Building a travel agent for Threads','让 Threads 助手先判断能不能答',
  'I translated how operators chose posts into a reusable agent skill. It identifies the travel request, checks whether there is enough information to answer, then drafts an initial reply or follow-up. I specified fact checks, quality checks and human approval. I validated the first-reply flow and brought it into user acceptance testing with the team.',
  '我把运营人工选帖、回复的经验写成可执行的智能体技能。它先识别旅行需求，判断已有信息是否足够，再起草首评或跟评。我定义了事实核验、回复质检和人工审核的规则，完成了首评流程的运行验证，并推进到真实业务场景的用户验收测试。']
 ]
},
{
 id:'shop', title:['TikTok Shop','TikTok Shop'],company:['ByteDance','字节跳动'],role:['AI Product Manager Intern','AI 产品经理实习生'], period:['Nov 2024 – May 2025','2024 年 11 月至 2025 年 5 月'],color:'#007468',
 headline:['What makes a shopper choose?','从看到商品到下单，买家在意什么？'],
 summary:['Someone shopping for headphones before a flight might search for noise cancellation. Someone buying a dress wants to see how it falls. At TikTok Shop, I turned those differences into four product decisions, from the first words a shopper sees to the offer they receive. I tracked the impact of each change separately.','买耳机准备坐飞机的人，可能先搜“降噪”。挑连衣裙的人，更想先看到裙子穿起来的样子。在 TikTok Shop，我把这些购买决策拆成四个产品问题，从商品怎么写、怎么展示，到推荐时给什么理由、什么时候值得发券。每项策略上线后，我都用对应的交易指标验证效果。'],
 parts:[
 ['AI titles · Which detail goes first?','AI 短标题｜哪个卖点应该排在最前面？',
  'A single title template buried the details buyers cared about. I worked with category teams to identify purchase drivers for electronics, womenswear and home goods. I tagged search queries by intent, checked what shoppers clicked and browsed, then used completed orders to rank the details for AI-generated short titles.',
  '统一的标题模板容易把关键卖点埋在后面。我结合行业运营经验，分别梳理数码电子、女装和家居百货的购买决策因素。通过 Query Tagging 给搜索词打上意图标签，再对照点击、浏览和成交数据，决定每个品类的 AI 短标题先写什么。'],
 ['AI images · What does a buyer need to see?','AI 商品图｜看功效、看场景，还是看上身？',
  'A product photo can show the color of an armchair and still leave you wondering how it fits into a room. I defined three image formats around the question each category needed to answer. Beauty products led with a benefit, home goods and accessories appeared in context, and virtual try-on showed the fit of clothing and shoes.',
  '一张单品图能看清椅子的颜色，却很难看出放进客厅的效果。我按买家下单前想确认的信息，把 AI 图片策略分成三类。美妆用卖点图突出功效，家居和饰品用氛围图展示使用场景，女装和鞋类则用虚拟试穿呈现上身或上脚效果。'],
 ['Recommendations · Which evidence helps?','个性化推荐｜同一件商品，谁更在意哪条证据？',
  'A sales count tells you a pair of headphones is popular. A review can tell you how they feel after a long meeting. I compared preferences across groups including men, women, office workers and older shoppers. I used actual sales, reviews and saves to generate a reason that addressed each group’s priorities.',
  '销量能告诉买家一副耳机有多受欢迎，长时间开会戴着舒不舒服，可能要看买家评价。我分别分析男性、女性、白领、银发等人群的消费偏好，结合商品真实的销量、评价和收藏信号，生成回应不同购买顾虑的推荐理由。'],
 ['Targeted offers · When is a coupon worth it?','智能营销｜给谁发券，发多少才划算？',
  'A first purchase and a return after months away call for different incentives. I used purchase recency, frequency and spend (RFM) alongside lifecycle stage (AIPL) to distinguish new, returning, active and at-risk customers. I tailored coupons and benefits to each group’s price sensitivity, then checked lifetime value, ROI and payback time to keep acquisition and retention costs in line.',
  '促成首单和召回沉默老客，需要的激励力度不同。我结合最近一次购买时间、购买频次和消费金额（RFM），再看用户所处的生命周期阶段（AIPL），区分新客、老客、活跃和潜在流失用户。我按优惠敏感度设计差异化发券与权益，再用用户生命周期价值（LTV）、投资回报率（ROI）和回本周期约束投入，平衡增长与平台收益。']
 ],
 lifts:[
  [['PVCTR','3%','Click-through per impression','曝光点击率'],['PVCVR','1%','Conversion per impression','曝光转化率']],
  [['CTR','5%','Click-through rate','点击率'],['GMV','2%','Gross merchandise value','商品交易总额']],
  [['CTR','1%','Click-through rate','点击率'],['CTCVR','1.5%','Click-to-conversion rate','点击转化率']],
  [['CVR','2%','Conversion rate','转化率'],['GMV','1.5%','Gross merchandise value','商品交易总额']]
 ]
},
{
 id:'netease',title:['NetEase','网易数帆'],company:['NetEase','网易数帆'],role:['Product Manager Intern','产品经理实习生'],period:['Jan – Aug 2024','2024 年 1 月至 8 月'],color:'#6442bd',
 headline:['From a merchant’s question to an ad campaign','从商家问数，到广告投放'],
 summary:['I worked on three tools for analytics, operations and growth teams. Their problems were connected. A team had to agree on what a metric meant, find the right audience and deliver it to an ad platform.','我参与了三款企业数据产品。分析、运营和增长团队面对的是一连串问题，先要把指标问清楚，接着要选对人群，最后还得把人群准确送到广告平台。'],
 parts:[
 ['ChatBI · Resolving ambiguous questions','ChatBI · 商家问的“订单”是哪一种？',
  'Does “yesterday’s orders” mean placed or paid? I labeled failed queries and traced errors to conflicting definitions, terms with several meanings and stale data. I helped standardize the metric library, improve retrieval before generating SQL, and define fallback behavior when a query failed. In an A/B test, first-query success rose **23%** and the follow-up rate fell from **47% to 30%**.',
  '“昨天的订单”指下单还是支付？我逐条标注真实失败查询，区分同名不同义、指标口径冲突、术语映射错误和数据过期。我推动统一指标库和行业术语，改进检索增强生成（RAG）与自然语言转 SQL 的流程，并完善异常兜底。A/B 测试中，首次提问命中率提升 **23%**，二次追问率从 **47% 降到 30%**。'],
 ['EasyCDP · Finding the right audience','EasyCDP · 选中标签后，先看圈到了谁',
  'Through interviews and workflow analysis, I found that operators struggled to distinguish similar tags in a long list. I redesigned navigation around a tag tree, campaign filters and popularity ranking, with an audience preview before committing. Selection time fell **50%** and the reported satisfaction score rose from **3.8 to 4.6**.',
  '我通过用户调研和操作路径分析发现，运营人员容易在长列表里漏掉标签或选错相似项。我把平铺列表重构为标签树，加入场景筛选、热度排序和圈选预览，让用户提交前能先确认人群。上线后，圈选时长缩短 **50%**，NPS 评分从 **3.8 提高到 4.6**。'],
 ['EasyTag · Getting audiences into ad platforms','EasyTag · 把选好的人群准确送到广告平台',
  'I mapped how a tag became a segment, an audience package and finally a targeting rule. I worked with ad platform product managers to simplify API configuration across systems. Audience package accuracy rose **19%** and advertising ROI rose **13.6%**.',
  '大客户跨平台投放时，接口配置复杂，人群包推送效率低。我和广告平台产品经理一起，从标签、圈选、人群包到定向投放逐步梳理，优化不同系统间的 API 配置。上线后人群包准确率提升 **19%**，广告投放 ROI 提升 **13.6%**。']
 ]
},
{
 id:'rallypoint',title:['RallyPoint','RallyPoint'],company:['Northwestern University','美国西北大学'],role:['Solo capstone','独立毕业项目'],period:['Chicago','芝加哥'],color:'#126045',
 headline:['Helping a match turn into a game','从一个推荐，到真正约成一场球'],
 summary:['I researched, designed and launched a community for Chicago tennis and pickleball players. I built it with React 19, Flask and PostgreSQL. My north star was the number of games arranged each week.','从用户访谈到产品设计、开发和上线，我独立搭建了面向芝加哥网球和匹克球爱好者的社区。技术栈是 React 19、Flask 和 PostgreSQL。我最看重的指标是每周成功约球数。'],
 parts:[
 ['What makes a good match?','怎样才算匹配得好？',
  'A nearby player might be several levels ahead. I ranked partners by skill proximity first, then distance and overlapping availability. I set a target of at least **70%** of matches rated suitable by players.',
  '住得近的两个人，水平可能差很多。我优先按水平接近程度推荐球友，再考虑距离和共同空闲时间。我把“至少 **70%** 的推荐被用户评为合适”设为匹配质量目标。'],
 ['Why this player?','为什么推荐这位球友？',
  'I followed players from signup and profile completion through recommendations, invitations and acceptance. The biggest drop came after players saw a match. I added an explanation to each profile. The share who sent an invitation after seeing a match rose from **38% to 53%**.',
  '从注册、完善资料、查看推荐到发出和接受邀请，流失最多的一步发生在看完推荐后。我在资料卡上解释双方的水平、距离和时间如何匹配。看完推荐后发出邀请的比例从 **38% 提高到 53%**。'],
 ['A reason to come back between games','两场球之间，用户为什么回来？',
  'A post-game prompt invited players to share check-ins, gear reviews and tips. They contributed **100+ posts** in the first month. After the feed launched, week-two retention rose from **31% to 44%** and weekly games arranged grew about **30% month over month**.',
  '我在约球后引导用户打卡，分享装备测评和打球心得，首月积累了 **100 多篇**用户内容。内容模块上线后，次周留存率从 **31% 提高到 44%**，每周成功约球数环比增长约 **30%**。']
 ]
},
{
 id:'omnibank',title:['OmniBank','OmniBank'],company:['Northwestern University','美国西北大学'],role:['Financial risk project','金融风控项目'],period:['Python','Python'],color:'#945121',
 headline:['Why did this payment get flagged?','这笔付款为什么触发预警？'],
 summary:['I designed a financial risk platform for small businesses and built its fraud detection agent. The product question was how to bring an unusual transaction to someone’s attention early enough to investigate it.','我为小商户设计了金融风险平台的架构，并实现了欺诈检测智能体。核心问题是怎样更早发现一笔异常交易，让负责人来得及核查。'],
 parts:[
 ['Following a payment across accounts','从分散的流水里追踪同一笔付款',
  'With records spread across several accounts, manual reconciliation can delay a risk check. I designed the platform around a combined transaction history so the agent could assess each new payment in context.',
  '小商户的交易分散在多个账户里，靠人工对账，发现异常时往往已经晚了。我从跨账户流水整合入手，让智能体能结合过往记录来判断新交易。'],
 ['Turning transactions into signals','从流水里提取风险特征',
  'I designed the features and built the agent in Python with pandas, NumPy and scikit-learn. This simulated payment illustrates how the amount, timing and frequency of transactions can give a reviewer reasons to take a closer look.',
  '我负责特征工程，用 Python、pandas、NumPy 和 scikit-learn 搭建并验证智能体。这里用一笔模拟付款演示如何结合金额、时间和频率，给审核人员提供进一步核查的依据。'],
 ['Comparing two models','对比两种模型的判断方式',
  'I compared logistic regression with a random forest. The first exposes the weight of each input. The second combines many decision trees and can capture interactions between inputs. I evaluated predictive performance alongside how easily a reviewer could explain the flag.',
  '我对比了逻辑回归和随机森林。前者能看到不同特征的权重，后者汇总多棵决策树的结果，能捕捉特征之间更复杂的关系。评估时，我同时考虑预测表现和审核人员能否解释预警依据。']
 ]
}
];
