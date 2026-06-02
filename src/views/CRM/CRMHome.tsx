import { 
  ChevronLeft, 
  Plus, 
  Sparkles, 
  Search,
  MessageSquare,
  User,
  ChevronRight,
  TrendingUp,
  LineChart,
  Target,
  ShieldCheck,
  Heart,
  HelpCircle,
  Lightbulb,
  AlertCircle,
  Star,
  Video,
  Briefcase,
  BellOff
} from 'lucide-react';
import { useState, useMemo } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMHomeProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

const TRUST_STAGES = [
  { id: 0, label: '建档', color: 'bg-slate-100 text-slate-600', icon: Target },
  { id: 1, label: '加微建联', color: 'bg-blue-50 text-blue-600', icon: ShieldCheck },
  { id: 2, label: '微信沟通', color: 'bg-indigo-50 text-indigo-600', icon: Heart },
  { id: 3, label: '初步信任', color: 'bg-purple-50 text-purple-600', icon: Target },
  { id: 4, label: '公益课绑定', color: 'bg-green-50 text-green-600', icon: TrendingUp },
];

const TRUST_STAGE_DETAILS = [
  {
    id: 0,
    description: '为线索学员建立完善的个人和家庭经营档案，记录痛点和孩子问题。',
    scripts: '翻看并整理好本周线索，将通过资源渠道来的家长做好标签化归档。',
    painPoints: '信息记录片面或遗漏。'
  },
  {
    id: 1,
    description: '发起好友申请或在实体活动中扫码加上私人微信，建立双向联系。',
    scripts: '你好啊！我是上次那个沙龙活动里和你聊得特别来的一起成长的教育工作者，咱们微信继续讨论孩子成长。',
    painPoints: '加不上微信，被对方屏蔽好友请求。'
  },
  {
    id: 2,
    description: '基于日常微信私聊，提供个性化的内容 or 微小的正面反馈，消除戒备。',
    scripts: '昨晚看你发的朋友圈，孩子这个阶段确实需要这种支持，我这里刚好有个经典案例可以发给您。',
    painPoints: '聊天断连，对方回复冷淡、简短或只发表情。'
  },
  {
    id: 3,
    description: '用户信任度显著提升，开始在微信上主动询问方法，表明认可院长的专业度。',
    scripts: '很多家长有类似的习惯迷茫，这说明你做得很对，下一步咱们可以深入讨论怎么解决它的根本原因。',
    painPoints: '家长倾诉后没有进一步转化，容易流于单纯聊天。'
  },
  {
    id: 4,
    description: '通过推荐与孩子痛点契合的线上/线下家庭教育公益公开课，实现深度学习与关系深度绑定。',
    scripts: '本周正好有我们专门准备的成长突破训练营公益沙龙，很多同伴家庭都因此改变了，强烈推荐你和孩子一起来听。',
    painPoints: '家长虽然信任，但由于时间等借口不愿进行公益课的绑定。'
  },
];

const getCompleteness = (customer: Customer): number => {
  if (customer.id && customer.id.startsWith('r_')) {
    let filledFields = 0;
    const totalFields = 6;
    if (customer.phone && customer.phone.trim() !== '') filledFields++;
    if (customer.city && customer.city.trim() !== '') filledFields++;
    if (customer.job && customer.job.trim() !== '') filledFields++;
    if (customer.childGrade && customer.childGrade.trim() !== '') filledFields++;
    if (customer.childProblem && customer.childProblem.length > 0) filledFields++;
    if (customer.parentStatus && customer.parentStatus.length > 0) filledFields++;
    return Math.round((filledFields / totalFields) * 100);
  }
  const COMPLETENESS_MAP: Record<string, number> = {
    c1: 85,
    c2: 60,
    c3: 95,
    c4: 75
  };
  return COMPLETENESS_MAP[customer.id] !== undefined ? COMPLETENESS_MAP[customer.id] : 80;
};

export default function CRMHome({ onBack, onNavigate }: CRMHomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'following' | 'new7' | 'new30'>('all');
  const [viewType, setViewType] = useState<'student' | 'trust'>('student');

  // Mock data representing standard student profiles with important archival fields
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const cached = localStorage.getItem('crm_customers');
    if (cached) {
      try {
        return JSON.parse(cached);
      } catch (e) {
        // ignore
      }
    }
    const defaultData: Customer[] = [
      {
        id: 'c1',
        name: '王女士',
        source: '转介绍',
        phone: '138****8888',
        city: '杭州',
        job: '全职妈妈',
        childGrade: '三年级',
        childProblem: ['作业磨蹭'],
        parentStatus: ['焦虑'],
        trustStage: 2, // 愿意接纳
        lastRecord: '昨日 14:00',
        createdAt: '2026-05-18',
        isFollowing: true,
        timeline: []
      },
      {
        id: 'c2',
        name: '李先生',
        source: '朋友圈',
        phone: '135****6666',
        city: '杭州',
        job: '企事业单位',
        childGrade: '初一',
        childProblem: ['逆反', '手机'],
        parentStatus: ['迷茫'],
        trustStage: 1, // 初步信任
        lastRecord: '3天前',
        createdAt: '2026-05-12',
        isFollowing: false,
        timeline: []
      },
      {
        id: 'c3',
        name: '陈妈妈',
        source: '身边熟人',
        phone: '139****9999',
        city: '北京',
        job: '全职妈妈',
        childGrade: '五年级',
        childProblem: ['注意力不集中'],
        parentStatus: ['急躁'],
        trustStage: 3, // 问题认知
        lastRecord: '刚刚',
        createdAt: '2026-05-22',
        isFollowing: true,
        timeline: []
      },
      {
        id: 'c4',
        name: '赵老师',
        source: '内容/社群',
        phone: '186****1234',
        city: '上海',
        job: '教育工作者',
        childGrade: '二年级',
        childProblem: ['识字慢'],
        parentStatus: ['稳定'],
        trustStage: 4, // 待转化改成4
        lastRecord: '1小时前',
        createdAt: '2026-05-21',
        isFollowing: true,
        timeline: []
      }
    ];
    localStorage.setItem('crm_customers', JSON.stringify(defaultData));
    return defaultData;
  });

  const followingCount = useMemo(() => {
    return customers.filter(c => c.isFollowing).length;
  }, [customers]);

  const new7Count = useMemo(() => {
    return customers.filter(c => {
      const parsedDate = new Date(c.createdAt || '');
      const refDate = new Date('2026-05-22');
      const diffTime = Math.abs(refDate.getTime() - parsedDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 7;
    }).length;
  }, [customers]);

  const new30Count = useMemo(() => {
    return customers.filter(c => {
      const parsedDate = new Date(c.createdAt || '');
      const refDate = new Date('2026-05-22');
      const diffTime = Math.abs(refDate.getTime() - parsedDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 30;
    }).length;
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    return customers.filter(c => {
      // Allow searching by name, phone or core problem
      const matchSearch = c.name.includes(searchQuery) || 
                          (c.phone && c.phone.includes(searchQuery)) ||
                          (c.childProblem?.some(p => p.includes(searchQuery)));
      
      let matchStatus = true;
      if (activeFilter === 'following') {
        matchStatus = !!c.isFollowing;
      } else if (activeFilter === 'new7') {
        const parsedDate = new Date(c.createdAt || '');
        const refDate = new Date('2026-05-22');
        const diffTime = Math.abs(refDate.getTime() - parsedDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        matchStatus = diffDays <= 7;
      } else if (activeFilter === 'new30') {
        const parsedDate = new Date(c.createdAt || '');
        const refDate = new Date('2026-05-22');
        const diffTime = Math.abs(refDate.getTime() - parsedDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        matchStatus = diffDays <= 30;
      }
      
      return matchSearch && matchStatus;
    }).sort((a, b) => {
      return new Date(b.createdAt || '').getTime() - new Date(a.createdAt || '').getTime();
    });
  }, [customers, searchQuery, activeFilter]);

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-32">
      {/* 顶部标题栏 */}
      <header className="px-5 py-6 bg-white sticky top-0 z-30 shadow-sm border-b border-gray-50 space-y-4">
        {/* 页面标题栏 */}
        <div className="flex items-center justify-between">
          <button onClick={onBack} className="p-1 -ml-1">
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="font-bold text-lg text-gray-900 flex-1 px-4 text-center">线索学员拓展</h1>
        </div>

        {/* “线索学员拓展”原则区域 */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-indigo-50 relative overflow-hidden text-left">
          <div className="pr-20">
            <h3 className="text-sm font-bold text-indigo-600 mb-2">线索学员</h3>
            <p className="text-xs text-gray-600 leading-relaxed font-semibold mb-1">
              定义：尚未绑定关系的潜在学员。服务与拓展核心原则：
            </p>
            <div className="mt-2 space-y-1">
              <p className="text-[11px] text-gray-500">① 持续盘点自己身边的资源</p>
              <p className="text-[11px] text-gray-500">② 随时随地开口并建档跟进</p>
              <p className="text-[11px] text-gray-500">③ 持续深耕，把潜在人脉转化为已链接、已绑定的学员</p>
            </div>
          </div>
          
          <div className="absolute right-4 bottom-4 w-20 flex flex-col items-center">
            <div className="w-16 h-12 bg-gray-50/80 rounded-lg overflow-hidden relative flex items-center justify-center border border-gray-100 group cursor-pointer">
               <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors" />
               <Video className="w-6 h-6 text-indigo-400" />
            </div>
            <span className="text-[9px] text-gray-400 mt-1 text-center font-medium leading-tight">高拓展跟进精髓</span>
          </div>
        </div>

        {/* 搜索框 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text"
            placeholder="输入名字/手机号/昵称搜索学员"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border-none rounded-2xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all font-medium"
          />
        </div>
      </header>

      {/* 内容区域 */}
      <div className="pb-32">
        <AnimatePresence mode="wait">
          {viewType === 'student' ? (
            <motion.div
              key="student-view"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
            >
              {/* 筛选区域 */}
              <div className="bg-white px-4 py-3 sticky top-[137px] z-20 border-b border-gray-100 shadow-sm">
                <div className="flex items-center space-x-6 overflow-x-auto pb-2 no-scrollbar">
                  <button 
                    onClick={() => setActiveFilter('all')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-1 py-1 relative",
                      activeFilter === 'all' ? "text-indigo-600" : "text-gray-400"
                    )}
                  >
                    全部线索学员({customers.length})
                    {activeFilter === 'all' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                  </button>
                  <button 
                    onClick={() => setActiveFilter('following')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-1 py-1 relative",
                      activeFilter === 'following' ? "text-indigo-600" : "text-gray-400"
                    )}
                  >
                    重点跟进({followingCount})
                    {activeFilter === 'following' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                  </button>
                  <button 
                    onClick={() => setActiveFilter('new7')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-1 py-1 relative",
                      activeFilter === 'new7' ? "text-indigo-600" : "text-gray-400"
                    )}
                  >
                    7天内新增({new7Count})
                    {activeFilter === 'new7' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                  </button>
                  <button 
                    onClick={() => setActiveFilter('new30')}
                    className={cn(
                      "text-xs font-bold whitespace-nowrap px-1 py-1 relative",
                      activeFilter === 'new30' ? "text-indigo-600" : "text-gray-400"
                    )}
                  >
                    30天内新增({new30Count})
                    {activeFilter === 'new30' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />}
                  </button>
                </div>
              </div>

              {/* 学员列表 */}
              <div className="p-4 space-y-4">
                <AnimatePresence mode="popLayout">
                  {filteredCustomers.map((customer) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={customer.id} 
                      className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-4 relative overflow-hidden active:scale-[0.99] transition-transform"
                    >
                      {/* 卡片顶部背景饰纹 */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 -mr-16 -mt-16 rounded-full opacity-50 z-0" />

                      {/* 右上角“重点跟进”标记 */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setCustomers(prev => prev.map(c => c.id === customer.id ? { ...c, isFollowing: !c.isFollowing } : c));
                        }}
                        className={cn(
                          "absolute top-4 right-4 flex items-center space-x-1 px-2.5 py-1.5 rounded-xl text-[10px] font-bold border transition-all active:scale-95 cursor-pointer z-20",
                          customer.isFollowing 
                            ? "bg-amber-500 text-white border-amber-500 shadow-sm shadow-amber-200"
                            : "bg-gray-50 text-gray-400 border-gray-100"
                        )}
                      >
                        <Star className={cn("w-3 h-3 shrink-0", customer.isFollowing ? "fill-white text-white" : "text-gray-400")} />
                        <span>重点跟进</span>
                      </button>

                      <div className="relative z-10 flex justify-between items-start">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-indigo-50 ring-4 ring-white rounded-2xl flex items-center justify-center text-indigo-600 font-bold overflow-hidden border border-indigo-100">
                            {customer.name[0]}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                               <h3 className="font-bold text-gray-900">{customer.name}</h3>
                               <button
                                 onClick={(e) => {
                                   e.stopPropagation();
                                   setCustomers(prev => prev.map(c => c.id === customer.id ? { ...c, noDisturb: !c.noDisturb } : c));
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
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-[10px] bg-slate-50 text-gray-500 px-1.5 py-0.5 rounded font-medium">{customer.city || '待补充'}</span>
                              <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-bold">{customer.childGrade || '待补充'}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 学员档案核心摘要区域 */}
                      <div className="bg-gray-50/50 p-4 rounded-2xl space-y-3 text-[11px] relative z-10 border border-gray-100/50">
                        <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">来源渠道</span>
                            <span className="text-gray-700 font-semibold">{customer.source}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">所在城市</span>
                            <span className={cn(customer.city ? "text-gray-700 font-semibold" : "text-gray-400 italic")}>{customer.city || '待补充'}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">联系电话</span>
                            <span className={cn(customer.phone ? "text-gray-700 font-mono font-bold" : "text-gray-400 italic")}>{customer.phone || '待补充'}</span>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">职业背景</span>
                            <span className={cn(customer.job ? "text-gray-700 font-semibold" : "text-gray-400 italic")}>{customer.job || '待补充'}</span>
                          </div>
                        </div>

                        <div className="border-t border-dashed border-gray-200/60 pt-2.5 grid grid-cols-2 gap-3">
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">核心诉求</span>
                            <div className="flex flex-wrap gap-1 mt-0.5">
                              {customer.childProblem && customer.childProblem.length > 0 ? (
                                customer.childProblem.map((p, i) => (
                                  <span key={i} className="text-[9px] bg-rose-50 text-rose-500 px-1.5 py-0.5 rounded font-black">#{p}</span>
                                ))
                              ) : (
                                <span className="text-gray-400 italic">待补充</span>
                              )}
                            </div>
                          </div>
                          <div className="space-y-0.5">
                            <span className="text-gray-400 font-bold block">家长状态</span>
                            <div className="flex flex-wrap gap-1 mt-0.5">
                              {customer.parentStatus && customer.parentStatus.length > 0 ? (
                                customer.parentStatus.map((s, i) => (
                                  <span key={i} className="text-[9px] bg-orange-50 text-orange-500 px-1.5 py-0.5 rounded font-black">@{s}</span>
                                ))
                              ) : (
                                <span className="text-gray-400 italic">待补充</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 操作按钮 */}
                      <div className="flex items-center space-x-3 pt-1 relative z-10">
                        <button 
                          onClick={() => onNavigate('crmFollowupAdvice', { ...customer, fromView: 'crmHome' })}
                          className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all outline-none border-none cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>智能跟进</span>
                        </button>
                        <button 
                          onClick={() => {
                            const mappedMember = {
                              id: customer.id,
                              nickname: customer.name,
                              level: `新晋学员`,
                              timeTag: customer.source || "新线索",
                              lastActive: customer.lastRecord || "刚刚",
                              completeness: getCompleteness(customer),
                              coreProblem: customer.childProblem?.join('、') || '',
                              revenue: 0,
                              tags: [...(customer.childProblem || []), ...(customer.parentStatus || [])],
                              phone: customer.phone || '138****8888',
                              childGrade: customer.childGrade,
                              childGender: '男孩',
                              childProblem: customer.childProblem,
                              parentStatus: customer.parentStatus,
                              source: customer.source,
                              backView: 'crmHome' as View,
                            };
                            onNavigate('profile', mappedMember);
                          }}
                          className="flex-1 py-2.5 bg-white border border-gray-100 text-gray-600 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 active:scale-95 transition-all shadow-sm outline-none cursor-pointer"
                        >
                           <span>学员档案（{getCompleteness(customer)}%）</span>
                           <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {filteredCustomers.length === 0 && (
                  <div className="py-20 text-center space-y-4">
                     <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-300">
                        <User className="w-8 h-8" />
                     </div>
                     <p className="text-sm text-gray-400 font-medium">未找到匹配的学员</p>
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="trust-view"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="p-4 space-y-6"
            >
              {TRUST_STAGES.map((stage, idx) => {
                const stageCustomers = customers.filter(c => c.trustStage === stage.id);
                const details = TRUST_STAGE_DETAILS[idx];
                return (
                  <div key={stage.id} className="relative">
                    {/* 连接线 */}
                    {idx < TRUST_STAGES.length - 1 && (
                      <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-indigo-100/50 z-0" />
                    )}
                    
                    <div className="flex items-start space-x-4 relative z-10">
                      {/* 阶段圆圈 */}
                      <div className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm border-4 border-white",
                        stage.color
                      )}>
                        <span className="text-xs font-bold">{idx + 1}</span>
                      </div>

                      <div className="flex-1 space-y-3">
                        {/* 标题 & 人数 */}
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-gray-900 flex items-center space-x-2">
                            <span>{stage.label}</span>
                            <span className="text-[10px] text-gray-400 font-normal">({stageCustomers.length}人)</span>
                          </h4>
                        </div>

                        {/* 学员头像 */}
                        <div className="flex flex-wrap gap-2">
                          {stageCustomers.map(c => (
                            <button 
                              key={c.id}
                              onClick={() => onNavigate('crmFollowupAdvice', { ...c, fromView: 'crmHome' })}
                              className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-[11px] font-bold text-indigo-600 shadow-sm border border-indigo-50 active:scale-90 transition-all overflow-hidden"
                            >
                              {c.name[0]}
                            </button>
                          ))}
                          {stageCustomers.length === 0 && (
                            <p className="text-[10px] text-gray-300">暂无该阶段学员</p>
                          )}
                        </div>

                        {/* 详情卡片 */}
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
                             <AlertCircle className="w-3.5 h-3.5 text-rose-400 mt-0.5 shrink-0" />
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

      {/* 底部固定操作栏 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 z-40 max-w-[460px] mx-auto flex items-center space-x-3">
         <button 
           onClick={() => onNavigate('crmResource')}
           className="flex-1 py-4 bg-indigo-50 hover:bg-indigo-100/80 text-indigo-600 rounded-2xl font-bold shadow-sm flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm cursor-pointer outline-none border-none"
         >
           <Briefcase className="w-4 h-4 text-indigo-500" />
           <span>人脉资源盘点</span>
         </button>
         <button 
           onClick={() => onNavigate('crmAdd')}
           className="flex-[1.2] py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-1.5 active:scale-95 transition-all text-sm cursor-pointer outline-none border-none"
         >
           <Plus className="w-4 h-4" />
           <span>新增线索学员</span>
         </button>
      </div>
    </div>
  );
}

