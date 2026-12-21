'use strict';
const portfolio=[
{
 id:'trip', title:['Trip.com','携程'], company:['Trip.com Group','携程集团'], role:['AI Product Intern','AI 产品经理实习生'], period:['Oct 2026 – Present','2026 年 10 月至今'], color:'#3658d9',
 headline:['When should AI ask a person to step in?','真人照片被判为 AI 生成，怎么减少误判？'],
 summary:['A real photo can look synthetic. A plausible travel tip can be wrong. I worked with operations, ML and engineering to decide what the model could check and what needed a reviewer.','在携程社区，我负责评估AI 生成人脸的识别策略、设计审核后台。复核时多看一遍高清原图，确实能减少误判，但也会漏掉更多 AI 生成的图片。这直接影响了我对复核时机的判断。'],
 parts:[
 ['Testing the cost of fewer false flags','识别策略｜把二次核验放在哪一步',
  'I examined real photos the detector had flagged as AI-generated. I designed a second pass that cross-checked several prompts, then inspected the face at higher resolution. On the same **358 labeled face clusters**, precision rose from **79.0% to 89.6%** and false positives fell from **17 to 5**. Recall also fell from **51.6% to 34.7%**. That made this a candidate for confirming a flag, with a clear cost if used for initial screening.',
  '我先分析误判样本，再用多组提示词交叉验证，遇到分歧就调取高清原图复查。在同一批 358 个已标注的人脸分组中，真人误判从 **17 例降至 5 例**，精确率从 **79.0% 升至 89.6%**。但召回率也从 **51.6% 降至 34.7%**。考虑到漏检风险，我建议把这套策略用于复核初筛标记的可疑图片。'],
 ['Designing the review queue','审核后台｜让审核员看得到原图，也找得到原帖',
  'For the CQA review tool, I wrote the requirements and prototyped how reviewers could open the original photo, trace it to a Ctrip or Trip.com article, and submit several decisions at once. I mapped review states and who could take content down. The proposal passed review and entered development planning.',
  '审核员需要对照游记判断一张照片是否有问题。我在 CQA 假脸库原型中加入高清原图、原文跳转和批量提交功能，并在需求文档里明确谁能复核、谁能下线文章。方案已通过评审，进入开发排期。'],
 ['Building a travel agent for Threads','Threads 旅行咨询助手｜信息不全时先追问',
  'I translated how operators chose posts into a reusable agent skill. It identifies the travel request, checks whether there is enough information to answer, then drafts an initial reply or follow-up. I specified fact checks, quality checks and human approval. I validated the first-reply flow and brought it into user acceptance testing with the team.',
  '游客询问末班车时间，却没说从哪站出发，助手就该先问清路线。我把运营选帖和回复的经验整理成 Agent 可执行的规则，规定何时追问、如何核实信息、哪些草稿需要人工确认。首评流程已跑通，正在推进业务验收。']
 ]
},
{
 id:'shop', title:['TikTok Shop','TikTok Shop'],company:['ByteDance','字节跳动'],role:['AI Product Manager Intern','AI 产品经理实习生'], period:['Nov 2024 – May 2025','2024 年 11 月至 2025 年 5 月'],color:'#007468',
 headline:['What makes a shopper choose?','同一张商品卡，不同买家先看什么？'],
 summary:['Someone shopping for headphones before a flight might search for noise cancellation. Someone buying a dress wants to see how it falls. At TikTok Shop, I turned those differences into four product decisions, from the first words a shopper sees to the offer they receive. I tracked the impact of each change separately.','买耳机的人可能在意降噪，也可能更关心戴久了夹不夹耳朵。在 TikTok Shop，我用搜索和成交数据判断哪些信息值得优先展示，再分别验证标题、图片、推荐理由和优惠策略对交易的影响。'],
 parts:[
 ['AI titles · Which detail goes first?','短标题｜用成交数据排卖点',
  'A single title template buried the details buyers cared about. I worked with category teams to identify purchase drivers for electronics, womenswear and home goods. I tagged search queries by intent, checked what shoppers clicked and browsed, then used completed orders to rank the details for AI-generated short titles.',
  '商品标题一旦被截断，排在后面的卖点就很难被看到。我和行业运营一起梳理数码、女装和家居等品类的高频搜索词，按购买意图分类，再对照点击、浏览和成交记录，为每个品类制定 AI 生成短标题的排序规则。'],
 ['AI images · What does a buyer need to see?','商品图｜一把椅子放进客厅才看得出大小',
  'A product photo can show the color of an armchair and still leave you wondering how it fits into a room. I defined three image formats around the question each category needed to answer. Beauty products led with a benefit, home goods and accessories appeared in context, and virtual try-on showed the fit of clothing and shoes.',
  '我按买家下单前需要确认的信息，设计了三类图片。家居和饰品展示实际使用场景，女装和鞋类提供虚拟试穿，美妆则在主图上突出功效。'],
 ['Recommendations · Which evidence helps?','推荐理由｜从真实评价里回答买家的顾虑',
  'A sales count tells you a pair of headphones is popular. A review can tell you how they feel after a long meeting. I compared preferences across groups including men, women, office workers and older shoppers. I used actual sales, reviews and saves to generate a reason that addressed each group’s priorities.',
  '对比畅销款时，销量有参考价值。想知道耳机能不能戴着开一下午会，买家的佩戴体验更有用。我根据不同人群的关注点，从销量、评价和收藏数据中选取依据，生成有针对性的推荐理由。'],
 ['Targeted offers · When is a coupon worth it?','优惠策略｜首单和召回分别算账',
  'A first purchase and a return after months away call for different incentives. I used purchase recency, frequency and spend (RFM) alongside lifecycle stage (AIPL) to distinguish new, returning, active and at-risk customers. I tailored coupons and benefits to each group’s price sensitivity, then checked lifetime value, ROI and payback time to keep acquisition and retention costs in line.',
  '我按购买频次、消费金额、距上次购买的时间和用户所处阶段给买家分组，为新客和可能流失的老客设计不同的优惠方案。确定发券力度时，还要看用户长期价值、投入产出比和回本周期。']
 ],
 lifts:[
  [['PVCTR','3%','Click-through per impression','曝光点击率'],['PVCVR','1%','Conversion per impression','曝光转化率']],
  [['CTR','5%','Click-through rate','点击率'],['GMV','2%','Gross merchandise value','商品交易总额']],
  [['CTR','1%','Click-through rate','点击率'],['CTCVR','1.5%','Click-to-conversion rate','点击转化率']],
  [['CVR','2%','Conversion rate','转化率'],['GMV','1.5%','Gross merchandise value','商品交易总额']]
 ]
},
{
 id:'netease',title:['NetEase','网易数帆'],company:['NetEase','网易数帆'],role:['Product Manager Intern','AI 产品经理实习生'],period:['Jan – Aug 2024','2024 年 1 月至 8 月'],color:'#6442bd',
 headline:['From a merchant’s question to an ad campaign','商家问“昨天有多少订单”，该怎么算？'],
 summary:['I worked on three tools for analytics, operations and growth teams. Their problems were connected. A team had to agree on what a metric meant, find the right audience and deliver it to an ad platform.','一笔订单昨晚下单、今天付款，算哪一天？在网易数帆，我从这类容易答错的问题入手，参与了智能问数、营销人群圈选和广告投放三款产品的迭代。'],
 parts:[
 ['ChatBI · Resolving ambiguous questions','ChatBI｜先弄清商家说的“订单”指什么',
  'Does “yesterday’s orders” mean placed or paid? I labeled failed queries and traced errors to conflicting definitions, terms with several meanings and stale data. I helped standardize the metric library, improve retrieval before generating SQL, and define fallback behavior when a query failed. In an A/B test, first-query success rose **23%** and the follow-up rate fell from **47% to 30%**.',
  '我逐条标注没答对的提问，发现有些错误源于指标定义不一致，有些是系统认错了行业术语，或数据尚未更新。我推动统一指标口径，完善生成 SQL 前的知识检索和查询失败后的提示。A/B 实验中，一次命中率提升 **23%**，二次追问率从 **47% 降至 30%**。'],
 ['EasyCDP · Finding the right audience','EasyCDP｜提交前先预览选中的人群',
  'Through interviews and workflow analysis, I found that operators struggled to distinguish similar tags in a long list. I redesigned navigation around a tag tree, campaign filters and popularity ranking, with an audience preview before committing. Selection time fell **50%** and the reported satisfaction score rose from **3.8 to 4.6**.',
  '访谈时我发现，运营人员要在一长串相似标签里反复查找，很容易选错。我把标签按层级组织起来，支持按场景筛选、按热度排序，并在提交前展示圈选结果。上线后，圈选用时缩短 **50%**，用户评分从 **3.8 升至 4.6**。'],
 ['EasyTag · Getting audiences into ad platforms','EasyTag｜减少跨平台投放时的配置错误',
  'I mapped how a tag became a segment, an audience package and finally a targeting rule. I worked with ad platform product managers to simplify API configuration across systems. Audience package accuracy rose **19%** and advertising ROI rose **13.6%**.',
  '同一批人群投放到不同广告平台，运营要分别配置接口。我和广告平台的产品经理逐步核对标签、人群包和定向规则的对应关系，简化接口配置。上线后，人群包准确率提升 **19%**，投放 ROI 提升 **13.6%**。']
 ]
},
{
 id:'rallypoint',title:['RallyPoint','RallyPoint'],company:['Northwestern University','美国西北大学'],role:['Solo capstone','独立毕业项目'],period:['Chicago','芝加哥'],color:'#126045',
 headline:['Helping a match turn into a game','球友找到了，为什么没人发邀请？'],
 summary:['I researched, designed and launched a community for Chicago tennis and pickleball players. I built it with React 19, Flask and PostgreSQL. My north star was the number of games arranged each week.','我在芝加哥独立做了一个网球和匹克球约球社区。分析从注册到约球成功的每一步后，我发现，流失最多的用户已经看到了推荐的球友，却没有发出邀请。'],
 parts:[
 ['What makes a good match?','匹配规则｜水平相近，还要约得到一起',
  'A nearby player might be several levels ahead. I ranked partners by skill proximity first, then distance and overlapping availability. I set a target of at least **70%** of matches rated suitable by players.',
  '我在球友资料里收集球技水平、常去的球场和空闲时段。推荐时先看水平是否接近，再看两个人离得多远、有没有共同的空闲时间。'],
 ['Why this player?','推荐卡片｜告诉用户“为什么推荐 TA”',
  'I followed players from signup and profile completion through recommendations, invitations and acceptance. The biggest drop came after players saw a match. I added an explanation to each profile. The share who sent an invitation after seeing a match rose from **38% to 53%**.',
  '我把两个人的共同点直接写在卡片上。比如，双方水平都是 3.5，周六上午都有空，附近还有合适的球场。用户一眼就能判断这场球约不约得成。看完推荐后发出邀请的用户占比从 **38% 升至 53%**。'],
 ['A reason to come back between games','社区留存｜打完球，顺手发条动态',
  'A post-game prompt invited players to share check-ins, gear reviews and tips. They contributed **100+ posts** in the first month. After the feed launched, week-two retention rose from **31% to 44%** and weekly games arranged grew about **30% month over month**.',
  '约球频率有限，我在球局结束后邀请大家打卡、聊装备、分享打球心得。首月用户发布了 **100 多篇**内容。社区动态上线后，次周留存率从 **31% 升至 44%**，每周成功约球数环比增长约 **30%**。']
 ]
},
{
 id:'omnibank',title:['OmniBank','OmniBank'],company:['Northwestern University','美国西北大学'],role:['Financial risk project','金融风控项目'],period:['Python','Python'],color:'#945121',
 headline:['Why did this payment get flagged?','十分钟内连付六笔，哪笔值得查？'],
 summary:['I designed a financial risk platform for small businesses and built its fraud detection agent. The product question was how to bring an unusual transaction to someone’s attention early enough to investigate it.','我为小商户设计了一个交易风控平台，用 Python 开发了欺诈检测模块。演示里可以跟着一笔模拟付款，查看系统为什么提醒商户核查。'],
 parts:[
 ['Following a payment across accounts','合并流水｜先看这家店平时怎么付款',
  'With records spread across several accounts, manual reconciliation can delay a risk check. I designed the platform around a combined transaction history so the agent could assess each new payment in context.',
  '小商户常用多个账户付款，逐个对账很容易漏看短时间内的重复交易。我把不同账户的流水放到同一条时间线上，方便对照历史记录。'],
 ['Turning transactions into signals','识别异常｜金额、时段和频次一起看',
  'I designed the features and built the agent in Python with pandas, NumPy and scikit-learn. This simulated payment illustrates how the amount, timing and frequency of transactions can give a reviewer reasons to take a closer look.',
  '一笔大额付款可能只是正常进货。如果它发生在凌晨，同一商户又在几分钟内接连收款，就值得多看一眼。我把这些特征用于模型判断，也让审核人员能逐项核对。'],
 ['Comparing two models','模型选择｜预警依据能否说清楚',
  'I compared logistic regression with a random forest. The first exposes the weight of each input. The second combines many decision trees and can capture interactions between inputs. I evaluated predictive performance alongside how easily a reviewer could explain the flag.',
  '我对比了逻辑回归和随机森林。前者可以逐项查看各个特征对评分的影响，后者能识别多个条件组合出现时的风险。评估模型时，我也会看审核人员能否根据预警找到需要核查的交易记录。']
 ]
}
];
