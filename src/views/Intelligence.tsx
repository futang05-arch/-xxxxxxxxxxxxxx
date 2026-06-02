import { ChevronLeft, Image as ImageIcon, CheckCircle, MessageSquare, Sparkles, Send, Copy, ArrowRight, Mic, History, User, ClipboardList } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Member } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface IntelligenceProps {
  member?: Member;
  onBack?: () => void;
  hideBack?: boolean;
  isFromMemberCard?: boolean;
  onNavigateToArchive?: (member: Member) => void;
}

type Mode = 'problem' | 'fuxiaoying';

const memberProfiles: Record<string, { completeness: number; info: string[]; followUps: string[] }> = {
  '王小丽': {
    completeness: 50,
    info: [
      '级别：Svip会员',
      '核心痛点：孩子休学厌学、情绪经常处于敏感崩溃状态',
      '看课时长：4.5小时',
      '上次活动：2026-04-19'
    ],
    followUps: [
      '2026-05-18：微信沟通。家长反馈孩子最近再次自闭、不肯去学校，言语表现得极其焦虑；期望通过服务介入协助。',
      '2026-05-02：电话回访。探讨其家庭抚育环境，孩子母亲态度强势好干预，而父亲则表现沉默，夫妻教育理念极度不一致。'
    ]
  },
  '肖晓': {
    completeness: 65,
    info: [
      '级别：院长学员',
      '核心痛点：孩子性格孤僻，社交差、难以融入同伴群体',
      '看课时长：120.0小时',
      '上次活动：2026-02-03'
    ],
    followUps: [
      '2026-05-15：线下沙龙回访。孩子在沙龙上表现稍微局促孤立，家长反馈在校亦多受人排挤，想多配合智能设备展开引导。',
      '2026-04-20：进阶跟进。已购扶小鹰设备，但整体使用频次不高，家长表示缺乏行之有效的有趣家庭玩耍形式指导。'
    ]
  },
  '李丽': {
    completeness: 30,
    info: [
      '级别：PLUS会员',
      '核心痛点：孩子不写作业，严重拖延时间',
      '看课时长：0.5小时',
      '上次活动：2026-01-01'
    ],
    followUps: [
      '2026-05-12：周度促动。家长并未回复群聊及私聊，处于静默观望期。反馈日常过于加班劳累，极其缺少辅导心力。',
      '2026-04-25：首次深度建联。沟通气氛非常和睦。家长主要反馈孩子学习缺乏源动力，每次写毛字或拼音辅导都要耗费极长拉锯战时间。'
    ]
  },
  '张艺': {
    completeness: 45,
    info: [
      '级别：搭档学员',
      '核心痛点：做事十分拖拉，缺乏积极的时间统筹观念',
      '看课时长：28.0小时',
      '上次活动：2025-03-08'
    ],
    followUps: [
      '2026-05-18：周跟进反馈。虽此前已为其派发时间手账本。但因缺乏系统督促，仅落实坚持了三天即宣告搁置。目前希望二次深度连线。',
      '2026-05-01：专属跟进。赠送了首期时间管理线上技巧辅导，家长表明需要更多扶小鹰脑波游戏来激发孩子本身的主动能动性。'
    ]
  }
};

function getFuxiaoyingResponse(question: string): string {
  const q = question.toLowerCase();
  
  if (q.includes('卖点') || q.includes('亮点') || q.includes('介绍') || q.includes('优势') || q.includes('核心')) {
    return `💡 **扶小鹰智能专注力设备的核心卖点、特色体系如下：**\n\n1. **非侵入式EEG脑电技术**：采用安全、医疗级的EEG脑电传感器电极。能够实现“注意力仪表盘化”，实时解码孩子学习时的专注、放松、脑疲劳状态。\n\n2. **AI专注自适应推荐关卡**：在孩子玩趣味竞速/意念冥想时，机器自动适配孩子的学习与放松节奏，并在浓度降低时进行正向音色 and 微动指引调节，持续拉伸孩子高频心流表现。\n\n3. **游戏化健脑思维库**：配合“思维赛车”、“脑波开箱”等多项高品质竞技小软件。利用“玩”的机制消除每天功课辅导上亲子“催、磨、吼”的家庭对立态势。`;
  }
  
  if (q.includes('贵') || q.includes('价格') || q.includes('嫌') || q.includes('钱') || q.includes('挖需') || q.includes('购买')) {
    return `💡 **面对高客单价（价值2980元）嫌贵的父母，深度挖需与说服引导策略如下：**\n\n1. **锚点转移（算细分账）**：\n• 如果去线下参加类似的脑电专注训练和感统训练机构，一学期学费通常在 8,000 元到 15,000 元不等，还包含双休日接送时间与精力成本。\n• 扶小鹰设备一次买断，全家通用，软件免费迭代更新。算下来，培养一个自控专注的好习惯，平均每天不到 8 块钱，堪称极致的护脑平替。\n\n2. **引导警惕“隐性对立”的沉重危机（痛点放大）**：\n*“王姐，每天吼他、催他虽然现在把作业交了，但这会让他把‘读书 = 痛苦焦虑’的反向脑联结扎根了。到了中高年级产生厌学休学甚至抑郁等大对立，那时的教育挽回代价往往是现在的十倍以上。这绝对不是一个两千多设备的问题，而是提前布局孩子自觉能动性的关键投资。”*\n\n3. **第三方客观判断（机器评定）**：\n有数据图表客观呈现，而非凭主观猜测。科学判定今天孩子脑力透支就支持休息，大幅减轻辅导对立情绪。`;
  }
  
  if (q.includes('服务') || q.includes('伴学') || q.includes('后期') || q.includes('支持') || q.includes('购买后')) {
    return `💡 **购买扶小鹰后，提供给家长的全方位高附加值配套服务包含：**\n\n1. **专属 1v1 智能学业服务群**：\n• 解答设备互联互通、游戏迭代说明，保证日常使用没有任何操作阻碍，3分钟内常态化快速响应。\n\n2. **多维度《AI专注力周报分析》解读**：\n• 督导导师每周精准分析设备后台生成的专注力曲线，帮助妈妈找到属于孩子的“前置畏难期”、“专注涣散点”（例如第12分钟脑波下行），并根据报告量身提供当周表扬和疏解指导词。\n\n3. **终生脑交互益智游戏迭代与社群微课**：\n• 云端系统不断上新游戏，永久免收脑图谱分析费。同时赠送价值2180元的院长级线下思维/社群好家庭陪伴班。`;
  }

  return `💡 **已为您精确定位扶小鹰相关解决要点：**\n\n1. **挖需与引导**：先同频夸奖孩子日常闪光点，针对“写作业摸鱼、边学边动等”，将其引向脑力“前额叶前庭调控功能”并非单靠态度就能改善，促发对于物理感统仪器的需求。\n2. **核心卖点**：军医EEG精确、闭合回路游戏自适应、看得见的仪表盘。通过不催不吼的玩游戏健脑完成拖延脱敏。\n3. **立体伴学**：买设备同时拥有一整套“导师周报解读+社群微课伴学”。\n\n您也可以根据需要在此继续针对如：价格报价细节、特定推荐周评等进行详细追问。`;
}

const commonReplies: Record<string, { analysis: string; scripts: Array<{ title: string; content: string }> }> = {
  "家长不回微信": {
    analysis: "家长目前对跟进产生了高强度的“防御心理”与“阅读屏蔽”。直接发大段大段的产品宣传或道理推送，不仅无法打动家长，更会加剧其已读不回。此时应当采取‘无压破冰’策略，以轻量生活话题/对孩子闪光点的侧面回传，卸下其防御，不谈买课与训练，重建联络温度。",
    scripts: [
      { title: "轻量链接话术", content: "“姐，今天整理孩子上周打卡数据时，看到他一张写作业极其认真的生图。这精气神感觉真不一样。最近天气热，孩子写作业容易浮躁，您也别上火，我们这周内部刚好出了一份《10分钟轻松排热消暑趣味脑科学小游戏》，非常简单，今晚回去可以跟孩子玩玩看，不累脑还特别解压。”" },
      { title: "侧面赞赏话术", content: "“小明妈妈，刚跟任课老师聊到这学期的综合表现，老师还特意提到小明虽然有时候爱动，但是脑子灵光，社交协作能力极强。这么好的底子，咱们只要在微小的专注节奏上搭一把手，高年级爆发力不可限量。晚点给您发个短贴，不用压力哈，纯分享日常。”" }
    ]
  },
  "重连感觉尴尬": {
    analysis: "针对沉睡客户，直接询问设备使用或旧事重提，会形成沉重的社交道德压力。应该将破冰的尴尬转化为对近期大事件或新机制的‘利他回赠’，即建立在老师/督导角度无私关怀的立场上，淡化旧尴尬，拉满当下好意。",
    scripts: [
      { title: "新版福利赠送话术", content: "“姐，我是咱们扶小鹰的跟进负责人。好久没跟咱们取得深入交流啦！这学期咱们系统后台升级了2.0前庭闭环脑网络调控功能，新增了三款特别受男孩欢迎的太空穿梭游戏。很多老学员反馈比上一版更稳定。我今天给小宝账户里特批申领了7天的2.0试用特权，今晚回去您可以直接在后台看见升级弹窗，让小宝体验个新鲜哈！”" }
    ]
  },
  "发圈不点赞无互动": {
    analysis: "不点赞意味着家长仍处于暗中观察期或被教导焦虑深度笼罩，不希望因表态而引来私聊。可创造私信有奖问答、趣味脑容量测评或主动送书环节，将线上弱粘性升级为一对一低摩擦对话。",
    scripts: [
      { title: "测试送书借口话术", content: "“丽丽妈，看到您最近给孩子朋友圈发的小卡。我们内部跟北京儿童脑电实验室刚好联袂采购了150本正版《陪孩子度过习惯关键期》物理书，专门送给咱们注重习惯训练的骨干家长。我已经帮咱们家留了一本。刚好今天顺路，我想核实一下您的最新收件地址，晚点快递直接发给您～”" }
    ]
  },
  "家长防御心很重": {
    analysis: "家长对教师、辅导员怀揣‘又是来劝我花钱买设备、上课’的防备。此时，必须采取‘不卖立场’。通过声明自己当前纯属于大脑专注力义务诊断、不参与后续推销，或者通过承认日常教育辛苦来让家长“退缩的警惕阀值”降到最低。",
    scripts: [
      { title: "澄清非推销话术", content: "“姐，您放心哈，今天咱们这通沟通，我不聊产品不聊设备，我自己也当家长，太知道每天围着孩子写作业打转心里多煎熬了。我单纯跟您探讨怎么调整咱们的对话环境，只要咱们家庭对立火药味少哪怕10%，孩子自然会多一丝自律。这个不花钱，您今天别有任何顾虑。”" }
    ]
  },
  "家长聊天敷衍、回复‘哦/好’": {
    analysis: "敷衍往往是由于没有找到激发家长倾诉的‘切身敏感痛点’。要把宽泛的提问换成高度具象的‘行为情景再现’，直击其辅导痛点，引发其倾诉欲。",
    scripts: [
      { title: "行为再现痛点话术", content: "“姐，平常看您回得急。其实我想问个特别小、但很头疼的事：孩子现在写作业，是不是必须大人坐着盯着？或者是他玩橡皮、喝水一晚上去5趟厕所？如果是这种情况，其实孩子的大脑已经产生了慢性厌烦。咱们下期讲座讲的正是《5种免盯着的作业自控术》，非常匹配咱们家的状态。”" }
    ]
  },
  "不接电话直接挂断": {
    analysis: "拒接电话或说没空，说明时间冲突、亦或对纯话务式说服彻底疲劳。宜选用‘温和微信知会’主动示弱并交代有益极简内容，给对方台阶下，等微信暖化后再约时间。",
    scripts: [
      { title: "温和知会短信话术", content: "“姐，刚看您大概在开会或陪孩子。这通电话我不讲长篇大论，主要是今天给小莉跟测评系统单独建了个成长偏误对比图，发现其前额叶数值很有特色。我把这套极简对比图和1句话建议留言在微信里，您闲下来用30秒扫一眼即可，不用特意回我～辛劳啦！”" }
    ]
  },
  "家长不认为专注力是问题": {
    analysis: "许多家长将拖拉等同于‘态度差’或‘懒散’，认为打一顿或长大就好了。需要把习惯行为翻译成硬性的脑科学物理指标：专注力并非态度问题，而是神经前额叶的发育成熟度和自控肌肉。通过高科技仪器的不容置疑性，对态度论进行去标签化。",
    scripts: [
      { title: "态度VS能力脑讲解话术", content: "“姐，我们家长最容易踩的坑，就是觉得这孩子明明看电视、玩iPad特别专注，写作业就一动一喝水是态度差、故意的。其实，看屏幕是‘无意注意’，靠短多巴胺反射，孩子不需要花脑力；但写作业是‘有意注意’，需要消耗前额叶血液能量。这就好比一个木桶，专注力就是木桶底部的胶结程度。咱们不检测并补强这个底，天天从上面灌再多高价补习的水，也都会漏光。测试了专注力，我们才能知道他是视皮层漏水，还是前额叶自控漏力，提分才真快！”" }
    ]
  },
  "把问题全归咎于学校老师": {
    analysis: "当家长归结原因为学校布置过多或老师不讲情面时，盲目否定会促发对立。应先完全认同家长的委屈，化解情绪，随后引导到‘无论学校环境如何，咱们孩子个人的抗挫大脑核心机制才是我们可以掌握的终极底牌’。",
    scripts: [
      { title: "共情并握紧底牌话术", content: "“姐，您说得太深刻了。现在大环境和老师要求确实挺死板，家长每天除了上班，还要全副武装当教辅，心累至极。但正因为外界压力变不掉，咱们小宝才更需要具备一颗‘抗压强、滤噪高’的自愈大脑。如果孩子专注力上去了，以前折腾2小时的卷子30分钟写完，老师也挑不出毛病，咱们全家也就彻底解脱了，您说呢？”" }
    ]
  },
  "只关心提分，不想测专注力": {
    analysis: "分数是标，专注力是本。要把家长对提分的高期盼转化为物理诊断：不进行核心习惯及脑电波调谐定位的盲目刷题，不仅无法提分，只会提前榨干孩子对学习的兴趣，造成逆反。",
    scripts: [
      { title: "打脑科学底盘提分话术", content: "“姐，完全理解！咱们所有辅导和开销，最终都是为了分数。但您看，同样是每天复习1小时，有的孩子能记50个词，考试不粗心漏题；有的孩子记5个，考试看错小数点。这就好比一个木桶，专注力就是木桶底部的胶结程度。咱们不检测并补强这个底，天天从上面灌再多高价补习的水，也都会漏光。测试了专注力，我们才能知道他是视皮层漏水，还是前额叶自控漏力，提分才真快！”" }
    ]
  },
  "家长觉得是孩子态度不行": {
    analysis: "极度焦虑的家长常喜欢用道德绑架（不孝、懒散、不上进）判定孩子。导师需要帮助孩子抗下锅，用生理学和多巴胺递质原理解绑家长的道德评判，让双方关系松绑。",
    scripts: [
      { title: "生理去标签化话术", content: "“小宝妈妈，其实真的错怪孩子了。从医学上看，注意力缺陷和拖拉，根本不是品质和态度问题，更不是不爱学习。而是大脑中的去甲肾上腺素和多巴胺浓度分配不均，在启动学习时阻抗力特别高，这是一种生理疲劳。就像近视眼看不清黑板，真不是他态度不积极。物理脑训练就像配眼镜，生理通畅了，他的态度自然秒变积极！”" }
    ]
  },
  "家里老人太宠溺/教育不一致": {
    analysis: "三代同堂的家庭极易在此扯皮。跟进要点是不应去当和事佬、指责老人，而是帮助家长立下一个‘不可动摇的科学第三方仪器’——扶小鹰。让设备充当无感情色彩的‘专注教官’，老人和妈妈都不做坏人，实现家庭和谐。",
    scripts: [
      { title: "第三方无私教官话术", content: "“姐，隔代亲是天性，咱们想改变老人观念几乎不可能，反而平添了家庭大战。但如果我们请来‘扶小鹰脑电教官’，每天就是带上设备玩15分钟，训练记录直接同步到后台。不管是老人还是妈妈，大家都不唠叨、不指挥。让高科技客观机器做‘黑脸’来督促孩子，老人也对客观报告服气，您就轻松多了！”" }
    ]
  },
  "家长觉得长大了习惯自然就好了": {
    analysis: "习惯‘自然好起来’是伪科学，尤其是高年级知识厚度大、难度陡升，原本轻微的拖拉由于思维链变长会彻底瘫痪。需列出极具杀伤力的高年级塌方场景，促发家长痛感。",
    scripts: [
      { title: "高年级塌方情景警示", content: "“姐，这个误区太致命了。小学一三年级因为内容简单，孩子凭智商还能凑合。但一旦上了小学高段 and 初中，多学科、大段阅读、逻辑思辨扑面而来。那些专注肌薄弱的孩子，在以前只要走神5分钟就能补上，初中走神5分钟一节几何课就彻底废了。等初中逆反期再去纠正，家长说话他根本不听，成本高十倍。抓黄金习惯，现在就是极佳时机。”" }
    ]
  },
  "嫌麻烦，不肯配合做契约": {
    analysis: "繁琐的打卡流程、严格的赏罚规则会让劳累了一天的家长瞬间退缩。我们需要大幅削减家长的操作职责：将繁琐打卡拆解为‘只要一分钟、不需签字画押、教师全程帮扶’的微运动。",
    scripts: [
      { title: "极简契约减负话  const actualProfile = memberProfiles[selectedMemberName] || (
    initialMember && selectedMemberName === initialMember.nickname ? {
      completeness: initialMember.completeness || 65,
      info: [
        `级别：${initialMember.level || '新晋学员'}`,
        `核心痛点：${initialMember.coreProblem || '孩子不写作业，注意力不集中、容易走神'}`,
        `看课时长：${initialMember.watchHours || 2.0}小时`,
        `上次活动：${initialMember.lastActive || '2026-05-24'}`
      ],
      followUps: [
        `2026-05-24：系统评估。该用户由智能跟进系统引导深度评测，分析其关于脑电波专注力产品的信赖感与购买疑虑。`,
        `2026-05-18：日常服务记录。用户正在进行专属加微建联跟进指导。`
      ]
    } : null
  );

  const handleMainSubmit = () => {�克，真的就是交智商税。但扶小鹰用的是货真价实的空天级EEG单电极活性滤波芯片。它不做电磁辐射，而是纯粹采集孩子大脑每秒512次的微电压波。设备是通过脑电波强弱控制游戏飞车、星际穿越，车能开得又快又稳，意味着孩子的大脑前额叶专注带正在以每秒512次循环训练。这是真刀真枪、可由后台波形图实时印证的医学辅助，不是普通的小打小闹。”" }
    ]
  },
  "反馈说以前买过其他网课放弃了": {
    analysis: "网课失败多归因于无强人机反馈、以及无名师督学讲解。扶小鹰的核心定位是“脑训练器 + 科学周报解读 + 1对1多维伴学”，网课用耳朵听，脑训练靠神经深度纠正反馈。维度截然不同。",
    scripts: [
      { title: "物理设备VS普通网课话术", content: "“姐，网课之所以绝大多数孩子坚持不下来，是因为屏幕是单向输出。小宝在想什么、累不累，屏幕根本没有办法感知。孩子越听越累，最终就是放弃。扶小鹰点绝不是网课，它是一个会‘读脑’的物理运动器，随时根据他的脑力图谱调整游戏关卡，好玩不累。更有我这位导师每周给您翻译数据报表，指出他的卡点在哪里，绝不让您一个人孤单打卡。”" }
    ]
  },
  "嫌扶小鹰设备三千元贵": {
    analysis: "家长对于三千元是一次性消费感觉昂贵。要将绝对金额对标到外部辅导班的极高逃单成本、或者家庭在矛盾中的精神损耗上，完成‘价值升维和降维对冲’。",
    scripts: [
      { title: "价格对冲话术 (升维法)", content: "“姐，三千元单看像是一笔大钱。可咱们算笔账：报个线下的感统或线下的机构，一期至少一两万，周末还得开车接送。扶小鹰是用一顿饭、一两节线下培训班的价钱，获得了伴随孩子整个小学阶段的空天级脑波硬件＋一对一导师团队。平均到每一天也就是几块钱，可却换来咱们孩子高自驱和全家不用吼的作业体验，这笔家庭长期投资算下来太划算了，对吧？”" }
    ]
  },
  "不相信游戏能训练大脑": {
    analysis: "对“游戏”一词抱有天然贬低。需要正名为“游戏化生物反馈机制”，这是国际医学界公认的治疗ADHD和训练高级专注力（神经营养及自我调控）的高级手段。",
    scripts: [
      { title: "生物反馈纠偏话术", content: "“姐，这概念最关键了：扶小鹰里运行的可不是娱乐打底游戏，它在脑科学上叫‘神经电生理生物反馈调解模块’。这是美国宇航局训练飞行员专注度、以及各大三甲医院感统调谐使用的闭环模式。其实孩子注意力不集中的底层是由于前额叶无法自主调峰，而只有通过他觉得好玩的脑波游戏，他的大脑才会产生正向多巴胺增强机制，用‘玩’去强化专注肌肉是唯一不让孩子抗拒、最有效的生物科学疗法。”" }
    ]
  },
  "觉得跟医院感统训练比不够专业": {
    analysis: "医院固然专业，但伴随的是高昂门诊挂号费、周末排队拥塞，以及孩子被当做“病人”的严重自尊心受挫。家用医疗级前置采集设备则具有高私密性、零标签、全自主的无限优势。",
    scripts: [
      { title: "医院VS家庭高尊严话术", content: "“姐，医院感统肯定权威，但去过的人都知道折腾：每次排队一两小时，孩子还要被贴上‘多动/缺陷’等容易让他自卑的标签，一周只能去两次，效果很不连贯。扶小鹰硬件方案的底层芯片与专业测脑电高度一脉承袭。放在家里随时做、随时测。最重要的是，孩子觉得他是在和爸爸妈妈玩极客头盔、在玩科技游戏。无标签，自信练，这能给小莉最温暖体面的高级教育体验。”" }
    ]
  },
  "家长说要回去和老公商量": {
    analysis: "商量通常是决策被动的借口、或者不想承担财务或家庭反对。导师需主动赋能，提供专门的说服话术或直接介入支持，并用“给老公证明咱们对孩子教育极其理智”的态度拉拢妈妈。",
    scripts: [
      { title: "助攻老公话术", content: "“姐，特别理解，家庭重大教育投资确实要协商一致。但凭直觉，老公开会管得比较原则，甚至会说‘这不就是买个玩具吗？不准买，长大了就好！’这会平添咱俩和老公的矛盾。老公一般更信物理数据、科技和真实测评报告。您可以直接把我今天整理出来的‘小宝一四象限科学建议书图表’保存，直接发给老公：‘老公，这是老师在给孩子测的高阶专注波形对比，不是玩具。’他一看全是严密物理参数，保准对您的清醒决定刮目相看。如果老公有疑问，也欢迎您把我微信推给他，我来当面解疑～”" }
    ]
  },
  "想等寒暑假再买，不急着开": {
    analysis: "等寒暑假是典型的拖延。高年级家长之所以急，是因为学业已经火烧屁股。需强调：‘习惯训练是一个需要3-6个月日常陪伴调谐的慢性脑肌过程，临时抱佛脚并不可行，现在不开始，寒暑假要补的漏洞更会多到崩盘。’",
    scripts: [
      { title: "黄金时机警示话术", content: "“妈妈，寒暑假空闲多确实适合大块学习，但好习惯不可能通过放假集中几天速成，它就跟练钢琴、长肌肉一模一样，是润物细无声、每天15分钟日常积累的过程。要是咱们现在拖到寒假，这期间三四个月，孩子每天拖后腿，已经累积了更多和家长的对立、和老师的误会，信心全磨光了。咱们现在跟着学，在实战里一点一点微调自驾专注，等到了寒暑假孩子刚好神功大成、自驱翱翔，现在起步就是最好的黄金拯救点！”" }
    ]
  },
  "想先白嫖免费软件试试": {
    analysis: "对网上免费APP报以幻想。需要揭秘其本质：普通APP只是单向的‘注意力测试’或死板的智商拼图，它们非但不通过物理仪器采集脑电，长时间看手机非但没有训练专注力，反而会让眼睛和大脑对移动多巴胺极度上瘾，得不偿失。",
    scripts: [
      { title: "免费软件陷阱解密话术", content: "“丽妈，千万要提防网上那些所谓的免费专注力APP或者白嫖软件，那些只是机械化的眼手游戏，最致命的地方在于：它们没有佩戴物理脑电芯片，无法知道孩子每秒的大脑活跃值。孩子看那些高饱色手机屏幕，眼睛越看越花、神经受到过度强光的刺激，时间长了反而会出现注意力过载、一碰到黑白的书本就两眼空空。这根本不是训练提升，是慢性成瘾。千万别为了省点小钱，把孩子宝贵大脑状态给带坏了！”" }
    ]
  }
};

export default function Intelligence({ member: initialMember, onBack, hideBack, isFromMemberCard = false, onNavigateToArchive }: IntelligenceProps) {
  const [mode, setMode] = useState<Mode>('problem');
  const [selectedMemberName, setSelectedMemberName] = useState(initialMember?.nickname || '暂不指定');
  const [showMemberPicker, setShowMemberPicker] = useState(false);
  const [inputText, setInputText] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'revealing_analysis' | 'supplementary' | 'finalizing' | 'complete'>('idle');
  const [showPaste, setShowPaste] = useState(false);
  
  // Supplementary data states
  const [childAge, setChildAge] = useState<string>('');
  const [childGrade, setChildGrade] = useState<string>('');
  const [caregiver, setCaregiver] = useState<string>('');
  const [emotion, setEmotion] = useState<string>('');
  const [stage, setStage] = useState<string>('');

  const [problemHistory, setProblemHistory] = useState<Array<{ 
    sender: 'user' | 'assistant'; 
    text: string; 
    analysis?: string;
    scripts?: Array<{ title: string; content: string }>;
    id: string;
  }>>([]);

  // Fuxiaoying Q&A conversational history state
  const [fuxiaoyingHistory, setFuxiaoyingHistory] = useState<Array<{ sender: 'user' | 'assistant'; text: string; id: string }>>([]);
  const [fuxiaoyingTyping, setFuxiaoyingTyping] = useState(false);

  const getStageQuestions = () => {
    const isSleeping = initialMember?.studentLayer === '沉睡Plus' || initialMember?.studentLayer === '沉睡已付费';
    const rawStages = isSleeping
      ? ['① 主动链接破冰', '② 重建情感信任', '③ 精准挖需', '④ 家长归因', '⑤ 了解停止学习原因', '⑥ 强调继续学习重要性']
      : ['①主动破冰', '②建立情感连接', '③精准挖需', '④家长归因', '⑤给学习建议', '⑥塑造课程/产品价值', '⑦异议处理和关单'];
    
    const activeIdx = rawStages.findIndex(s => {
      if (!initialMember?.studentStage) return false;
      const norm = (str: string) => str.replace(/[①②③④⑤⑥⑦\s（）()]/g, '');
      return norm(s) === norm(initialMember.studentStage) || s.includes(initialMember.studentStage) || initialMember.studentStage.includes(s);
    });
    
    const defaultList = ["家长不回微信", "家长不接电话", "家长防御心很重", "嫌扶小鹰设备三千元贵"];
    
    const stageIdx = activeIdx === -1 ? 0 : activeIdx;
    if (isSleeping) {
      switch(stageIdx) {
        case 0: return ["家长不回微信", "重连感觉尴尬", "发圈不点赞无互动"];
        case 1: return ["家长防御心很重", "家长聊天敷衍、回复‘哦/好’", "不接电话直接挂断"];
        case 2: return ["家长不认为专注力是问题", "把问题全归咎于学校老师", "只关心提分，不想测专注力"];
        case 3: return ["家长觉得是孩子态度不行", "家里老人太宠溺/教育不一致", "家长觉得长大了习惯自然就好了"];
        case 4: return ["嫌麻烦，不肯配合做契约", "直言脑电训练产品没有用", "反馈说以前买过其他网课放弃了"];
        case 5: return ["嫌扶小鹰设备三千元贵", "不相信游戏能训练大脑", "觉得跟医院感统训练比不够专业"];
        default: return defaultList;
      }
    } else {
      switch(stageIdx) {
        case 0: return ["家长不回微信", "重连感觉尴尬", "发圈不点赞无互动"];
        case 1: return ["家长防御心很重", "家长聊天敷衍、回复‘哦/好’", "不接电话直接挂断"];
        case 2: return ["家长不认为专注力是问题", "把问题全归咎于学校老师", "只关心提分，不想测专注力"];
        case 3: return ["家长觉得是孩子态度不行", "家里老人太宠溺/教育不一致", "家长觉得长大了习惯自然就好了"];
        case 4: return ["嫌麻烦，不肯配合做契约", "直言脑电训练产品没有用", "反馈说以前买过其他网课放弃了"];
        case 5: return ["嫌扶小鹰设备三千元贵", "不相信游戏能训练大脑", "觉得跟医院感统训练比不够专业"];
        case 6: return ["家长说要回去和老公商量", "想等寒暑假再买，不急着开", "想先白嫖免费软件试试"];
        default: return defaultList;
      }
    }
  };

  const handleSelectCommonQuestion = (q: string) => {
    if (status !== 'idle') return;
    const userMsg = {
      sender: 'user' as const,
      text: q,
      id: Date.now().toString()
    };
    
    setProblemHistory(prev => [...prev, userMsg]);
    setStatus('analyzing');
    
    const replyData = commonReplies[q] || {
      analysis: `针对本次提出关于“${q}”的跟进问题，脑科学导师将立即重筑对立策略。目前首要任务是撤销强加感，打磨破冰情怀并重建情感。`,
      scripts: [
        { title: "通用跟进话术", content: "“姐，完全理解您！其实每个孩子的自驱路径都不相同，我们不急着让孩子佩戴，下午我们刚上线了一组趣味测试，非常轻量，今晚您可以先让莉莉娱乐尝试一下。”" }
      ]
    };
    
    setTimeout(() => {
      setStatus('revealing_analysis');
      
      setTimeout(() => {
        setStatus('complete');
        const aiMsg = {
          sender: 'assistant' as const,
          text: `针对选定的常见跟进卡点【${q}】，AI 已同步启动跟进档案融合算法并给出专属破解建议：`,
          analysis: replyData.analysis,
          scripts: replyData.scripts,
          id: (Date.now() + 1).toString()
        };
        setProblemHistory(prev => [...prev, aiMsg]);
        setStatus('idle');
      }, 1200);
    }, 1000);
  };

  // Set selected member name on member prop updates
  useEffect(() => {
    if (initialMember?.nickname) {
      setSelectedMemberName(initialMember.nickname);
    } else {
      setSelectedMemberName('暂不指定');
    }
  }, [initialMember]);

  // Load and persist problemHistory from localStorage
  useEffect(() => {
    const key = `ux_ai_problem_history_${selectedMemberName || 'default'}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setProblemHistory(JSON.parse(saved));
        return;
      } catch (e) {
        console.error("Failed to parse saved problemHistory", e);
      }
    }
    
    // Fallback/Default Greeting Text if empty
    const greetName = selectedMemberName !== '暂不指定' ? selectedMemberName : (initialMember?.nickname || '');
    const greetingText = greetName
      ? `您好，我是您的专属AI学员助手。已同步【${greetName}】学员的近期系统档案及跟进阶段（当前：${initialMember?.studentStage || '待开始'}）。
  
根据该学员的跟进情况，我们在日常微信对答或电话时应尤其注意破共情，解离家长因“辅导对立”产生的紧绷心态。请在下面输入或粘贴该学员新的进展或沟通障碍，我会为您科学剖析，并一键定制转化或者破冰策略方案！`
      : `您好，我是您的AI学员助手。请在下方输入或语音描述学员跟进过程中碰到的沟通对立难题，或直接上传微信聊天截图，我将为您深度解构用户心理并提供量身定制的话术挽回策略！`;
      
    setProblemHistory([
      {
        id: 'welcome_assistant_intro',
        sender: 'assistant',
        text: greetingText
      }
    ]);
  }, [selectedMemberName, initialMember]);

  // Save changes to problemHistory back to localStorage
  useEffect(() => {
    if (problemHistory.length > 0) {
      const key = `ux_ai_problem_history_${selectedMemberName || 'default'}`;
      localStorage.setItem(key, JSON.stringify(problemHistory));
    }
  }, [problemHistory, selectedMemberName]);

  // Load fuxiaoyingHistory from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('ux_ai_fuxiaoying_history');
    if (saved) {
      try {
        setFuxiaoyingHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved fuxiaoyingHistory", e);
      }
    }
  }, []);

  // Save changes to fuxiaoyingHistory to localStorage
  useEffect(() => {
    if (fuxiaoyingHistory.length > 0) {
      localStorage.setItem('ux_ai_fuxiaoying_history', JSON.stringify(fuxiaoyingHistory));
    }
  }, [fuxiaoyingHistory]);

  const members = Array.from(new Set([
    ...['王小丽', '肖晓', '李丽', '张艺'],
    ...(initialMember && initialMember.nickname ? [initialMember.nickname] : []),
    '暂不指定'
  ]));

  const actualProfile = memberProfiles[selectedMemberName] || (
    initialMember && selectedMemberName === initialMember.nickname ? {
      completeness: initialMember.completeness || 65,
      info: [
        `级别：${initialMember.level || '新晋学员'}`,
        `核心痛点：${initialMember.coreProblem || '孩子不写作业，注意力不集中、容易走神'}`,
        `看课时长：${initialMember.watchHours || 2.0}小时`,
        `上次活动：${initialMember.lastActive || '2026-05-24'}`
      ],
      followUps: [
        `2026-05-24：系统评估。该用户由智能跟进系统引导深度评测，分析其关于脑电波专注力产品的信赖感与购买疑虑。`,
        `2026-05-18：日常服务记录。用户正在进行专属加微建联跟进指导。`
      ]
    } : null
  );

  // Fuxiaoying Q&A conversational history state
  const [fuxiaoyingHistory, setFuxiaoyingHistory] = useState<Array<{ sender: 'user' | 'assistant'; text: string; id: string }>>([]);
  const [fuxiaoyingTyping, setFuxiaoyingTyping] = useState(false);

  const handleMainSubmit = () => {
    if (mode === 'problem') {
      const query = inputText.trim() || '孩子写作业抗拒吵闹，不知道怎么办';
      setInputText('');
      
      const userMsg = {
        sender: 'user' as const,
        text: query,
        id: Date.now().toString()
      };
      setProblemHistory(prev => [...prev, userMsg]);
      setStatus('analyzing');
      
      setTimeout(() => {
        setStatus('revealing_analysis');
        
        setTimeout(() => {
          setStatus('complete');
          
          let matchedAns = `针对本次提交的“${query}”跟进问题，结合该学员的特定档案：该用户属于典型的由于过去挫败导致的“辅导焦虑型”家长。虽然家长自身很迫切期望看到孩子提高专注，却在日常相处里采取了压抑 and 强迫机制，使得原本就极其敏感的孩子采取深度抵触甚至自我屏蔽。目前急需要做的是家长先撤销施压对立，重树安全联络，并在无冲突情况下提供脑科学设备赋能。`;
          let matchedScripts = [
            { title: "1. 破冰共情，卸除防御心理", content: "“姐，非常理解您今天跟我说孩子这些状态时的揪心和疲劳。孩子之所以现在一看见家庭学习就抵触，其实是因为大脑对辅导产生了条件反射性的保护 and 回抽，不是他不听话上进。先别逼着他做，这段时间，我们跟他不谈专注，只聊今天在学校开不开心，把氛围温度拉回安全线。”" },
            { title: "2. 系统性溯源与归因，获得支持", content: "“孩子抗议是因为觉得每次写作业都是被大人催逼和强加的，主观感丢失了。而扶小鹰脑电设备恰恰是为了把主动权还给孩子，让机器以游戏反馈告诉他累不累、专不专注，解除家长的‘裁判’身份。我们要向孩子说：‘小宝，这是高科技测能量的，咱们是在和脑电设备做互动，看看脑部专注肌能开几格思维赛车！’”" },
            { title: "3. 引导实操破局建议", content: "一、全家签订‘快乐专注契约’，每天只使用脑交互思维游戏15分钟，承诺玩完不加任何教训指责。\n二、引导家长做一次专注力的‘非学习功能观测’，多表扬孩子脑子高度放松的图谱波状态，赞赏其身心舒展，大幅拉升孩子获得感。" }
          ];

          for (const key of Object.keys(commonReplies)) {
            if (query.includes(key)) {
              matchedAns = commonReplies[key].analysis;
              matchedScripts = commonReplies[key].scripts;
              break;
            }
          }

          const aiMsg = {
            sender: 'assistant' as const,
            text: `已同步最新跟进卡点进行AI智能计算及策略定制方案如下：`,
            analysis: matchedAns,
            scripts: matchedScripts,
            id: (Date.now() + 1).toString()
          };
          setProblemHistory(prev => [...prev, aiMsg]);
          setStatus('idle');
        }, 1200);
      }, 1000);
    } else {
      // fuxiaoying QA submit
      const query = inputText.trim() || '如何介绍扶小鹰智能专注力设备的核心卖点？';
      const userMsg = { sender: 'user' as const, text: query, id: Date.now().toString() };
      setFuxiaoyingHistory(prev => [...prev, userMsg]);
      setInputText('');
      setFuxiaoyingTyping(true);

      setTimeout(() => {
        const answer = getFuxiaoyingResponse(query);
        const aiMsg = { sender: 'assistant' as const, text: answer, id: (Date.now() + 1).toString() };
        setFuxiaoyingHistory(prev => [...prev, aiMsg]);
        setFuxiaoyingTyping(false);
      }, 1500);
    }
  };

  const renderSubmitArea = () => {
    return (
      <section className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 relative min-h-[160px] flex flex-col p-4 transition-all focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50">
        
        {/* Highlighted text guidelines strictly according to instruction */}
        <div className="text-xs text-slate-500 mb-2.5 leading-relaxed bg-indigo-50/30 p-2.5 rounded-xl border border-dashed border-indigo-100/40">
          {mode === 'problem' ? (
            <p className="font-semibold text-gray-600">
              💡 可通过 <strong className="text-indigo-600 font-extrabold px-0.5">文字说明</strong>、<strong className="text-indigo-600 font-extrabold px-0.5">语音说明</strong> 或 <strong className="text-indigo-600 font-extrabold px-0.5">粘贴微信聊天截图</strong> 三种方式描述当前碰到的跟进问题
            </p>
          ) : (
            <p className="font-semibold text-gray-600">
              💡 可通过 <strong className="text-indigo-600 font-extrabold px-0.5">文字</strong>、<strong className="text-indigo-600 font-extrabold px-0.5">语音</strong> 描述碰到的扶小鹰介绍、挖需及相关服务问题
            </p>
          )}
        </div>

        <textarea
          className="flex-1 bg-transparent border-0 focus:ring-0 text-xs py-2 resize-none placeholder:text-gray-300 min-h-[70px] focus:outline-hidden"
          placeholder={mode === 'problem' 
            ? "请输入家长遇到的主要沟通对立难题。如王丽在微信上一直说忙没空，推荐的脑电设备体验又提不起动力，如何深入剖析原因开展关系修复？" 
            : "请输入关于扶小鹰的任何脑电设备难题、话术挖需或后期解读报告问题..."
          }
          value={inputText}
          onClick={() => mode === 'problem' && setShowPaste(true)}
          onChange={(e) => setInputText(e.target.value)}
        />

        {mode === 'problem' && showPaste && !inputText && (
          <button 
            type="button"
            onClick={() => { setInputText("家长反馈：‘孩子最近总是非常抗拒上学，回到家直接趴下不爱说话也不用脑波设备写作业，感觉有些抑郁，家长很焦虑，不知道怎么办。’"); setShowPaste(false); }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-4 py-2 rounded-full shadow-lg animate-bounce cursor-pointer font-bold animate-pulse"
          >
            粘贴示例跟进要点 (微信记录)
          </button>
        )}

        {isFromMemberCard && mode === 'problem' && (
          <div className="mt-2.5 mb-3.5 pt-3.5 border-t border-slate-100 space-y-2">
            <span className="text-[10px] text-gray-400 uppercase font-black tracking-wider block">💡 当前流程阶段常见跟进卡点 (点击直接触发AI分析与话术)：</span>
            <div className="flex flex-wrap gap-2">
              {getStageQuestions().map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectCommonQuestion(q)}
                  disabled={status !== 'idle'}
                  className={cn(
                    "text-xs px-3 py-2 rounded-xl transition-all font-semibold border-none flex items-center justify-center space-x-1 cursor-pointer active:scale-95 shadow-sm transition-all text-center",
                    status === 'idle'
                      ? "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold"
                      : "bg-gray-50 text-gray-400 cursor-not-allowed"
                  )}
                >
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-gray-50">
          <div className="flex space-x-2 items-center">
            {/* Voice input button - always in left bottom corner */}
            <button 
              type="button"
              onClick={() => {
                if (mode === 'problem') {
                  setInputText("王丽家长在微信上嫌我们扶小鹰设备三千元贵，感觉没有必要，该怎么跟进？");
                } else {
                  setInputText("如何解决家长嫌扶小鹰产品价格高，难以顺利推销、挖掘需求的疑虑？");
                }
              }}
              title="开启语音输入模拟"
              className="w-10 h-10 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100/40 flex items-center justify-center cursor-pointer transition-colors"
            >
              <Mic className="w-5 h-5 font-bold text-indigo-500" />
            </button>

            {/* Upload screenshot button (Problem Mode ONLY, placed on its right) */}
            {mode === 'problem' && (
              <button 
                type="button"
                onClick={() => {
                  setImages([...images, 'screenshot_sample']);
                  setInputText("家长反馈：‘孩子现在放学直接关门，叫他起来做几题专注力脑电小测也不答理。我们天天在客厅吵，真的快过不下去了...’");
                }}
                title="上传截图模拟"
                className="w-10 h-10 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100/40 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ImageIcon className="w-5 h-5 font-bold text-indigo-500" />
              </button>
            )}

            {images.length > 0 && (
              <div className="flex space-x-1 overflow-x-auto max-w-[124px]">
                {images.map((_, i) => (
                  <div key={i} className="relative group">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 flex-shrink-0 text-[10px] font-black">
                      截图
                    </div>
                    <button 
                      type="button"
                      onClick={() => setImages([])}
                      className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 text-white rounded-full text-[9px] flex items-center justify-center font-bold shadow-xs cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <button 
            type="button"
            disabled={mode === 'problem' ? status !== 'idle' : fuxiaoyingTyping}
            onClick={handleMainSubmit}
            className={cn(
              "flex items-center space-x-1 px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-md cursor-pointer",
              (mode === 'problem' ? status === 'idle' : !fuxiaoyingTyping) ? "bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed"
            )}
          >
            <Send className="w-4 h-4" />
            <span>提交</span>
          </button>
        </div>
      </section>
    );
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        {!hideBack && onBack && (
          <button onClick={onBack} className="p-1 -ml-1 cursor-pointer">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
        )}
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">
          {isFromMemberCard && initialMember ? `${initialMember.nickname}AI学员助手` : 'AI学员助手'}
        </h1>
        {!hideBack && onBack && <div className="w-8" />}
      </header>

      <div className="p-4 space-y-4">
        {/* Section 1: Mode Selection - First section below header */}
        {!isFromMemberCard && (
          <section className="bg-white rounded-2xl p-4 shadow-sm space-y-3.5 border border-gray-100">
            <div className="text-xs font-black text-gray-400 tracking-wider uppercase">模式选择</div>
            <div className="grid grid-cols-2 gap-3">
               <button 
                  onClick={() => {
                    setMode('problem');
                    setFuxiaoyingHistory([]);
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all space-y-1.5 cursor-pointer text-center bg-transparent",
                    mode === 'problem' ? "border-indigo-500 bg-indigo-50/30 font-bold" : "border-gray-100 bg-gray-50/30 grayscale opacity-80 hover:border-gray-200"
                  )}
               >
                  <div className={cn("p-1.5 rounded-xl bg-white shadow-xs", mode === 'problem' ? "text-indigo-600" : "text-gray-400")}>
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={cn("text-xs font-black", mode === 'problem' ? "text-indigo-950" : "text-gray-650")}>学员问题</div>
                    <div className="text-[9px] text-[#818cf8] mt-0.5 scale-90 translate-y-0.5 font-bold">学员问题跟进策略</div>
                  </div>
               </button>

               <button 
                  onClick={() => {
                    setMode('fuxiaoying');
                    setStatus('idle');
                  }}
                  className={cn(
                    "flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all space-y-1.5 cursor-pointer text-center bg-transparent",
                    mode === 'fuxiaoying' ? "border-indigo-500 bg-indigo-50/30 font-bold" : "border-gray-100 bg-gray-50/30 grayscale opacity-80 hover:border-gray-200"
                  )}
               >
                  <div className={cn("p-1.5 rounded-xl bg-white shadow-xs", mode === 'fuxiaoying' ? "text-indigo-600" : "text-gray-400")}>
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className={cn("text-xs font-black", mode === 'fuxiaoying' ? "text-indigo-950" : "text-gray-650")}>扶小鹰问答</div>
                    <div className="text-[9px] text-[#c084fc] mt-0.5 scale-90 translate-y-0.5 font-bold">扶小鹰问题随时问</div>
                  </div>
               </button>
            </div>
          </section>
        )}

        {/* Conditional Rendering based on selected Mode */}
        {mode === 'problem' ? (
          <>
            {/* Section: Background Information (背景信息) */}
            {isFromMemberCard && selectedMemberName !== '暂不指定' && (
              <section className="bg-white rounded-2xl p-4 shadow-sm space-y-3.5 border border-slate-100/70">
                <div className="flex items-center space-x-2 text-indigo-950 text-xs font-black tracking-wider">
                  <ClipboardList className="w-4 h-4 text-indigo-500" />
                  <span>背景信息</span>
                </div>

                {selectedMemberName !== '选择用户' && actualProfile ? (
                  <div className="space-y-4">
                    {/* Profile completeness slider */}
                    <div className="bg-indigo-50/30 p-3 rounded-xl border border-indigo-100/35">
                      <div className="flex items-center justify-between mb-1.5 text-[11px]">
                        <span className="text-gray-500 font-bold flex items-center gap-1">
                          <History className="w-3.5 h-3.5 text-indigo-400" />
                          档案完善度
                        </span>
                        <span className="font-extrabold text-indigo-600">{actualProfile.completeness}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${actualProfile.completeness}%` }}
                          transition={{ duration: 0.8 }}
                          className="bg-indigo-600 h-full rounded-full" 
                        />
                      </div>

                      {/* Entry link to student archive */}
                      {isFromMemberCard && onNavigateToArchive && initialMember && (
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-indigo-100/20">
                          <span className="text-[10px] text-gray-400 font-bold">完善度越高，AI跟进越精准</span>
                          <button
                            type="button"
                            onClick={() => onNavigateToArchive(initialMember)}
                            className="text-[10px] text-indigo-700 bg-white border border-indigo-100 px-2 py-1 rounded-lg font-bold hover:text-indigo-800 transition-colors shadow-xs hover:border-indigo-200 cursor-pointer flex items-center gap-0.5 select-none active:scale-95"
                          >
                            <span>进入学员档案 ➔</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Core archives */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-black text-gray-400 tracking-wider">核心学员档案</div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {actualProfile.info.map((inf, idx) => (
                          <div key={idx} className="flex items-start space-x-2 text-xs text-gray-700 bg-slate-50/50 p-2 rounded-xl border border-slate-100">
                            <span className="text-indigo-500 font-extrabold mt-0.5">▪</span>
                            <span className="leading-relaxed font-semibold">{inf}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Student Follow-up Process Stages */}
                    {isFromMemberCard && (
                      <div className="space-y-3 mt-3.5 pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black text-gray-400 tracking-wider">跟进作业流程阶段</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-150 px-2 py-0.5 rounded-lg font-extrabold shadow-sm">
                            当前阶段：{initialMember?.studentStage || '待开始'}
                          </span>
                        </div>
                        
                        {/* Horizontal Timeline Container */}
                        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none -mx-1 px-1">
                          {(() => {
                            const isSleeping = initialMember?.studentLayer === '沉睡Plus' || initialMember?.studentLayer === '沉睡已付费';
                            const rawStages = isSleeping
                              ? ['① 主动链接破冰', '② 重建情感信任', '③ 精准挖需', '④ 家长归因', '⑤ 了解停止学习原因', '⑥ 强调继续学习重要性']
                              : ['①主动破冰', '②建立情感连接', '③精准挖需', '④家长归因', '⑤给学习建议', '⑥塑造课程/产品价值', '⑦异议处理和关单'];
                            
                            const activeIdx = rawStages.findIndex(s => {
                              if (!initialMember?.studentStage) return false;
                              const norm = (str: string) => str.replace(/[①②③④⑤⑥⑦\s（）()]/g, '');
                              return norm(s) === norm(initialMember.studentStage) || s.includes(initialMember.studentStage) || initialMember.studentStage.includes(s);
                            });
                            
                            return rawStages.map((stg, sIdx) => {
                              const isCurrent = sIdx === (activeIdx === -1 ? 0 : activeIdx);
                              const isPassed = activeIdx !== -1 && sIdx < activeIdx;
                              return (
                                <div key={stg} className="flex-shrink-0 flex items-center">
                                  <div className={cn(
                                    "px-2.5 py-1.5 rounded-xl text-[10px] font-extrabold border transition-all flex items-center space-x-1 shadow-xs",
                                    isCurrent 
                                      ? "bg-indigo-600 border-indigo-600 text-white shadow-indigo-100 font-extrabold"
                                      : isPassed
                                        ? "bg-indigo-50/70 border-indigo-100 text-indigo-600 font-semibold"
                                        : "bg-slate-50 border-slate-100 text-slate-400 font-normal"
                                  )}>
                                    <span>{stg}</span>
                                  </div>
                                  {sIdx < rawStages.length - 1 && (
                                    <span className={cn(
                                      "w-3 h-0.5 mx-1 shrink-0",
                                      isPassed ? "bg-indigo-400" : "bg-slate-100"
                                    )} />
                                  )}
                                </div>
                              );
                            });
                          })()}
                        </div>
                      </div>
                    )}

                    {/* Follow up history records */}
                    <div className="space-y-2 mt-3 pt-3 border-t border-slate-100">
                      <div className="text-[10px] font-black text-gray-400 tracking-wider">历史跟进记录</div>
                      <div className="space-y-3.5 relative pl-3.5 border-l border-dashed border-indigo-200.5 ml-1.5 py-1 border-l-[#a5b4fc]">
                        {actualProfile.followUps.map((record, rIdx) => {
                          const [dateAndType, detail] = record.split('：');
                          return (
                            <div key={rIdx} className="relative">
                              {/* Dot indicator */}
                              <div className="absolute -left-[18.5px] top-1.5 w-2 h-2 rounded-full bg-indigo-500 border-2 border-white ring-2 ring-indigo-100 shadow-xs"></div>
                              <div className="text-xs">
                                <span className="font-extrabold text-indigo-950 block mb-0.5">{dateAndType}</span>
                                <span className="text-gray-600 leading-relaxed font-semibold block bg-slate-50/50 p-2.5 rounded-xl border border-slate-100/50">{detail}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-5 px-4 bg-[#F8F9FA] rounded-xl border border-dashed border-slate-200/80">
                    <span className="inline-block p-2 bg-indigo-50/30 text-indigo-400 rounded-full mb-2 border border-indigo-100/40">
                      <User className="w-5 h-5 text-indigo-450" />
                    </span>
                    <p className="text-[11px] text-gray-400 font-bold leading-relaxed">
                      当前暂未指定学员档案信息
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 leading-normal max-w-sm mx-auto">
                      请在上方选择指定学员（如王小丽、肖晓或李丽等），系统将自动加载其专注力阶段、核心痛点及多项历史跟进档案，以便AI生成精确跟进话术策略。
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* AI Problem Assistant Conversation History */}
            {problemHistory.length > 0 && (
              <section className="bg-white rounded-2xl p-4.5 shadow-sm border border-slate-100/70 space-y-3.5 mb-2.5">
                <div className="flex items-center justify-between border-b border-slate-50 pb-2 mb-1">
                  <div className="flex items-center space-x-2 text-indigo-950 text-xs font-black tracking-wider">
                    <History className="w-4 h-4 text-indigo-500" />
                    <span>AI跟进对话历史</span>
                  </div>
                  <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-full font-bold">
                    已自动持久化聊天记录
                  </span>
                </div>

                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  {problemHistory.map((item) => {
                    const isUser = item.sender === 'user';
                    return (
                      <div key={item.id} className={cn("flex flex-col space-y-1.5", isUser ? "items-end" : "items-start")}>
                        <div className="text-[10px] text-gray-400 font-bold px-1.5 flex items-center gap-1">
                          {isUser ? (
                            <>
                              <span>跟进导师</span>
                              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                            </>
                          ) : (
                            <>
                              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              <span>AI学员助手</span>
                            </>
                          )}
                        </div>

                        <div className={cn(
                          "max-w-[90%] rounded-2xl p-3 text-xs leading-relaxed shadow-xs",
                          isUser 
                            ? "bg-indigo-600 text-white font-semibold rounded-tr-xs animate-fade-in" 
                            : "bg-slate-50 text-slate-800 border border-slate-100 rounded-tl-xs space-y-3"
                        )}>
                          <div className="whitespace-pre-line font-bold leading-relaxed">{item.text}</div>
                          
                          {/* If the AI response contains detail analysis / strategies */}
                          {!isUser && item.analysis && (
                            <div className="space-y-3.5 border-t border-slate-200/50 pt-2.5 mt-2.5">
                              <div className="space-y-1">
                                <div className="text-[10px] text-indigo-600 font-black tracking-wide flex items-center gap-1 uppercase">
                                  <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                                  <span>AI 深度洞察</span>
                                </div>
                                <p className="text-[11px] text-gray-700 leading-relaxed font-bold bg-white p-3 rounded-xl border border-indigo-50 shadow-xs">
                                  {item.analysis}
                                </p>
                              </div>

                              <div className="space-y-3 pt-1.5">
                                <div className="text-[10px] text-emerald-600 font-black tracking-wide flex items-center gap-1 uppercase">
                                  <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                                  <span>高成效跟进策略话术</span>
                                </div>
                                
                                {item.scripts && item.scripts.length > 0 ? (
                                  item.scripts.map((sc, scIdx) => (
                                    <div key={scIdx}>
                                      <ScriptSection 
                                        title={sc.title} 
                                        content={sc.content}
                                      />
                                    </div>
                                  ))
                                ) : (
                                  <>
                                    <ScriptSection 
                                      title="1. 破冰共情，卸除防御心理" 
                                      content="“姐，非常理解您今天跟我说孩子这些状态时的揪心和疲劳。孩子之所以现在一看见家庭学习就抵触，其实是因为大脑对辅导产生了条件反射性的保护 and 回抽，不是他不听话上进。先别逼着他做，这段时间，我们跟他不谈专注，只聊今天在学校开不开心，把氛围温度拉回安全线。”"
                                    />
                                    <ScriptSection 
                                      title="2. 系统性溯源与归因，获得支持" 
                                      content="“孩子抗议是因为觉得每次写作业都是被大人催逼和强加的，主观感丢失了。而扶小鹰脑电设备恰恰是为了把主动权还给孩子，让机器以游戏反馈告诉他累不累、专不专注，解除家长的‘裁判’身份。我们要向孩子说：‘小宝，这是高科技测能量的，咱们是在和脑电设备做互动，看看脑部专注肌能开几格思维赛车！’”"
                                    />
                                    <ScriptSection 
                                      title="3. 引导实操破局建议" 
                                      content="一、全家签订‘快乐专注契约’，每天只使用脑交互思维游戏15分钟，承诺玩完不加任何教训指责。\n二、引导家长做一次专注力的‘非学习功能观测’，多表扬孩子脑子高度放松的图谱波状态，赞赏其身心舒展，大幅拉升孩子获得感。"
                                    />
                                  </>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {/* Typing/Analyzing States */}
                  {status === 'analyzing' && (
                    <div className="flex flex-col space-y-1 items-start animate-pulse">
                      <div className="text-[10px] text-gray-400 font-bold ml-1.5 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        <span>AI学员助手</span>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-xs p-3 text-xs flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
                        <span className="text-gray-400 pl-1 text-[11px] font-bold animate-pulse">AI正在深度融合跟进档案并计算分析……</span>
                      </div>
                    </div>
                  )}

                  {(status === 'revealing_analysis' || status === 'finalizing') && (
                    <div className="flex flex-col space-y-1 items-start animate-pulse">
                      <div className="text-[10px] text-gray-400 font-bold ml-1.5 flex items-center gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        <span>AI学员助手</span>
                      </div>
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-xs p-3 text-xs flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
                        <span className="text-gray-400 pl-1 text-[11px] font-bold animate-pulse">正在为您精准定制破共情与转化方案……</span>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Submission Input (提交区域) */}
            {renderSubmitArea()}

            {/* User Analysis (用户分析 conclusions) */}
            {!isFromMemberCard && (status === 'analyzing' || status === 'revealing_analysis' || status === 'supplementary' || status === 'finalizing' || status === 'complete') && (
              <section className="bg-white rounded-2xl p-5 shadow-sm space-y-3 relative overflow-hidden border-l-4 border-indigo-5050 border-l-indigo-500">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    <span>用户分析</span>
                  </div>
                  <span className="text-[10px] text-gray-400">结合用户档案深度分析结论</span>
                </div>
                
                <div className="min-h-[60px]">
                  {status === 'analyzing' && (
                    <div className="flex items-center space-x-2 text-xs text-gray-400 animate-pulse">
                      <div className="w-1 h-1 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-1 h-1 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-1 h-1 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.4s' }} />
                      <span>AI正在深度融合跟进档案并计算分析……</span>
                    </div>
                  )}
                  
                  {(status === 'revealing_analysis' || status === 'supplementary' || status === 'finalizing' || status === 'complete') && (
                    <TypewriterText 
                      delay={0}
                      onComplete={() => { 
                        if (status === 'revealing_analysis') {
                          setStatus('finalizing'); 
                          setTimeout(() => {
                            setStatus('complete');
                          }, 1200);
                        }
                      }}
                      text={`针对本次提交的“${inputText || '用户写作业抗拒'}”跟进问题，结合该学员的特定档案（档案完善度约为：${selectedMemberName !== '暂不指定' ? (actualProfile?.completeness || 40) : 40}%）：该用户属于典型的由于过去挫败导致的“辅导焦虑型”家长。虽然家长自身很迫切期望看到孩子提高专注，却在日常相处里采取了压抑 and 强迫机制，使得原本就极其敏感的孩子采取深度抵触甚至自我屏蔽。目前急需要做的是家长先撤销施压对立，重树安全联络，并在无冲突情况下提供脑科学赋能。`}
                    />
                  )}
                </div>
              </section>
            )}

            {/* Customized Communication Follow up Strategy (定制沟通跟进策略) */}
            {!isFromMemberCard && (status === 'finalizing' || status === 'complete') && (
              <section className="bg-white rounded-2xl p-5 shadow-sm space-y-6 relative border border-green-100">
                <div className="flex items-center space-x-2 text-emerald-600 font-bold text-sm">
                  <MessageSquare className="w-4 h-4 text-emerald-500" />
                  <span>定制沟通跟进策略</span>
                </div>

                <div className="min-h-[100px] space-y-6">
                  {status === 'finalizing' ? (
                    <div className="flex items-center space-x-2 text-xs text-gray-400 animate-pulse">
                      <div className="w-1 h-1 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-1 h-1 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.2s' }} />
                      <div className="w-1 h-1 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0.4s' }} />
                      <span>正在构建多向关系破解及跟进回复方案...</span>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="text-xs text-gray-500 font-black tracking-wide border-b border-gray-50 pb-2">高成效解离话术方案</div>
                      
                      <ScriptSection 
                        title="1. 破冰共情，卸除防御心理" 
                        content="“姐，非常理解您今天跟我说孩子这些状态时的揪心和疲劳。孩子之所以现在一看见家庭学习就抵触，其实是因为大脑对辅导产生了条件反射性的保护 and 回抽，不是他不听话上进。先别逼着他做，这段时间，我们跟他不谈专注，只聊今天在学校开不开心，把氛围温度拉回安全线。”"
                      />
                      <ScriptSection 
                        title="2. 系统性溯源与归因，获得支持" 
                        content="“孩子抗议是因为觉得每次写作业都是被大人催逼和强加的，主观感丢失了。而扶小鹰脑电设备恰恰是为了把主动权还给孩子，让机器以游戏反馈告诉他累不累、专不专注，解除家长的‘裁判’身份。我们要向孩子说：‘小宝，这是高科技测能量的，咱们是在 and 脑电设备做互动，看看脑部专注肌能开几格思维赛车！’”"
                      />
                      <ScriptSection 
                        title="3. 引导实操破局建议" 
                        content="一、全家签订‘快乐专注契约’，每天只使用脑交互思维游戏15分钟，承诺玩完不加任何教训指责。\n二、引导家长做一次专注力的‘非学习功能观测’，多表扬孩子脑子高度放松的图谱波状态，赞赏其身心舒展，大幅拉升孩子获得感。"
                      />

                      <div className="flex space-x-3 pt-4 border-t border-gray-50">
                        <button className="flex-1 py-3 rounded-xl bg-gray-50 flex items-center justify-center space-x-2 text-gray-400 text-xs font-bold hover:bg-emerald-50 hover:text-emerald-600 transition-colors cursor-pointer">
                          <CheckCircle className="w-4 h-4 text-gray-400" />
                          <span>有极大帮助</span>
                        </button>
                        <button className="flex-1 py-3 rounded-xl bg-gray-50 flex items-center justify-center space-x-2 text-gray-400 text-xs font-bold hover:bg-orange-50 hover:text-orange-600 group transition-colors cursor-pointer">
                          <span className="text-[10px] scale-75 font-bold text-gray-400 group-hover:text-current border border-gray-300 rounded-full w-4.5 h-4.5 flex items-center justify-center">✕</span>
                          <span>反馈无用</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}
          </>
        ) : (
          <>
            {/* Submission Input (提交区域) */}
            {renderSubmitArea()}

            {/* Fuxiaoying Companion Q&A Area (扶小鹰问答) */}
            <motion.section 
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-4.5 shadow-md border border-indigo-150 border-indigo-100/70 flex flex-col space-y-4"
            >
              {/* QA Section title indicator */}
              <div className="flex items-center justify-between border-b border-gray-50 pb-3">
                <div className="flex items-center space-x-2 text-indigo-950 font-black text-sm">
                  <Sparkles className="w-4.5 h-4.5 text-amber-500 fill-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
                  <span>扶小鹰智能伴学问答助手</span>
                </div>
                <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-full font-extrabold uppercase">
                  24小时常驻
                </span>
              </div>

              {/* Chat list block */}
              <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                {fuxiaoyingHistory.length === 0 && !fuxiaoyingTyping ? (
                  <div className="text-center py-7 px-4 bg-[#F8F9FA] rounded-xl border border-dashed border-slate-200/80">
                    <span className="inline-block p-2 bg-indigo-50/40 text-indigo-500 rounded-full mb-2">
                      <MessageSquare className="w-5 h-5" />
                    </span>
                    <p className="text-xs text-indigo-950 font-extrabold">有什么可以帮您的？</p>
                    <p className="text-[10px] text-gray-400 mt-1 leading-normal max-w-xs mx-auto">
                      您可以点击下方预置的麦克风生成疑虑，或直接向我咨询扶小鹰设备的核心卖点、家长抗拒话术跟进，或者后期解读分析细节。
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {fuxiaoyingHistory.map((item) => (
                      <div key={item.id} className={cn("flex flex-col space-y-1", item.sender === 'user' ? "items-end" : "items-start")}>
                        <div className={cn("text-[10px] text-gray-400 font-bold", item.sender === 'user' ? "mr-1" : "ml-1")}>
                          {item.sender === 'user' ? '跟进导师' : '扶小鹰AI助手'}
                        </div>
                        <div className={cn(
                          "max-w-[88%] rounded-2xl p-3 text-xs leading-relaxed",
                          item.sender === 'user' 
                            ? "bg-indigo-600 text-white font-semibold rounded-tr-xs" 
                            : "bg-indigo-50/50 text-indigo-950 border border-indigo-100/50 rounded-tl-xs markdown-body"
                        )}>
                          {item.sender === 'assistant' ? (
                            <div className="whitespace-pre-line">{item.text}</div>
                          ) : (
                            item.text
                          )}
                        </div>
                      </div>
                    ))}
                    
                    {fuxiaoyingTyping && (
                      <div className="flex flex-col space-y-1 items-start">
                        <div className="text-[10px] text-gray-400 font-bold ml-1">扶小鹰AI助手</div>
                        <div className="bg-indigo-50/50 text-indigo-950 border border-indigo-100/50 rounded-2xl rounded-tl-xs p-3 text-xs flex items-center space-x-1 animate-pulse">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0s' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
                          <span className="text-gray-400 pl-1 text-[11px]">正在撰写回复策略中...</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Quick Suggestions list */}
              <div className="space-y-2.5 pt-3.5 border-t border-gray-100/80">
                <span className="text-[10px] text-gray-400 uppercase font-black block tracking-wider">快捷追问选项：</span>
                <div className="flex flex-col space-y-2">
                  {[
                    { label: "❓ 设备如何用一键一句话讲透核心卖点？", query: "设备如何一句话讲透核心亮点特色卖点，让家长对脑电波技术产生信赖感？" },
                    { label: "❓ 面对近三千元的高价格，如何攻坚 and 二次挖需？", query: "面对家长嫌弃扶小鹰近三千元的高价格太昂贵问题，有无系统性挖需与说服契机？" },
                    { label: "❓ 购买扶小鹰设备后，附赠哪些高附加值后端服务支持？", query: "购入扶小鹰后，给家长配备什么导师周报解读、规划群辅导、持续上新游戏等高价值后端伴学支持？" }
                  ].map((sug, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => {
                        const userMsg = { sender: 'user' as const, text: sug.query, id: Date.now().toString() };
                        setFuxiaoyingHistory(prev => [...prev, userMsg]);
                        setFuxiaoyingTyping(true);
                        setTimeout(() => {
                          const answer = getFuxiaoyingResponse(sug.query);
                          setFuxiaoyingHistory(prev => [...prev, { sender: 'assistant' as const, text: answer, id: (Date.now() + 1).toString() }]);
                          setFuxiaoyingTyping(false);
                        }, 1500);
                      }}
                      className="w-full text-left font-black text-[11px] bg-slate-50/70 hover:bg-indigo-50/50 text-indigo-950 p-2.5 rounded-xl border border-dashed border-indigo-100 hover:border-indigo-200 transition-all cursor-pointer shadow-xs"
                    >
                      {sug.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Continuous Conversation Text Input Row */}
              <div className="flex items-center space-x-2 bg-slate-50/70 p-2 rounded-xl border border-indigo-100/60 shadow-inner mt-2">
                <input 
                  type="text"
                  placeholder="继续追问顾问助手任何扶小鹰问题 (回车键直接发送)..."
                  className="flex-1 bg-transparent border-0 focus:ring-0 text-xs px-2 focus:outline-hidden text-gray-800 font-bold placeholder:text-gray-400"
                  id="fuxiaoying-interactive-input"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      const el = e.currentTarget;
                      const val = el.value.trim();
                      if (val) {
                        const userMsg = { sender: 'user' as const, text: val, id: Date.now().toString() };
                        setFuxiaoyingHistory(prev => [...prev, userMsg]);
                        setFuxiaoyingTyping(true);
                        el.value = '';
                        setTimeout(() => {
                          const answer = getFuxiaoyingResponse(val);
                          setFuxiaoyingHistory(prev => [...prev, { sender: 'assistant' as const, text: answer, id: (Date.now() + 1).toString() }]);
                          setFuxiaoyingTyping(false);
                        }, 1500);
                      }
                    }
                  }}
                />
                <button
                  onClick={() => {
                    const el = document.getElementById('fuxiaoying-interactive-input') as HTMLInputElement;
                    const val = el?.value?.trim();
                    if (val) {
                      const userMsg = { sender: 'user' as const, text: val, id: Date.now().toString() };
                      setFuxiaoyingHistory(prev => [...prev, userMsg]);
                      setFuxiaoyingTyping(true);
                      if (el) el.value = '';
                      setTimeout(() => {
                        const answer = getFuxiaoyingResponse(val);
                        setFuxiaoyingHistory(prev => [...prev, { sender: 'assistant' as const, text: answer, id: (Date.now() + 1).toString() }]);
                        setFuxiaoyingTyping(false);
                      }, 1500);
                    }
                  }}
                  className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center justify-center cursor-pointer transition-all active:scale-95 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.section>
          </>
        )}

      </div>
    </div>
  );
}

function TypewriterText({ text, delay = 0, onComplete }: { text: string; delay?: number; onComplete?: () => void }) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayText(text.slice(0, index));
      index += 2; 
      if (index > text.length) {
        clearInterval(interval);
        setIsComplete(true);
        if (onComplete) onComplete();
      }
    }, 20);
    return () => clearInterval(interval);
  }, [text, delay]);

  return (
    <motion.p 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-xs leading-relaxed text-gray-700 font-bold whitespace-pre-wrap"
    >
      {displayText}
      {!isComplete && <span className="inline-block w-1 h-4 bg-indigo-500 ml-0.5 animate-pulse" />}
    </motion.p>
  );
}

function Selector({ value, placeholder, options, onSelect, suffix }: { value: string; placeholder: string; options: string[]; onSelect: (v: string) => void; suffix?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button 
        onClick={() => setOpen(!open)}
        className={cn(
          "px-2.5 py-1.5 rounded-lg bg-gray-50 border border-gray-100 text-xs min-w-[45px] flex items-center justify-between transition-all cursor-pointer hover:bg-gray-100",
          value ? "text-indigo-600 font-black border-indigo-200 bg-indigo-50" : "text-gray-400"
        )}
      >
        <span>{value || placeholder}</span>
        {suffix && !value && <span className="ml-0.5">{suffix}</span>}
        <ChevronLeft className="-rotate-90 w-3 h-3 ml-1 text-slate-400" />
      </button>
      
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute bottom-full mb-2 left-0 w-36 bg-white shadow-2xl rounded-xl border border-gray-150 z-40 py-2 scrollbar-hide max-h-40 overflow-y-auto"
          >
            {options.map(opt => (
              <button 
                key={opt}
                onClick={(e) => { 
                  e.stopPropagation();
                  onSelect(opt); 
                  setOpen(false); 
                }}
                className="w-full px-3 py-1.5 text-xs text-left hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-pointer font-bold duration-75 text-gray-700"
              >
                {opt}{suffix || ''}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ScriptSection({ title, content }: { title: string; content: string }) {
  return (
    <div className="space-y-2 group">
      <div className="flex justify-between items-center bg-indigo-50/20 p-1.5 rounded-xl border border-indigo-100/30">
        <h4 className="text-xs font-black text-gray-950 px-1">{title}</h4>
        <button 
          onClick={() => navigator.clipboard.writeText(content)}
          className="p-1.5 rounded-lg text-indigo-500 bg-indigo-50 hover:bg-indigo-100 active:scale-95 transition-all flex items-center space-x-1 cursor-pointer"
        >
          <Copy className="w-3 h-3" />
          <span className="text-[10px] font-black">复制本段话术</span>
        </button>
      </div>
      <div className="bg-[#F8F9FA] p-4 rounded-xl border border-gray-50 hover:border-indigo-100 transition-colors">
        <p className="text-xs text-slate-800 leading-relaxed font-bold whitespace-pre-wrap italic">
          “{content}”
        </p>
      </div>
    </div>
  );
}
