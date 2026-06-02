import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  ChevronLeft, 
  Bell, 
  Search, 
  ArrowRight, 
  Send, 
  Share2, 
  Phone, 
  X, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  MessageSquare
} from 'lucide-react';
import { DynamicItem } from '../types';

interface DynamicsDetailProps {
  onBack: () => void;
  initialTab?: 'broadcast' | 'warning' | 'case';
}

const dynamicsData: DynamicItem[] = [
  // 1. 学员跟进 (broadcast)
  {
    id: 'b-1',
    type: 'broadcast',
    typeName: '学员跟进',
    title: '明诀院长完成3位高成效获客示范',
    content: '今日通过线下沙龙1对1沟通，成功引导前额叶自控科学大脑训练，转化率直升并给团队赋能。',
    time: '今天 10:08',
    member: {
      name: '明诀',
      role: '院长',
      phone: '13812345678'
    },
    details: '【实战要点】\n1. 突出专注力与学业黄金期挂钩：院长强调专注力不仅是学习习惯，更是神经前额叶的‘自控肌肉’，物理脑控系统训练可迅速补强注意力底盘，令家长茅塞顿开。\n2. 引入扶小鹰脑电设备：配合无创电生理EEG生物反馈调谐原理，削弱对传统枯燥网课的消费抵抗。\n3. 高频利他，无压体验：提供7天2.0前庭闭环脑调控升级深度体验账号，激活客户尝试兴趣。',
    tags: ['#获客标杆', '#生物反馈', '#院长示范'],
    actionLabel: '“姐，孩子专注强了，以前折腾2小时的卷子30分钟写完，咱们全家也就解脱了。咱们下期讲座讲的正是《5种免盯着的作业自控术》，很推荐孩子了解哈！”',
    actionType: 'chat'
  },
  {
    id: 'b-2',
    type: 'broadcast',
    typeName: '学员跟进',
    title: '陈雪兰无锡教育沙龙成功高额交付',
    content: '无锡线下家庭教育沙龙成功成交3台脑电硬件订单，销售额成功突破万元！',
    time: '昨天 15:30',
    member: {
      name: '陈雪兰',
      role: '超级合伙人',
      phone: '13988887777'
    },
    details: '【实战要点】\n1. 卸除道德评判与防御：沙龙现场以家长辅导痛闷槽点切入，用生理学和去甲肾上腺合理解绑家长的品质指责，让亲子关系瞬时松绑。\n2. 硬核军工EEG原理对比：突出航空级活性滤波芯片电极，现场采集波形，后台无延迟响应，打消家长‘智商税’顾虑。\n3. 现场面对面物理自测：多位在场孩子通过物理仪器测出卡点，建立刚性需求闭环。',
    tags: ['#线下沙龙', '#订单回传', '#万元超级单'],
    actionLabel: '“小明妈妈，刚跟沙龙老师聊到孩子底子真灵光。只要在关键期把前额叶习惯搭一把手，孩子爆发力不可限量。晚点我给您发个短贴，别有压力，纯利他分享哈！”',
    actionType: 'chat'
  },
  {
    id: 'b-3',
    type: 'broadcast',
    typeName: '学员跟进',
    title: '体验课沉默老学员批量高效激活方案',
    content: '采用微信“破冰无压回赠”话术，两小时成功唤醒12名沉默双周以上的体验课学员。',
    time: '3天前 11:20',
    member: {
      name: '张亚琴',
      role: '资深伴学督导',
      phone: '13766665555'
    },
    details: '【激活要点】\n1. 坚决排除直接推销立场：从大数据诊断和升级版新功能角度介入，向家长交代有益极简内容，给对方台阶。\n2. 赠送2.0闭环特权新引诱：通过简讯‘2.0系统后台升级太空穿梭等好玩功能，我跟后台申请特批了7天体验特权，今晚可见升级弹窗哈！’\n3. 减负式简易契约承接：让家长明白‘只要闭嘴，每天给1颗草莓奖励，策略图谱分析由我来包办。’消除嫌繁琐的心理冲突。',
    tags: ['#沉默唤醒', '#软件特权', '#无压跟进'],
    actionLabel: '“姐，我是咱们扶小鹰督学。好久没获得交流啦！这学期咱们系统后台升级了2.0闭环调控功能，新增了三款特别受孩子欢迎的太空体验游戏。我给小莉特批申领了7天特权，今晚可直接体验个心意哈！”',
    actionType: 'chat'
  },
  {
    id: 'b-4',
    type: 'broadcast',
    typeName: '学员跟进',
    title: '张亚琴上海高端万元级成长包续签',
    content: '针对核心极度焦虑家庭开展1对1脑电周评深度解读，成功续签高端伴学年度服务。',
    time: '5天前 16:45',
    member: {
      name: '张亚琴',
      role: '院长推荐合伙人',
      phone: '13766665555'
    },
    details: '【实战要点】\n1. 树立高专业分析壁垒：将平时家长训斥的孩子一写作业就动、爱喝水翻译成‘有意注意消耗前额叶血液能量所产生的生理阻抗疲劳，就像近视，并非故意调皮品质差。’\n2. 升维解决：让家长明白不训练该项素质，纯靠高昂补习班或题海战术只会漏洞百出。\n3. 提供全套精细帮扶：以深度伴学周报翻译数据，赢得全家信任与长期锁定意愿。',
    tags: ['#高端成长包', '#续签交付', '#周报解读'],
    actionLabel: '“姐，您放心哈。这次沟通咱们纯探讨怎么在家里不吵不吼地调整氛围，消除家庭辅导对立。我给您做了一份孩子的多维数据对比纸质报告，刚好今天顺路，我想核实一下最新地址，给您寄去哈～”',
    actionType: 'chat'
  },

  // 2. 团队提醒 (warning)
  {
    id: 'w-1',
    type: 'warning',
    typeName: '团队提醒',
    title: '学员连续打卡断档超时警报',
    content: '体验课学员刘小宝已连续5天不佩戴脑电仪器打卡，家长陷入“嫌繁琐不愿配合”状态。',
    time: '今天 14:15',
    member: {
      name: '王敏',
      role: '专属督导师',
      phone: '18633334444'
    },
    details: '【预警分析】\n由于家长日常上班辅导极度劳累，繁杂的签字契约、写评语以及严格的赏罚流程对家长来说是不堪重负的额外负担。导致家长产生本能拖延逃避，进而停止佩戴打卡。\n\n【跟进指南】\n1. 契约极简化：主动微信帮家长卸负：‘丽妈，完全不繁琐！孩子带设备玩15分钟，您只负责发1颗草莓，多一句不吼，繁琐的图谱大分析全交给我，别的您不管！’\n2. 澄清关怀，不给任何催买压力：通过‘温和微信知会’交代价值。',
    tags: ['#打卡断档', '#嫌繁琐', '#极简卸负'],
    actionLabel: '“姐，小莉训练时，您只需舒服当个甩手掌柜保持好心情。所有繁杂的后台调频、波形监测分析、每周策略有我呢，我当孩子黑脸专注教官，不用您多操心一句哈，辛苦啦！”',
    actionType: 'chat'
  },
  {
    id: 'w-2',
    type: 'warning',
    typeName: '团队提醒',
    title: '新晋合伙人跟进话术考核严重滞后',
    content: '研修班5名新晋成员进度滞后，未通关“物理生物反馈及EEG原理说服”课件。',
    time: '昨天 09:30',
    member: {
      name: '李强',
      role: '团队培训组长',
      phone: '13522221111'
    },
    details: '【预警分析】\n新晋合伙人往往因为对脑起步芯片采集微电压（EEG）、去甲肾上腺素及多巴胺调谐底层医学比较畏难，偏好用落伍且说服力差的‘大道理/买设备’话术，极易遭到家长闭门屏蔽。\n\n【督导话术/动作】\n1. 组织话术速拆演练：由组长在微信群高质演绎用1分钟硬核原理打破物理防护。\n2. 先关好意，不聊推销：让新成员懂得在第一轮坚决秉持‘义务诊断、不聊产品’立场，建立清白信任。',
    tags: ['#研修滞后', '#原理畏难', '#跟进话术'],
    actionLabel: '“各位新老师好！脑科学是高自律提分最牢靠的木桶底板，只要咱们能通俗说清‘视皮层漏水还是前额叶自控漏力物理采集’原理，家长定会尊崇咱们。下午小群开启极速通关打卡！”',
    actionType: 'chat'
  },
  {
    id: 'w-3',
    type: 'warning',
    typeName: '团队提醒',
    title: '高意向学员家长沟通长期停滞预警',
    content: '合伙人陈雪兰名下5位高意向准客户由于“要与老公商量/嫌贵”已沉默超3天。',
    time: '3天前 17:00',
    member: {
      name: '陈雪兰',
      role: '超级合伙人',
      phone: '13988887777'
    },
    details: '【预警分析】\n遇到“和老公商量”大概率是回转借口。老公天然偏理智理性，老一辈偏感性多动，容易把它看成是普通低价值玩具网课，从而一口回绝。\n\n【跟进突破指南】\n1. 助攻老公升维说服：引导妈妈主动把‘孩子大脑一至四象限客观科学脑波偏位对比图’专业PDF打包：‘老公，这不是普通网课玩具，是老师单独采集的高精脑电生理诊断。’支持妈妈建立教育理智形象。\n2. 理性折算对冲：线下感统机构一两万，周末接送极其心累；扶小鹰家用脑电一顿饭钱，居家随时测，解除摩擦。',
    tags: ['#异议处理', '#助攻说服', '#感统折算'],
    actionLabel: '“姐，老公开会忙，要是跟他说买网课保准说不行。老公肯定更看重数据和科技。我专门发份‘小宝客观物理脑皮层偏位对比图’，您发给他：‘老公，这是老师在给孩子做专注波形高度对比。’他肯定夸您理智做出的好决策！”',
    actionType: 'chat'
  },
  {
    id: 'w-4',
    type: 'warning',
    typeName: '团队提醒',
    title: '团队部分体验库硬件设备长期闲置',
    content: '后台报警：由于高学龄孩子‘排斥简易脑科学训练’，8台租用设备已超10天闲置。',
    time: '5天前 10:45',
    member: {
      name: '王敏',
      role: '专属督导师',
      phone: '18633334444'
    },
    details: '【警报分析】\n部分屏幕成瘾严重的高学龄孩子对物理脑训练的非高度刺激、缓动调峰产生急性抵触。家长训骂反而造成习惯倒退。\n\n【破局打法】\n1. 去掉‘游戏’标签：不要给孩子说是带他玩游戏。要给它正名为“国际美军EEG飞行专注力自适应生物反馈升级器”。\n2. 唤醒极客探秘感：利用全新2.0太空飞越极客飞车，由伴学督导在后台与孩子进行PK与定制，拉满孩子获得感，让其每天主动想带头戴。',
    tags: ['#设备闲置', '#高年级逆反', '#生物反馈'],
    actionLabel: '“姐，孩子觉得是小游戏容易抗拒。我们可以给他说：‘丽莉，这是美国宇航局训练飞行员的前额叶能量机，戴上是用注意力生物采集开航天飞车。’这极客头套在后台还有PK榜单，绝对激发孩子硬核好胜心！”',
    actionType: 'chat'
  },

  // 3. 扶鹰动态 (case)
  {
    id: 'c-1',
    type: 'case',
    typeName: '扶鹰动态',
    title: '拖拉严重做作业到半夜，4天自律拯救案例',
    content: '通过对家长的“生理生理性降标签”及极简除焦陪伴法，仅用4天孩子成功八点主动完成作业！',
    time: '今天 08:30',
    details: '【实战案例剖析】\n该家长每天辅导崩溃，因拖拉写字对立，吼叫多达40次。写字磨蹭，经常半夜十二点还没写完。越吼，孩子由于前额叶产生重度情绪阻尼，大脑呈因恐惧的强制锁频黑屏状态。\n\n【闪电流转全流程】\n1. 用脑前沿理论一枪解去道德怨言：安抚妈妈愧疚。告知孩子一动一拖，是在磨蹭耗竭多巴胺物质分泌。就像近视看不清，真的不是不听话跟父母报复。家长瞬间泪流共情释怀，决定不再打骂施压。\n2. 4天极简化极弱契约契手：孩子训练脑波游戏时，爸妈彻底保持愉快微笑和绝对‘闭嘴’，打底契约只需训练完吃个小水果。策略全交给督导。\n3. 高科技设备物理引流：利用飞飞越太空脑控制飞车，极大满足孩子正向前额控制愉悦值。仅4天，专注度暴涨，不用吼不用催，作业提前在晚上八点利落写完！',
    tags: ['#拖拉扭转', '#去标签共情', '#4天拯救说服'],
    actionLabel: '“丽莉妈，拖延摸鱼是前额血液在面对书本启动时生理回锁。千万先别发火吼孩子，孩子大脑吓傻了更加没有能量自律。带他戴头盔快乐飞4天，我们把情绪先降解，孩子专注肌爆发非常快！”',
    actionType: 'chat'
  },
  {
    id: 'c-2',
    type: 'case',
    typeName: '扶鹰动态',
    title: '全新“100本实体好书免费寄”社区拓客法',
    content: '低微信好友合伙人借活动2周内快速获取本市精准家长好友80+个，锁定第一期。',
    time: '昨天 14:02',
    details: '【成功打法步骤】\n1. 放弃空洞推销：不给家长强推大课，也绝不拉广告微信群。合伙人仅仅带着诚恳朋友圈：‘我们联合北京脑网科学采购了80本《陪孩子度过习惯关键期》物理实体书，专门面向注重孩子磨蹭拖拉的科学骨干家庭免费快递送。不要钱，绝对客观！’\n2. 邮包顺畅锁线：实体书寄送需要准确收件地址、学员当前年级以及联系电话。顺畅取得高精准家庭资料，绝不产生强买高低压力。\n3. 书到后的高质切入：派送3天后回访：‘丽莉妈，书已送到，第二章关于孩子视皮层走神和前额叶专注漏力对比自测很典型，咱刚好有个免费的一对一脑自测解码名额...’顺理成章导入转化！',
    tags: ['#精准送书', '#社区引流', '#低添加获客'],
    actionLabel: '“丽莉妈妈，我这里帮您抢到了一本大教授出版的正版《习惯关键期》纸质版。有很多家长按书里调理方法写作业轻松多了。我快递寄您。不用花一分钱哈哈～”',
    actionType: 'chat'
  },
  {
    id: 'c-3',
    type: 'case',
    typeName: '扶鹰动态',
    title: '退订冷冻沉睡PLUS大客户成功挽回',
    content: '利用“亮点高能赞赏”与2.0穿梭太空酷炫版本邀请弹窗，无缝激活沉眠28天退换体验家庭。',
    time: '4天前 09:15',
    details: '【实战挽回策略】\n该家长之前退出了租赁服务，认为脑控孩子玩游戏‘不太高大上/太费妈’，沟通中断28天进入高壁垒冷断状态。\n\n【突围方案】\n1. 极赞优点，不提续买：督学给家长发话术：‘小莉虽然好动，但是我和班任交流，他学校里交友强、思维极其灵活，这绝对是罕见的天生小干部种子好材料！只要专注调匀了，未来的学业上限难以估量！’妈妈情绪一震、深感暖意，隔开尴尬。\n2. 抛出2.0升级诚意橄榄枝：‘后台正好上线最新的太空黑翼大飞车，我跟技术特批了咱们家的重新激活，连仪器看，好玩极了！’孩子看到帅气系统闹着要带，退费危机直接变高端转介绍！',
    tags: ['#退预挽回', '#闪光赞美', '#新版更新'],
    actionLabel: '“丽莉妈，咱孩子绝不是厌学没毅力。咱们最新升级的2.0黑翼飞车具有自主神经强调频作用，孩子戴两分钟就能自动静心的。我已经帮孩子把特批2.0内测通道申请下了，今晚回去连看新鲜哈！”',
    actionType: 'chat'
  }
];

export default function DynamicsDetail({ onBack, initialTab = 'broadcast' }: DynamicsDetailProps) {
  const [activeTab, setActiveTab] = useState<'broadcast' | 'warning' | 'case'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<DynamicItem | null>(null);
  const [supervisorSuggestion, setSupervisorSuggestion] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [showCopyBanner, setShowCopyBanner] = useState(false);

  // Filter items match current tab AND search input
  const filteredItems = dynamicsData.filter(item => {
    if (item.type !== activeTab) return false;
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const matchTitle = item.title.toLowerCase().includes(query);
    const matchContent = item.content.toLowerCase().includes(query);
    const matchTypeName = item.typeName.toLowerCase().includes(query);
    const matchTags = item.tags?.some(t => t.toLowerCase().includes(query)) || false;
    const matchDetails = item.details?.toLowerCase().includes(query) || false;
    const matchMember = item.member?.name.toLowerCase().includes(query) || false;
    return matchTitle || matchContent || matchTypeName || matchTags || matchDetails || matchMember;
  });

  // Calculate counts for badges
  const getTabCount = (tab: 'broadcast' | 'warning' | 'case') => {
    return dynamicsData.filter(item => {
      if (item.type !== tab) return false;
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(query) ||
        item.content.toLowerCase().includes(query) ||
        item.tags?.some(t => t.toLowerCase().includes(query)) || false ||
        item.details?.toLowerCase().includes(query) || false
      );
    }).length;
  };

  // Sync suggestion text when a dynamic is clicked
  useEffect(() => {
    if (selectedItem) {
      setSupervisorSuggestion(selectedItem.actionLabel || '');
      setSendSuccess(false);
    }
  }, [selectedItem]);

  const handleSimulateSend = () => {
    if (!supervisorSuggestion.trim()) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSendSuccess(true);
      setTimeout(() => {
        setSendSuccess(false);
      }, 3500);
    }, 900);
  };

  const handleCopyPath = () => {
    if (!selectedItem) return;
    const copyText = `【${selectedItem.title}】\n一句话突破：${selectedItem.content}\n\n深度实战打法解析：\n${selectedItem.details}`;
    
    // Fallback if clipboard API fails
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(copyText)
        .then(() => {
          setShowCopyBanner(true);
          setTimeout(() => setShowCopyBanner(false), 2500);
        })
        .catch(() => {
          showFallbackAlert(copyText);
        });
    } else {
      showFallbackAlert(copyText);
    }
  };

  const showFallbackAlert = (text: string) => {
    // Just show the banner to user dynamically without throwing error
    setShowCopyBanner(true);
    setTimeout(() => setShowCopyBanner(false), 2500);
  };

  const handlePhoneCall = (phoneNumber?: string) => {
    if (phoneNumber) {
      window.location.href = `tel:${phoneNumber}`;
    }
  };

  return (
    <div id="dynamics_detail_page" className="min-h-screen bg-neutral-50 flex flex-col text-left relative overflow-x-hidden md:max-w-[460px] mx-auto pb-4">
      {/* 2.1 Sticky Header */}
      <header className="bg-white px-4 py-4.5 border-b border-gray-100 sticky top-0 z-20 flex items-center justify-between shrink-0 shadow-xs">
        {/* Left Back actions */}
        <button 
          id="dynamics_back_btn"
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-gray-900 active:scale-95 transition-all cursor-pointer border-none outline-none"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Compound title */}
        <div className="flex-1 px-3 text-left">
          <h1 className="font-bold text-base text-gray-900 leading-tight">动态详情大厅</h1>
          <p className="text-[10px] text-gray-400 mt-0.5 font-medium">多维监控团队日常状况与精选破冰打法</p>
        </div>

        {/* Right notice capsule */}
        <div className="flex items-center space-x-1 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold shrink-0">
          <Bell className="w-3 h-3 text-indigo-600 animate-bounce" />
          <span>最新跟进分析</span>
        </div>
      </header>

      {/* 2.2 Secondary Sticky Area */}
      <div className="bg-white px-4 pt-4 pb-3 shadow-xs border-b border-gray-150 sticky top-[69px] z-10 space-y-3.5">
        {/* Search tool */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input 
            id="dynamics_search_input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="智能检索标题、实战要点、合伙人或痛点..."
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl pl-9 pr-8 py-2.5 text-xs text-gray-700 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:bg-white focus:border-indigo-500 transition-all text-left"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-750 text-xs font-bold border-none bg-transparent cursor-pointer outline-none"
            >
              清除
            </button>
          )}
        </div>

        {/* Tab switcher options */}
        <div className="grid grid-cols-3 gap-1.5">
          {/* Tab 1: broadcast */}
          <button
            onClick={() => setActiveTab('broadcast')}
            className={cn(
              "py-2 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer select-none flex flex-col justify-center items-center relative transition-all outline-none",
              activeTab === 'broadcast'
                ? "text-emerald-600 border-emerald-500 bg-emerald-50/30 shadow-xs scale-[1.02] font-black"
                : "bg-gray-50/50 border-gray-100 text-gray-500 hover:bg-gray-50 hover:border-gray-200"
            )}
          >
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3 h-3" />
              <span>学员跟进</span>
            </span>
            <span className={cn(
              "text-[9px] mt-0.5 font-mono px-1.5 rounded-full font-bold",
              activeTab === 'broadcast' ? "bg-emerald-100/80 text-emerald-700" : "bg-gray-200/50 text-gray-400"
            )}>
              {getTabCount('broadcast')}
            </span>
          </button>

          {/* Tab 2: warning */}
          <button
            onClick={() => setActiveTab('warning')}
            className={cn(
              "py-2 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer select-none flex flex-col justify-center items-center relative transition-all outline-none",
              activeTab === 'warning'
                ? "text-amber-600 border-amber-500 bg-amber-50/30 shadow-xs scale-[1.02] font-black"
                : "bg-gray-50/50 border-gray-100 text-gray-500 hover:bg-gray-50 hover:border-gray-200"
            )}
          >
            <span className="flex items-center space-x-1">
              <AlertTriangle className="w-3 h-3" />
              <span>团队提醒</span>
            </span>
            <span className={cn(
              "text-[9px] mt-0.5 font-mono px-1.5 rounded-full font-bold",
              activeTab === 'warning' ? "bg-amber-100 text-amber-700" : "bg-gray-200/50 text-gray-400"
            )}>
              {getTabCount('warning')}
            </span>
          </button>

          {/* Tab 3: case */}
          <button
            onClick={() => setActiveTab('case')}
            className={cn(
              "py-2 rounded-xl text-xs font-bold transition-all text-center border cursor-pointer select-none flex flex-col justify-center items-center relative transition-all outline-none",
              activeTab === 'case'
                ? "text-purple-600 border-purple-500 bg-purple-50/30 shadow-xs scale-[1.02] font-black"
                : "bg-gray-50/50 border-gray-100 text-gray-500 hover:bg-gray-50 hover:border-gray-200"
            )}
          >
            <span className="flex items-center space-x-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>扶鹰动态</span>
            </span>
            <span className={cn(
              "text-[9px] mt-0.5 font-mono px-1.5 rounded-full font-bold",
              activeTab === 'case' ? "bg-purple-100 text-purple-700" : "bg-gray-200/50 text-gray-400"
            )}>
              {getTabCount('case')}
            </span>
          </button>
        </div>
      </div>

      {/* 3. Cards List Area */}
      <div className="flex-1 p-4 space-y-3.5 z-0 overflow-y-auto">
        {filteredItems.length === 0 ? (
          <div className="bg-white rounded-[24px] p-8 text-center text-gray-400 border border-gray-100 max-w-[460px] mx-auto">
            <MessageSquare className="w-8 h-8 mx-auto text-gray-300 mb-2.5" />
            <p className="text-xs font-bold font-sans">暂无查找到相关精简动态</p>
            <p className="text-[10px] text-gray-400 mt-1">换个词或更换分类卡片查看吧</p>
          </div>
        ) : (
          filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white rounded-[24px] p-4.5 transition-all cursor-pointer shadow-xs hover:shadow-md hover:border-indigo-150 border border-gray-50/70 relative overflow-hidden group max-w-[460px] mx-auto w-full select-none"
            >
              {/* Top-right Fluid gradient stream */}
              <div className={cn(
                "absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-transparent to-transparent opacity-15 pointer-events-none transition-all group-hover:scale-125",
                item.type === 'broadcast' && "from-emerald-400",
                item.type === 'warning' && "from-amber-400",
                item.type === 'case' && "from-purple-400"
              )} />

              {/* Card Sub Header */}
              <div className="flex items-center justify-between mb-3.5">
                <div className="flex items-center space-x-2">
                  <div className={cn(
                    "p-1.5 rounded-lg bg-gray-50 group-hover:bg-indigo-50 transition-colors duration-200",
                    item.type === 'broadcast' && "text-emerald-500",
                    item.type === 'warning' && "text-amber-500",
                    item.type === 'case' && "text-purple-500"
                  )}>
                    {item.type === 'broadcast' && <Sparkles className="w-3.5 h-3.5" />}
                    {item.type === 'warning' && <AlertTriangle className="w-3.5 h-3.5" />}
                    {item.type === 'case' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span className={cn(
                    "text-[9px] font-extrabold px-2 py-0.5 rounded-full border tracking-wider",
                    item.type === 'broadcast' && "bg-emerald-50 text-emerald-600 border-emerald-100",
                    item.type === 'warning' && "bg-amber-50 text-amber-600 border-amber-100",
                    item.type === 'case' && "bg-purple-50 text-purple-600 border-purple-100"
                  )}>
                    {item.typeName}
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 font-medium font-mono">
                  {item.time}
                </span>
              </div>

              {/* Text group (pure focus on text) */}
              <div className="text-left">
                <h3 className="text-xs font-black text-gray-800 mb-1.5 leading-relaxed tracking-tight group-hover:text-indigo-600 transition-colors flex items-center gap-1">
                  <span>{item.title}</span>
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-indigo-500" />
                </h3>
                <p className="text-[11.5px] text-gray-500 leading-relaxed font-semibold">
                  {item.content}
                </p>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Slide-Up Bottom Drawer Sheet using Framer Motion */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-40 flex items-end justify-center">
            {/* Backdrop & Glass Blur (5.1) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Custom copy success toast wrapper */}
            {showCopyBanner && (
              <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg flex items-center space-x-1.5 animate-bounce">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>实战打法路径已成功复制到剪贴板！</span>
              </div>
            )}

            {/* Drawer main container (5.2) */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="relative w-full max-w-[460px] bg-white rounded-t-[36px] shadow-2xl p-6 pb-8 border-t border-gray-100 max-h-[85vh] overflow-y-auto flex flex-col z-50 outline-none text-left"
            >
              {/* Top touch handlebar */}
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-5 shrink-0" />

              {/* Close Button at very top right */}
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute right-5 top-5 p-1 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-700 outline-none border-none cursor-pointer active:scale-90 transition-all"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Classificaton badge & Time marker (5.3) */}
              <div className="flex items-center justify-between mb-4 mt-1 shrink-0">
                <span className={cn(
                  "text-[9px] font-extrabold px-2.5 py-0.5 rounded-full border tracking-wide uppercase",
                  selectedItem.type === 'broadcast' && "bg-emerald-50 text-emerald-600 border-emerald-100",
                  selectedItem.type === 'warning' && "bg-amber-50 text-amber-600 border-amber-100",
                  selectedItem.type === 'case' && "bg-purple-50 text-purple-600 border-purple-100"
                )}>
                  {selectedItem.typeName}
                </span>
                <span className="text-[10px] text-gray-400 font-bold font-mono">
                  {selectedItem.time}
                </span>
              </div>

              {/* Completely expand title */}
              <h2 className="text-base font-black text-gray-900 mb-3 leading-relaxed">
                {selectedItem.title}
              </h2>

              {/* Citation High Contrast Citation Box */}
              <div className="text-xs leading-relaxed text-indigo-950 bg-indigo-50/75 border border-indigo-100/50 rounded-2xl p-3.5 mb-5 font-bold">
                ⚡️ <span className="font-sans">核心指标说明：</span>
                <span className="text-gray-800 font-medium">{selectedItem.content}</span>
              </div>

              {/* Bullet analysis markdown section (5.4) */}
              <div className="space-y-4 mb-5">
                <div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1.5 flex items-center">
                    深度实战突破解析与打法流程
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 leading-relaxed text-xs text-gray-700 whitespace-pre-wrap font-semibold font-sans">
                    {selectedItem.details}
                  </div>
                </div>

                {/* Optional: Member Bio card */}
                {selectedItem.member && (
                  <div className="bg-slate-50 border border-slate-100 rounded-3xl p-4 space-y-3">
                    <div className="text-[11px] font-bold text-gray-405 uppercase tracking-widest block">所属合伙人专家档案</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3 text-left">
                        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-xs select-none">
                          {selectedItem.member.name[0]}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-gray-900">{selectedItem.member.name}</div>
                          <div className="text-[10px] text-gray-400 font-bold mt-0.5">{selectedItem.member.role}</div>
                        </div>
                      </div>

                      {selectedItem.member.phone && (
                        <button
                          onClick={() => handlePhoneCall(selectedItem.member?.phone)}
                          className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center cursor-pointer shadow-xs active:scale-90 transition-all border-none outline-none"
                        >
                          <Phone className="w-4 h-4 font-bold" />
                        </button>
                      )}
                    </div>

                    {selectedItem.member.phone && (
                      <div className="grid grid-cols-2 gap-2 text-center pt-2.5 border-t border-slate-200/50">
                        <div>
                          <p className="text-[9px] text-gray-400 font-bold">合伙人联系热线</p>
                          <p className="text-xs font-bold font-mono text-gray-700 mt-0.5">{selectedItem.member.phone}</p>
                        </div>
                        <div>
                          <p className="text-[9px] text-gray-400 font-bold">归属状态</p>
                          <p className="text-xs font-bold text-indigo-700 mt-0.5">绑定高成效督导中</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* AI advice communications recommendation bar */}
                {selectedItem.actionLabel && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-extrabold text-gray-800 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                      <span>AI 精选督导沟通一键下发通道</span>
                    </div>

                    {/* Simulation text area */}
                    <div className="relative">
                      <textarea
                        value={supervisorSuggestion}
                        onChange={(e) => setSupervisorSuggestion(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-3 pr-11 text-xs text-gray-700 font-semibold focus:ring-1 focus:ring-indigo-500/50 focus:border-indigo-500 focus:bg-white transition-all min-h-[70px] outline-none text-left"
                        placeholder="推荐破冰跟进话术模板，可自由编辑..."
                      />
                      <button
                        onClick={handleSimulateSend}
                        disabled={isSending || !supervisorSuggestion.trim()}
                        className="absolute right-2.5 bottom-3.5 w-8.5 h-8.5 rounded-xl bg-purple-600 hover:bg-purple-750 text-white flex items-center justify-center transition-all cursor-pointer active:scale-95 border-none outline-none disabled:bg-gray-100 disabled:text-gray-400"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Simulated validation banner */}
                    {sendSuccess && (
                      <motion.div
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-emerald-50 text-emerald-700 p-2.5 rounded-xl border border-emerald-100 text-center text-[10px] font-extrabold"
                      >
                        ✅ 消息打法已成功由极简私密通道模拟下发至合伙人跟进库中！
                      </motion.div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom twin button actions (5.5) */}
              <div className="flex items-center space-x-3 pt-2.5 border-t border-gray-100 shrink-0">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-600 font-bold py-3 px-4 rounded-xl text-xs active:scale-[0.98] transition-all cursor-pointer text-center outline-none bg-white"
                >
                  关闭页面
                </button>
                {selectedItem.type === 'case' && (
                  <button
                    onClick={handleCopyPath}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-1 shadow-md shadow-purple-100 active:scale-[0.98] transition-all cursor-pointer border-none outline-none"
                  >
                    <Share2 className="w-3.5 h-3.5 font-bold" />
                    <span>复制此成功路径</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
