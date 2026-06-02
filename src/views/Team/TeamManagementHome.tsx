import { 
  ChevronLeft, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles, 
  ChevronRight, 
  Flag, 
  Target, 
  Zap, 
  Award, 
  Bell, 
  MessageSquare, 
  Plus, 
  Copy,
  LayoutGrid,
  Trophy,
  ArrowRight,
  User,
  Phone,
  ShieldCheck,
  PhoneCall,
  Send,
  Search,
  X
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Member, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export type LevelType = '院长' | '院长搭档' | 'SVIP' | 'PLUSVIP';

export interface TeamMember {
  id: string;
  name: string;             // 真实姓名（首字提取）
  nickname: string;         // 展示昵称
  phone: string;            // 加密掩码手机号
  role: string;             // 面板展示名 (如：院长搭档 / 院长 / SVIP待晋升院长 / PLUSVIP)
  level: LevelType | '待晋升院长' | '待晋升SVIP'; // 大职级定位
  score?: string;           // 院长专属考核积数
  training?: string;        // 挂载研修班级定位 (如：“研修1班”)
  salon?: string;           // 线下沙龙达成场次
  plusRef?: string;         // 二级推荐：PLUS数
  svipRef?: string;         // 二级推荐：SVIP数
  newUsersThisMonth?: number; // 月度新增用户
  newPlusThisMonth?: number;  // PLUS转化新增数
  stories?: string;         // 故事集提交计数
  signin?: '已签到' | '未签到'; // 绽放班打卡状态
  eagleCount?: string;      // PLUS晋升专属：推荐扶小鹰数
  plusCount?: string;       // PLUS晋升专属：推荐PLUS数
  joinDate: string;         // 建档日
  teamSize?: string;        // 团队规模 (院长专属)
  svipCount?: string;       // 培育SVIP数 (院长专属)
}

export interface DynamicItem {
  id: string;
  type: 'broadcast' | 'warning' | 'case'; // 学员跟进/团队提醒/扶鹰动态
  typeName: string;         // 显示中文字样
  title: string;            // 核心主标题
  content: string;          // 简明摘要
  time: string;             // 流式时间戳
  tags?: string[];          // 特色标签集合
  details?: string;         // 【深度实战剖析】段落纯字
  member?: {
    name: string;
    role: string;
    phone?: string;         // 专属热线号
  };
  actionLabel?: string;     // 督修按钮中文提示 (如：“发消息赞赏”)
  actionType?: 'call' | 'chat' | 'view'; // 交互通道类型
}

// 模拟动态详情列表
const DEFAULT_DYNAMICS: DynamicItem[] = [
  {
    id: 'dyn_1',
    type: 'broadcast',
    typeName: '学员跟进',
    title: '晨晨妈顺利完成【孩子写作业拖延】体验课，态度高度积极',
    content: '合伙人王芳通过【共情沟通法】精准锁定痛点，晨晨妈在第3天完成核心看课，建议在12小时内下发【19.9精品实践班】学习邀请。',
    time: '今天 10:08',
    tags: ['写作业拖延', '看课率100%', '紧密沟通'],
    details: '「跟进战案剖析」：\n1. 沟通共情点：切入家长平时辅导作业鸡飞狗跳的真实画面，安抚焦虑情绪。\n2. 看课驱动：强调“15分钟微习惯法”的见证成效，引发家长极大信心。\n3. 下步破冰：建议利用孩子今天的新故事，推荐19.9元实践班，消除价格顾虑。',
    member: { name: '王芳', role: '院长搭档', phone: '138****6729' },
    actionLabel: '发消息赞赏',
    actionType: 'chat'
  },
  {
    id: 'dyn_2',
    type: 'warning',
    typeName: '团队提醒',
    title: '合伙人李雷连续3天未打卡【绽放班】，面临活跃度预警',
    content: '李雷团队本月新增用户增长停滞，上一周跟进学员未发生二次促活，极度需要上级管理层（院长）介入进行心态疏导和业务复盘。',
    time: '今天 08:30',
    tags: ['绽放打卡中断', '跟进断档', '活跃度低'],
    details: '「团队健康预警及干预建议」：\n1. 指标异样：近3天日参与度掉至0%，拓客活动无新增录入。\n2. 心态卡卡点：据了解最近遭遇大客户高频拒绝，情绪面临低谷，抗挫力薄弱。\n3. 干预打法：一对一语音通电话，通过“三步倾听法”帮助疏导，并协同跟进一个最有可能成交的19.9元意向学员。',
    member: { name: '李雷', role: 'SVIP', phone: '139****8821' },
    actionLabel: '电话一键督修',
    actionType: 'call'
  },
  {
    id: 'dyn_3',
    type: 'case',
    typeName: '扶鹰动态',
    title: '合伙人张丽破纪录！成功实现71%的高客单转化率',
    content: '张丽利用【扶小鹰黄金话术流】深挖“手机管理”和“辅导陪伴”两大黑洞痛点，将12位19.9学员中的9位精准升至高端家庭年度尊享服务。',
    time: '昨天 15:30',
    tags: ['老客唤醒', '黄金话术流', '转化率71%'],
    details: '「明星战役复盘」：\n1. 痛点重塑：不直接推尊享版，而是用“孩子电子产品控制量化表”自测，帮家长深度归因，发现失控根源。\n2. 氛围破冰：在VIP群内发起高频积极打卡，形成同频共振。\n3. 精英话术：强调“给孩子一生的底层逻辑，而不是一次止疼药”，让家长感知尊享版终身价值。',
    member: { name: '张丽', role: '院长搭档', phone: '155****0912' },
    actionLabel: '阅读实战详情',
    actionType: 'view'
  },
  {
    id: 'dyn_4',
    type: 'broadcast',
    typeName: '学员跟进',
    title: '小雅妈妈咨询孩子【手机成瘾、叛逆】问题，需求极大',
    content: '合伙人赵婷通过微信长文精准诊断其家庭教育冲突点。建议尽快推荐公益沙龙或者给家长推一堂亲子沟通视频课。',
    time: '2026-05-24',
    tags: ['亲子冲突', '手机管理', '挖需充足'],
    details: '「挖需分析及赋能模板」：\n1. 诊断现状：孩子初一，因手机管理母子关系极度恶化，发生过多次摔门。\n2. 引导法门：不能强行没收，应建立“多面肯定、弹性合约制”。\n3. 破局推荐：邀请其家长入群，下发今晚7点的【手机管控公益研修班】直播邀请。',
    member: { name: '赵婷', role: '院长搭档', phone: '138****2351' },
    actionLabel: '发微消息赋能',
    actionType: 'chat'
  },
  {
    id: 'dyn_5',
    type: 'warning',
    typeName: '团队提醒',
    title: '合伙人孙美琳19.9元实践班报名学员，发生退款事件',
    content: '退款学员理由为“课程难度过高，老师无后续解答”。孙美琳本人情绪受波及，正在尝试挽回沟通中。',
    time: '2026-05-23',
    tags: ['退款预警', '服务感弱', '需要协谈'],
    details: '「服务链路异常干预案」：\n1. 问题对齐：该合伙人近期由于辅导孩子，社群回复时效差，未能及时答疑，导致家长产生排斥情绪。\n2. 挽回行动：由院长协同在退款成功前赠送一份“情绪急救包”电子资料，引导家长回归辅导群，孙美琳同步做服务补偿。',
    member: { name: '孙美琳', role: '院长搭档', phone: '155****3341' },
    actionLabel: '一键语音会诊',
    actionType: 'call'
  }
];

interface TeamManagementHomeProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function TeamManagementHome({ onBack, onNavigate }: TeamManagementHomeProps) {
  // 子页面状态路由：home = 大盘首页, category = 分类检索列表, dynamics = 动态详情大厅
  const [subPage, setSubPage] = useState<'home' | 'category' | 'dynamics'>('home');
  const [activeTab, setActiveTab] = useState<'talent' | 'ranking'>('talent');
  
  // 1.1 分类页及检索变量
  const [selectedCategory, setSelectedCategory] = useState<'院长' | '院长搭档' | '待晋升院长' | '待晋升SVIP'>('院长');
  const [searchQuery, setSearchQuery] = useState('');

  // 2. 动态页检索和分类标签
  const [dynSearchQuery, setDynSearchQuery] = useState('');
  const [activeDynTab, setActiveDynTab] = useState<'all' | 'broadcast' | 'warning' | 'case'>('all');
  const [selectedDynamic, setSelectedDynamic] = useState<DynamicItem | null>(null);

  // 2.1 督修抽屉状态
  const [dialingNotification, setDialingNotification] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState(false);
  const [chatInputValue, setChatInputValue] = useState('');
  const [messageSentFeedback, setMessageSentFeedback] = useState(false);

  // 1. 团队架构核心模拟数据
  const currentDeans: TeamMember[] = [
    { id: 'm_1', name: '周国平', nickname: '周国平', phone: '13077651239', role: '院长', level: '院长', score: '980分', training: '研修精品一班', salon: '5场', teamSize: '42人', svipCount: '14', joinDate: '2025-10-12' },
    { id: 'm_2', name: '吴文丽', nickname: '吴文丽', phone: '13688412953', role: '院长', level: '院长', score: '1250分', training: '院长导师特训班', salon: '8场', teamSize: '55人', svipCount: '18', joinDate: '2025-08-20' },
  ];

  const currentDeanAssistants: TeamMember[] = [
    { id: 'm_3', name: '赵婷', nickname: '赵婷', phone: '13865421235', role: '院长搭档', level: '院长搭档', plusRef: '15人', svipRef: '4人', newUsersThisMonth: 28, newPlusThisMonth: 8, joinDate: '2025-11-05' },
    { id: 'm_4', name: '钱建国', nickname: '钱建国', phone: '18911245582', role: '院长搭档', level: '院长搭档', plusRef: '12人', svipRef: '3人', newUsersThisMonth: 19, newPlusThisMonth: 5, joinDate: '2025-12-14' },
    { id: 'm_5', name: '孙美琳', nickname: '孙美琳', phone: '15556983341', role: '院长搭档', level: '院长搭档', plusRef: '18人', svipRef: '5人', newUsersThisMonth: 34, newPlusThisMonth: 10, joinDate: '2026-01-10' },
  ];

  const toDeans: TeamMember[] = [
    { id: 'm_6', name: '汪谷', nickname: '汪谷', phone: '18855171513', role: '待晋升院长', level: '待晋升院长', training: '研修1班', stories: '10篇', signin: '未签到', joinDate: '2025-10-12' },
    { id: 'm_7', name: '清欢', nickname: '清欢', phone: '13965254920', role: '待晋升院长', level: '待晋升院长', training: '研修1班', stories: '8篇', signin: '已签到', joinDate: '2025-11-20' },
    { id: 'm_8', name: '葛琴', nickname: '葛琴', phone: '13485607215', role: '待晋升院长', level: '待晋升院长', training: '研修2班', stories: '6篇', signin: '未签到', joinDate: '2025-12-01' },
  ];

  const toSVIPs: TeamMember[] = [
    { id: 'm_9', name: '孙越', nickname: '孙越', phone: '13566129841', role: '待晋升SVIP', level: '待晋升SVIP', eagleCount: '4个', plusCount: '2个', joinDate: '2026-02-14' },
    { id: 'm_10', name: '李木子', nickname: '李木子', phone: '18711562940', role: '待晋升SVIP', level: '待晋升SVIP', eagleCount: '3个', plusCount: '3个', joinDate: '2026-03-01' },
    { id: 'm_11', name: '周博', nickname: '周博', phone: '13188594012', role: '待晋升SVIP', level: '待晋升SVIP', eagleCount: '5个', plusCount: '2个', joinDate: '2026-03-12' },
  ];

  const promotionPath = [
    { label: 'PLUS会员', color: 'text-blue-500', bg: 'bg-blue-50', count: '10人' },
    { label: 'SVIP', color: 'text-indigo-500', bg: 'bg-indigo-50', count: '7人' },
    { label: '院长搭档', color: 'text-purple-500', bg: 'bg-purple-50', count: '3人' },
    { label: '院长', color: 'text-amber-500', bg: 'bg-amber-50', icon: Trophy, count: '2人' },
  ];

  // 获得特定大类的全集
  const getCategoryMembersCollection = (): TeamMember[] => {
    switch (selectedCategory) {
      case '院长': return currentDeans;
      case '院长搭档': return currentDeanAssistants;
      case '待晋升院长': return toDeans;
      case '待晋升SVIP': return toSVIPs;
      default: return [];
    }
  };

  // 分类筛选列表
  const filteredCategoryMembers = getCategoryMembersCollection().filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.phone.includes(searchQuery)
  );

  // 转换成Member接口以便在TeamMemberDetail中使用
  const convertToMember = (m: TeamMember): Member => {
    return {
      id: m.id,
      nickname: m.name,
      level: m.level === '院长' ? '学院院长' : m.level === '院长搭档' ? '核心合伙人' : '初级合伙人',
      timeTag: '今日活跃',
      lastActive: '5分钟前',
      completeness: m.level === '院长' ? 95 : m.level === '院长搭档' ? 82 : 60,
      coreProblem: m.level === '待晋升院长' ? '需要提升招商沙龙场次以达成晋升' : '拓客活跃面临心理压力，需要辅导',
      revenue: m.level === '院长' ? 24500 : m.level === '院长搭档' ? 14200 : 3800,
      tags: m.level === '院长' ? ['决策专家', '长线坚守', '开拓力强'] : ['积极突破', '打卡稳定'],
      phone: m.phone,
      role: m.role,
      joinDate: m.joinDate,
      monthlyGoal: m.level === '院长' ? 35 : 15,
      monthlyProgress: m.level === '院长' ? 22 : 8,
      performanceData: {
        weeklyProspects: m.level === '院长' ? 48 : 25,
        weeklyNewCustomers: m.level === '院长' ? 20 : 10,
        weeklyFollowups: m.level === '院长' ? 38 : 22,
        weeklyConversions: m.level === '院长' ? 10 : 5,
        pendingFollowups: m.level === '院长' ? 4 : 3,
        consecutiveCheckins: m.signin === '已签到' ? 15 : 4
      },
      status: m.signin === '未签到' ? '需关注' : '积极'
    };
  };

  // 动态中心过滤计算
  const filteredDynamics = DEFAULT_DYNAMICS.filter(item => {
    // 1. 类型过滤
    if (activeDynTab !== 'all' && item.type !== activeDynTab) return false;
    // 2. 文字匹配（标题、大纲内容或合伙人名字）
    if (dynSearchQuery.trim()) {
      const q = dynSearchQuery.toLowerCase();
      const titleMatch = item.title.toLowerCase().includes(q);
      const contentMatch = item.content.toLowerCase().includes(q);
      const nameMatch = item.member?.name.toLowerCase().includes(q) || false;
      return titleMatch || contentMatch || nameMatch;
    }
    return true;
  });

  // 处理高仿真拨号
  const triggerDialSensing = (phone: string, name: string) => {
    setDialingNotification(`📞 正在接通与【${name}】的督修专线 (加密通道: ${phone})...`);
    setTimeout(() => {
      setDialingNotification(`🎉 专线通话已成功建立！请在移动端完成高频指导。`);
      setTimeout(() => {
        setDialingNotification(null);
      }, 3000);
    }, 1800);
  };

  // 复制模版字样
  const triggerCopyProcess = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(true);
      setTimeout(() => {
        setCopiedText(false);
      }, 2000);
    });
  };

  // 发话下发通告
  const triggerSendSimulate = () => {
    if (!chatInputValue.trim()) return;
    setMessageSentFeedback(true);
    setChatInputValue('');
    setTimeout(() => {
      setMessageSentFeedback(false);
    }, 4000);
  };

  // 点击我的梯队区域的阶梯，定位到下方相应区域
  const handlePathClick = (label: string) => {
    let targetId = '';
    if (label === 'PLUS会员') {
      targetId = 'section-to-svip';
    } else if (label === 'SVIP') {
      targetId = 'section-to-dean';
    } else if (label === '院长搭档') {
      targetId = 'section-dean-assistant';
    } else if (label === '院长') {
      targetId = 'section-dean';
    }

    if (targetId) {
      const element = document.getElementById(targetId);
      if (element) {
        const headerOffset = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const renderHomeView = () => (
    <div className="space-y-6 p-4 text-left">
      {/* 我的团队 -> 我的梯队 (漏斗大圆角区) */}
      <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50">
        <h3 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
          <TrendingUp className="w-4 h-4 mr-1.5 text-indigo-500 animate-bounce" />
          <span>我的梯队</span>
        </h3>
        <div className="flex items-center justify-between px-2">
          {promotionPath.map((step, idx) => (
            <div key={idx} className="flex items-center flex-1 last:flex-none">
              <div 
                onClick={() => handlePathClick(step.label)}
                className="flex flex-col items-center space-y-1 cursor-pointer hover:opacity-80 active:scale-[0.97] transition-all"
              >
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center shadow-xs border border-white",
                  step.bg
                )}>
                  {step.icon ? <step.icon className={cn("w-5 h-5", step.color)} /> : <span className={cn("text-[10px] font-extrabold text-center leading-tight", step.color)}>{step.label.substring(0, 4)}</span>}
                </div>
                <span className="text-[9px] font-bold text-gray-400 whitespace-nowrap">{step.label}</span>
                <span className="text-[9px] font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-full scale-90 whitespace-nowrap">{step.count}</span>
              </div>
              {idx < promotionPath.length - 1 && (
                <div className="flex-1 flex justify-center">
                  <ArrowRight className="w-3 h-3 text-gray-200" />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <div className="space-y-6">
        {/* 1. 院长 */}
        <section id="section-dean" className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-bold text-gray-800 flex items-center">
              <Trophy className="w-4 h-4 mr-1.5 text-amber-500" />
              院长 ({currentDeans.length}人)
            </h3>
          </div>
          <div className="space-y-3">
            {currentDeans.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50/50 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 font-bold border border-amber-100">
                      {member.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-bold text-gray-900">{member.name}</p>
                        <span className="text-[10px] bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded font-bold">院长</span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-semibold flex items-center mt-0.5">
                        <Phone className="w-3 h-3 mr-1 text-gray-300" />
                        {member.phone}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 py-3 border-t border-gray-50 mt-2">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">考察积分</p>
                    <p className="text-xs font-bold text-amber-600">{member.score}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">研修班班型</p>
                    <p className="text-xs font-bold text-amber-600 truncate">{member.training}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">线下沙龙场场次</p>
                    <p className="text-xs font-bold text-amber-600">{member.salon}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. 院长搭档 */}
        <section id="section-dean-assistant" className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-bold text-gray-800 flex items-center">
              <User className="w-4 h-4 mr-1.5 text-purple-500" />
              院长搭档 ({currentDeanAssistants.length}人)
            </h3>
          </div>
          <div className="space-y-3">
            {currentDeanAssistants.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50/50 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 font-bold border border-purple-100">
                      {member.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-bold text-gray-950">{member.name}</p>
                        <span className="text-[10px] bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded font-bold">院长搭档</span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-semibold flex items-center mt-0.5">
                        <Phone className="w-3 h-3 mr-1 text-gray-300" />
                        {member.phone}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 py-3 border-t border-gray-50 mt-2">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5 text-left pl-1">推荐PLUS / SVIP</p>
                    <p className="text-xs font-bold text-purple-600 text-left pl-1">{member.plusRef} / {member.svipRef}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5 text-left pl-1">本月新增 (用户 / PLUS)</p>
                    <p className="text-xs font-bold text-purple-600 text-left pl-1">+{member.newUsersThisMonth}人 / +{member.newPlusThisMonth}人</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 待晋升院长 */}
        <section id="section-to-dean" className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-bold text-gray-800 flex items-center">
              <Award className="w-4 h-4 mr-1.5 text-amber-500" />
              待晋升院长 ({toDeans.length}人)
            </h3>
          </div>
          <div className="space-y-3">
            {toDeans.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50/50 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 font-bold border border-amber-100">
                      {member.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-bold text-gray-900">{member.name}</p>
                        <span className="text-[10px] bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded font-bold">待晋升</span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-semibold flex items-center mt-0.5">
                        <Phone className="w-3 h-3 mr-1 text-gray-300" />
                        {member.phone}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-2 py-3 border-t border-gray-50 mt-2">
                  <div className="text-center bg-gray-50 rounded-xl p-2">
                    <p className="text-[9px] text-gray-400 mb-0.5">研修班</p>
                    <p className="text-xs font-bold text-gray-900">{member.training}</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-xl p-2 border-x border-gray-50">
                    <p className="text-[9px] text-gray-400 mb-0.5">进步故事</p>
                    <p className="text-xs font-bold text-gray-900">{member.stories}</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-xl p-2">
                    <p className="text-[9px] text-gray-400 mb-0.5">绽放班</p>
                    <p className={cn(
                      "text-xs font-extrabold",
                      member.signin === '已签到' ? "text-green-500" : "text-rose-500"
                    )}>{member.signin}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. 待晋升SVIP */}
        <section id="section-to-svip" className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-sm font-bold text-gray-800 flex items-center">
              <Target className="w-4 h-4 mr-1.5 text-indigo-505" />
              待晋升SVIP ({toSVIPs.length}人)
            </h3>
          </div>
          <div className="space-y-3">
            {toSVIPs.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50/50 space-y-4"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
                      {member.name[0]}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="text-sm font-bold text-gray-900">{member.name}</p>
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-bold">待晋升</span>
                      </div>
                      <p className="text-[10px] text-gray-400 font-semibold flex items-center mt-0.5">
                        <Phone className="w-3 h-3 mr-1 text-gray-300" />
                        {member.phone}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 py-3 border-t border-gray-50 mt-2">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">推荐扶小鹰数</p>
                    <p className="text-xs font-bold text-indigo-600">{member.eagleCount}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">推荐PLUS数</p>
                    <p className="text-xs font-bold text-indigo-600">{member.plusCount}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );

  // 渲染 1.1 的分类详情看板
  const renderCategoryView = () => (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA] text-left">
      {/* 顶部检索导航栏 */}
      <header className="bg-white sticky top-0 z-20 flex items-center shadow-sm px-4 py-4">
        <button 
          onClick={() => setSubPage('home')} 
          className="p-1 -ml-1 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="font-bold text-base text-gray-950 mx-auto pr-7">{selectedCategory}列表</h1>
      </header>

      {/* 搜索控制条 */}
      <div className="bg-white px-4 pb-4 pt-2 border-b border-gray-100 shadow-xs sticky top-[57px] z-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder={`搜索${selectedCategory}名称/加密手机号...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 text-sm pl-11 pr-10 py-2.5 rounded-2xl border border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition-all placeholder:text-gray-400 text-gray-800 font-semibold"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-gray-200 hover:bg-gray-300 text-gray-600 rounded-full flex items-center justify-center"
            >
              <X className="w-3 h-3 font-extrabold" />
            </button>
          )}
        </div>
      </div>

      {/* 过滤列表渲染 */}
      <div className="p-4 space-y-4 flex-1">
        {filteredCategoryMembers.length > 0 ? (
          filteredCategoryMembers.map((member, idx) => (
            <div 
              key={idx} 
              onClick={() => onNavigate('teamMemberDetail', convertToMember(member))}
              className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50/60 space-y-4 active:scale-[0.99] transition-transform cursor-pointer"
            >
              {/* 头部摘要信息 */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center font-bold border",
                    selectedCategory.includes('院长') 
                      ? "bg-amber-50 text-amber-600 border-amber-100" 
                      : selectedCategory === '院长搭档'
                      ? "bg-purple-50 text-purple-600 border-purple-100"
                      : "bg-indigo-50 text-indigo-600 border-indigo-100"
                  )}>
                    {member.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-bold text-gray-900">{member.name}</p>
                      <span className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded font-bold",
                        selectedCategory.includes('院长') 
                          ? "bg-amber-50 text-amber-605" 
                          : selectedCategory === '院长搭档'
                          ? "bg-purple-50 text-purple-605"
                          : "bg-indigo-50 text-indigo-605"
                      )}>{member.role}</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-semibold flex items-center mt-0.5">
                      <Phone className="w-3 h-3 mr-1 text-gray-300" />
                      {member.phone}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-300 animate-pulse" />
              </div>

              {/* 指标面板分配，与大盘完全对称 */}
              {selectedCategory === '院长' && (
                <div className="grid grid-cols-3 gap-2 py-3 border-t border-gray-50 mt-2">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">考察积分</p>
                    <p className="text-xs font-bold text-amber-600">{member.score}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">研修班班型</p>
                    <p className="text-xs font-bold text-amber-600 truncate">{member.training}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">线下沙龙场场次</p>
                    <p className="text-xs font-bold text-amber-600">{member.salon}</p>
                  </div>
                </div>
              )}

              {selectedCategory === '院长搭档' && (
                <div className="grid grid-cols-2 gap-4 py-3 border-t border-gray-50 mt-2">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5 text-left pl-1">推荐PLUS / SVIP</p>
                    <p className="text-xs font-bold text-purple-600 text-left pl-1">{member.plusRef} / {member.svipRef}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5 text-left pl-1">本月新增 (用户 / PLUS)</p>
                    <p className="text-xs font-bold text-purple-600 text-left pl-1">+{member.newUsersThisMonth}人 / +{member.newPlusThisMonth}人</p>
                  </div>
                </div>
              )}

              {selectedCategory === '待晋升院长' && (
                <div className="grid grid-cols-3 gap-2 py-3 border-t border-gray-50 mt-2">
                  <div className="text-center bg-gray-50 rounded-xl p-2">
                    <p className="text-[9px] text-gray-400 mb-0.5">研修班</p>
                    <p className="text-xs font-bold text-gray-900">{member.training}</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-xl p-2 border-x border-gray-50">
                    <p className="text-[9px] text-gray-400 mb-0.5">进步故事</p>
                    <p className="text-xs font-bold text-gray-900">{member.stories}</p>
                  </div>
                  <div className="text-center bg-gray-50 rounded-xl p-2">
                    <p className="text-[9px] text-gray-400 mb-0.5">绽放班</p>
                    <p className={cn(
                      "text-xs font-extrabold",
                      member.signin === '已签到' ? "text-green-500" : "text-rose-500"
                    )}>{member.signin}</p>
                  </div>
                </div>
              )}

              {selectedCategory === '待晋升SVIP' && (
                <div className="grid grid-cols-2 gap-2 py-3 border-t border-gray-50 mt-2">
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">推荐扶小鹰数</p>
                    <p className="text-xs font-bold text-indigo-600">{member.eagleCount}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2 text-center">
                    <p className="text-[9px] text-gray-400 mb-0.5">推荐PLUS数</p>
                    <p className="text-xs font-bold text-indigo-600">{member.plusCount}</p>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          /* 空白缺省页看板 */
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-sm space-y-3 mt-6 mx-2">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
              <Search className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-bold text-gray-700">未检索到成员数据</h4>
            <p className="text-xs text-gray-400 leading-relaxed max-w-[260px] mx-auto">
              无搜索结果，请检查关键词拼接。
            </p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-xs text-indigo-500 font-extrabold hover:underline block mx-auto pt-2"
            >
              清空搜索
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // 渲染页面 2 DynamicDetails 动态大厅
  const renderDynamicsView = () => (
    <div className="flex flex-col min-h-screen bg-[#F8F9FA] text-left">
      {/* 极简导航条 */}
      <header className="bg-white px-4 py-4 border-b border-gray-100 sticky top-0 z-20 flex items-center justify-between shrink-0 shadow-xs">
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setSubPage('home')}
            className="w-9 h-9 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 active:scale-95 hover:bg-gray-100 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div className="text-left">
            <h1 className="font-bold text-base text-gray-905 leading-tight">动态详情大厅</h1>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">多维监测团队日常，高效干预督修</p>
          </div>
        </div>
        
        {/* 顶部右置高光微章 */}
        <div className="flex items-center space-x-1.5 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-[10px] font-bold">
          <Bell className="w-3.5 h-3.5 text-indigo-600 fill-indigo-100 animate-bounce" />
          <span>最新健康度</span>
        </div>
      </header>

      {/* 检索搜索区和分类 Tab */}
      <div className="bg-white px-4 pt-3 pb-4 border-b border-gray-100 space-y-3 sticky top-[69px] z-10 shadow-xs">
        {/* 输入框 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="搜动态名称、案例词或成员..."
            value={dynSearchQuery}
            onChange={(e) => setDynSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-2xl py-2.5 pl-10 pr-4 text-xs focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all font-semibold text-gray-800"
          />
          {dynSearchQuery && (
            <button 
              onClick={() => setDynSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-gray-200 hover:bg-gray-300 text-gray-500 rounded-full flex items-center justify-center"
            >
              <X className="w-3 h-3 text-gray-600 font-extrabold" />
            </button>
          )}
        </div>

        {/* 物理宫格四字 Tab 按组 (等宽) */}
        <div className="grid grid-cols-4 gap-1.5 pt-0.5">
          <TabGridItem 
            active={activeDynTab === 'all'} 
            onClick={() => setActiveDynTab('all')} 
            label="全部状态" 
            count={DEFAULT_DYNAMICS.length}
            colorClass="text-indigo-600 bg-indigo-50/50 border-indigo-200"
          />
          <TabGridItem 
            active={activeDynTab === 'broadcast'} 
            onClick={() => setActiveDynTab('broadcast')} 
            label="学员跟进" 
            count={DEFAULT_DYNAMICS.filter(d => d.type === 'broadcast').length}
            colorClass="text-emerald-700 bg-emerald-50/40 border-emerald-200"
          />
          <TabGridItem 
            active={activeDynTab === 'warning'} 
            onClick={() => setActiveDynTab('warning')} 
            label="团队提醒" 
            count={DEFAULT_DYNAMICS.filter(d => d.type === 'warning').length}
            colorClass="text-amber-700 bg-amber-50/40 border-amber-200"
          />
          <TabGridItem 
            active={activeDynTab === 'case'} 
            onClick={() => setActiveDynTab('case')} 
            label="扶鹰动态" 
            count={DEFAULT_DYNAMICS.filter(d => d.type === 'case').length}
            colorClass="text-purple-700 bg-purple-50/40 border-purple-200"
          />
        </div>
      </div>

      {/* 动态卡片快流 */}
      <div className="p-4 space-y-4 flex-1">
        {filteredDynamics.length > 0 ? (
          filteredDynamics.map((item) => {
            return (
              <div 
                key={item.id}
                onClick={() => setSelectedDynamic(item)}
                className="bg-white rounded-[24px] p-4.5 transition-all cursor-pointer shadow-xs hover:shadow-md border border-gray-100/50 relative overflow-hidden group text-left"
              >
                {/* 右上角掠影动效 */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-bl from-indigo-500/10 to-transparent opacity-10 pointer-events-none transition-all group-hover:scale-125" />

                {/* 卡片标签及时间轴 */}
                <div className="flex justify-between items-center mb-2.5">
                  <span className={cn(
                    "text-[10px] font-bold px-2.5 py-0.5 rounded-full border",
                    item.type === 'broadcast' 
                      ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                      : item.type === 'warning'
                      ? "bg-amber-50 text-amber-600 border-amber-100"
                      : "bg-purple-50 text-purple-600 border-purple-100"
                  )}>
                    {item.typeName}
                  </span>
                  <span className="font-mono text-[10px] text-gray-400">{item.time}</span>
                </div>

                {/* 标题 */}
                <h3 className="text-xs font-bold text-gray-800 leading-relaxed tracking-tight group-hover:text-indigo-650 transition-colors group-hover:translate-x-0.5 duration-200 mb-2">
                  {item.title}
                </h3>

                {/* 综叙大纲 */}
                <p className="text-[11.5px] text-gray-505 leading-relaxed font-semibold mb-3">
                  {item.content}
                </p>

                {/* 话题标签 */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {item.tags.map((tg, keyIdx) => (
                      <span key={keyIdx} className="bg-slate-50 text-slate-500 text-[9px] px-2 py-0.5 rounded-md font-semibold font-sans">
                        #{tg}
                      </span>
                    ))}
                  </div>
                )}

                {/* 底部信息与动作按钮 */}
                <div className="flex justify-between items-center pt-3 border-t border-gray-50 mt-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-600">
                      {item.member?.name[0]}
                    </div>
                    <span className="text-[11px] text-gray-500 font-bold font-sans">
                      {item.member?.name} ({item.member?.role})
                    </span>
                  </div>

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDynamic(item);
                    }}
                    className={cn(
                      "text-[10.5px] font-extrabold px-3 py-1 rounded-xl border transition-all cursor-pointer flex items-center space-x-1 shadow-2xs hover:scale-[1.03] active:scale-[0.98]",
                      item.type === 'broadcast'
                        ? "bg-emerald-50 text-emerald-600 border-emerald-200 hover:bg-emerald-100/50"
                        : item.type === 'warning'
                        ? "bg-amber-50 text-amber-600 border-amber-200 hover:bg-amber-100/50"
                        : "bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100/50"
                    )}
                  >
                    <span>{item.actionLabel || '查看指引'}</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-3xl p-10 text-center border border-gray-100 shadow-sm space-y-3 mt-6">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
              <Search className="w-8 h-8" />
            </div>
            <h4 className="text-sm font-bold text-gray-700">没有查到符合条件的快讯</h4>
            <p className="text-xs text-gray-400">请尝试更换检索关键词或更改筛选项。</p>
            <button
              onClick={() => { setActiveDynTab('all'); setDynSearchQuery(''); }}
              className="text-xs text-indigo-600 font-extrabold hover:underline"
            >
              恢复展示全部
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      {/* 1. 全景大盘核心导航, 在 home 面板展示 */}
      {subPage === 'home' && (
        <>
          <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center justify-between shadow-sm border-b border-gray-50 relative">
            <button onClick={onBack} className="p-1 -ml-1 z-10">
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>
            <h1 className="absolute inset-x-0 mx-auto text-center font-bold text-lg text-gray-900 pointer-events-none">团队管理</h1>
            <button 
              onClick={() => onNavigate('teamTaskManage')} 
              className="p-1.5 rounded-2xl border border-gray-100 hover:bg-gray-50 transition-all cursor-pointer text-gray-500 hover:text-indigo-600 z-10"
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </header>
          {renderHomeView()}
        </>
      )}

      {/* 2. 学员分类详情子页 */}
      {subPage === 'category' && renderCategoryView()}

      {/* 3. dynamics详情大厅 */}
      {subPage === 'dynamics' && renderDynamicsView()}

      {/* 4. 气泡及拨号微提醒弹窗（绝对置顶） */}
      <AnimatePresence>
        {dialingNotification && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-4 right-4 z-50 p-4 rounded-2xl bg-slate-900/95 shadow-xl border border-slate-700 text-white text-xs font-semibold leading-relaxed flex items-center space-x-2 backdrop-blur-sm"
          >
            <span className="animate-pulse">⚡️</span>
            <span>{dialingNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2.1 高真实感智能督导/督修侧边物理阻尼抽屉面板 */}
      <AnimatePresence>
        {selectedDynamic && (
          <>
            {/* 顶托背景高模糊磨砂垫片 */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedDynamic(null);
                setMessageSentFeedback(false);
              }}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 cursor-pointer"
            />

            {/* 抽屉大面板 */}
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: 'spring', damping: 24, stiffness: 180 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] max-w-[460px] mx-auto bg-white rounded-t-[36px] shadow-2xl z-55 overflow-y-auto flex flex-col pt-3 pb-8"
            >
              {/* 最上方手机端物理阻尼仿真拉手 */}
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-4 shrink-0" />

              {/* 主要详细卡壳内容区 */}
              <div className="px-5 text-left flex-1 space-y-5">
                {/* 标题 */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-0.5 rounded-full border mr-2",
                      selectedDynamic.type === 'broadcast' 
                        ? "bg-emerald-50 text-emerald-600 border-emerald-100" 
                        : selectedDynamic.type === 'warning'
                        ? "bg-amber-50 text-amber-600 border-amber-100"
                        : "bg-purple-50 text-purple-600 border-purple-100"
                    )}>
                      {selectedDynamic.typeName}
                    </span>
                    <span className="font-mono text-[9px] text-gray-400">{selectedDynamic.time}</span>
                    <h2 className="text-sm font-black text-gray-900 mt-2 leading-snug">
                      {selectedDynamic.title}
                    </h2>
                  </div>
                </div>

                {/* 1. 双层轻盈提示色彩总结 strip */}
                <div className="text-xs leading-relaxed text-indigo-900 bg-indigo-50/75 border border-indigo-150/50 rounded-2xl p-3.5 font-bold flex items-start space-x-1.5">
                  <span className="text-[14px]">⚡️</span>
                  <span>核心状态提炼：{selectedDynamic.content}</span>
                </div>

                {/* 2. 深度拆解大纲 */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-gray-800">深度业务剖析与行动方针：</h4>
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 leading-relaxed text-xs text-gray-700 whitespace-pre-wrap font-semibold">
                    {selectedDynamic.details || '暂无详细的过程流督办计划。请多关照并协同合伙人继续前进！'}
                  </div>
                </div>

                {/* 3. 合伙人卡片 (带有手机直呼) */}
                <div className="bg-[#F8F9FA] border border-slate-100 rounded-3xl p-4.5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3.5">
                      <div className="w-11 h-11 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-bold text-sm">
                        {selectedDynamic.member?.name[0]}
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-extrabold text-slate-800 leading-none mb-1.5">{selectedDynamic.member?.name}</p>
                        <p className="text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-bold inline-block">{selectedDynamic.member?.role}</p>
                      </div>
                    </div>

                    {/* 直接拨打电话 icon 触发仿真线路 */}
                    <button 
                      onClick={() => triggerDialSensing(selectedDynamic.member?.phone || '138****0000', selectedDynamic.member?.name || '')}
                      className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 flex items-center justify-center cursor-pointer shadow-xs active:scale-90 transition-all border border-emerald-100"
                      title="直接一键通电话督导"
                    >
                      <PhoneCall className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* 4. AI智能督导模板词语 */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-gray-800">智能督师沟通推荐词：</h4>
                    <button 
                      onClick={() => triggerCopyProcess(`作为上层院长关注到：【建议针对痛点做归因，利用15分钟家长答疑赋能工具】`)}
                      className="text-[9px] font-extrabold text-indigo-600 hover:text-indigo-800 cursor-pointer px-2 py-0.5 rounded-lg bg-indigo-50 hover:bg-indigo-100/50 transition-all border border-indigo-100"
                    >
                      {copiedText ? '已复制！' : '复制模版词'}
                    </button>
                  </div>

                  <div className="relative">
                    <textarea 
                      placeholder="发送消息帮助赋能，或修改此处的模板词下发..."
                      value={chatInputValue}
                      onChange={(e) => setChatInputValue(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200/80 rounded-2xl p-3 pr-12 text-xs text-slate-700 font-semibold focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none resize-none leading-relaxed h-20"
                    />
                    <button 
                      onClick={triggerSendSimulate}
                      className="absolute right-2.5 bottom-2.5 w-7.5 h-7.5 bg-indigo-600 text-white rounded-full flex items-center justify-center hover:bg-indigo-700 active:scale-95 transition-all cursor-pointer shadow-sm disabled:opacity-50"
                      disabled={!chatInputValue.trim()}
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 飞出绿码提示 */}
                  <AnimatePresence>
                    {messageSentFeedback && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-3 bg-green-50 text-green-600 border border-green-200 rounded-2xl text-[11px] font-bold leading-relaxed text-left"
                      >
                        🎉 消息已由极简通道模拟下发成功！正在引导【{selectedDynamic.member?.name}】跟进解答。
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// 辅助子组件 1：大盘页大块标签按钮，消除生硬硬盒边框
function TabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 py-2 text-xs font-bold rounded-xl transition-all",
        active ? "bg-white text-indigo-700 shadow-sm" : "text-gray-400 hover:text-gray-600"
      )}
    >
      {label}
    </button>
  );
}

// 辅助子组件 2：动态多维宫格 Tab 项
interface TabGridItemProps {
  active: boolean; 
  onClick: () => void; 
  label: string; 
  count: number;
  colorClass: string;
}
function TabGridItem({ active, onClick, label, count, colorClass }: TabGridItemProps) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center py-2 px-1 rounded-2xl border text-center transition-all cursor-pointer select-none active:scale-95",
        active 
          ? `${colorClass} shadow-xs font-bold scale-[1.02]` 
          : "bg-gray-50/50 border-gray-100 text-gray-500 hover:bg-gray-50 hover:border-gray-200 hover:text-gray-700"
      )}
    >
      <span className="text-[10px] leading-tight font-extrabold whitespace-nowrap">{label}</span>
      <span className={cn(
        "text-[9px] font-mono rounded-full px-1.5 mt-1 font-bold",
        active ? "bg-white shadow-3xs" : "bg-gray-100 text-gray-400"
      )}>
        {count}
      </span>
    </button>
  );
}
