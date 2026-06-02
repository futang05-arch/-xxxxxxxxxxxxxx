import { ChevronLeft, ChevronRight, MessageSquare, Zap, TrendingUp, LineChart, ShieldCheck, Heart, Search as SearchIcon, HelpCircle, Lightbulb, AlertCircle as AlertCircleIcon, Video, UserCheck, Star, ShoppingBag, ChevronUp, ChevronDown, Check, Copy } from 'lucide-react';
import { useState, useEffect } from 'react';
import { View, TagUser } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const DEFAULT_INTENT_USERS: TagUser[] = [
  { id: 'i_u1', nickname: '晨晨妈', avatar: 'C', type: 'intended', trustStage: 0, childGrade: '小四', source: '读书会直播', isFollowing: true, watchHours: 0.5, childProblem: ['拖拉'], highIntentSub: 1, intendedProduct: '19.9', noDisturb: false, studentStage: '①主动破冰' },
  { id: 'i_u2', nickname: '子轩爸爸', avatar: 'Z', type: 'intended', trustStage: 2, childGrade: '小三', source: '微信社群', isFollowing: false, watchHours: 3.5, childProblem: ['拖拉'], highIntentSub: 2, intendedProduct: '实践班', noDisturb: false, studentStage: '③精准挖需' },
  { id: 'i_u3', nickname: '小雅妈妈', avatar: 'X', type: 'intended', trustStage: 4, childGrade: '小五', source: '线下讲座', isFollowing: true, childProblem: ['对抗'], highIntentSub: 3, intendedProduct: '扶小鹰', noDisturb: true, studentStage: '⑥塑造课程/产品价值' },
  { id: 'i_u4', nickname: '轩轩妈妈', avatar: 'X', type: 'intended', trustStage: 5, childGrade: '小一', source: '转介绍', isFollowing: false, watchHours: 12.5, childProblem: ['拖拉'], highIntentSub: 4, intendedProduct: '180父母训练营', noDisturb: false, studentStage: '⑥塑造课程/产品价值' },
  { id: 'i_u5', nickname: '睿睿爸爸', avatar: 'R', type: 'intended', trustStage: 7, childGrade: '初一', source: '朋友圈', isFollowing: true, childProblem: ['游戏沉迷'], watchHours: 8.5, highIntentSub: 5, intendedProduct: '扶小鹰', noDisturb: false, studentStage: '⑦异议处理和关单' },
  { id: 'i_u6', nickname: '琪琪妈', avatar: 'Q', type: 'intended', trustStage: 1, childGrade: '小二', source: '视频号直播', isFollowing: false, watchHours: 0.8, childProblem: ['拖拉'], highIntentSub: 6, intendedProduct: '19.9', noDisturb: false, studentStage: '①主动破冰' },
  { id: 'i_u7', nickname: '宇凡爸爸', avatar: 'Y', type: 'intended', trustStage: 3, childGrade: '小六', source: '自媒体文章', isFollowing: false, watchHours: 1.5, childProblem: ['拖拉'], highIntentSub: 7, intendedProduct: '实践班', noDisturb: false, studentStage: '④家长归因' },
];

const getCompleteness = (user: TagUser): number => {
  const fixedMap: Record<string, number> = {
    'i_u1': 45,
    'i_u2': 40,
    'i_u3': 75,
    'i_u4': 35,
    'i_u5': 80,
    'i_u6': 50,
    'i_u7': 60,
  };
  if (fixedMap[user.id] !== undefined) {
    return fixedMap[user.id];
  }
  let score = 30;
  if (user.childGrade) score += 15;
  if (user.childProblem && user.childProblem.length > 0) score += 25;
  if (user.source) score += 15;
  if (user.isFollowing) score += 15;
  return score;
};

const isUserHighIntent = (user: TagUser): boolean => {
  if (user.isHighIntent === true) return true;
  if (user.isHighIntent === false) return false;
  return user.highIntentSub !== undefined || (user.watchHours !== undefined && user.watchHours > 0.5);
};

const generateFollowupScript = (user: TagUser): string => {
  const nickname = user.nickname || '家长';
  const grade = user.childGrade || '孩子';
  const problems = user.childProblem && user.childProblem.length > 0 ? user.childProblem.join('、') : '';
  const product = user.intendedProduct || '19.9';
  
  const hasProcrastination = problems.includes('拖') || problems.includes('延') || problems.includes('磨蹭') || problems.includes('慢') || problems.includes('注意力') || problems.includes('走神') || problems.includes('习惯') || problems.includes('认真') || problems.includes('听拉') || problems.includes('拖拉');
  const hasRebellion = problems.includes('对抗') || problems.includes('叛逆') || problems.includes('逆反');
  const hasGame = problems.includes('游戏') || problems.includes('手机') || problems.includes('网络') || problems.includes('沉迷');
  const hasNegative = problems.includes('负面') || problems.includes('心态') || problems.includes('情绪');
  const hasSocial = problems.includes('社交') || problems.includes('人际') || problems.includes('学校') || problems.includes('同伴') || problems.includes('问题');
  const hasAntiStudy = problems.includes('厌学') || problems.includes('不爱学习') || problems.includes('排斥');

  if (hasProcrastination) {
    if (product === '19.9') {
      return `【习惯提升话术】${nickname}，得知孩子上${grade}了，写作业有些拖拉磨蹭。其实这个年级的习惯非常关键。我们下周刚好有一期19.9元父母习惯破局营，两星期的陪伴式带练，专门针对写作业慢、拖延等问题。特别推荐您花一包烟钱报名学习，我会全程指导您帮孩子建立自驱力！`;
    } else if (product === '扶小鹰') {
      return `【扶小鹰推荐话术】${nickname}，孩子上${grade}写作业拖拉磨蹭，很多时候是底层的专注力、计划感较弱。我们的智能教育硬件「扶小鹰」能够以游戏化的方式科学唤醒专注力并引导孩子自我管理，特别适合这个阶段的孩子，现在订购还有专属1v1诊断服务呢！`;
    } else {
      return `【自驱跟进话术】${nickname}，孩子上${grade}，写作业拖延会严重影响接下来的学习节奏。我们专门针对自驱力培养的「${product}」下周开班，能够帮孩子从根本上解决内驱力不足、拖延磨蹭等症状，建议尽早加入噢！`;
    }
  }

  if (hasAntiStudy) {
    return `【学习动力话术】${nickname}，孩子读${grade}出现对学习排斥、厌学的情绪，家长千万别硬逼。这通常是孩子在学习中缺乏“胜任感”。我们下期专门讲动作方法、重建孩子学习信心的「${product}」对解决这种卡点非常有效，建议给孩子一个改变的契机。`;
  }

  if (hasRebellion) {
    return `【沟通破冰话术】${nickname}，孩子上${grade}正处于敏感期，容易对抗和逆反。硬碰硬只会让距离越来越远。咱们的「${product}」有完整的家庭沟通黄金法则和情绪管理方案，很多家长学完后孩子都变得愿意倾听、主动分享了，诚邀您一起来体验！`;
  }

  if (hasGame) {
    return `【游戏管理话术】${nickname}，孩子在${grade}对手机和游戏有些沉迷，这后面往往折射出孩子在现实中缺乏归属感或价值感。咱们的「${product}」提供了一套科学的屏幕管理协议和多维习惯替代法，可以有效帮孩子平稳脱敏、拉回现实，建议了解一下！`;
  }

  if (hasNegative) {
    return `【心理建设话术】${nickname}，孩子在${grade}阶段出现负面心态，这时候最需要的是家长的情感赋能和正向确认。我们的「${product}」有非常多落地实操的能量支持工具，带家长一起练习建立温馨良性的亲子对话场，快来一起加入吧！`;
  }

  if (hasSocial) {
    return `【社交指导话术】${nickname}，孩子在学校的社交人际和沟通表现，直接影响他的自尊和安全感。咱们「${product}」课程中特设了同理心培养和校园社交适应力板块，可以很好地帮这个阶段的宝贝度过社交心理关卡，真心建议您报一期学习。`;
  }

  // Fallback defaults based on products
  if (product === '19.9') {
    return `【快速促成话术】${nickname}，您看刚好下周有新一期19.9元破局营。这个低成本的体验课包含习惯自测、多节干货，还有我的一对一伴学督促。两周下来就能把孩子的问题理清，咱们可以直接扫这个码报名开启啦！`;
  } else if (product === '扶小鹰') {
    return `【扶小鹰推荐话术】${nickname}，为了更好地给${grade}的宝贝提供高专注练习，我最推荐咱们的旗舰智能伙伴「扶小鹰」，它采用科学的专注力养成法，已经助力成千上万家庭完成自驱力蜕变，越早给孩子配上效果越好。`;
  } else {
    return `【跟进话术】${nickname}，孩子正处在${grade}成长关键期，任何育儿困局越早干预效果越好。我们的「${product}」课程将系统教您如何调整亲子沟通模式、建立自律习惯。今日报名还有专属福利，期待与您一起共学！`;
  }
};

const matchHighIntent = (user: TagUser, sub: number): boolean => {
  if (user.isHighIntent === true) {
    return true;
  }
  if (sub === 1) {
    return user.highIntentSub === 1;
  }
  if (sub === 2) {
    return user.highIntentSub === 2;
  }
  if (sub === 3) {
    return user.highIntentSub === 3;
  }
  if (sub === 4) {
    return user.highIntentSub === 4;
  }
  if (sub === 5) {
    return user.highIntentSub === 5;
  }
  if (sub === 6) {
    return user.watchHours !== undefined && user.watchHours > 0.5; // >30 mins
  }
  if (sub === 7) {
    return user.watchHours !== undefined && user.watchHours > 1.0; // >60 mins
  }
  return false;
};

const HIGH_INTENT_SUBS = [
  { id: 1, label: '参加过公益沙龙/研修班' },
  { id: 2, label: '咨询过孩子问题/课程' },
  { id: 4, label: '超时未付款' },
  { id: 5, label: '报名后退款' },
  { id: 6, label: '看课时长>30分钟' },
  { id: 7, label: '看课时长>60分钟' },
];

const INTENDED_PRODUCTS = ['全部', '19.9', '实践班', '扶小鹰', '180父母训练营'];

interface CRMIntentFollowupProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMIntentFollowup({ onBack, onNavigate }: CRMIntentFollowupProps) {
  const [users, setUsers] = useState<TagUser[]>(DEFAULT_INTENT_USERS);
  const [viewType, setViewType] = useState<'student' | 'trust'>('student');
  const [activeFilter, setActiveFilter] = useState<'all' | 'starred' | 'high_intent' | 'intended_product'>('all');
  const [selectedHighIntentSub, setSelectedHighIntentSub] = useState<number>(1);
  const [showHighIntentSub, setShowHighIntentSub] = useState<boolean>(true);
  const [selectedProductSub, setSelectedProductSub] = useState<string>('全部');
  const [showProductSub, setShowProductSub] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<TagUser | null>(null);

  // New state variables for editing child properties and copying recommendations
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<'grade' | 'problem' | 'stage' | null>(null);
  const [tempProblems, setTempProblems] = useState<string[]>([]);
  const [copiedUserId, setCopiedUserId] = useState<string | null>(null);
  const [expandedUserIds, setExpandedUserIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (userId: string) => {
    setExpandedUserIds(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
  };

  useEffect(() => {
    if (users && users.length > 0) {
      setSelectedUser(users[0]);
    }
  }, []);

  const handleToggleStar = (userId: string) => {
    setUsers(prev => {
      const updated = prev.map(u => u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u);
      if (selectedUser && selectedUser.id === userId) {
        const found = updated.find(u => u.id === userId);
        if (found) setSelectedUser(found);
      }
      return updated;
    });
  };

  const handleUpdateUserField = (userId: string, field: 'childGrade' | 'childProblem' | 'intendedProduct' | 'isHighIntent' | 'studentStage', value: any) => {
    setUsers(prev => {
      const updated = prev.map(u => {
        if (u.id === userId) {
          if (field === 'childProblem') {
            return { ...u, childProblem: value };
          }
          return { ...u, [field]: value };
        }
        return u;
      });
      if (selectedUser && selectedUser.id === userId) {
        const found = updated.find(u => u.id === userId);
        if (found) setSelectedUser(found);
      }
      return updated;
    });
  };

  const handleToggleHighIntent = (userId: string) => {
    setUsers(prev => {
      const updated = prev.map(u => {
        if (u.id === userId) {
          const current = isUserHighIntent(u);
          return { ...u, isHighIntent: !current, highIntentSub: !current ? 1 : undefined };
        }
        return u;
      });
      if (selectedUser && selectedUser.id === userId) {
        const found = updated.find(u => u.id === userId);
        if (found) setSelectedUser(found);
      }
      return updated;
    });
  };

  const handleCopyText = (text: string, userId: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedUserId(userId);
      setTimeout(() => {
        setCopiedUserId(null);
      }, 2000);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  };

  const INTENT_TRUST_STAGES = [
    { id: 0, label: '绑定关系', color: 'bg-blue-50 text-blue-600', icon: UserCheck },
    { id: 1, label: '主动链接与破冰', color: 'bg-slate-100 text-slate-600', icon: Zap },
    { id: 2, label: '精准需求挖掘', color: 'bg-indigo-50 text-indigo-600', icon: SearchIcon },
    { id: 3, label: '定制化问题分析', color: 'bg-pink-50 text-pink-600', icon: Heart },
    { id: 4, label: '推荐19.9体验课', color: 'bg-amber-50 text-amber-600', icon: Lightbulb },
    { id: 5, label: '核心价值传递', color: 'bg-teal-50 text-teal-600', icon: TrendingUp },
    { id: 6, label: '异议处理与沟通', color: 'bg-orange-50 text-orange-600', icon: ShieldCheck },
    { id: 7, label: '19.9成交确单', color: 'bg-green-50 text-green-600', icon: LineChart },
  ];

  const INTENT_STAGE_DETAILS = [
    {
      id: 0,
      description: '绑定专属院长/顾问服务关系，完善基础家庭与孩子习惯档案。',
      scripts: '你好，我是扶鹰的教育合伙人顾问。今天已同步在系统中与您完成专属服务关系的绑定。我会全方位协助您改善育儿问题！',
      painPoints: '信息档案不全，家长未配合提供孩子的基础真实背景。'
    },
    {
      id: 1,
      description: '主动进行首轮微信建联与温和互动，发放欢迎礼包与自我介绍。',
      scripts: '上午好呀！感谢您绑定我的名下，我这里准备了一份咱们扶鹰研发的《10大成长核心习惯自测表》，先免费送给您和孩子。',
      painPoints: '加不上微信、或第一轮发送资料无回复。'
    },
    {
      id: 2,
      description: '倾听挖掘孩子的具体习惯痛点，深度了解家长当前面临的育儿卡点与焦虑。',
      scripts: '看您之前登记过孩子写作业有些拖延，孩子是在学校经常写不完，还是在家里需要督促呢？您可以跟我多倾诉。',
      painPoints: '家长防备心高、言语克制冷漠，无法精准挖掘到痛点。'
    },
    {
      id: 3,
      description: '针对家长的抱怨和焦虑，给予专业的框架剖析并提供一个可以立即实行的微习惯方案。',
      scripts: '作业磨蹭本质上是反馈机制出了问题。今天咱可以试个小方法：先不催促，让他把当晚的作业列个倒排表，每次完成打一小圈。',
      painPoints: '家长虽然倾诉问题，但不愿意实操、或急于索求终极完美大课。'
    },
    {
      id: 4,
      description: '结合痛点切入，顺承推荐19.9家庭教育训练营课，重点突出体验和针对性。',
      scripts: '光这一个方法还不够，下周二扶鹰专门有一个19.9元的线上突破训练营，咱们院长面对面梳理根源，特别推荐您报名。',
      painPoints: '嫌课程虽然便宜但没时间看。'
    },
    {
      id: 5,
      description: '详细拆解19.9课程的核心价值（包括社群带练、院长点睛、1v1咨询），增强家长的信心。',
      scripts: '咱们这个19.9体验营不仅包含5节精品习惯课，我和带练老师还会每天社群指导并安排一次专属的定制自驱力规划方案，非常超值！',
      painPoints: '家长认为19.9体验课太便宜，质疑其含金量。'
    },
    {
      id: 6,
      description: '解答家长的各种疑虑（如时间不合适、孩子不听配合等），并针对性提供保障方案。',
      scripts: '理解您的顾虑。如果没时间跟直播也没关系，随时可以看录播，而且我们的助教老师会给您1v1划出核心重点，保证您能用得上。',
      painPoints: '家长有很多时间上或实操上的借口，迟迟不下单。'
    },
    {
      id: 7,
      description: '完成最后的收款确认，指导家长如何扫码进入听课社群，并对接好专属伴学老师。',
      scripts: '恭喜您迈出了改变的关键一步！请扫这边的专属码，进入我们的伴学群，我们的老师会第一时间帮您做好开营准备。',
      painPoints: '家长扫码后不进群、或者临时退费。'
    }
  ];

  const filteredUsers = users.filter(customer => {
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const nicknameMatch = customer.nickname.toLowerCase().includes(q);
      const gradeMatch = customer.childGrade?.toLowerCase().includes(q) || false;
      const problemMatch = customer.childProblem?.some(p => p.toLowerCase().includes(q)) || false;
      if (!nicknameMatch && !gradeMatch && !problemMatch) return false;
    }
    
    if (activeFilter === 'starred') {
      if (!customer.isFollowing) return false;
    } else if (activeFilter === 'high_intent') {
      if (!matchHighIntent(customer, selectedHighIntentSub)) return false;
    } else if (activeFilter === 'intended_product') {
      if (selectedProductSub !== '全部') {
        if (customer.intendedProduct !== selectedProductSub) return false;
      }
    }
    return true;
  });

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-28">
      {/* 顶部标题栏 & 搜索 & 筛选项 (统一整合，解决高度变化带来的 Bug) */}
      <header className="bg-white sticky top-0 z-30 shadow-sm border-b border-gray-100 flex flex-col">
        {/* 顶部标题栏 & 标题展示 */}
        <div className="px-5 pt-5 pb-3 flex items-center">
          <button onClick={onBack} className="p-1 -ml-1 hover:bg-gray-50 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="flex-1 text-center font-bold text-base text-gray-900 pr-5">意向学员跟进</h1>
        </div>

        {/* 搜索与快捷过滤区域 */}
        <div className="px-5 pb-4 space-y-3">
          {/* 统一风格的搜索栏 */}
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text"
              placeholder="输入名字/手机号/昵称搜索学员"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 border-none rounded-2xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
            />
          </div>

          {/* 筛选项（仅在“学员跟进”视图下才显示，与搜索栏排布在一起，优雅融合） */}
          {viewType === 'student' && (
            <div className="flex items-center space-x-2.5 overflow-x-auto no-scrollbar py-0.5 shrink-0">
              <button 
                onClick={() => {
                  setActiveFilter('all');
                }}
                className={cn(
                  "text-[11px] font-extrabold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border",
                  activeFilter === 'all' 
                    ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                    : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                )}
              >
                全部意向学员({users.length})
              </button>
              <button 
                onClick={() => {
                  if (activeFilter === 'high_intent') {
                    setShowHighIntentSub(!showHighIntentSub);
                  } else {
                    setActiveFilter('high_intent');
                    setShowHighIntentSub(true);
                  }
                }}
                className={cn(
                  "text-[11px] font-extrabold whitespace-nowrap px-3 py-1.1 flex items-center space-x-1.5 rounded-xl transition-all border",
                  activeFilter === 'high_intent' 
                    ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                    : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                )}
              >
                <Zap className={cn("w-3 h-3", activeFilter === 'high_intent' ? "text-indigo-600 fill-indigo-600" : "text-gray-400")} />
                <span>高意向学员({users.filter(isUserHighIntent).length})</span>
                {activeFilter === 'high_intent' && (showHighIntentSub ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
              </button>
              <button 
                onClick={() => {
                  if (activeFilter === 'intended_product') {
                    setShowProductSub(!showProductSub);
                  } else {
                    setActiveFilter('intended_product');
                    setShowProductSub(true);
                  }
                }}
                className={cn(
                  "text-[11px] font-extrabold whitespace-nowrap px-3 py-1.1 flex items-center space-x-1.5 rounded-xl transition-all border",
                  activeFilter === 'intended_product' 
                    ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                    : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                )}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>意向产品</span>
                {activeFilter === 'intended_product' && (showProductSub ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* 主体筛选与列表 */}
      <AnimatePresence mode="wait">
        {viewType === 'student' ? (
          <motion.div
            key="intent-student-view"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="space-y-4 pt-4"
          >

            {/* 高意向学员单选子分类选择区域 */}
            {activeFilter === 'high_intent' && showHighIntentSub && (
              <div className="px-4">
                <div className="bg-indigo-50/40 border border-indigo-100/60 rounded-3xl p-4 space-y-2 text-left shadow-sm backdrop-blur-md">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-xs font-extrabold text-indigo-800/90 flex items-center space-x-1.5">
                      <Zap className="w-3.5 h-3.5 text-indigo-500 fill-indigo-500 animate-pulse" />
                      <span>请单选高意向项：</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {HIGH_INTENT_SUBS.map(sub => {
                      const count = users.filter(u => matchHighIntent(u, sub.id)).length;
                      const isSelected = selectedHighIntentSub === sub.id;
                      return (
                        <button
                          key={sub.id}
                          onClick={() => setSelectedHighIntentSub(sub.id)}
                          className={cn(
                            "w-full flex items-center justify-between text-xs px-3.5 py-2.5 rounded-2xl border transition-all text-left font-semibold active:scale-[0.99]",
                            isSelected 
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100/50" 
                              : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50 hover:text-indigo-600"
                          )}
                        >
                          <div className="flex items-center space-x-2.5">
                            <div className={cn(
                              "w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors",
                              isSelected ? "border-white bg-white" : "border-gray-300 bg-white"
                            )}>
                              {isSelected && <span className="w-2 h-2 rounded-full bg-indigo-600" />}
                            </div>
                            <span className="leading-snug text-[11px]">{sub.label}</span>
                          </div>
                          <span className={cn(
                            "text-[10px] px-2 py-0.5 rounded-full font-bold font-mono shrink-0 ml-2",
                            isSelected ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"
                          )}>
                            {count}人
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-center pt-2">
                    <button 
                      onClick={() => setShowHighIntentSub(false)}
                      className="text-indigo-500 hover:text-indigo-600 p-1 rounded-full hover:bg-indigo-100/50 transition-all flex items-center justify-center active:scale-95"
                    >
                      <ChevronUp className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 意向产品筛选下拉区域 */}
            {activeFilter === 'intended_product' && showProductSub && (
              <div className="px-4">
                <div className="bg-indigo-50/40 border border-indigo-100/60 rounded-3xl p-4 space-y-2 text-left shadow-sm backdrop-blur-md">
                  <div className="flex justify-between items-center mb-2">
                    <div className="text-xs font-extrabold text-indigo-800/90 flex items-center space-x-1.5">
                      <ShoppingBag className="w-3.5 h-3.5 text-indigo-500" />
                      <span>意向产品分类：</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {INTENDED_PRODUCTS.map(prod => {
                      const count = prod === '全部' ? users.length : users.filter(u => u.intendedProduct === prod).length;
                      const isSelected = selectedProductSub === prod;
                      return (
                        <button
                          key={prod}
                          onClick={() => setSelectedProductSub(prod)}
                          className={cn(
                            "flex items-center justify-between text-xs px-3 py-2 rounded-xl border transition-all text-left font-semibold active:scale-[0.99]",
                            isSelected 
                              ? "bg-indigo-600 text-white border-indigo-600" 
                              : "bg-white text-gray-600 border-gray-100 hover:bg-gray-50"
                          )}
                        >
                          <span>{prod}</span>
                          <span className={cn(
                            "text-[10px] px-1.5 py-0.5 rounded-full font-bold font-mono shrink-0 ml-2",
                            isSelected ? "bg-white/20 text-white" : "bg-gray-100 text-gray-400"
                          )}>
                            {count}人
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex justify-center pt-2">
                    <button 
                      onClick={() => setShowProductSub(false)}
                      className="text-indigo-500 hover:text-indigo-600 p-1 rounded-full hover:bg-indigo-100/50 transition-all flex items-center justify-center active:scale-95"
                    >
                      <ChevronUp className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 学员列表区域 */}
            <div className="px-4 space-y-4">
              {filteredUsers.map((customer) => (
                <motion.div 
                  layout
                  key={customer.id} 
                  className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-4 relative overflow-hidden text-left"
                >
                  <div className="relative z-10 flex items-center justify-between pb-3 border-b border-gray-100">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-indigo-50 ring-4 ring-white rounded-2xl flex items-center justify-center text-indigo-600 font-extrabold border border-indigo-100 shadow-sm overflow-hidden text-lg">
                        {customer.nickname[0]}
                      </div>
                      <div>
                        <h3 className="font-extrabold text-gray-900 text-base">{customer.nickname}</h3>
                      </div>
                    </div>

                    {/* 是否为高意向学员 Toggle */}
                    <div className="flex items-center space-x-2 bg-gray-50/50 px-3 py-1.5 rounded-2xl border border-gray-100">
                      <span className="text-[11px] text-gray-400 font-bold">高意向学员</span>
                      <button 
                        onClick={() => handleToggleHighIntent(customer.id)}
                        className={cn(
                          "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                          isUserHighIntent(customer) ? "bg-indigo-600" : "bg-gray-200"
                        )}
                      >
                        <span
                          className={cn(
                            "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                            isUserHighIntent(customer) ? "translate-x-4" : "translate-x-0"
                          )}
                        />
                      </button>
                    </div>
                  </div>

                  {/* 信息项展示 */}
                  <div className="space-y-3.5 relative z-10">
                    {/* 意向产品（可选择） */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                        <span className="text-xs text-gray-500 font-bold">意向产品</span>
                      </div>
                      <div className="relative min-w-[140px]">
                        <select
                          value={customer.intendedProduct || '19.9'}
                          onChange={(e) => handleUpdateUserField(customer.id, 'intendedProduct', e.target.value)}
                          className="appearance-none w-full bg-gray-50/80 hover:bg-gray-100/85 active:bg-gray-100 text-gray-800 font-extrabold text-xs px-3 py-2 pr-8 rounded-xl border border-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 cursor-pointer transition-all text-right"
                        >
                          <option value="19.9">19.9</option>
                          <option value="实践班">实践班</option>
                          <option value="扶小鹰">扶小鹰</option>
                          <option value="180父母训练营">180父母训练营</option>
                        </select>
                        <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
                      </div>
                    </div>

                    {/* 主要痛点/核心卡点 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        <span className="text-xs text-gray-500 font-bold">主要痛点/核心卡点</span>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingUserId(customer.id);
                          setEditingField('problem');
                          setTempProblems(customer.childProblem || []);
                        }}
                        className={cn(
                          "text-xs px-3 py-1.5 rounded-xl font-bold transition-all border",
                          customer.childProblem && customer.childProblem.length > 0 
                            ? "bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-100/60" 
                            : "bg-gray-50 text-gray-400 border-dashed border-gray-300 hover:bg-gray-100"
                        )}
                      >
                        {customer.childProblem && customer.childProblem.length > 0 
                          ? customer.childProblem.join('、') 
                          : '待选择'}
                      </button>
                    </div>

                    {/* 孩子年级 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-xs text-gray-500 font-bold">孩子年级</span>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingUserId(customer.id);
                          setEditingField('grade');
                        }}
                        className={cn(
                          "text-xs px-3 py-1.5 rounded-xl font-bold transition-all border",
                          customer.childGrade 
                            ? "bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-100/60" 
                            : "bg-gray-50 text-gray-400 border-dashed border-gray-300 hover:bg-gray-100"
                        )}
                      >
                        {customer.childGrade || '待选择'}
                      </button>
                    </div>

                    {/* 跟进阶段 (高亮情绪化设计，重点强化跟进进度) */}
                    <div className={cn(
                      "flex items-center justify-between p-2.5 px-3.5 rounded-2xl border transition-all duration-300 relative overflow-hidden",
                      customer.studentStage
                        ? "bg-indigo-50/70 border-indigo-200 shadow-sm shadow-indigo-100/40 animate-none"
                        : "bg-amber-50/50 border-amber-200/70 border-dashed"
                    )}>
                      {/* 高亮背景侧边流光指示条 */}
                      {customer.studentStage && (
                        <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
                      )}
                      
                      <div className="flex items-center space-x-2.5">
                        <span className={cn(
                          "w-2 h-2 rounded-full shrink-0",
                          customer.studentStage ? "bg-indigo-600 animate-pulse" : "bg-amber-500"
                        )} />
                        <span className={cn(
                          "text-xs font-extrabold tracking-wide",
                          customer.studentStage ? "text-indigo-900" : "text-amber-800"
                        )}>跟进阶段</span>
                      </div>
                      <button 
                        onClick={() => {
                          setEditingUserId(customer.id);
                          setEditingField('stage');
                        }}
                        className={cn(
                          "text-xs px-3.5 py-1.5 rounded-xl font-black transition-all border shadow-sm select-none active:scale-95",
                          customer.studentStage 
                            ? "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700 hover:shadow-md" 
                            : "bg-white text-amber-700 border-amber-200 hover:bg-amber-50 hover:border-amber-300"
                        )}
                      >
                        {customer.studentStage || '待选择'}
                      </button>
                    </div>
                  </div>

                  {/* 推荐跟进策略 Speech Bubble */}
                  <div className="bg-indigo-50/40 rounded-2xl p-4 border border-indigo-100/30 text-left relative z-10">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] text-indigo-600 font-bold tracking-wide uppercase flex items-center space-x-1">
                        <Lightbulb className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
                        <span>推荐跟进策略</span>
                      </span>
                      <button 
                        onClick={() => handleCopyText(generateFollowupScript(customer), customer.id)}
                        className="text-[10px] text-indigo-500 hover:text-indigo-700 font-bold flex items-center space-x-1 hover:bg-indigo-100/70 px-2 py-1 rounded bg-indigo-50 border border-indigo-100 transition-all active:scale-95"
                      >
                        {copiedUserId === customer.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600" />
                            <span className="text-emerald-600 font-bold">已复制</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>复制话术</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className={cn(
                      "text-[11px] text-gray-750 leading-relaxed font-semibold transition-all duration-300",
                      !(expandedUserIds[customer.id] || false) && "line-clamp-4"
                    )}>
                      {generateFollowupScript(customer)}
                    </p>
                    <div className="flex justify-center mt-1.5">
                      <button 
                        onClick={() => toggleExpand(customer.id)}
                        className="text-indigo-500 hover:text-indigo-600 p-1 rounded-full hover:bg-indigo-100/50 transition-all flex items-center justify-center active:scale-95"
                      >
                        {(expandedUserIds[customer.id] || false) ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* 操作入口 (入口不变) */}
                  <div className="flex items-center space-x-3 pt-1 relative z-10">
                    <button 
                      onClick={() => {
                        const mappedMember = {
                          id: customer.id,
                          nickname: customer.nickname,
                          level: `意向学员`,
                          timeTag: customer.source || "意向跟进",
                          lastActive: '进行中',
                          completeness: getCompleteness(customer),
                          coreProblem: customer.childProblem?.join('、') || '',
                          revenue: 0,
                          tags: [...(customer.childProblem || [])],
                          phone: '138****8888',
                          childGrade: customer.childGrade,
                          childGender: '男孩',
                          childProblem: customer.childProblem,
                          parentStatus: [],
                          source: customer.source,
                          backView: 'crmIntent' as View,
                        };
                        onNavigate('intelligence', mappedMember);
                      }}
                      className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all cursor-pointer border-none outline-none"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>智能跟进</span>
                    </button>
                    <button 
                      onClick={() => {
                        const mappedMember = {
                          id: customer.id,
                          nickname: customer.nickname,
                          level: `意向学员`,
                          timeTag: customer.source || "意向跟进",
                          lastActive: '进行中',
                          completeness: getCompleteness(customer),
                          coreProblem: customer.childProblem?.join('、') || '',
                          revenue: 0,
                          tags: [...(customer.childProblem || [])],
                          phone: '138****8888',
                          childGrade: customer.childGrade,
                          childGender: '男孩',
                          childProblem: customer.childProblem,
                          parentStatus: [],
                          source: customer.source,
                          backView: 'crmIntent' as View,
                        };
                        onNavigate('profile', mappedMember);
                      }}
                      className="flex-1 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 active:scale-95 transition-all cursor-pointer shadow-sm outline-none"
                    >
                       <span>学员档案({getCompleteness(customer)}%)</span>
                       <ChevronRight className="w-4 h-4 text-gray-400" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="intent-trust-view"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="p-4 space-y-6"
          >
            {INTENT_TRUST_STAGES.map((stage, idx) => {
              const stageCustomers = users.filter(c => c.trustStage === stage.id);
              const details = INTENT_STAGE_DETAILS[idx];
              return (
                <div key={stage.id} className="relative">
                  {idx < INTENT_TRUST_STAGES.length - 1 && (
                    <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-indigo-100/50 z-0" />
                  )}
                  
                  <div className="flex items-start space-x-4 relative z-10">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm border-4 border-white",
                      stage.color
                    )}>
                      <span className="text-xs font-bold">{idx + 1}</span>
                    </div>

                    <div className="flex-1 space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900 flex items-center space-x-2">
                           <span>{stage.label}</span>
                           <span className="text-[10px] text-gray-400 font-normal">({stageCustomers.length}人)</span>
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {stageCustomers.map(c => (
                          <button 
                            key={c.id}
                            onClick={() => onNavigate('crmFollowupAdvice', { ...c, name: c.nickname, lastRecord: '进行中', fromView: 'crmIntent' })}
                            className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[11px] font-bold text-indigo-600 shadow-sm border border-indigo-50 active:scale-90 transition-all overflow-hidden"
                          >
                            {c.nickname[0]}
                          </button>
                        ))}
                      </div>

                      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 space-y-3">
                         <div className="flex items-start space-x-2">
                           <HelpCircle className="w-3.5 h-3.5 text-gray-300 mt-0.5 shrink-0" />
                           <p className="text-[10px] text-gray-500 leading-relaxed"><span className="text-gray-900 font-bold">说明：</span>{details.description}</p>
                         </div>
                         <div className="flex items-start space-x-2">
                           <Lightbulb className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
                           <p className="text-[10px] text-gray-500 leading-relaxed"><span className="text-amber-600 font-bold">推荐话术：</span>{details.scripts}</p>
                         </div>
                         <div className="flex items-start space-x-2">
                           <AlertCircleIcon className="w-3.5 h-3.5 text-rose-400 mt-0.5 shrink-0" />
                           <p className="text-[10px] text-gray-500 leading-relaxed"><span className="text-rose-600 font-bold">瓶颈卡点：</span>{details.painPoints}</p>
                         </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Grade or Pain Point Overlay Modal */}
      <AnimatePresence>
        {editingUserId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setEditingUserId(null);
                setEditingField(null);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl z-50 text-left"
            >
              <h3 className="text-base font-extrabold text-gray-900 mb-4">
                {editingField === 'grade' 
                  ? '选择孩子年级' 
                  : editingField === 'stage' 
                  ? '选择跟进阶段' 
                  : '选择主要痛点/核心卡点'}
              </h3>

              {editingField === 'grade' ? (
                <div className="grid grid-cols-3 gap-2">
                  {['小一', '小二', '小三', '小四', '小五', '小六', '初一', '初二', '初三', '高一', '高二', '高三'].map(g => {
                    const currentUser = users.find(u => u.id === editingUserId);
                    const isSelected = currentUser?.childGrade === g;
                    return (
                      <button
                        key={g}
                        onClick={() => {
                          handleUpdateUserField(editingUserId, 'childGrade', g);
                          setEditingUserId(null);
                          setEditingField(null);
                        }}
                        className={cn(
                          "py-2.5 px-1 rounded-xl text-xs font-black border transition-all text-center",
                          isSelected 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                            : "bg-gray-50 border-gray-100 text-gray-600 hover:border-indigo-150"
                        )}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              ) : editingField === 'stage' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-1">
                    {['①主动破冰', '②建立情感连接', '③精准挖需', '④家长归因', '⑤给学习建议', '⑥塑造课程/产品价值', '⑦异议处理和关单'].map(s => {
                      const currentUser = users.find(u => u.id === editingUserId);
                      const isSelected = currentUser?.studentStage === s;
                      return (
                        <button
                          key={s}
                          onClick={() => {
                            handleUpdateUserField(editingUserId, 'studentStage', s);
                            setEditingUserId(null);
                            setEditingField(null);
                          }}
                          className={cn(
                            "py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-between text-left",
                            isSelected 
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                              : "bg-gray-50 border-gray-100 text-gray-650 hover:border-indigo-150"
                          )}
                        >
                          <span>{s}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex space-x-3 pt-2">
                    <button
                      onClick={() => {
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-gray-50 border border-gray-100 text-gray-500 rounded-xl text-xs font-bold transition-all hover:bg-gray-100/50"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => {
                        handleUpdateUserField(editingUserId, 'studentStage', undefined);
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-100/50 transition-all opacity-95 hover:opacity-100"
                    >
                      清除卡点/不设阶段
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {['拖拉', '厌学', '对抗', '负面心态', '游戏沉迷', '社交问题'].map(p => {
                      const isSelected = tempProblems.includes(p);
                      return (
                        <button
                          key={p}
                          onClick={() => {
                            if (isSelected) {
                              setTempProblems(prev => prev.filter(item => item !== p));
                            } else {
                              setTempProblems(prev => [...prev, p]);
                            }
                          }}
                          className={cn(
                            "py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-between",
                            isSelected 
                              ? "bg-rose-50 border-rose-200 text-rose-600" 
                              : "bg-gray-50 border-gray-100 text-gray-650 hover:border-rose-150"
                          )}
                        >
                          <span>{p}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      onClick={() => {
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-gray-50 border border-gray-100 text-gray-500 rounded-xl text-xs font-bold transition-all hover:bg-gray-100/50"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => {
                        handleUpdateUserField(editingUserId, 'childProblem', tempProblems);
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100"
                    >
                      确定保存
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
