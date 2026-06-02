import { 
  ChevronLeft, 
  MessageSquare, 
  Sparkles, 
  Target, 
  Clock, 
  Zap, 
  Copy, 
  RefreshCw, 
  ShieldCheck, 
  AlertCircle,
  TrendingUp,
  Heart,
  Mic
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Customer, View, Member } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { SleepingPlusSteps } from './SleepingPlusSteps';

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

interface CRMAIFollowupAdviceProps {
  customer: Customer;
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMAIFollowupAdvice({ customer, onBack, onNavigate }: CRMAIFollowupAdviceProps) {
  const [goal, setGoal] = useState('轻触达');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  // States for Step 2 Relation stages
  const [relationStage, setRelationStage] = useState<'刚认识' | '已认识但不熟' | '已开始聊孩子' | '已建立基础信任' | '愿意持续沟通'>('刚认识');

  // States for Step 3 Parent problem options
  const [parentProblem, setParentProblem] = useState<'教育焦虑' | '亲子冲突' | '学习压力' | '情绪无力' | '升学压力' | '对学习认知不足'>('教育焦虑');

  // States for Step 4 Bind checking
  const [isBound, setIsBound] = useState<'是' | '否'>('否');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceText, setVoiceText] = useState('');
  const [rebuttalReason, setRebuttalReason] = useState('没时间听');
  const [step4AIAdviceResult, setStep4AIAdviceResult] = useState<{ advice: string; script: string } | null>(null);

  // States for Sleeping PLUS 8-step follow-up view
  const [sleepingChildProblem, setSleepingChildProblem] = useState<string>('拖拉磨蹭');
  const [sleepingProblemFrequency, setSleepingProblemFrequency] = useState<string>('偶尔发生');
  const [sleepingParentReaction, setSleepingParentReaction] = useState<string>('催促');
  const [sleepingExpectedDirection, setSleepingExpectedDirection] = useState<string>('主动学习');

  // Step 4 (Sleeping Plus) States
  const [sleepingChildEmotion, setSleepingChildEmotion] = useState<string>('抗拒');
  const [sleepingParentResult, setSleepingParentResult] = useState<string>('孩子更抗拒');

  // Step 5 (Sleeping Plus) States
  const [sleepingStopReason, setSleepingStopReason] = useState<string>('学了没用/没看到效果');
  const [sleepingEnergyState, setSleepingEnergyState] = useState<string>('能量较低，只能做很少的事');
  const [sleepingLovedContent, setSleepingLovedContent] = useState<string[]>(['王博士的课']);

  // Step 6 (Sleeping Plus) States
  const [sleepingLearnAttitude, setSleepingLearnAttitude] = useState<string>('觉得道理都懂，不需要再学了');
  const [sleepingCorePainPoint, setSleepingCorePainPoint] = useState<string>('亲子关系差，说什么孩子都不听');

  // Step 7 (Sleeping Plus) States
  const [sleepingResponseStatus, setSleepingResponseStatus] = useState<string>('有顾虑，提出具体的担心');
  const [sleepingMainConcern, setSleepingMainConcern] = useState<string>('怕自己做不到');

  // Step 8 (Sleeping Plus) States
  const [sleepingActionState, setSleepingActionState] = useState<string>('听了课，但还没开始践行');
  const [sleepingActionDifficulty, setSleepingActionDifficulty] = useState<string>('知道但做不到');

  const isIntentView = customer.fromView === 'crmIntent';
  const isSleepingPlusView = customer.fromView === 'tags';

  // 1.跟进流程大步骤及其拆解好的执行动作与话术
  const STEP_FLOW = [
    {
      title: '① 加微建联，完善档案',
      history: [
        { date: '2026-05-20', type: '微信', text: '加微信已送。利用家庭教育指导师背景消除防备，对方礼貌回复并接纳好友申请。' }
      ]
    },
    {
      title: '② 持续聊天，直到建立初步信任',
      history: [
        { date: '2026-05-18', type: '微信', text: '微信互动朋友圈。给对方推荐了针对其孩子年级段适用的正向反馈习惯包。' }
      ]
    },
    {
      title: '③ 明确教育需求，公益课切入',
      history: [
        { date: '2026-05-15', type: '电话', text: '微访电话开展。家长反馈最大困难是写作业畏难逆反，情绪极其敏感。' }
      ]
    },
    {
      title: '④ 判断是否绑定',
      history: [
        { date: '2026-05-12', type: '微信', text: '邀约家长报名扶鹰核心训练公益课，目前家长有些纠结观望。' }
      ]
    }
  ];

  const INTENT_STEP_FLOW = [
    {
      title: '① 主动链接与破冰（关心他人）',
      history: [
        { date: '2026-05-20', type: '微信', text: '发送首轮正面清单资料，家长赞同资料内容，完成了初步的情感破冰开端。' }
      ]
    },
    {
      title: '② 建立情感与信任链接（找共同点，拉近距离）',
      history: [
        { date: '2026-05-18', type: '微信', text: '通过分享二胎家庭辅导心得进行深度共情沟通，家长敞开心扉，对老师专业度表示信任。' }
      ]
    },
    {
      title: '③ 需求挖掘（开放式提问）',
      history: [
        { date: '2026-05-15', type: '微信', text: '以周末陪写作业磨腾为由，成功引导家长倾诉了平时写作业拖拉、抗挫力差等诸多焦虑点。' }
      ]
    },
    {
      title: '④ 问题分析与家长归因',
      history: [
        { date: '2026-05-12', type: '微信', text: '帮助家长剖析了拖延背后的对抗心理，家长认识到自己之前催吼、用力过猛是根源，非常受启发。' }
      ]
    },
    {
      title: '⑤ 给到学习建议（匹配学习入口）',
      history: [
        { date: '2026-05-10', type: '微信', text: '指导家长试用“计时器契约方案”及黄金降温三句，并顺承向家长推荐了下周一的大课。' }
      ]
    },
    {
      title: '⑥ 塑造课程价值',
      history: [
        { date: '2026-05-08', type: '微信', text: '深度拆解了核心19.9训练营的三位一体价值（讲座、主班答疑、每日思考与带练学费），凸显高性价比。' }
      ]
    },
    {
      title: '⑦ 异议处理与关单',
      history: [
        { date: '2026-05-06', type: '微信', text: '针对家长提出的“平时带娃太忙没时间听”借口，重点重塑时间增益，打消顾虑，引导其付款决策。' }
      ]
    },
    {
      title: '⑧ 成交状态确认（记录成交结果）',
      history: [
        { date: '2026-05-05', type: '微信', text: '恭喜家长成功付款并顺利锁位，目前已发送主班老师微信名片，完成扫码进群与交接。' }
      ]
    }
  ];

  const SLEEPING_STEP_FLOW = [
    {
      title: '① 主动链接与破冰（关心他人）',
      history: [
        { date: '2026-05-20', type: '微信', text: '对沉睡的 PLUS 会员完成首轮温暖破冰，建立无压触达。' }
      ]
    },
    {
      title: '② 建立情感与信任链接（找共同点，拉近距离）',
      history: [
        { date: '2026-05-18', type: '微信', text: '根据家长关系阶段开展信任重构。' }
      ]
    },
    {
      title: '③ 需求挖掘（开放式提问）',
      history: [
        { date: '2026-05-15', type: '微信', text: '调研排查最近发生的手机依赖或拖拉等典型冲突细节。' }
      ]
    },
    {
      title: '④ 问题分析与家长归因',
      history: [
        { date: '2026-05-12', type: '微信', text: '反馈分析，柔和代入家长习惯用力方向引起的抵抗。' }
      ]
    },
    {
      title: '⑤ 了解停止学习原因给到学习建议',
      history: [
        { date: '2026-05-10', type: '微信', text: '排摸停学成因、当前能量层级并提供贴身学习方案。' }
      ]
    },
    {
      title: '⑥ 强调继续学习的重要性',
      history: [
        { date: '2026-05-08', type: '微信', text: '激发学员继续学习的底层需要，重构成长闭环。' }
      ]
    },
    {
      title: '⑦ 沟通中建议是否愿意采纳',
      history: [
        { date: '2026-05-06', type: '微信', text: '试探并柔性反馈意愿状态，给足台阶。' }
      ]
    },
    {
      title: '⑧ 是否已继续学习',
      history: [
        { date: '2026-05-05', type: '微信', text: '跟进并肯定行动，激发微量成就。' }
      ]
    }
  ];

  const currentStepFlow = isSleepingPlusView 
    ? SLEEPING_STEP_FLOW 
    : (isIntentView ? INTENT_STEP_FLOW : STEP_FLOW);

  // 默认将和 customer.trustStage 绑定的步骤高亮并激活
  const getMappedStep = (stage: number) => {
    if (isIntentView || isSleepingPlusView) {
      return stage !== undefined ? stage : 0;
    }
    if (stage === 0 || stage === 1) return 0;
    if (stage === 2) return 1;
    if (stage === 3) return 2;
    if (stage === 4) return 3;
    return 0;
  };
  const defaultStepIdx = getMappedStep(customer.trustStage !== undefined ? customer.trustStage : 1);
  const [activeStep, setActiveStep] = useState<number>(defaultStepIdx);
  const [expandedSteps, setExpandedSteps] = useState<number[]>([defaultStepIdx]);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const toggleStepExpanded = (idx: number) => {
    if (expandedSteps.includes(idx)) {
      setExpandedSteps(expandedSteps.filter(i => i !== idx));
    } else {
      setExpandedSteps([...expandedSteps, idx]);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(text);
      setTimeout(() => setCopiedText(null), 1500);
    }).catch(() => {
      // clip board fallback
      setCopiedText(text);
      setTimeout(() => setCopiedText(null), 1500);
    });
  };

  const goals = [
    { id: 'touch', name: '轻触达', icon: Heart },
    { id: 'comfort', name: '共情安抚', icon: SmileIcon },
    { id: 'dig', name: '深挖问题', icon: SearchIcon },
    { id: 'trust', name: '建立信任', icon: ShieldCheck },
    { id: 'event', name: '邀约活动', icon: Target },
    { id: 'product', name: '产品转化', icon: Zap },
  ];

  const generateFollowup = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setResult({
        advice: '当前客户处于“开始聊问题”阶段，最适合的动作是【深挖家长痛苦点】。不要急于给出完整方案，要通过开放式提问让家长自己说出教育中的卡点。',
        script: `“您刚才提到孩子虽然补了课但成绩还是上不去，我特别理解。比起补习内容，您觉得他现在的‘学习动力’状态是怎么样的？比如是真的很想学但学不会，还是根本不想碰书本？”`,
        warmScript: `“其实很多孩子在这个阶段都会这样，咱们家长越急，孩子可能越往后退。如果不介意的话，您可以跟我说说他最近表现最好的一个瞬间吗？咱们从正面找找突破口。”`,
        questions: ['最近一次冲突是因为什么？', '您觉得他最听谁的话？'],
        noGo: '切记：不要在这一步推销付费诊断，家长现在的焦虑还需要一次由衷的共情来消解。'
      });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-12">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">智能跟进</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        
        {/* 1. 用户头像、名称的信息卡片区域 */}
        <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex flex-col space-y-4">
           {/* Top Row with Avatar, Names, and Entry Button to User Profile */}
           <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                 <div className="w-14 h-14 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-white font-black border-2 border-white shadow-md">
                   <span className="text-lg">{customer.name ? customer.name[0] : '学'}</span>
                 </div>
                 <div>
                    <div className="flex items-center space-x-2">
                      <p className="text-base font-black text-gray-900">{customer.name}</p>
                      <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-lg font-bold border border-indigo-100/40">
                        {customer.childGrade || '四年级'}
                      </span>
                      {customer.childGender && (
                        <span className="text-[10px] bg-violet-50 text-violet-600 px-2 py-0.5 rounded-lg font-bold">
                          {customer.childGender}
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-gray-400 font-medium mt-1">学员ID: {customer.id || 'CUST_098'}</p>
                 </div>
              </div>


           </div>

           {/* 重点用户档案信息 */}
           <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2.5">
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                 <div>
                    <span className="text-[10px] text-gray-400 font-bold block">孩子年级</span>
                    <span className="text-xs text-gray-800 font-bold">{customer.childGrade || '四年级'}</span>
                 </div>
                 <div>
                    <span className="text-[10px] text-gray-400 font-bold block">联系电话</span>
                    <span className="text-xs text-gray-800 font-bold">{customer.phone || '138****8888'}</span>
                 </div>
                 <div className="col-span-2">
                    <span className="text-[10px] text-gray-400 font-bold block">核心诉求 (孩子痛点)</span>
                    <span className="text-xs text-slate-700 font-bold leading-relaxed">
                      {customer.childProblem && customer.childProblem.length > 0 ? customer.childProblem.join('、') : '暂无详细记录'}
                    </span>
                 </div>
                 <div className="col-span-2">
                    <span className="text-[10px] text-gray-400 font-bold block">家长身份/状态</span>
                    <span className="text-xs text-slate-700 font-bold leading-relaxed">
                      {customer.parentStatus && customer.parentStatus.length > 0 ? customer.parentStatus.join('、') : '暂无详细记录'}
                    </span>
                 </div>
              </div>
           </div>

           {/* 用户档案完整度及缺失提醒 */}
           <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-gray-600">
                 <span className="flex items-center space-x-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>档案完整度</span>
                 </span>
                 <button 
                     onClick={() => {
                        const mappedMember: Member = {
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
                           childGender: customer.childGender || '男孩',
                           childProblem: customer.childProblem,
                           parentStatus: customer.parentStatus,
                           source: customer.source,
                        };
                        onNavigate('profile', mappedMember);
                     }}
                     className="text-xs text-indigo-600 hover:text-indigo-800 font-bold flex items-center space-x-0.5 active:scale-95 transition-all cursor-pointer bg-none border-none outline-none"
                  >
                     <span>学员档案（{getCompleteness(customer)}%）</span>
                     <ChevronLeft className="w-3.5 h-3.5 rotate-180" />
                  </button>
              </div>
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                 <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${getCompleteness(customer)}%` }}></div>
              </div>
              <div className="bg-amber-50/50 rounded-xl p-3 border border-amber-100/50 flex items-start space-x-1.5 mt-1">
                 <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                 <p className="text-[10px] text-amber-800 font-medium leading-relaxed">
                   <strong>🔔 尚待完善档案项</strong>：家长公家职业、日常陪伴时间、核心冲突典型。点击<strong>“学员档案”</strong>一键补充，解锁高质跟进话术。
                 </p>
              </div>
           </div>
        </section>

        {/* 核心依据提示 */}
        <div className="bg-gradient-to-r from-indigo-500/5 to-purple-500/5 p-4 rounded-2xl border border-indigo-50 flex items-center space-x-3 text-left">
           <div className="w-8 h-8 bg-white shadow-sm rounded-lg flex items-center justify-center shrink-0">
             <Sparkles className="w-4 h-4 text-indigo-500" />
           </div>
           <div>
             <p className="text-[11px] text-gray-700 font-bold leading-tight">AI 已同步分析该学员档案、信任阶段及历史记录</p>
             <p className="text-[9px] text-gray-400 mt-0.5">自适应当前“{['建档', '加微建联', '微信沟通', '初步信任', '高意向学员'][customer.trustStage !== undefined ? customer.trustStage : 1]}”节点推荐高效率指令</p>
           </div>
        </div>

        {/* 简易历史跟进记录预览 */}
        <section className="space-y-3">
           <div className="flex items-center justify-between px-1">
             <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">跟进记录</label>
             <button 
                onClick={() => {
                  const mappedMember: Member = {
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
                    childGender: customer.childGender || '男孩',
                    childProblem: customer.childProblem,
                    parentStatus: customer.parentStatus,
                    source: customer.source,
                    initialTab: 'followup',
                  };
                  onNavigate('profile', mappedMember);
                }} 
                className="text-[10px] text-indigo-600 font-bold bg-none border-none outline-none cursor-pointer"
              >查看更多</button>
           </div>
           <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 space-y-3">
              <div className="flex items-start space-x-3 border-l-2 border-indigo-100 pl-3 text-left">
                 <div className="flex-1">
                    <p className="text-[11px] text-gray-400 mb-1">2026-05-18 · 微信跟进</p>
                    <p className="text-xs text-gray-600 font-medium">家长反馈孩子做数学题磨洋工、写作业效率最近有些好转，但仍有些畏难躲闪情绪...</p>
                 </div>
              </div>
           </div>
        </section>

        {/* 跟进流程 区域（八个大步骤） */}
        <section className="space-y-4 text-left">
           <div className="flex items-center justify-between px-1">
              <div className="space-y-1">
                  <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest block">推荐跟进流程</label>
                  <p className="text-[10px] text-indigo-500 font-bold">按流程跟进可提升转化率哦！</p>
               </div>
              
           </div>

           <div className="space-y-3">
              {currentStepFlow.map((step, stepIdx) => {
                const isActive = activeStep === stepIdx;
                const isExpanded = expandedSteps.includes(stepIdx);
                return (
                  <div 
                    key={stepIdx} 
                    className={cn(
                      "bg-white rounded-3xl border transition-all duration-300 overflow-hidden",
                      isActive 
                        ? "border-indigo-600 ring-2 ring-indigo-500/10 shadow-lg shadow-indigo-100" 
                        : "border-gray-100 hover:border-gray-200 shadow-sm"
                    )}
                  >
                     {/* Step Header */}
                     <div 
                       className={cn(
                         "p-4 flex items-center justify-between cursor-pointer",
                         isActive ? "bg-indigo-50/20" : ""
                       )}
                       onClick={() => toggleStepExpanded(stepIdx)}
                     >
                        <div className="flex items-center space-x-2.5 flex-1 pr-2">
                           <div className={cn(
                              "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0",
                              isActive ? "bg-indigo-600 text-white" : "bg-gray-100 text-gray-500"
                           )}>
                              {stepIdx + 1}
                           </div>
                           <h3 className={cn(
                             "text-xs font-bold leading-tight",
                             isActive ? "text-indigo-950 font-black" : "text-gray-700"
                           )}>
                              {step.title.replace(/^[①-⑧]\s*|第\d+步：\s*/g, '')}
                           </h3>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center space-x-2 shrink-0">
                           {/* “当前处于该节点”标记按钮 */}
                           <button
                             type="button"
                             onClick={(e) => {
                               e.stopPropagation();
                               setActiveStep(stepIdx);
                               if (!expandedSteps.includes(stepIdx)) {
                                 setExpandedSteps([...expandedSteps, stepIdx]);
                               }
                             }}
                             className={cn(
                               "px-2.5 py-1 rounded-full text-[9px] font-bold cursor-pointer transition-all active:scale-95 shrink-0",
                               isActive 
                                 ? "bg-indigo-600 text-white shadow-sm font-black" 
                                 : "bg-gray-50 text-gray-400 hover:bg-gray-100 border border-gray-200/50 hover:text-gray-650"
                             )}
                           >
                              {isActive ? "处于该节点" : "节点标记"}
                           </button>
                           
                           {/* Collapse arrow */}
                           <svg 
                             className={cn(
                               "w-4 h-4 text-gray-400 transition-transform duration-200 shrink-0", 
                               isExpanded ? "rotate-180" : ""
                             )} 
                             fill="none" 
                             viewBox="0 0 24 24" 
                             stroke="currentColor" 
                             strokeWidth="3.5"
                           >
                             <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                           </svg>
                        </div>
                     </div>

                     {/* Step Body (Expanded/Highlighted Content) */}
                     {isExpanded && (
                       <div className="p-4 border-t border-gray-100/70 space-y-4 bg-white">
                          
                          {/* Step 1: 加微建联，完善档案 */}
                          {!isIntentView && !isSleepingPlusView && stepIdx === 0 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 执行动作及参考话术</span>
                              
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                                    <span>动作 1: 加微</span>
                                  </span>
                                  <button 
                                    onClick={() => handleCopy(`“哈喽呀！我是扶鹰的家庭教育指导师。这里会为您不定期提供实用的亲子成长指南、习惯脑图等科学工具，同时多结交一些有正能量的家长，互相链接和分享。如果咱们平时带有任何小磨合或习惯卡点，都可以随时留言交流哦，很高兴和您成为朋友~”`)}
                                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“哈喽呀！我是扶鹰的家庭教育指导师。这里会为您不定期提供实用的亲子成长指南、习惯脑图等科学工具，同时多结交一些有正能量的家长，互相链接和分享。如果咱们平时带有任何小磨合或习惯卡点，都可以随时留言交流哦，很高兴和您成为朋友~”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “哈喽呀！我是扶鹰的家庭教育指导师。这里会为您不定期提供实用的亲子成长指南、习惯脑图等科学工具，同时多结交一些有正能量的家长，互相链接和分享。如果咱们平时带有任何小磨合或习惯卡点，都可以随时留言交流哦，很高兴和您成为朋友~”
                                </p>
                              </div>

                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                                    <span>动作 2: 完善档案</span>
                                  </span>
                                  <button 
                                    onClick={() => handleCopy(`“您好呀！非常开心能与您共同见证孩子的成长。为了配合之后给到孩子更好、更对路的指导帮助，我可以先跟您简单核对一下，宝贝目前读几年级呀？性格是好动好玩类型的，还是更偏文静一些呢？”`)}
                                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“您好呀！非常开心能与您共同见证孩子的成长。为了配合之后给到孩子更好、更对路的指导帮助，我可以先跟您简单核对一下，宝贝目前读几年级呀？性格是好动好玩类型的，还是更偏文静一些呢？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “您好呀！非常开心能与您共同见证孩子的成长。为了配合之后给到孩子更好、更对路的指导帮助，我可以先跟您简单核对一下，宝贝目前读几年级呀？性格是好动好玩类型的，还是更偏文静一些呢？”
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Step 2: 持续聊天，直到建立初步信任 */}
                          {!isIntentView && !isSleepingPlusView && stepIdx === 1 && (
                            <div className="space-y-4 text-left">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🤝 请选择与家长当前的熟络程度</span>
                              
                              <div className="flex flex-wrap gap-2">
                                {(['刚认识', '已认识但不熟', '已开始聊孩子', '已建立基础信任', '愿意持续沟通'] as const).map(option => (
                                  <button
                                    key={option}
                                    onClick={() => setRelationStage(option)}
                                    className={cn(
                                      "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                                      relationStage === option 
                                        ? "bg-indigo-600 border-indigo-600 text-white shadow-sm font-black" 
                                        : "bg-gray-50 border-gray-100 text-gray-650 hover:bg-gray-100"
                                    )}
                                  >
                                    {option}
                                  </button>
                                ))}
                              </div>

                              <div className="bg-indigo-50/30 rounded-2xl p-4 border border-indigo-100/50 space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-indigo-900 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                                    <span>系统推荐互动话术 ({relationStage})</span>
                                  </span>
                                  
                                  {/* Copy Recommended script for step 2 */}
                                  <button 
                                    onClick={() => {
                                      const sc = {
                                        '刚认识': '“哈喽呀！前两天在朋友圈看见您分享的那篇关于孩子心理建设的文章，我也非常赞同里面的观点。对于现在的独生子女，建立充足的心理营养确实是第一步。您在育儿上很用心，向您学习！”',
                                        '已认识但不熟': '“哈喽呀！听说最近各小学活动还挺多的，咱们孩子学校最近有没有开展什么趣味读书会或者户外亲子跑呀？现在春天天气好，正是带孩子们多走走的好时候～”',
                                        '已开始聊孩子': '“其实平时带娃真是跟‘斗智斗勇’一样，今天我家的小朋友也因为上床睡觉磨腾跟我讲条件，哈哈。估计天底下的爸妈辅导时的心情都是共通的。孩子这个年纪敏感，需要一些科学的软着陆技巧～”',
                                        '已建立基础信任': '“家长，您每天既要全心忙工作，又要操持孩子的日常学业，心力消耗真的非常大，很是佩服您。能看出来您对孩子各方面管教极周全，说明孩子是个非常有家庭支持感的人。”',
                                        '愿意持续沟通': '“看您周末带孩子常出去跟大自然、去公园徒步。下回有好的亲子户外路线、或者是利于培养合作能力的小游戏，我都整理出来了，随时可以互相共享一下噢，孩子肯定特开心！”'
                                      }[relationStage];
                                      handleCopy(sc);
                                    }}
                                    className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>复制该推荐话术</span>
                                  </button>
                                </div>

                                <p className="text-xs text-indigo-950 font-semibold leading-relaxed bg-white p-3.5 rounded-xl border border-indigo-100 shadow-sm">
                                  {{
                                    '刚认识': '“哈喽呀！前两天在朋友圈看见您分享的那篇关于孩子心理建设的文章，我也非常赞同里面的观点。对于现在的独生子女，建立充足的心理营养确实是第一步。您在育儿上很用心，向您学习！”',
                                    '已认识但不熟': '“哈喽呀！听说最近各小学活动还挺多的，咱们孩子学校最近有没有开展什么趣味读书会或者户外亲子跑呀？现在春天天气好，正是带孩子们多走走的好时候～”',
                                    '已开始聊孩子': '“其实平时带娃真是跟‘斗智斗勇’一样，今天我家的小朋友也因为上床睡觉磨腾跟我讲条件，哈哈。估计天底下的爸妈辅导时的心情都是共通的。孩子这个年纪敏感，需要一些科学的软着陆技巧～”',
                                    '已建立基础信任': '“家长，您每天既要全心忙工作，又要操持孩子的日常学业，心力消耗真的非常大，很是佩服您。能看出来您对孩子各方面管教极周全，说明孩子是个非常有家庭支持感的人。”',
                                    '愿意持续沟通': '“看您周末带孩子常出去跟大自然、去公园徒步。下回有好的亲子户外路线、或者是利于培养合作能力的小游戏，我都整理出来了，随时可以互相共享一下噢，孩子肯定特开心！”'
                                  }[relationStage]}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Step 3: 明确教育需求，公益课切入 */}
                          {!isIntentView && !isSleepingPlusView && stepIdx === 2 && (
                            <div className="space-y-4 text-left">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚨 请选择家长目前最核心焦虑的痛点</span>
                              
                              <div className="grid grid-cols-3 gap-2">
                                {(['教育焦虑', '亲子冲突', '学习压力', '情绪无力', '升学压力', '对学习认知不足'] as const).map(option => (
                                  <button
                                    key={option}
                                    onClick={() => setParentProblem(option)}
                                    className={cn(
                                      "px-2 py-2 rounded-xl text-center text-[11px] font-bold border transition-all active:scale-95 leading-tight",
                                      parentProblem === option 
                                        ? "bg-indigo-600 border-indigo-600 text-white shadow-sm font-black" 
                                        : "bg-gray-50 border-gray-100 text-gray-600 hover:bg-gray-100"
                                    )}
                                  >
                                    {option}
                                  </button>
                                ))}
                              </div>

                              <div className="space-y-3.5">
                                {/* 挖需话术 */}
                                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-black text-indigo-900 flex items-center space-x-1">
                                      <span>🔍 挖需提问话术 ({parentProblem})</span>
                                    </span>
                                    <button 
                                      onClick={() => {
                                        const digScript = {
                                          '教育焦虑': '“平时听您念叨孩子比较多，当孩子在学校或者做作业出现一点波动时，您目前会更担心他长期的良好学习习惯，还是当下知识点的牢固掌握和排名的起伏呢？”',
                                          '亲子冲突': '“孩子现在处于生长关键期，很多时候咱们大声命令，他可能立刻抵触写不下去或者赌气把自己关起来。平时出现矛盾时，您觉得他性格里的敏感逆反更多被激发，还是因为找不到安全感而和我们对抗呢？”',
                                          '学习压力': '“当面对大考或者每天堆成小山的卷子时，孩子是属于心里特想考好、暗自使劲写但苦于找不到巧劲，还是一遇到难题就抵触、找借口拖延不肯思考呢？”',
                                          '情绪无力': '“孩子最近是不是偶尔表现出打不起精神、对原来喜欢的特长也有些冷谈，或者一说上学写作业就容易掉眼泪呢？您觉得他目前是属于身体很疲惫，还是在学校遭遇了什么不可言说的小挫败吗？”',
                                          '升学压力': '“面临接下来的升学选拔，现在的升学环境太紧绷了。平时您是更担心孩子在重点科目的瓶颈拉不上去，还是他在高强度快节奏备考下的抗挫、抗压力崩掉呢？”',
                                          '对学习认知不足': '“很多孩子在潜意识里总觉得‘学习是帮爸妈学的’，一有人盯着就写，没人盯着就摸鱼。在您看来，他是因为还没发现学习给自己带来的成就感，还是在传统大灌输里丧失了好奇心呢？”'
                                        }[parentProblem];
                                        handleCopy(digScript);
                                      }}
                                      className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5"
                                    >
                                      <Copy className="w-3 h-3" />
                                      <span>复制</span>
                                    </button>
                                  </div>
                                  <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100">
                                    {{
                                      '教育焦虑': '“平时听您念叨孩子比较多，当孩子在学校或者做作业出现一点波动时，您目前会更担心他长期的良好学习习惯，还是当下知识点的牢固掌握和排名的起伏呢？”',
                                      '亲子冲突': '“孩子现在处于生长关键期，很多时候咱们大声命令，他可能立刻抵触写不下去或者赌气把自己关起来。平时出现矛盾时，您觉得他性格里的敏感逆反更多被激发，还是因为找不到安全感而和我们对抗呢？”',
                                      '学习压力': '“当面对大考或者每天堆成小山的卷子时，孩子是属于心里特想考好、暗自使劲写但苦于找不到巧劲，还是一遇到难题就抵触、找借口拖延不肯思考呢？”',
                                      '情绪无力': '“孩子最近是不是偶尔表现出打不起精神、对原来喜欢的特长也有些冷谈，或者一说上学写作业就容易掉眼泪呢？您觉得他目前是属于身体很疲惫，还是在学校遭遇了什么不可言说的小挫败吗？”',
                                      '升学压力': '“面临接下来的升学选拔，现在的升学环境太紧绷了。平时您是更担心孩子在重点科目的瓶颈拉不上去，还是他在高强度快节奏备考下的抗挫、抗压力崩掉呢？”',
                                      '对学习认知不足': '“很多孩子在潜意识里总觉得‘学习是帮爸妈学的’，一有人盯着就写，没人盯着就摸鱼。在您看来，他是因为还没发现学习给自己带来的成就感，还是在传统大灌输里丧失了好奇心呢？”'
                                    }[parentProblem]}
                                  </p>
                                </div>

                                {/* 公益课切入 */}
                                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-black text-rose-800 flex items-center space-x-1">
                                      <span>🎁 推荐公益课切入话术 ({parentProblem})</span>
                                    </span>
                                    <button 
                                      onClick={() => {
                                        const cScript = {
                                          '教育焦虑': '“关于如何疏导和缓释我们家长的无形焦虑，咱们这周刚好有一期扶鹰核心《5步攻克心力焦虑，陪伴孩子轻松跨越卡点》的落地体验课。几位指导师会细致拆解。我特地申请一个指导师内部专宠名额发您听听看？”',
                                          '亲子冲突': '“这种亲子对抗其实只是孩子缺乏科学赋能的保护色。咱们扶鹰大体系刚好有个非常对路的《破译青春期/高年级亲子冲突之密匙》体验公益课，教我们怎样说好‘黄金一句话’，非常多父母听完当晚回去沟通就软化了，带娃省心多了，您听听看？”',
                                          '学习压力': '“孩子畏难拖延，通常是因为在这里感受不到任何微小的胜任感。咱们扶鹰特别擅长学习力内核培养！有一门《激发孩子高能学习动力三步法》的微课大讲，针对拖延极管用，对正方向，给您申请一个内部学员名额？”',
                                          '情绪无力': '“情绪价值跟心力能量不足的孩子，必须要温和重新赋能。咱们的《重建高能量心力：点亮emo无力孩子人生》体验课非常实用。带您听听，怎么温柔有力把孩子拖起来，帮孩子早一天走出阴霾。”',
                                          '升学压力': '“升学拼的就是心态和规划！扶鹰名师有一期专门教《高压之下如何重构升学护盾：孩子考前焦虑与科学备考》的线上分享会。教咱们在升学前，不用每天催吼也能帮孩子科学提分和减负，非常有收获，要不带您一起？”',
                                          '对学习认知不足': '“帮爸妈学不仅累，还没长效。咱们有一堂经典启发课《从‘要我学’巧变‘我要学’：激发孩子自我价值原动力》。教家长如何通过深度催化让孩子豁然开窍。本期名额极其宝贵，我正好有一个指导师专属推荐券，给您拿去听听？”'
                                        }[parentProblem];
                                        handleCopy(cScript);
                                      }}
                                      className="text-[10px] font-semibold text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5"
                                    >
                                      <Copy className="w-3 h-3" />
                                      <span>复制</span>
                                    </button>
                                  </div>
                                  <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100">
                                    {{
                                      '教育焦虑': '“关于如何疏导和缓释我们家长的无形焦虑，咱们这周刚好有一期扶鹰核心《5步攻克心力焦虑，陪伴孩子轻松跨越卡点》的落地体验课。几位指导师会细致拆解。我特地申请一个指导师内部专宠名额发您听听看？”',
                                      '亲子冲突': '“这种亲子对抗其实只是孩子缺乏科学赋能的保护色。咱们扶鹰大体系刚好有个非常对路的《破译青春期/高年级亲子冲突之密匙》体验公益课，教我们怎样说好‘黄金一句话’，非常多父母听完当晚回去沟通就软化了，带娃省心多了，您听听看？”',
                                      '学习压力': '“孩子畏难拖延，通常是因为在这里感受不到任何微小的胜任感。咱们扶鹰特别擅长学习力内核培养！有一门《激发孩子高能学习动力三步法》的微课大讲，针对拖延极管用，对正方向，给您申请一个内部学员名额？”',
                                      '情绪无力': '“情绪价值跟心力能量不足的孩子，必须要温和重新赋能。咱们的《重建高能量心力：点亮emo无力孩子人生》体验课非常实用。带您听听，怎么温柔有力把孩子拖起来，帮孩子早一天走出阴霾。”',
                                      '升学压力': '“升学拼的就是心态和规划！扶鹰名师有一期专门教《高压之下如何重构升学护盾：孩子考前焦虑与科学备考》的线上分享会。教咱们在升学前，不用每天催吼也能帮孩子科学提分和减负，非常有收获，要不带您一起？”',
                                      '对学习认知不足': '“帮爸妈学不仅累，还没长效。咱们有一堂经典启发课《从‘要我学’巧变‘我要学’：激发孩子自我价值原动力》。教家长如何通过深度催化让孩子豁然开窍。本期名额极其宝贵，我正好有一个指导师专属推荐券，给您拿去听听？”'
                                    }[parentProblem]}
                                  </p>
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Step 4: 判断是否绑定 */}
                          {!isIntentView && !isSleepingPlusView && stepIdx === 3 && (
                            <div className="space-y-4 text-left">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-black text-gray-900">🔔 家长目前对核心公开课的绑定状态</span>
                                
                                <div className="flex bg-slate-100 p-0.5 rounded-xl border border-slate-200">
                                  {(['是', '否'] as const).map(opt => (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => {
                                        setIsBound(opt);
                                        setStep4AIAdviceResult(null);
                                      }}
                                      className={cn(
                                        "px-3 py-1 text-xs font-black rounded-lg transition-all",
                                        isBound === opt 
                                          ? "bg-white text-indigo-950 shadow-sm" 
                                          : "text-gray-400 hover:text-gray-600"
                                      )}
                                    >
                                      {opt === '是' ? '是' : '否'}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              {isBound === '是' ? (
                                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 space-y-2 text-left animate-fade-in">
                                  <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <span>恭喜！线索学员已成功和扶鹰绑定关系！</span>
                                  </div>
                                  <p className="text-[11px] text-emerald-990 leading-relaxed font-semibold">
                                    孩子与家长现已经步入扶鹰系统核心课阶段！系统自动记录其为高意向绑定状态。接下来，请协助家长做好每日班会及随课答疑，开启他们一生的成长契机！
                                  </p>
                                </div>
                              ) : (
                                <div className="space-y-4 text-left border-t border-dotted border-gray-150 pt-3">
                                  <div className="space-y-1.5">
                                    <label className="text-[10px] font-black text-gray-500 block">🎤 请录入或选择家长尚未绑定的原因：</label>
                                    
                                    {/* Simulated Voice input controller */}
                                    <div className="bg-slate-50 border border-slate-150 rounded-2xl p-3 space-y-2">
                                      <textarea
                                        value={voiceText}
                                        onChange={(e) => setVoiceText(e.target.value)}
                                        placeholder="您可以手动在此输入客户反馈的不绑定借口，比如“觉得太忙没时间听课”..."
                                        className="w-full h-16 bg-white border border-gray-100 rounded-xl p-2.5 text-xs text-gray-750 outline-none focus:border-indigo-500 placeholder-gray-400 font-medium resize-none shadow-sm"
                                      />
                                      
                                      <div className="flex items-center justify-between">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            if (isRecording) {
                                              setIsRecording(false);
                                              setVoiceText('最近太忙了，晚上还要辅导孩子数学，根本没有完整的几十分钟去听微课学课。');
                                            } else {
                                              setIsRecording(true);
                                              setVoiceText('正在接收语音输入中... 🎙');
                                              setTimeout(() => {
                                                setIsRecording(false);
                                                setVoiceText('最近太忙了，晚上还要辅导孩子数学，根本没有完整的几十分钟去听微课学课。');
                                              }, 1500);
                                            }
                                          }}
                                          className={cn(
                                            "px-3 py-1.5 rounded-xl text-[10px] font-bold flex items-center space-x-1 transition-all shadow-sm active:scale-95",
                                            isRecording 
                                              ? "bg-rose-500 text-white animate-pulse" 
                                              : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200/30"
                                          )}
                                        >
                                          <Mic className="w-3.5 h-3.5 animate-bounce" />
                                          <span>{isRecording ? "正在采集语音... (松开结束)" : "轻触模拟语音录入"}</span>
                                        </button>
                                        
                                        <span className="text-[9px] text-gray-400 font-bold">支持普通话自动转写</span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Quick Select Buttons */}
                                  <div className="space-y-1.5">
                                    <span className="text-[10px] text-gray-400 font-bold block">💡 快捷点击录入下方常见拒绝理由：</span>
                                    <div className="flex flex-wrap gap-2">
                                      {(['没时间听', '觉得价格高', '老公反对育儿理念'] as const).map(reason => (
                                        <button
                                          key={reason}
                                          type="button"
                                          onClick={() => {
                                            if (reason === '没时间听') setVoiceText('我平时带娃做家务忙得连轴转，晚上还要辅导两门功课，实在抽不出整块的时间去听。');
                                            if (reason === '觉得价格高') setVoiceText('辅导大课价格觉得有点稍微超预算了，想多了解下是否有立减券或分销优惠组合。');
                                            if (reason === '老公反对育儿理念') setVoiceText('我挺想改变的，但我老公他是个急性子老觉得孩子不听话就是要打骂，很不配合。');
                                          }}
                                          className="px-2.5 py-1 bg-gray-55 hover:bg-gray-100 border border-gray-150 rounded-xl text-[10px] font-black text-gray-650 transition-all active:scale-95"
                                        >
                                          {reason}
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  {/* AI recommendation submission block */}
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setIsGenerating(true);
                                      setTimeout(() => {
                                        let matchedAdvice = '';
                                        let matchedScript = '';
                                        if (voiceText.includes('忙') || voiceText.includes('时间') || voiceText.includes('空')) {
                                          matchedAdvice = '【重塑时间增益感】。打消时间投资焦虑感，向家长指明“学习科学方法是为了帮助家长节省催吼拖拉的无形时间，见缝插针利用洗碗、拖地等碎片时间听即可”。';
                                          matchedScript = '“老师特别懂您的劳累，每天陪写作业磨腾确实耗时累人！正因时间极度不够，才特别要掌握省事巧劲。扶鹰课程都是高精炼的，您在平时做家务、刷牙洗脸戴耳机听个3分钟，沟通里换个词当孩子顺畅写完了，那才是给您腾出大块睡大觉的空余呢，对不对～”';
                                        } else if (voiceText.includes('贵') || voiceText.includes('价格') || voiceText.includes('预算') || voiceText.includes('钱')) {
                                          matchedAdvice = '【转移纯支出视角为防损回报】。引导其将目光从单次投入转移到终身收益，并同市面动辄几千上万的一对一补习大课做参照，重塑极高溢价。';
                                          matchedScript = '“我万分理解，每次为家里的支出谁都会仔细考量。但咱们换角度来盘算：给孩子送普通写字辅导班每学期就要好几千。而在扶鹰学会了如何让孩子具备高自驱好习惯，孩子主动爱动脑了，初高中一路下来直接帮您省去了很多万元的课外补习冤枉钱，最实惠不是吗～”';
                                        } else if (voiceText.includes('老公') || voiceText.includes('反对') || voiceText.includes('不致') || voiceText.includes('不配合')) {
                                          matchedAdvice = '【倡导单方优先破茧，静水流深】。不指望说服伴侣，让懂得科学育儿的一方先软化反应习惯，当孩子展现出长足进步时，另一半必定在悄无声息中受到极力震撼而认同配合。';
                                          matchedScript = '“您太伟大了，背负老公的反对真心不容易。其实家庭破冰不需要双向一起用力，谁先开窍谁最先做榜样。咱们不企图反驳爸爸，仅根据扶鹰的方法悄悄改改咱们的催促词，当孩子主动性高了、表现好了，爸爸见在眼底一定会受到极大动摇而认同您的，对吗～”';
                                        } else {
                                          matchedAdvice = '【真诚倾听，微小习惯包探路】。不做激进推销，给予充足的理解，给其赠送一份由班主任特批的亲子关系日常实操脑图，埋下长期关怀的好引线。';
                                          matchedScript = '“极理解并尊重您的选择。买家课需要最佳时机。不管怎样孩子遇到的类似磨蹭逆反心塞，您都尽管滴滴我，我也非常热意特批一个免费习惯指南让您在家里先试用，周末顺利噢～”';
                                        }
                                        setStep4AIAdviceResult({
                                          advice: matchedAdvice,
                                          script: matchedScript
                                        });
                                        setIsGenerating(false);
                                      }, 1000);
                                    }}
                                    disabled={!voiceText || isGenerating}
                                    className="w-full py-2.5 bg-gradient-to-r from-indigo-505 to-purple-600 hover:from-indigo-650 hover:to-purple-700 disabled:from-indigo-200 disabled:to-indigo-300 text-white font-bold rounded-2xl flex items-center justify-center space-x-1.5 shadow-sm active:scale-95 transition-all text-xs border-none"
                                  >
                                    {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                                    <span>AI 瞬间给出跟进解毒及完美话术</span>
                                  </button>

                                  {/* AI evaluation result card */}
                                  {step4AIAdviceResult && (
                                    <div className="bg-gradient-to-br from-indigo-50/10 to-purple-50/10 border border-indigo-100 rounded-2xl p-4 space-y-3 animate-fade-in text-left">
                                      <div className="flex items-center space-x-1.5 text-indigo-700 font-bold text-xs">
                                        <TrendingUp className="w-4 h-4" />
                                        <span>AI 诊断结果与解铃心药 🧠</span>
                                      </div>

                                      <div className="space-y-1">
                                        <span className="text-[9px] text-gray-400 font-black block">💡 推荐破冰化解建议：</span>
                                        <p className="text-xs text-indigo-950 font-black leading-relaxed">{step4AIAdviceResult.advice}</p>
                                      </div>

                                      <div className="space-y-1.5">
                                        <div className="flex justify-between items-center">
                                          <span className="text-[9px] text-gray-400 font-black">🎁 极品温柔化解沟通话术：</span>
                                          <button 
                                            type="button"
                                            onClick={() => handleCopy(step4AIAdviceResult.script)}
                                            className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800"
                                          >
                                            {copiedText === step4AIAdviceResult.script ? '复制成功 ✓' : '一键复制'}
                                          </button>
                                        </div>
                                        <p className="text-xs text-indigo-900 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-indigo-100 shadow-sm">
                                          {step4AIAdviceResult.script}
                                        </p>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}

                          {/* 意向学员跟进八大步 */}
                          {isIntentView && stepIdx === 0 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 科学暖心破冰动作与话术</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                                    <span>动作 1: 发心辅导 (朋友圈互动/冷暖关怀)</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“上午好呀！上次听您说起孩子写作业特别认真，我这边刚好有整理一套《高效学习正面清单》，特意打包发给您看看，跟孩子一起读特别有帮助。春末冷热交替快，您多加保重身体噢！”`)}
                                    className="text-[10px] font-bold text-teal-600 hover:text-teal-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“上午好呀！上次听您说起孩子写作业特别认真，我这边刚好有整理一套《高效学习正面清单》，特意打包发给您看看，跟孩子一起读特别有帮助。春末冷热交替快，您多加保重身体噢！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “上午好呀！上次听您说起孩子写作业特别认真，我这边刚好有整理一套《高效学习正面清单》，特意打包发给您看看，跟孩子一起读特别有帮助。春末冷热交替快，您多加保重身体噢！”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                                    <span>动作 2: 指导工具探路 (赠送扶鹰自测脑图)</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“好久没联系，看到您朋友圈发孩子去画画了，真是个专注有耐心的小少年。扶鹰这里有一张特批的《高质专注力训练自测脑图》，对孩子写字和画画都特别有益，刚好送给您！”`)}
                                    className="text-[10px] font-bold text-teal-600 hover:text-teal-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“好久没联系，看到您朋友圈发孩子去画画了，真是个专注有耐心的小少年。扶鹰这里有一张特批的《高质专注力训练自测脑图》，对孩子写字和画画都特别有益，刚好送给您！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “好久没联系，看到您朋友圈发孩子去画画了，真是个专注有耐心的小少年。扶鹰这里有一张特批的《高质专注力训练自测脑图》，对孩子写字和画画都特别有益，刚好送给您！”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 1 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 情感升温共鸣互动话术</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                                    <span>场景 1: 多娃家庭辅导的情感共鸣</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“其实养两个宝贝的妈妈我都太佩服了，我每天辅导一个就要深呼吸。咱们当妈的不容易，既要张罗柴米油盐，还得在孩子的每次卡点里做温柔防线。不过咱也得学会放平能量，自己开心了，孩子自然更配合，您说是吧？”`)}
                                    className="text-[10px] font-bold text-pink-600 hover:text-pink-805 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“其实养两个宝贝的妈妈我都太佩服了，我每天辅导一个就要深呼吸。咱们当妈的不容易，既要张罗柴米油盐，还得在孩子的每次卡点里做温柔防线。不过咱也得学会放平能量，自己开心了，孩子自然更配合，您说是吧？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “其实养两个宝贝的妈妈我都太佩服了，我每天辅导一个就要深呼吸。咱们当妈的不容易，既要张罗柴米油盐，还得在孩子的每次卡点里做温柔防线。不过咱也得学会放平能量，自己开心了，孩子自然更配合，您说是吧？”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                                    <span>场景 2: 学校竞争与心理尺度的把控交流</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“咱们同在本地，这边的学校竞争力度我都特别感同身受。现在的功课难度真是不比咱们当年，更侧重综合思维。平时既不能完全放任孩子玩，又不能盯着催，这个中尺度，只有咱们当父母的自己切磋最懂了～”`)}
                                    className="text-[10px] font-bold text-pink-600 hover:text-pink-805 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“咱们同在本地，这边的学校竞争力度我都特别感同身受。现在的功课难度真是不比咱们当年，更侧重综合思维。平时既不能完全放任孩子玩，又不能盯着催，这个中尺度，只有咱们当父母的自己切磋最懂了～”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “咱们同在本地，这边的学校竞争力度我都特别感同身受。现在的功功课难度真是不比咱们当年，更侧重综合思维。平时既不能完全放任孩子玩，又不能盯着催，这个中尺度，只有咱们当父母的自己切磋最懂了～”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 2 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 精准挖需开放式提问</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                    <span>焦点 1: 数学难题退缩/作业磨蹭真相</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“您提到孩子现在只要遇到数学难题就开始说脑壳疼，想喝水、找厕所，其实这是挺典型的退缩躲闪。平时写这些，是他自己真的很想定心做但不会做，还是周围有什么好玩的干扰他，或者辅导时压力让他的逆反情绪顶起来呢？”`)}
                                    className="text-[10px] font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“您提到孩子现在只要遇到数学难题就开始说脑壳疼，想喝水、找厕所，其实这是挺典型的退缩躲闪。平时写这些，是他自己真的很想定心做但不会做，还是周围有什么好玩的干扰他，或者辅导时压力让他的逆反情绪顶起来呢？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “您提到孩子现在只要遇到数学难题就开始说脑壳疼，想喝水、找厕所，其实这是挺典型的退缩躲闪。平时写这些，是他自己真的很想定心做但不会做，还是周围有什么好玩的干扰他，或者辅导时压力让他的逆反情绪顶起来呢？”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                                    <span>焦点 2: 青春期高年级沟通抗拒把脉</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“孩子现在高年级了，心思开始细腻起来。您觉得他是从什么时期开始突然抗拒和我们深度交流、甚至一回家就关门呢？平时遇到决定，他是个更想自主做决定的人，还是有点懒得管别人呢？”`)}
                                    className="text-[10px] font-bold text-blue-600 hover:text-blue-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“孩子现在高年级了，心思开始细腻起来。您觉得他是从什么时期开始突然抗拒和我们深度交流、甚至一回家就关门呢？平时遇到决定，他是个更想自主做决定的人，还是有点懒得管别人呢？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “孩子现在高年级了，心思开始细腻起来。您觉得他是从什么时期开始突然抗拒和我们深度交流、甚至一回家就关门呢？平时遇到决定，他是个更想自主做决定的人，还是有点懒得管别人呢？”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 3 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 专业框架解构与家长归因</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                                    <span>引导归因 1: 契约用力过慢造成抗拒拉扯</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“孩子表现不佳，常常是因为我们以前在建立契约时用力过猛，反而把写作业演变成了母子之间的能量拉扯。其实孩子内心更渴望被看见他的小努力，而非冷冰冰的对错数字。您回忆一下，咱们以前是不是在语气上催吼过多、让他把学习认同感放在了讨好我们上呢？”`)}
                                    className="text-[10px] font-bold text-purple-600 hover:text-purple-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“孩子表现不佳，常常是因为我们以前在建立契约时用力过猛，反而把写作业演变成了母子之间的能量拉扯。其实孩子内心更渴望被看见他的小努力，而非冷冰冰的对错数字。您回忆一下，咱们以前是不是在语气上催吼过多、让他把学习认同感放在了讨好我们上呢？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “孩子表现不佳，常常是因为我们以前在建立契约时用力过猛，反而把写作业演变成了母子之间的能量拉扯。其实孩子内心更渴望被看见他的小努力，而非冷冰冰的对错数字。您回忆一下，咱们以前是不是在语气上催吼过多、让他把学习认同感放在了讨好我们上呢？”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                                    <span>引导归因 2: 宣告独立与催促反抗的对调</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“叛逆的本质是他在宣告自己长大了，希望我们从‘指挥官’退回到‘支持者’。当我们催促太多，他就会用拖拉和沉默来争夺掌控权。如果我们不改变催词，这个磨蹭可能会演变到初高中更加长期的对抗。咱们一起对对调，把赞赏口吻用起来，让孩子开窍！”`)}
                                    className="text-[10px] font-bold text-purple-600 hover:text-purple-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“叛逆的本质是他在宣告自己长大了，希望我们从‘指挥官’退回到‘支持者’。当我们催促太多，他就会用拖拉和沉默来争夺掌控权。如果我们不改变催词，这个磨蹭可能会演变到初高中更加长期的对抗。咱们一起对对调，把赞赏口吻用起来，让孩子开窍！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “叛逆的本质是他在宣告自己长大了，希望我们从‘指挥官’退回到‘支持者’。当我们催促太多，他就会用拖拉和沉默来争夺掌控权。如果我们不改变催词，这个磨蹭可能会演变到初高中更加长期的对抗。咱们一起对对调，把赞赏口吻用起来，让孩子开窍！”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 4 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 落地实操方案建议</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                    <span>方案 1: 双项打卡契约与计时器方案</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“老师给您定制个最容易践行的‘两步一打卡’方案：一是咱们当妈的主动每天找他一个具体小亮点赞美并拥抱，二是在他开始磨蹭时，不用发脾气只把计时器摆上，由他自主决定写几篇。刚好下周一咱们院长的大公开课上，有一期专门拆解实操，我特批一张推荐优惠卷给您，晚上听听效果？”`)}
                                    className="text-[10px] font-bold text-amber-600 hover:text-amber-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“老师给您定制个最容易践行的‘两步一打卡’方案：一是咱们当妈的主动每天找他一个具体小亮点赞美并拥抱，二是在他开始磨蹭时，不用发脾气只把计时器摆上，由他自主决定写几篇。刚好下周一咱们院长的大公开课上，有一期专门拆解实操，我特批一张推荐优惠卷给您，晚上听听效果？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “老师给您定制个最容易践行的‘两步一打卡’方案：一是咱们当妈的主动每天找他一个具体小亮点赞美并拥抱，二是在他开始磨蹭时，不用发脾气只把计时器摆上，由他自主决定写几篇。刚好下周一咱们院长的大公开课上，有一期专门拆解实操，我特批一张推荐优惠卷给您，晚上听听效果？”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                                    <span>方案 2: 降温三句温存沟通法则</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“针对孩子磨蹭逆反，可以用咱们经典的‘降温三句温存’。今天回去试一试：‘孩子你放学也辛苦了，先喝口水吧，我相信你今天能自主弄妥’。关于深度催化学力开窍，本周扶鹰线上《从‘催吼’到‘自学’：激发孩子自我价值营》刚好开抢19.9门票。我手里刚好有特批券，带您系统浸入下吧？”`)}
                                    className="text-[10px] font-bold text-amber-600 hover:text-amber-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“针对孩子磨蹭逆反，可以用咱们经典的‘降温三句温存’。今天回去试一试：‘孩子你放学也辛苦了，先喝口水吧，我相信你今天能自主弄妥’。关于深度催化学力开窍，本周扶鹰线上《从‘催吼’到‘自学’：激发孩子自我价值营》刚好开抢19.9门票。我手里刚好有特批券，带您系统浸入下吧？”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “针对孩子磨蹭逆反，可以用咱们经典的‘降温三句温存’。今天回去试一试：‘孩子你放学也辛苦了，先喝口水吧，我相信你今天能自主弄妥’。关于深度催化学力开窍，本周扶鹰线上《从‘催吼’到‘自学’：激发孩子自我价值营》刚好开抢19.9门票。我手里刚好有特批券，带您系统浸入下吧？”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 5 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 塑造课程核心价值优势</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                                    <span>优势 1: 院长亲授、精炼打卡加专属助练</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“咱们这个19.9元的线上训练营真不是普通的录播快餐。它是扶鹰院长亲自带练的，配有专属助学学长，每天都提供精炼小思考作业。19.9元可以说是我们研发团队纯公益的初次相恋，买不了高辅导，但能帮你摸索到影响孩子一辈子的内在动力钥匙，太值了！”`)}
                                    className="text-[10px] font-bold text-teal-600 hover:text-teal-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“咱们这个19.9元的线上训练营真不是普通的录播快餐。它是扶鹰院长亲自带练的，配有专属助学学长，每天都提供精炼小思考作业。19.9元可以说是我们研发团队纯公益的初次相恋，买不了高辅导，但能帮你摸索到影响孩子一辈子的内在动力钥匙，太值了！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “咱们这个19.9元的线上训练营真不是普通的录播快餐。它是扶鹰院长亲自带练的，配有专属助学学长，每天都提供精炼小思考作业。19.9元可以说是我们研发团队纯公益的初次相恋，买不了高辅导，但能帮你摸索到影响孩子一辈子的内在动力钥匙，太值了！”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
                                    <span>优势 2: 共同奋斗的社群场域与私人陪伴</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“很多家长以前也买过一堆书看了就忘，但在咱们扶鹰，社群的场域力量非常神奇。在这里，你不是孤独地在和情绪死磕，班内几十位家长互相交作业，我也会二十四小时作为您的私人育儿闺蜜给予随时纠偏，这不仅是19.9元的课程，而是让您真正多了一整个能量智囊团！”`)}
                                    className="text-[10px] font-bold text-teal-600 hover:text-teal-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“很多家长以前也买过一堆书看了就忘，但在咱们扶鹰，社群的场域力量非常神奇。在这里，你不是孤独地在和情绪死磕，班内几十位家长互相交作业，我也会二十四小时作为您的私人育儿闺蜜给予随时纠偏，这不仅是19.9元的课程，而是让您真正多了一整个能量智囊团！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “很多家长以前也买过一堆书看了就忘，但在咱们扶鹰，社群的场域力量非常神奇。在这里，你不是孤独地在和情绪死磕，班内几十位家长互相交作业，我也会二十四小时作为您的私人育儿闺蜜给予随时纠偏，这不仅是19.9元的课程，而是让您真正多了一整个能量智囊团！”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 6 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 突破异议障碍化解话术</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                    <span>障碍化解 1: 太忙抽不出成正块的时间听课</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“我懂咱们平时抽不开身，但你想：咱们如果今天不花19分钟掌握科学技巧，未来就要因为他一个磨蹭，每天多花两个小时在吼骂、摩擦里疯狂内耗，到底哪个划算呢？况且课是有精心剪辑和专属音频回放的，拖地洗碗顺手一听就懂，省下辅导吼叫，对谁都太合算了！”`)}
                                    className="text-[10px] font-bold text-orange-600 hover:text-orange-850 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“我懂咱们平时抽不开身，但你想：咱们如果今天不花19分钟掌握科学技巧，未来就要因为他一个磨蹭，每天多花两个小时在吼骂、摩擦里疯狂内耗，到底哪个划算呢？况且课是有精心剪辑和专属音频回放的，拖地洗碗顺手一听就懂，省下辅导吼叫，对谁都太合算了！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “我懂咱们平时抽不开身，但你想：咱们如果今天不花19分钟掌握科学技巧，未来就要因为他一个磨蹭，每天多花两个小时在吼骂、摩擦里疯狂内耗，到底哪个划算呢？况且课是有精心剪辑和专属音频回放的，拖地洗碗顺手一听就懂，省下辅导吼叫，对谁都太合算了！”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                                    <span>障碍化解 2: 19.9到底值不值的投入对比</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“19.9元其实真不够在快餐店吃顿饭，但如果用它，把孩子十几年养成的抗挫力、自信心激发出来，直接就帮咱省去了未来铺天盖地的补课账单。少喝两杯咖啡，换来孩子主动性被拨响的宝贵良机，当妈妈的这一笔账绝对比算盘还精！”`)}
                                    className="text-[10px] font-bold text-orange-600 hover:text-orange-850 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“19.9元其实真不够在快餐店吃顿饭，但如果用它，把孩子十几年养成的抗挫力、自信心激发出来，直接就帮咱省去了未来铺天盖地的补课账单。少喝两杯咖啡，换来孩子主动性被拨响的宝贵良机，当妈妈的这一笔账绝对比算盘还精！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “19.9元其实真不够在快餐店吃顿饭，但如果用它，把孩子十几年养成的抗挫力、自信心激发出来，直接就帮咱省去了未来铺天盖地的补课账单。少喝两杯咖啡，换来孩子主动性被拨响的宝贵良机，当妈妈的这一笔账绝对比算盘还精！”
                                </p>
                              </div>
                            </div>
                          )}

                          {isIntentView && stepIdx === 7 && (
                            <div className="space-y-4">
                              <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 成交关单、扫码确认进群</span>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                    <span>确单 1: 完成付款，指导师锁位，并发送脑图册</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“太赞了！您的这一期《自驱力成长营》已经完成锁位啦！这是由于您的果敢，孩子获得了这个人生改变的好运。来，这是专门为您特批的专属班主任扫码，先加进去，我这就把您第一期的学习脑图册发您，咱们群里下周一相聚！”`)}
                                    className="text-[10px] font-bold text-green-600 hover:text-green-850 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“太赞了！您的这一期《自驱力成长营》已经完成锁位啦！这是由于您的果敢，孩子获得了这个人生改变的好运。来，这是专门为您特批的专属班主任扫码，先加进去，我这就把您第一期的学习脑图册发您，咱们群里下周一相聚！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “太赞了！您的这一期《自驱力成长营》已经完成锁位啦！这是由于您的果敢，孩子获得了这个人生改变的好运。来，这是专门为您特批的专属班主任扫码，先加进去，我这就把您第一期的学习脑图册发您，咱们群里下周一相聚！”
                                </p>
                              </div>
                              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                                    <span>确单 2: 新生上岸仪式感与标记准开学新秀</span>
                                  </span>
                                  <button 
                                    type="button"
                                    onClick={() => handleCopy(`“恭喜妈妈成功上岸，迈出科学育儿的最勇敢一步！您看，这不难，谁都是在摸着石头过河，关键是咱们有方法撑腰了。我已在后台把您同步标记为了我们的‘准开学新秀’，加主班老师的二维码，我们在充满阳光的新生班里准备跟您干杯！”`)}
                                    className="text-[10px] font-bold text-green-600 hover:text-green-850 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                                  >
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>{copiedText === `“恭喜妈妈成功上岸，迈出科学育儿的最勇敢一步！您看，这不难，谁都是在摸着石头过河，关键是咱们有方法撑腰了。我已在后台把您同步标记为了我们的‘准开学新秀’，加主班老师的二维码，我们在充满阳光的新生班里准备跟您干杯！”` ? '已复制 ✓' : '复制话术'}</span>
                                  </button>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
                                  “恭喜妈妈成功上岸，迈出科学育儿的最勇敢一步！您看，这不难，谁都是在摸着石头过河，关键是咱们有方法撑腰了。我已在后台把您同步标记为了我们的‘准开学新秀’，加主班老师的二维码，我们在充满阳光的新生班里准备跟您干杯！”
                                </p>
                              </div>
                            </div>
                          )}

                          {isSleepingPlusView && (
                            <SleepingPlusSteps 
                              stepIdx={stepIdx} 
                              copiedText={copiedText} 
                              handleCopy={handleCopy} 
                            />
                          )}

                          {/* 步骤历史跟进记录 */}
                          <div className="space-y-2 text-left pt-2 border-t border-dotted border-gray-150">
                             <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">
                               📋 本环节跟进足迹历史 ({step.history.length})
                             </span>
                             <div className="space-y-2">
                                {step.history.map((hist, histIdx) => (
                                  <div key={histIdx} className="bg-indigo-50/10 rounded-2xl p-3 border border-indigo-100/20 flex items-start space-x-2">
                                     <span className="text-[9px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-black shrink-0 mt-0.5">
                                        {hist.type}
                                     </span>
                                     <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                           <span className="text-[9px] text-gray-400 font-bold">{hist.date}</span>
                                        </div>
                                        <p className="text-xs text-slate-700 font-semibold mt-0.5 leading-relaxed">{hist.text}</p>
                                     </div>
                                  </div>
                                ))}
                             </div>
                          </div>

                          {/* 大步骤底部的操作流：录入新跟进记录 & AI问题助手 */}
                          <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-gray-150 font-bold text-[11px]">
                             <button 
                                onClick={() => onNavigate('crmRecord', customer)}
                                className="py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded-xl flex items-center justify-center space-x-1.5 active:scale-95 transition-all border border-gray-200"
                             >
                                <span>✍ 录入新跟进记录</span>
                             </button>
                             <button 
                                onClick={() => {
                                  const mappedMember: Member = {
                                    id: customer.id,
                                    nickname: customer.name,
                                    level: `新晋学员`,
                                    timeTag: customer.source || "新线索",
                                    lastActive: customer.lastRecord || "刚刚",
                                    completeness: 65,
                                    coreProblem: customer.childProblem?.join('、') || '',
                                    revenue: 0,
                                    tags: [...(customer.childProblem || []), ...(customer.parentStatus || [])],
                                    phone: customer.phone || '138****8888',
                                    childGrade: customer.childGrade,
                                    childGender: customer.childGender || '男孩',
                                    childProblem: customer.childProblem,
                                    parentStatus: customer.parentStatus,
                                    source: customer.source,
                                  };
                                  onNavigate('smartReply', mappedMember);
                                }}
                                className="py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-xl flex items-center justify-center space-x-1.5 shadow-sm active:scale-95 transition-all border-none"
                             >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>🤖 AI问题助手</span>
                             </button>
                          </div>
                       </div>
                     )}

                  </div>
                );
              })}
           </div>
        </section>

        {/* 下方自适应AI推荐动作（保留的高级微件） */}
        <section className="hidden space-y-3 pt-4 text-left">
           <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">AI 自由目标匹配 (副维度)</label>
           <div className="grid grid-cols-3 gap-3">
              {goals.map(g => (
                <button 
                  key={g.id}
                  onClick={() => setGoal(g.name)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-3xl border transition-all space-y-2 active:scale-95",
                    goal === g.name ? "bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-100" : "bg-white border-gray-100 text-gray-400"
                  )}
                >
                   <g.icon className="w-5 h-5" />
                   <span className="text-[10px] font-bold">{g.name}</span>
                </button>
              ))}
           </div>
        </section>

        <button 
          onClick={generateFollowup}
          disabled={isGenerating}
          className="hidden w-full py-4 bg-indigo-600 disabled:bg-indigo-200 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm mt-2"
        >
          {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          <span>{isGenerating ? 'AI 正在分析痛点推演...' : '立即开展AI跟进诊断'}</span>
        </button>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 pb-12 text-left">
               {/* 建议结论 */}
               <section className="bg-indigo-50 border border-indigo-100 rounded-3xl p-5 space-y-3">
                  <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                     <TrendingUp className="w-5 h-5" />
                     <span>AI 核心建议</span>
                  </div>
                  <p className="text-xs text-indigo-900 leading-relaxed font-bold">{result.advice}</p>
               </section>

               {/* 推荐话术 */}
               <div className="space-y-4">
                  <ScriptCard title="微信直接可用版本" content={result.script} handleCopy={handleCopy} copiedText={copiedText} />
                  <ScriptCard title="更有温度的倾听共情版" content={result.warmScript} handleCopy={handleCopy} copiedText={copiedText} />
               </div>

               {/* 下一步追问 */}
               <section className="space-y-3">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">你可以顺带追问这些细节</p>
                  <div className="flex flex-wrap gap-2">
                     {result.questions.map((q: string, idx: number) => (
                       <span key={idx} className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs text-gray-600 font-medium">
                         {q}
                       </span>
                     ))}
                  </div>
               </section>

               <section className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                  <p className="text-xs text-rose-900 font-medium italic">{result.noGo}</p>
               </section>

               <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => handleCopy(result.script)}
                    className="py-4 bg-white border border-gray-100 text-indigo-600 rounded-2xl text-xs font-bold active:scale-95 transition-all"
                  >
                    {copiedText === result.script ? '话术复制成功 ✓' : '复制微信推荐话术'}
                  </button>
                  <button 
                    onClick={() => onNavigate('crmRecord', customer)}
                    className="py-4 bg-white border border-gray-100 text-gray-500 rounded-2xl text-xs font-bold active:scale-95 transition-all"
                  >
                    保存并跳转登记
                  </button>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ScriptCard({ title, content, handleCopy, copiedText }: { title: string; content: string; handleCopy: (text: string) => void; copiedText: string | null }) {
  const [styleIndex, setStyleIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  // Sync with prop changes if parent regenerates
  useEffect(() => {
    setStyleIndex(0);
  }, [content]);

  // Styles definition based on original content:
  const getStyledContent = (index: number) => {
    switch (index) {
      case 1:
        return `【🌟 AI 暖心启发风】“其实看孩子这阵子学习有点拖，咱们当家长的难免有些落差。不过比起数落他，不如退一步，今晚我们带点小零食、带着真诚去敲敲门，就随便聊两分钟。别提学习，就是表达对他的心疼。等孩子防御松了，他自己可能就反思了。您觉得这招今晚可以试试吗？”`;
      case 2:
        return `【💡 AI 委婉促动风】“比起告诉孩子‘你该做什么’，这次我们可以换一种姿势：‘孩子，爸爸妈妈这阵子也一直在自省。之前的沟通方式有些压抑你，我们希望能做一些改变，如果你觉得不舒服随时指正。我们共同进步如何呀？’用温和对冲情绪，效果更好哟。”`;
      case 3:
        return `【🔥 AI 高效行动派】“‘亲爱的，我今天特意给你准备了一杯温水放在桌角，累了就靠着伸懒。这段时间咱们都不纠结成绩，累了我们就早点歇着，身体健康才是第一。’ 把压力拿开，用实际关怀做抓手，用轻松带出高效！”`;
      default:
        return content;
    }
  };

  const currentContent = getStyledContent(styleIndex);

  const handleChange = () => {
    setIsChanging(true);
    setTimeout(() => {
      setStyleIndex(prev => (prev + 1) % 4);
      setIsChanging(false);
    }, 450);
  };

  const styleLabels = ["默认推荐风格", "暖心启发风格", "委婉促动风格", "高效行动风格"];

  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-3 group text-left relative overflow-hidden">
      <div className="flex justify-between items-center pb-1 border-b border-gray-150">
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-xl font-bold">
            {styleLabels[styleIndex]}
          </span>
          <h4 className="text-[12px] font-bold text-gray-800">{title}</h4>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* 换一个 风格按钮 */}
          <button 
            type="button"
            disabled={isChanging}
            onClick={handleChange}
            className="flex items-center space-x-1 px-2.5 py-1.5 text-[11px] font-extrabold text-indigo-600 hover:text-indigo-800 active:scale-95 transition-all bg-indigo-50 hover:bg-indigo-100 rounded-xl"
          >
            <RefreshCw className={cn("w-3 h-3 text-indigo-600", isChanging && "animate-spin")} />
            <span>换一个</span>
          </button>

          <button 
            onClick={() => handleCopy(currentContent)}
            className="text-gray-400 hover:text-indigo-600 transition-colors p-1"
          >
            {copiedText === currentContent ? <span className="text-[10px] text-indigo-600 font-bold font-mono">已复制 ✔</span> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
      
      <div className="relative min-h-[80px] bg-gray-50/50 p-4 rounded-2xl border border-dashed border-gray-200 shadow-inner overflow-hidden">
        {isChanging ? (
          <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center space-x-2 z-10">
            <RefreshCw className="w-4 h-4 text-indigo-600 animate-spin" />
            <span className="text-[10px] text-indigo-600 font-bold">AI正在深度润色话术...</span>
          </div>
        ) : null}
        <p className="text-xs text-gray-650 leading-relaxed font-semibold select-all">
          {currentContent}
        </p>
      </div>
    </div>
  );
}

function SmileIcon(props: any) { return <Smile {...props} /> }
function SearchIcon(props: any) { return <MessageSquare {...props} /> }
function Smile(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 13a4 4 0 0 0 8 0"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg> }
