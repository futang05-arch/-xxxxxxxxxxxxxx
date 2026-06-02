import { ChevronLeft, MessageSquare, Target, Zap, TrendingUp, LineChart, ShieldCheck, Heart, Search as SearchIcon, HelpCircle, Lightbulb, AlertCircle as AlertCircleIcon, Video, Star, BellOff } from 'lucide-react';
import { useState, useEffect } from 'react';
import { View, TagUser } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const getCompleteness = (user: TagUser): number => {
  const fixedMap: Record<string, number> = {
    's1': 40,
    's2': 35,
    's3': 85,
    's4': 30,
    's5': 70,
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

interface UserTagsProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function UserTags({ onBack, onNavigate }: UserTagsProps) {
  const [intendedUsers, setIntendedUsers] = useState<TagUser[]>([
    { id: 'i1', nickname: '小刘', avatar: 'L', type: 'intended' },
    { id: 'i2', nickname: '小黄', avatar: 'H', type: 'intended' },
    { id: 'i3', nickname: '小张', avatar: 'Z', type: 'intended' },
  ]);

  const [boundUsers, setBoundUsers] = useState<TagUser[]>([
    { id: 'b1', nickname: '小赵', avatar: 'Z', type: 'bound' },
    { id: 'b2', nickname: '小钱', avatar: 'Q', type: 'bound' },
    { id: 'b3', nickname: '老周', avatar: 'Z', type: 'bound' },
  ]);

  const [sleepingList, setSleepingList] = useState<TagUser[]>([
    { id: 's1', nickname: '小卫', avatar: 'W', type: 'sleeping', trustStage: 0, childGrade: '三年级', source: '朋友圈', isFollowing: true, sleepDuration: 4.5, childProblem: ['拖延症、丢三落四'], purchasedProduct: '19.9门诊营', noDisturb: false },
    { id: 's2', nickname: '小顾', avatar: 'G', type: 'sleeping', trustStage: 1, childGrade: '初一', source: '社群', isFollowing: false, sleepDuration: 8.0, childProblem: ['逆反心理强'], purchasedProduct: '扶小鹰学习机', noDisturb: true },
    { id: 's3', nickname: '老蒋', avatar: 'J', type: 'sleeping', trustStage: 2, childGrade: '五年级', source: '转介绍', isFollowing: true, childProblem: ['无学习动力'], sleepDuration: 14.5, purchasedProduct: '实践班：498元', noDisturb: false },
    { id: 's4', nickname: '陈妈妈', avatar: 'C', type: 'sleeping', trustStage: 0, childGrade: '四年级', source: '线下', isFollowing: false, sleepDuration: 5.0, childProblem: ['作业马虎'], purchasedProduct: '180天高分训练营父母课', noDisturb: false },
    { id: 's5', nickname: '王老师', avatar: 'W', type: 'sleeping', trustStage: 4, childGrade: '六年级', source: '朋友圈', isFollowing: true, childProblem: ['专注力差、容易神游'], sleepDuration: 9.5, purchasedProduct: '扶小鹰学习机', noDisturb: false },
  ]);

  const [selectedTag, setSelectedTag] = useState<'bound' | 'intended' | 'sleeping'>('sleeping');
  const [viewType, setViewType] = useState<'student' | 'trust'>('student');
  const [activeFilter, setActiveFilter] = useState<'all' | 'learning' | 'starred' | 'sleep_3_6' | 'sleep_6_12' | 'sleep_12_plus'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<TagUser | null>(null);
  const [stepData, setStepData] = useState<Record<string, string>>({});
  const [editingStep, setEditingStep] = useState<string | null>(null);

  useEffect(() => {
    if (sleepingList && sleepingList.length > 0) {
      setSelectedUser(sleepingList[0]);
    }
  }, []);

  const handleToggleStar = (userId: string) => {
    setSleepingList(prev => {
      const updated = prev.map(u => u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u);
      if (selectedUser && selectedUser.id === userId) {
        const found = updated.find(u => u.id === userId);
        if (found) setSelectedUser(found);
      }
      return updated;
    });
  };

  const handleToggleNoDisturb = (userId: string) => {
    setSleepingList(prev => {
      const updated = prev.map(u => u.id === userId ? { ...u, noDisturb: !u.noDisturb } : u);
      if (selectedUser && selectedUser.id === userId) {
        const found = updated.find(u => u.id === userId);
        if (found) setSelectedUser(found);
      }
      return updated;
    });
  };

  const SLEEPING_TRUST_STAGES = [
    { id: 0, label: '主动链接与破冰', color: 'bg-slate-100 text-slate-600', icon: Zap },
    { id: 1, label: '建立情感链接', color: 'bg-pink-50 text-pink-600', icon: Heart },
    { id: 2, label: '需求挖掘', color: 'bg-blue-50 text-blue-600', icon: SearchIcon },
    { id: 3, label: '问题分析与家长归因', color: 'bg-purple-50 text-purple-600', icon: Target },
    { id: 4, label: '了解停止原因并给学习建议', color: 'bg-amber-50 text-amber-600', icon: Lightbulb },
    { id: 5, label: '强调继续学习重要性', color: 'bg-indigo-50 text-indigo-600', icon: TrendingUp },
    { id: 6, label: '异议处理与关单', color: 'bg-orange-50 text-orange-600', icon: ShieldCheck },
    { id: 7, label: '成交状态确认', color: 'bg-green-50 text-green-600', icon: LineChart },
  ];

  const SLEEPING_STAGE_DETAILS = [
    {
      id: 0,
      description: '重新取得沟通机会，说明本地/院长关系。',
      scripts: '好久不见啦！最近整理咱们本地学员建档，看到您之前特别支持，想跟您简单问个好...',
      painPoints: '对方已删除微信、或者态度十分冷漠，“你是谁”。'
    },
    {
      id: 1,
      description: '聊孩子、家长近况和过去学习感受。',
      scripts: '看您朋友圈孩子最近长高了不少！上个阶段在咱们这学的时候还特别认真，最近学习状态怎么样？',
      painPoints: '聊不起来，对方只回复客套词如“挺好的，谢谢”。'
    },
    {
      id: 2,
      description: '了解当前孩子问题和家长卡点。',
      scripts: '很多人在这个阶段都会遇到类似的问题，咱们孩子现在主要在写作业还是沟通上有些卡点？',
      painPoints: '家长处于戒备心理，不愿吐露真实难处。'
    },
    {
      id: 3,
      description: '复盘停止学习原因，温和归因。',
      scripts: '其实咱们之前断了学习确实蛮可惜，行为习惯很容易有反复，教育也有点断层，咱们一起复盘一下。',
      painPoints: '家长归罪于孩子不听话，不愿承认自己方法也存在中断问题。'
    },
    {
      id: 4,
      description: '结合原因推荐重新进入路径。',
      scripts: '了解了，之前是因为时间太紧，那这次我们量身定制个每天5分钟的碎片化微习惯建议。',
      painPoints: '方案太重，家长嫌麻烦。'
    },
    {
      id: 5,
      description: '塑造浸泡、练习、圈子和陪伴价值。',
      scripts: '孩子教育是个持久战，一定要在咱们这个社群浸泡、和同频家长多倾听分享，陪伴价值非常关键。',
      painPoints: '家长赞同重要性，但依然没有实际行动意愿。'
    },
    {
      id: 6,
      description: '处理没时间/没效果/防备/忙不过来。',
      scripts: '很多家长说没时间，其实越忙越需要掌握高效方法，反而能给您每天省出两个小时。',
      painPoints: '家长用“手头紧/防备深/真的很忙”等借口持续推迟。'
    },
    {
      id: 7,
      description: '确认是否继续学习、选期、进群、后续陪伴。',
      scripts: '太棒了，那咱们就说定了！我这就帮您拉进这一期的复训群，咱从下周一重新开始！',
      painPoints: '最后一刻拖延不进群或放弃付款。'
    },
  ];

  const boundSteps = [
    { id: 'b-step1', title: '① 初步沟通，确认用户基本信息', library: '沟通话术库' },
    { id: 'b-step2', title: '② 建立初步信任，了解学习意愿', library: '信任建立话术库' },
    { id: 'b-step3', title: '③ 判断是否具备付费潜力', library: '潜力评估话术库' },
  ];

  const intendedSteps = [
    { id: 'i-step1', title: '① 主动取得链接和沟通机会', library: '主动链接话术库' },
    { id: 'i-step2', title: '② 了解孩子和家长基本情况，建立情感和信任链接', library: '主动链接话术库' },
    { id: 'i-step3', title: '③ 对方的痛点 and 需求点', library: '挖需话术库' },
    { id: 'i-step4', title: '④ 对于这个需求点，家长过去是否采取过行动，效果怎么样，接下来什么想法？', library: '挖需话术库' },
    { id: 'i-step5', title: '⑤ 自己给到的学习建议', library: '挖需话术库' },
    { id: 'i-step6', title: '⑥ 沟通中建议是否愿意采纳？', library: null, hidePractice: true },
    { id: 'i-step7', title: '⑦ 是否已继续学习', type: 'select', options: ['是', '否'], hidePractice: true },
  ];

  const sleepingSteps = [
    { id: 's-step1', title: '① 主动取得链接和沟通机会', library: '主动链接话术库' },
    { id: 's-step2', title: '② 重新建立情感连接和信任', library: '唤醒话术库' },
    { id: 's-step3', title: '③ 了解停止学习原因', library: '挖需话术库' },
    { id: 's-step4', title: '④ 给到继续学习建议', library: '继续学习话术库' },
    { id: 's-step5', title: '⑤ 沟通中建议是否愿意采纳？', library: null, hidePractice: true },
    { id: 's-step6', title: '⑦ 是否已继续学习', type: 'select', options: ['是', '否'], hidePractice: true },
  ];

  const handleSaveStep = (id: string, text: string) => {
    setStepData(prev => ({ ...prev, [id]: text }));
    setEditingStep(null);
  };

  const handleMarkAsIntended = (user: TagUser) => {
    setBoundUsers(prev => prev.filter(u => u.id !== user.id));
    const newUser = { ...user, type: 'intended' as const };
    setIntendedUsers(prev => [newUser, ...prev]);
    
    // Switch to intended tab and select the user
    setSelectedTag('intended');
    setSelectedUser(newUser);
  };

  const getGeneralScripts = (stepTitle: string) => {
    if (stepTitle.includes('取得链接')) return [
      '好久没联系了，最近看你朋友圈分享的孩子状态挺不错的，过来问候一下。',
      '最近扶鹰出了一些针对孩子学习习惯的新课，感觉挺适合你家孩子的。',
      '这几天整理了一下咱们之前的聊天记录，想到一个点可能对你有帮助。'
    ];
    if (stepTitle.includes('痛点') || stepTitle.includes('需求')) return [
      '听您这么说，孩子现在的状态确实让家长挺头疼的。',
      '很多家长在这个阶段都会遇到类似的问题，咱们可以一起聊聊核心原因。',
      '您觉得孩子目前最让您担心的一个具体细节是什么？'
    ];
    return [
      '我们可以先从调整沟通方式开始，看看孩子的反馈。',
      '建议先不要给太大的压力，给孩子一点缓冲的时间。',
      '如果您愿意，我可以帮您详细拆解一下接下来的操作细节。'
    ];
  };

  const getPersonalizedScripts = (stepTitle: string) => {
    return [
      '针对孩子三年级的阶段特点，在这个时期建立规则感是非常关键的。',
      '关于孩子玩手机的问题，其实强行收手机往往会激化矛盾。',
      '我帮您整理了一个适合三年级孩子的作息表建议，您可以参考。',
      '这种厌学情绪可能和最近的课程难度增加有关，我们可以从疏导压力入手。'
    ];
  };

  const getProblemPoints = () => {
    const problems = [
      '家长不愿聊，回复冷淡',
      '家长说孩子最近挺好的，不需要',
      '家长说太忙了，没时间看内容',
      '家长对课程价格有质疑',
      '家长觉得孩子已经没救了，想放弃',
      '家长说之前试过很多方法都没用'
    ];
    return problems.sort(() => 0.5 - Math.random()).slice(0, 3);
  };

  const selectTag = (tagId: 'bound' | 'intended' | 'sleeping') => {
    setSelectedTag(tagId);
    if (tagId === 'bound') setSelectedUser(boundUsers[0] || null);
    else if (tagId === 'intended') setSelectedUser(intendedUsers[0] || null);
    else if (tagId === 'sleeping') setSelectedUser(sleepingList[0] || null);
  };

  const filteredUsers = sleepingList.filter(customer => {
    // Search filter: 支持 名字、手机号、昵称等
    if (searchQuery) {
      const lowerQuery = searchQuery.trim().toLowerCase();
      const matchSearch = customer.nickname.toLowerCase().includes(lowerQuery) || 
                          (customer.phone && customer.phone.includes(lowerQuery)) ||
                          (customer.source && customer.source.toLowerCase().includes(lowerQuery)) ||
                          (customer.purchasedProduct && customer.purchasedProduct.toLowerCase().includes(lowerQuery));
      if (!matchSearch) return false;
    }
    
    // Filters selector
    if (activeFilter === 'learning') {
      if (customer.trustStage! < 4) return false;
    } else if (activeFilter === 'starred') {
      if (!customer.isFollowing) return false;
    } else if (activeFilter === 'sleep_3_6') {
      const duration = customer.sleepDuration || 0;
      if (duration < 3 || duration > 6) return false;
    } else if (activeFilter === 'sleep_6_12') {
      const duration = customer.sleepDuration || 0;
      if (duration <= 6 || duration > 12) return false;
    } else if (activeFilter === 'sleep_12_plus') {
      const duration = customer.sleepDuration || 0;
      if (duration <= 12) return false;
    }
    return true;
  });

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">沉睡PLUS跟进</h1>
        <div className="w-8" />
      </header>

      <div className="px-4 py-4 space-y-4">
        {/* Tag Definition Area */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-indigo-50 relative overflow-hidden">
          <div className="pr-20">
            <h3 className="text-sm font-bold text-indigo-600 mb-2">沉睡PLUS</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-semibold">
              定义：已是PLUS但沉睡了3个月及以上的用户。服务核心原则：
            </p>
            <div className="mt-2 space-y-1">
              <p className="text-[11px] text-gray-500">① 主动沟通重连情感（了解近况，给建议）</p>
              <p className="text-[11px] text-gray-500">② 了解停止学习的真实原因</p>
              <p className="text-[11px] text-gray-500">③ 结合真实情况，给到继续学习的建议</p>
            </div>
          </div>
          
          <div className="absolute right-4 bottom-4 w-20 flex flex-col items-center">
            <div className="w-16 h-12 bg-gray-100 rounded-lg overflow-hidden relative flex items-center justify-center group cursor-pointer border border-gray-200">
               <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
               <Video className="w-6 h-6 text-indigo-400" />
            </div>
            <span className="text-[9px] text-gray-400 mt-1 text-center font-medium leading-tight">快速唤醒沉睡用户</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {viewType === 'student' ? (
            <motion.div
              key="student-view"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-4"
            >
              {/* 搜索框 */}
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input 
                  type="text"
                  placeholder="输入名字/手机号/昵称搜索学员"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border-none rounded-2xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
                />
              </div>

              {/* 筛选区域 */}
              <div className="bg-white px-4 py-3 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto no-scrollbar">
                <div className="flex items-center space-x-3 min-w-max pb-1">
                  <button 
                    onClick={() => setActiveFilter('all')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border",
                      activeFilter === 'all' 
                        ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                        : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                    )}
                  >
                    全部沉睡PLUS({sleepingList.length})
                  </button>
                  <button 
                    onClick={() => setActiveFilter('starred')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border flex items-center space-x-1",
                      activeFilter === 'starred' 
                        ? "bg-amber-50 text-amber-600 border-amber-200" 
                        : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                    )}
                  >
                    <Star className={cn("w-3.5 h-3.5", activeFilter === 'starred' ? "fill-amber-500 text-amber-500" : "text-gray-400")} />
                    <span>重点关注({sleepingList.filter(u => u.isFollowing).length})</span>
                  </button>
                  <button 
                    onClick={() => setActiveFilter('learning')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border",
                      activeFilter === 'learning' 
                        ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                        : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                    )}
                  >
                    继续学习({sleepingList.filter(u => u.trustStage! >= 4).length})
                  </button>

                  <div className="h-4 w-[1px] bg-gray-200 self-center mx-1" />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest self-center">沉睡时长:</span>

                  <button 
                    onClick={() => setActiveFilter('sleep_3_6')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border",
                      activeFilter === 'sleep_3_6' 
                        ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                        : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                    )}
                  >
                    3-6个月({sleepingList.filter(u => (u.sleepDuration || 0) >= 3 && (u.sleepDuration || 0) <= 6).length})
                  </button>
                  <button 
                    onClick={() => setActiveFilter('sleep_6_12')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border",
                      activeFilter === 'sleep_6_12' 
                        ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                        : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                    )}
                  >
                    6个月-12个月({sleepingList.filter(u => (u.sleepDuration || 0) > 6 && (u.sleepDuration || 0) <= 12).length})
                  </button>
                  <button 
                    onClick={() => setActiveFilter('sleep_12_plus')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-3 py-1.5 rounded-xl transition-all border",
                      activeFilter === 'sleep_12_plus' 
                        ? "bg-indigo-50 text-indigo-600 border-indigo-200" 
                        : "bg-gray-50 text-gray-400 border-transparent hover:bg-gray-100"
                    )}
                  >
                    12个月以上({sleepingList.filter(u => (u.sleepDuration || 0) > 12).length})
                  </button>
                </div>
              </div>

              {/* 学员列表 */}
              <div className="space-y-4">
                {filteredUsers.map((customer) => (
                  <motion.div 
                    layout
                    key={customer.id} 
                    className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-4 relative overflow-hidden"
                  >
                    <div className="relative z-10 flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-indigo-50 ring-4 ring-white rounded-2xl flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
                          {customer.nickname[0]}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                             <h3 className="font-bold text-gray-900">{customer.nickname}</h3>
                             <button
                               onClick={(e) => {
                                 e.stopPropagation();
                                 handleToggleNoDisturb(customer.id);
                               }}
                               className={cn(
                                 "px-1.5 py-0.5 rounded text-[9px] font-black flex items-center space-x-0.5 transition-all border shrink-0",
                                 customer.noDisturb 
                                   ? "bg-rose-50 text-rose-600 border-rose-200" 
                                   : "bg-gray-50 text-gray-400 border-gray-100 hover:text-rose-500 hover:border-rose-100"
                               )}
                             >
                               <BellOff className="w-2.5 h-2.5" />
                               <span>{customer.noDisturb ? "免打扰" : "设免打扰"}</span>
                             </button>
                             {customer.isFollowing && <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className="text-[10px] bg-slate-50 text-gray-500 px-1.5 py-0.5 rounded font-medium">已购: {customer.purchasedProduct || '扶小鹰'}</span>
                            <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-bold">{customer.childGrade}</span>
                          </div>
                        </div>
                      </div>

                      {/* 重点关注标识按钮：默认置灰，点击点亮 */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleStar(customer.id);
                        }}
                        className={cn(
                          "flex items-center space-x-1 px-2.5 py-1.5 rounded-full text-[10px] font-bold transition-all border shrink-0",
                          customer.isFollowing 
                            ? "bg-amber-100/60 text-amber-600 border-amber-200/80 shadow-sm" 
                            : "bg-gray-50 text-gray-400 border-gray-150 hover:bg-gray-100"
                        )}
                        id={`star-btn-sleep-${customer.id}`}
                      >
                        <Star className={cn("w-3 h-3 transition-colors", customer.isFollowing ? "fill-amber-500 text-amber-500" : "text-gray-400")} />
                        <span>重点关注</span>
                      </button>
                    </div>

                    {/* 学员跟进主要基础和状态信息 */}
                    <div className="bg-gray-50/50 p-4 rounded-2xl space-y-3 text-[11px] relative z-10 border border-gray-100/50">
                      <div className="grid grid-cols-3 gap-x-2 divide-x divide-gray-150 text-left">
                        <div className="space-y-0.5 px-1 first:pl-0">
                          <span className="text-gray-400 font-bold block">已购产品</span>
                          <span className="text-indigo-600 font-extrabold truncate block">{customer.purchasedProduct || '扶小鹰'}</span>
                        </div>
                        <div className="space-y-0.5 px-3">
                          <span className="text-gray-400 font-bold block">孩子年级</span>
                          <span className="text-gray-750 font-semibold block">{customer.childGrade || '暂未填写'}</span>
                        </div>
                        <div className="space-y-0.5 px-3 last:pr-0">
                          <span className="text-gray-400 font-bold block">已沉睡</span>
                          <span className="text-red-500 font-extrabold block">{customer.sleepDuration !== undefined ? `${customer.sleepDuration}个月` : '3个月以上'}</span>
                        </div>
                      </div>

                      <div className="border-t border-dashed border-gray-200/60 pt-2.5">
                        <div className="space-y-0.5">
                          <span className="text-gray-400 font-bold block">主要痛点/核心卡点</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {customer.childProblem && customer.childProblem.length > 0 ? (
                              customer.childProblem.map((p, i) => (
                                <span key={i} className="text-[9px] bg-rose-50 text-rose-500 px-1.5 py-0.5 rounded font-black">#{p}</span>
                              ))
                            ) : (
                              <span className="text-gray-450 italic font-medium">基本上无痛点记载/暂稳状态</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 pt-2 relative z-10">
                      <button 
                        onClick={() => onNavigate('crmFollowupAdvice', { ...customer, name: customer.nickname, fromView: 'tags' })}
                        className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>智能跟进</span>
                      </button>
                      <button 
                        onClick={() => {
                          const mappedMember = {
                            id: customer.id,
                            nickname: customer.nickname,
                            level: `沉睡PLUS`,
                            timeTag: customer.source || "沉睡唤醒",
                            lastActive: '进行中',
                            completeness: getCompleteness(customer),
                            coreProblem: customer.childProblem?.join('、') || '',
                            revenue: 499,
                            tags: [...(customer.childProblem || [])],
                            phone: '138****8888',
                            childGrade: customer.childGrade,
                            childGender: '男孩',
                            childProblem: customer.childProblem,
                            parentStatus: [],
                            source: customer.source,
                            backView: 'tags' as View,
                          };
                          onNavigate('profile', mappedMember);
                        }}
                        className="flex-1 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl text-[11px] font-bold flex items-center justify-center space-x-2 active:scale-95 transition-all"
                      >
                         <span>学员档案({getCompleteness(customer)}%)</span>
                         <ChevronLeft className="w-4 h-4 rotate-180" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="trust-view"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              {SLEEPING_TRUST_STAGES.map((stage, idx) => {
                const stageCustomers = sleepingList.filter(c => c.trustStage === stage.id);
                const details = SLEEPING_STAGE_DETAILS[idx];
                return (
                  <div key={stage.id} className="relative">
                    {idx < SLEEPING_TRUST_STAGES.length - 1 && (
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
                              onClick={() => onNavigate('crmFollowupAdvice', { ...c, name: c.nickname, fromView: 'tags' })}
                              className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[11px] font-bold text-indigo-600 shadow-sm border border-indigo-50 active:scale-90 transition-all"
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
                             <p className="text-[10px] text-gray-500 leading-relaxed"><span className="text-amber-600 font-bold">通用话术：</span>{details.scripts}</p>
                           </div>
                           <div className="flex items-start space-x-2">
                             <AlertCircleIcon className="w-3.5 h-3.5 text-rose-400 mt-0.5 shrink-0" />
                             <p className="text-[10px] text-gray-500 leading-relaxed"><span className="text-rose-600 font-bold">卡点问题：</span>{details.painPoints}</p>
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
      </div>

    </div>
  );
}
