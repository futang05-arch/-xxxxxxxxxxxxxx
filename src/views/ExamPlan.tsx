import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  HelpCircle, 
  Sparkles, 
  TrendingUp, 
  Target, 
  Calendar, 
  Award, 
  Users, 
  Sliders, 
  Check, 
  Compass, 
  Briefcase,
  ChevronRight,
  BookOpen,
  Footprints,
  Info
} from 'lucide-react';

interface ExamPlanProps {
  onBack: () => void;
}

export default function ExamPlan({ onBack }: ExamPlanProps) {
  // --- Constants ---
  const deansInfo = {
    joinDate: '2026年02月20日',
    completedPoints: 40,
    currentStage: '第一阶段',
    deadline: '2026年11月20日',
    targetDate: '2026年9月20日',
    pointTarget: 80,
    currentTotal: 40,
    targetTotal: 120,
    durationMonths: 9,
  };

  // --- Stateful Simulation Inputs ---
  const [pointTarget, setPointTarget] = useState<number>(80);
  const [plusToDeviceRate, setPlusToDeviceRate] = useState<number>(50); // 从plus到扶小鹰转化率 (50%)
  const [partnerPlusCount, setPartnerPlusCount] = useState<number>(10); // 院长搭档完成的plus (10个)
  
  // Weights of self-promoted plus sources (should sum to 100% ideally, but we can normalize or let users adjust)
  const [w199, setW199] = useState<number>(30); // 19.9 转化
  const [wPractice, setWPractice] = useState<number>(10); // 实践班 转化
  const [wIntent, setWIntent] = useState<number>(10); // 意向直接转化
  const [wStudy, setWStudy] = useState<number>(50); // 研修班 转化

  // Conversion rates (in % )
  const [r199ToPlus, setR199ToPlus] = useState<number>(50); // 19.9学员 -> plus
  const [rNewTo199, setRNewTo199] = useState<number>(30); // 新学员 -> 19.9

  const [rPracticeToPlus, setRPracticeToPlus] = useState<number>(100); // 实践班学员 -> plus
  const [rNewToPractice, setRNewToPractice] = useState<number>(15); // 新学员 -> 实践班

  const [rIntentToPlus, setRIntentToPlus] = useState<number>(50); // 意向学员 -> plus
  const [rNewToIntent, setRNewToIntent] = useState<number>(10); // 新学员 -> 意向直接

  const [rStudyToPlus, setRStudyToPlus] = useState<number>(50); // 研修班学员 -> plus
  const [rNewToStudy, setRNewToStudy] = useState<number>(30); // 新学员 -> 研修班

  const [durationMonths, setDurationMonths] = useState<number>(6); // month duration (6)
  
  // New student source weights
  const [wNewStudy, setWNewStudy] = useState<number>(30); // 研修班 30%
  const [wNewSalon, setWNewSalon] = useState<number>(50); // 沙龙 50%
  const [wNewDaily, setWNewDaily] = useState<number>(20); // 日常拓展 20%

  // Action count plans
  const [studyClassCount, setStudyClassCount] = useState<number>(1);
  const [salonClassCount, setSalonClassCount] = useState<number>(4);

  // Active bubble menu to edit parameters
  const [activeBubble, setActiveBubble] = useState<string | null>(null);

  const [showToast, setShowToast] = useState<boolean>(false);

  const [isConfirmed, setIsConfirmed] = useState<boolean>(() => {
    return localStorage.getItem('exam_plan_confirmed') === 'true';
  });
  const [currentStep, setCurrentStep] = useState<number>(1);

  const getBubbleProps = (stepIndex: number) => {
    if (!isConfirmed && currentStep === stepIndex) {
      return {
        animate: {
          y: [0, -4, 0],
        },
        transition: {
          duration: 2.2,
          repeat: Infinity,
          ease: "easeInOut",
        }
      };
    }
    return {};
  };

  const handleAddToTodo = () => {
    const todoData = {
      monthlyNewStudents,
      newMonthlyDaily,
      studyClassCount,
      newMonthlyStudy,
      salonClassCount,
      newMonthlySalon,
      currentValues: {
        monthlyNewStudents: Math.max(0, Math.round(monthlyNewStudents * 0.3)),
        newMonthlyDaily: Math.max(0, Math.round(newMonthlyDaily * 0.3)),
        studyClassCount: 0,
        newMonthlyStudy: Math.max(0, Math.round(newMonthlyStudy * 0.2)),
        salonClassCount: 1,
        newMonthlySalon: Math.max(0, Math.round(newMonthlySalon * 0.4)),
      },
      updatedAt: new Date().getTime()
    };
    sessionStorage.setItem('exam_plan_monthly_todos', JSON.stringify(todoData));
    localStorage.setItem('exam_plan_confirmed', 'true');
    setIsConfirmed(true);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      onBack();
    }, 1500);
  };

  // --- Derived Calculations ---
  // Device Target (80 points / 4 = 20 devices)
  const deviceTarget = Math.ceil(pointTarget / 4);

  // Total PLUS (20 devices / plusToDeviceRate%)
  const totalPlus = Math.ceil((deviceTarget * 100) / Math.max(1, plusToDeviceRate));

  // Partner vs Self split
  const selfPlusCount = Math.max(0, totalPlus - partnerPlusCount);

  // Calculated PLUS count from each source
  const plusFrom199 = Math.round((selfPlusCount * w199) / 100);
  const plusFromPractice = Math.round((selfPlusCount * wPractice) / 100);
  const plusFromIntent = Math.round((selfPlusCount * wIntent) / 100);
  const plusFromStudy = Math.round((selfPlusCount * wStudy) / 100);

  // Sub-Branch A (19.9): C19.9 = plusFrom199 / r199ToPlus
  const count199 = Math.ceil((plusFrom199 * 100) / Math.max(1, r199ToPlus));
  const newFrom199 = Math.ceil((count199 * 100) / Math.max(1, rNewTo199));

  // Sub-Branch B (Practice): C_practice = plusFromPractice / rPracticeToPlus
  const countPractice = Math.ceil((plusFromPractice * 100) / Math.max(1, rPracticeToPlus));
  const newFromPractice = Math.ceil((countPractice * 100) / Math.max(1, rNewToPractice));

  // Sub-Branch C (Intent): C_intent = plusFromIntent / rIntentToPlus
  const countIntent = Math.ceil((plusFromIntent * 100) / Math.max(1, rIntentToPlus));
  const newFromIntent = Math.ceil((countIntent * 100) / Math.max(1, rNewToIntent));

  // Sub-Branch D (Study): C_study = plusFromStudy / rStudyToPlus
  const countStudy = Math.ceil((plusFromStudy * 100) / Math.max(1, rStudyToPlus));
  const newFromStudy = Math.ceil((countStudy * 100) / Math.max(1, rNewToStudy));

  // Total New Students
  const totalNewStudents = newFrom199 + newFromPractice + newFromIntent + newFromStudy;

  // Monthly new students
  const monthlyNewStudents = Math.round(totalNewStudents / durationMonths);

  // Monthly source calculated targets
  const newMonthlyStudy = Math.round((monthlyNewStudents * wNewStudy) / 100);
  const newMonthlySalon = Math.round((monthlyNewStudents * wNewSalon) / 100);
  const newMonthlyDaily = Math.max(0, monthlyNewStudents - newMonthlyStudy - newMonthlySalon);

  // Auto adjusting partner and self count when totalPlus changes
  useEffect(() => {
    // Keep it realistic. Let partner be 25% of totalPlus or clamp
    if (partnerPlusCount > totalPlus) {
      setPartnerPlusCount(Math.round(totalPlus * 0.25));
    }
  }, [totalPlus]);

  return (
    <div className="flex flex-col space-y-5 bg-[#F7F8FC] min-h-screen text-gray-800 pb-12">
      {/* Header Bar */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-md px-4 py-4 border-b border-gray-100 flex items-center justify-between z-30 shadow-xs">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-indigo-600 font-medium text-sm transition-colors"
        >
          <ChevronLeft className="w-5 h-5 mr-0.5 text-gray-400" />
          返回
        </button>
        <h1 className="text-base font-bold text-gray-900">
          AI考察积分规划
        </h1>
        <div className="w-14"></div>
      </header>

      {/* Part 1: Dean's Basic Info Card */}
      <section className="px-4">
        <motion.div 
          initial={{ opacity: 0, y: 15 }} 
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 border border-indigo-50/50 shadow-md shadow-indigo-100/30 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <Award className="w-24 h-24 text-indigo-500" />
          </div>

          <div className="flex items-center space-x-2.5 mb-4">
            <span className="w-2 h-5 bg-indigo-500 rounded-full"></span>
            <h2 className="text-sm font-bold text-gray-800">基本考核信息</h2>
          </div>

          <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs border-b border-gray-100 pb-4 mb-4">
            <div>
              <span className="text-gray-400 block mb-0.5">晋升院长时间</span>
              <span className="font-semibold text-gray-700 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                {deansInfo.joinDate}
              </span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">考核截止时间</span>
              <span className="font-semibold text-gray-700 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-pink-400" />
                {deansInfo.deadline}
              </span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">所处阶段</span>
              <span className="inline-flex items-center px-2 py-0.5 bg-indigo-50 text-indigo-600 rounded-full font-bold text-[10px]">
                {deansInfo.currentStage}（九个月）
              </span>
            </div>
            <div>
              <span className="text-gray-400 block mb-0.5">已完成考核积分</span>
              <span className="font-bold text-emerald-600 text-[13px] flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                {deansInfo.completedPoints}分（阶段目标：120分）
              </span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-red-50/50 via-indigo-50/20 to-indigo-50/50 p-3.5 rounded-2xl border border-indigo-50/20">
            <div className="flex items-start gap-2">
              <Target className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-semibold text-indigo-950 block mb-1">
                  目标节点：2026年9月20日 
                </span>
                <p className="text-gray-650 text-gray-600 leading-relaxed">
                  需新增考察积分：<strong className="text-rose-600 font-bold">{pointTarget}分</strong>
                  <span className="text-gray-400 ml-1.5">(当前: {deansInfo.completedPoints}分、目标: {deansInfo.completedPoints + pointTarget}分）</span>
                  <span className="text-gray-500 font-medium block mt-1">剩余周期：{durationMonths}个月</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Config Panel Trigger */}
      <section className="px-4">
        <div className="bg-[#EEF1FF] text-indigo-950 px-4 py-3 rounded-2xl flex items-center justify-between border border-indigo-100/50">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-indigo-600" />
            <span className="text-xs font-bold">交互说明</span>
          </div>
          <span className="text-[11px] text-indigo-600 font-medium">点击图中的 💡 气泡节点，可实时进行数值调参</span>
        </div>
      </section>

      {/* Part 2: Interactive Target Tree (垂直卡片瀑布流) */}
      <section className="px-4 space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-indigo-500" />
            目标积分拆解树
          </h3>
        </div>

        {/* Start Waterfall Nodes */}
        <div className="relative pl-6 space-y-6 border-l-2 border-dashed border-indigo-200 ml-4">
          
          {/* Node 1: Target Point */}
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative"
          >
            {/* Marker Circle */}
            <span className="absolute -left-[31px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white shadow-sm z-10"></span>
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] bg-red-50 text-red-600 font-bold px-1.5 py-0.5 rounded">起点</span>
                <h4 className="text-sm font-bold text-gray-800 mt-1">新增考核积分目标</h4>
              </div>
              <div className="text-right">
                <span className="text-xl font-black text-rose-500">{pointTarget}</span>
                <span className="text-xs text-gray-400 ml-0.5">积分</span>
              </div>
            </div>

            {/* Floating bubble input indicator */}
            <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
              <span className="text-xs text-gray-400">对应考核分值</span>
              <motion.div 
                {...getBubbleProps(1)}
                className="flex items-center space-x-1.5 bg-yellow-50/60 border border-yellow-100 px-2.5 py-1 rounded-full text-xs"
              >
                <span className="text-[10px]">💡 目标:</span>
                <input 
                  type="number" 
                  value={pointTarget} 
                  onChange={(e) => setPointTarget(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-10 bg-transparent text-center font-bold text-rose-600 focus:outline-hidden"
                />
                <span className="text-gray-400 text-[10px]">分</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Connection Step: Clean Spacer */}
          <div className="h-0.5"></div>

          {(isConfirmed || currentStep >= 2) && (
            <>
              {/* Node 2: Device Count */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative"
              >
                <span className="absolute -left-[31px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-400 border-4 border-white shadow-xs z-10"></span>
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-1.5 py-0.5 rounded">设备销售</span>
                    <h4 className="text-sm font-bold text-gray-800 mt-1">需要完成扶小鹰总台数</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-indigo-600">{deviceTarget}</span>
                    <span className="text-xs text-gray-400 ml-0.5">台</span>
                  </div>
                </div>
                <p className="text-[11px] text-gray-400 mt-1">根据“1台扶小鹰 = 4个考察积分”自动转换计算</p>
              </motion.div>

              {/* Connection Step & Bubbles (Parallelized) */}
              <div className="relative my-2 py-1 pr-2 flex justify-end items-center gap-2">
                
                {/* Bubble 1: Device conversion rate */}
                <motion.div {...getBubbleProps(2)} className="relative z-20">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveBubble(activeBubble === 'deviceRate' ? null : 'deviceRate')}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md transition-all ${activeBubble === 'deviceRate' ? 'bg-indigo-600 text-white' : 'bg-yellow-50 text-yellow-800 border border-yellow-200'}`}
                  >
                    💭 从PLUS到扶小鹰转化率: <strong className="underline">{plusToDeviceRate}%</strong>
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeBubble === 'deviceRate' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute right-0 top-8 bg-white p-3.5 rounded-2xl shadow-xl border border-indigo-50 w-72 z-45 text-xs"
                      >
                        <p className="font-bold text-gray-700 mb-1.5">PLUS to 扶小鹰设备转化率</p>
                        <div className="flex items-center space-x-2">
                          <input 
                            type="range" 
                            min="10" 
                            max="100" 
                            step="5"
                            value={plusToDeviceRate}
                            onChange={(e) => setPlusToDeviceRate(parseInt(e.target.value))}
                            className="w-full accent-indigo-600"
                          />
                          <span className="font-bold text-indigo-600 w-10 text-right">{plusToDeviceRate}%</span>
                        </div>
                        <div className="text-[10px] text-gray-400 mt-1">1台设备等价于 4 考察积分</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Bubble 2: Partner split ratio */}
                <motion.div {...getBubbleProps(2)} className="relative z-20">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveBubble(activeBubble === 'partnerSplit' ? null : 'partnerSplit')}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md transition-all ${activeBubble === 'partnerSplit' ? 'bg-indigo-600 text-white' : 'bg-yellow-50 text-yellow-800 border border-yellow-200'}`}
                  >
                    💭 搭档分担数: <strong className="underline">{partnerPlusCount}人</strong>
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeBubble === 'partnerSplit' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute right-0 top-8 bg-white p-3.5 rounded-2xl shadow-xl border border-indigo-50 w-72 z-45 text-xs"
                      >
                        <p className="font-bold text-gray-700 mb-1.5">搭档PLUS分担额度调整</p>
                        <div className="flex items-center space-x-2">
                          <input 
                            type="range" 
                            min="0" 
                            max={totalPlus} 
                            step="1"
                            value={partnerPlusCount}
                            onChange={(e) => setPartnerPlusCount(parseInt(e.target.value) || 0)}
                            className="w-full accent-indigo-600"
                          />
                          <span className="font-bold text-indigo-600 w-10 text-right">{partnerPlusCount}人</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1">总推需要: {totalPlus} 个PLUS，配额调大则院长自推负荷变少</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

              </div>
            </>
          )}

          {(isConfirmed || currentStep >= 3) && (
            <>
              {/* Node 3: Total PLUS Needed */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 relative"
              >
                <span className="absolute -left-[31px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-pink-400 border-4 border-white shadow-xs z-10"></span>
                
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-[10px] bg-pink-50 text-pink-600 font-bold px-1.5 py-0.5 rounded">PLUS 总体规划</span>
                    <h4 className="text-sm font-bold text-gray-800 mt-1">需发展PLUS会员总数</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-pink-600">{totalPlus}</span>
                    <span className="text-xs text-gray-400 ml-0.5">人</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-gray-50 text-xs">
                  <div className="bg-gray-50/50 p-2 rounded-xl">
                    <span className="text-gray-400 block text-[10px]">院长搭档分担</span>
                    <span className="font-bold text-indigo-900">{partnerPlusCount}人</span>
                  </div>
                  <div className="bg-gradient-to-br from-pink-50/20 to-indigo-50/20 p-2 rounded-xl border border-pink-100/50">
                    <span className="text-[#a855f7] block text-[10px]">院长自推完成</span>
                    <span className="font-black text-pink-600">{selfPlusCount}人</span>
                  </div>
                </div>
              </motion.div>

              {/* Connection Step & Bubble: Sources Ratio */}
              <div className="relative my-2 py-1 pr-2">
                <motion.div {...getBubbleProps(3)} className="absolute right-2 -top-3 z-20">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveBubble(activeBubble === 'plusSourceRate' ? null : 'plusSourceRate')}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md transition-all ${activeBubble === 'plusSourceRate' ? 'bg-indigo-600 text-white' : 'bg-yellow-50 text-yellow-800 border border-yellow-200'}`}
                  >
                    💭 自推PLUS来源配比: <strong className="underline">{w199}% / {wPractice}% / {wIntent}% / {wStudy}%</strong>
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeBubble === 'plusSourceRate' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute right-0 top-8 bg-white p-3.5 rounded-2xl shadow-xl border border-indigo-50 w-72 z-40 text-xs space-y-3"
                      >
                        <p className="font-bold text-gray-700">自推PLUS的来源比例（应合计100%）</p>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>19.9 转化</span>
                            <span className="font-bold">{w199}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={w199} onChange={(e) => setW199(parseInt(e.target.value) || 0)} className="w-full accent-indigo-500" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>实践班 转化</span>
                            <span className="font-bold">{wPractice}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={wPractice} onChange={(e) => setWPractice(parseInt(e.target.value) || 0)} className="w-full accent-emerald-500" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>意向直接 转化</span>
                            <span className="font-bold">{wIntent}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={wIntent} onChange={(e) => setWIntent(parseInt(e.target.value) || 0)} className="w-full accent-blue-500" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>研修班 转化</span>
                            <span className="font-bold">{wStudy}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={wStudy} onChange={(e) => setWStudy(parseInt(e.target.value) || 0)} className="w-full accent-amber-500" />
                        </div>

                        <div className="text-[10px] text-zinc-400">目前和：{w199 + wPractice + wIntent + wStudy}%，系统将基于你设定的权重自动对 {selfPlusCount} 个PLUS指标做分流运算</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </>
          )}

          {(isConfirmed || currentStep >= 4) && (
            <>
              {/* Node 4: Main 4-Branch Breakdown Dashboard (自推细分拆解) */}
              <div className="text-xs font-bold text-gray-400 mt-4 mb-2 flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-indigo-400" />
                自推 {selfPlusCount} 个PLUS 的四大引流转化漏斗详情：
              </div>

              {/* Sub-Branch Accordion / Stack Cards */}
              <div className="space-y-4">
                
                {/* Branch 1: 19.9 Conversion Funnel */}
                <motion.div 
                  whileHover={{ scale: 1.005 }}
                  className="bg-white rounded-2xl p-4 border border-indigo-100/40 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
                    <span className="font-bold text-indigo-700 flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                      路径1：19.9学费转化：PLUS ({plusFrom199})人
                    </span>
                    <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 rounded-full font-bold">自推占比 {w199}%</span>
                  </div>

                  {/* Step: input bubble */}
                  <div className="flex flex-col gap-2.5 bg-slate-50/50 p-2.5 rounded-xl border border-gray-100 mb-3">
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 19.9 to PLUS 转化率:</span>
                      <input 
                        type="number" 
                        value={r199ToPlus} 
                        onChange={(e) => setR199ToPlus(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-indigo-650 text-indigo-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 新学员 to 19.9 转化率:</span>
                      <input 
                        type="number" 
                        value={rNewTo199} 
                        onChange={(e) => setRNewTo199(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-indigo-650 text-indigo-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                  </div>

                  {/* Conversion Output */}
                  <div className="flex items-center justify-between mt-3 text-xs bg-indigo-50/30 p-2 rounded-xl text-indigo-950">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span>共计需发展：</span>
                      <strong className="text-indigo-600 font-bold text-[13px]">{count199}</strong> 人 19.9
                      <ChevronRight className="w-3.5 h-3.5 text-indigo-300" />
                      <strong className="text-indigo-600 font-bold text-[13px]">{newFrom199}</strong> 名新学员
                    </div>
                  </div>
                </motion.div>

                {/* Branch 2: Practice Class Funnel */}
                <motion.div 
                  whileHover={{ scale: 1.005 }}
                  className="bg-white rounded-2xl p-4 border border-rose-100/40 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
                    <span className="font-bold text-emerald-700 flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      路径2：实践班转化 ( PLUS {plusFromPractice}人)
                    </span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 rounded-full font-bold">自推占比 {wPractice}%</span>
                  </div>

                  {/* Step: input bubble */}
                  <div className="flex flex-col gap-2.5 bg-slate-50/50 p-2.5 rounded-xl border border-gray-100 mb-3">
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 实践班 to PLUS 转化率:</span>
                      <input 
                        type="number" 
                        value={rPracticeToPlus} 
                        onChange={(e) => setRPracticeToPlus(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-emerald-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 新学员 to 实践班 转化率:</span>
                      <input 
                        type="number" 
                        value={rNewToPractice} 
                        onChange={(e) => setRNewToPractice(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-emerald-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                  </div>

                  {/* Conversion Output */}
                  <div className="flex items-center justify-between mt-3 text-xs bg-emerald-50/30 p-2 rounded-xl text-emerald-950">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span>共计需发展：</span>
                      <strong className="text-emerald-600 font-bold text-[13px]">{countPractice}</strong> 人 实践班
                      <ChevronRight className="w-3.5 h-3.5 text-emerald-300" />
                      <strong className="text-emerald-600 font-bold text-[13px]">{newFromPractice}</strong> 名新学员
                    </div>
                  </div>
                </motion.div>

                {/* Branch 3: Intent directly Direct Conversion */}
                <motion.div 
                  whileHover={{ scale: 1.005 }}
                  className="bg-white rounded-2xl p-4 border border-blue-100/40 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
                    <span className="font-bold text-blue-700 flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      路径3：意向学员直接转化 (PLUS {plusFromIntent}人)
                    </span>
                    <span className="text-[10px] bg-blue-50 text-blue-600 px-1.5 rounded-full font-bold">自推占比 {wIntent}%</span>
                  </div>

                  {/* Step: input bubble */}
                  <div className="flex flex-col gap-2.5 bg-slate-50/50 p-2.5 rounded-xl border border-gray-100 mb-3">
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 意向学员 to PLUS 转化率:</span>
                      <input 
                        type="number" 
                        value={rIntentToPlus} 
                        onChange={(e) => setRIntentToPlus(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-blue-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 新学员 to 意向 转化率:</span>
                      <input 
                        type="number" 
                        value={rNewToIntent} 
                        onChange={(e) => setRNewToIntent(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-blue-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                  </div>

                  {/* Conversion Output */}
                  <div className="flex items-center justify-between mt-3 text-xs bg-blue-50/30 p-2 rounded-xl text-blue-950">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span>共计需发展：</span>
                      <strong className="text-blue-600 font-bold text-[13px]">{countIntent}</strong> 名意向
                      <ChevronRight className="w-3.5 h-3.5 text-blue-300" />
                      <strong className="text-blue-600 font-bold text-[13px]">{newFromIntent}</strong> 名新学员
                    </div>
                  </div>
                </motion.div>

                {/* Branch 4: Study Class (研修班) Conversion Funnel */}
                <motion.div 
                  whileHover={{ scale: 1.005 }}
                  className="bg-white rounded-2xl p-4 border border-amber-100/40 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-2">
                    <span className="font-bold text-amber-700 flex items-center gap-1.5 text-xs">
                      <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      路径4：研修班转化 (PLUS {plusFromStudy}人)
                    </span>
                    <span className="text-[10px] bg-amber-50 text-amber-600 px-1.5 rounded-full font-bold">自推占比 {wStudy}%</span>
                  </div>

                  {/* Step: input bubble */}
                  <div className="flex flex-col gap-2.5 bg-slate-50/50 p-2.5 rounded-xl border border-gray-100 mb-3">
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 研修班 to PLUS 转化率:</span>
                      <input 
                        type="number" 
                        value={rStudyToPlus} 
                        onChange={(e) => setRStudyToPlus(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-amber-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                    <motion.div {...getBubbleProps(4)} className="inline-flex items-center space-x-1 bg-yellow-50 text-yellow-800 border border-yellow-200 px-3 py-1.5 rounded-full text-[11.5px] font-semibold shadow-xs hover:border-yellow-300 w-fit">
                      <span>💡 新学员 to 研修班 转化率 转化率:</span>
                      <input 
                        type="number" 
                        value={rNewToStudy} 
                        onChange={(e) => setRNewToStudy(Math.min(100, Math.max(1, parseInt(e.target.value) || 0)))}
                        className="w-10 bg-transparent text-center font-bold text-amber-600 border-b border-yellow-400 focus:outline-hidden"
                      />
                      <span>%</span>
                    </motion.div>
                  </div>

                  {/* Conversion Output */}
                  <div className="flex items-center justify-between mt-3 text-xs bg-amber-50/30 p-2 rounded-xl text-amber-505 bg-amber-50 rounded-xl">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span>共计需发展：</span>
                      <strong className="text-amber-600 font-bold text-[13px]">{countStudy}</strong> 人 研修班
                      <ChevronRight className="w-3.5 h-3.5 text-amber-300" />
                      <strong className="text-amber-600 font-bold text-[13px]">{newFromStudy}</strong> 名新学员
                    </div>
                  </div>
                </motion.div>

              </div>
            </>
          )}

          {(isConfirmed || currentStep >= 5) && (
            <>
              {/* Node 5: Total Aggregate New Students Required */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="bg-indigo-900 text-white rounded-2xl p-4.5 shadow-md relative"
              >
                <span className="absolute -left-[31px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-650 border-4 border-indigo-900 shadow-xs z-10"></span>
                
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-indigo-820 bg-indigo-800 text-indigo-400 font-bold px-2 py-0.5 rounded-full">阶段结论</span>
                    <h4 className="text-sm font-bold text-gray-100 mt-1.5">预计共需要发展新学员</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-indigo-300">{totalNewStudents}</span>
                    <span className="text-xs text-indigo-200 ml-0.5">人</span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-indigo-800 flex items-center justify-between text-xs text-indigo-205 text-indigo-200">
                  <span>考核周期内剩余：<strong className="text-white font-bold">{durationMonths}个月</strong></span>
                  <span className="bg-indigo-800 px-3 py-1 rounded-lg text-white font-black text-sm">
                    每月目标：{monthlyNewStudents} 人
                  </span>
                </div>
              </motion.div>

              {/* Connection Step & Bubble: Monthly action weight */}
              <div className="relative my-2 py-1 pr-2">
                <motion.div {...getBubbleProps(5)} className="absolute right-2 -top-3 z-10">
                  <motion.button 
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveBubble(activeBubble === 'newStudentSource' ? null : 'newStudentSource')}
                    className={`text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-md transition-all ${activeBubble === 'newStudentSource' ? 'bg-indigo-600 text-white' : 'bg-yellow-50 text-yellow-800 border border-yellow-200'}`}
                  >
                    💭 新学员月度来源配比: <strong className="underline">{wNewStudy}% / {wNewSalon}% / {wNewDaily}%</strong>
                  </motion.button>
                  
                  <AnimatePresence>
                    {activeBubble === 'newStudentSource' && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="absolute right-0 top-8 bg-white p-3.5 rounded-2xl shadow-xl border border-indigo-50 w-72 z-40 text-xs space-y-3"
                      >
                        <p className="font-bold text-gray-700">新学员引流渠道来源（月度合计100%）</p>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>研修班 来源占比</span>
                            <span className="font-bold">{wNewStudy}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={wNewStudy} onChange={(e) => setWNewStudy(parseInt(e.target.value) || 0)} className="w-full accent-indigo-600" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>沙龙 来源占比</span>
                            <span className="font-bold">{wNewSalon}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={wNewSalon} onChange={(e) => setWNewSalon(parseInt(e.target.value) || 0)} className="w-full accent-pink-600" />
                        </div>

                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span>日常拓展 占比</span>
                            <span className="font-bold">{wNewDaily}%</span>
                          </div>
                          <input type="range" min="0" max="100" value={wNewDaily} onChange={(e) => setWNewDaily(parseInt(e.target.value) || 0)} className="w-full accent-teal-600" />
                        </div>

                        <div className="text-[10px] text-zinc-400">目前和：{wNewStudy + wNewSalon + wNewDaily}%，系统将基于比例将月均 {monthlyNewStudents} 个新学员目标拆分到各执行渠道</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </>
          )}

          {(isConfirmed || currentStep >= 6) && (
            <>
              {/* Node 6: Action Execution Plan */}
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-2xl p-4.5 shadow-sm border border-indigo-50 relative"
              >
                <span className="absolute -left-[31px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-emerald-400 border-4 border-white shadow-xs z-10"></span>
                
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-50">
                  <h4 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
                    <Footprints className="w-4 h-4 text-emerald-500" />
                    月度运营场景动作细分
                  </h4>
                  <span className="text-[10.5px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                    月均目标：{monthlyNewStudents} 人
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Study action plan card */}
                  <div className="bg-indigo-50/20 p-3 rounded-xl border border-indigo-50/50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
                        研修班渠道
                      </span>
                      <span className="text-xs text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded-full">
                        目标：发展 {newMonthlyStudy} 人 / 月
                      </span>
                    </div>
                    {/* Bubble: planned count */}
                    <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                      <span>为完成此目标，本月打算筹备：</span>
                      <motion.div {...getBubbleProps(6)} className="flex items-center space-x-1.5 bg-yellow-50 border border-yellow-200 px-2 py-0.5 rounded-lg text-yellow-800">
                        <input 
                          type="number" 
                          value={studyClassCount} 
                          onChange={(e) => setStudyClassCount(Math.max(1, parseInt(e.target.value) || 0))}
                          className="w-6 bg-transparent text-center font-bold text-yellow-900 focus:outline-hidden"
                        />
                        <span>场研修班</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Salon action plan card */}
                  <div className="bg-pink-50/20 p-3 rounded-xl border border-pink-50/50">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-pink-500" />
                        线下沙龙渠道
                      </span>
                      <span className="text-xs text-pink-700 font-bold bg-pink-50 px-2 py-0.5 rounded-full">
                        目标：发展 {newMonthlySalon} 人 / 月
                      </span>
                    </div>
                    {/* Bubble: planned count */}
                    <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1">
                      <span>为完成此目标，本月打算筹备：</span>
                      <motion.div {...getBubbleProps(6)} className="flex items-center space-x-1.5 bg-yellow-50 border border-yellow-200 px-2 py-0.5 rounded-lg text-yellow-800">
                        <input 
                          type="number" 
                          value={salonClassCount} 
                          onChange={(e) => setSalonClassCount(Math.max(1, parseInt(e.target.value) || 0))}
                          className="w-6 bg-transparent text-center font-bold text-yellow-900 focus:outline-hidden"
                        />
                        <span>场沙龙</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Daily expansion target */}
                  <div className="bg-teal-50/20 p-3 rounded-xl border border-teal-50/50">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-teal-500" />
                        日常拓展渠道
                      </span>
                      <span className="text-xs text-teal-700 font-bold bg-teal-50 px-2 py-0.5 rounded-full">
                        目标：完成 {newMonthlyDaily} 人 / 月
                      </span>
                    </div>
                  </div>

                </div>
              </motion.div>
            </>
          )}

          {/* Button to continue dismantling */}
          {!isConfirmed && currentStep < 6 && (
            <div className="flex justify-start pl-1 pt-2 relative">
              <span className="absolute -left-[31px] top-12 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white shadow-xs z-10 animate-ping"></span>
              <span className="absolute -left-[31px] top-12 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white shadow-xs z-20"></span>
              <div className="pt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-xs font-bold flex items-center justify-center space-x-1 shadow-md cursor-pointer"
                >
                  <span>继续拆解（{currentStep}/6）</span>
                </motion.button>
              </div>
            </div>
          )}

        </div>

        {/* Start Conclusion Card Section (最终得出成果) */}
        {(isConfirmed || currentStep >= 6) && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-indigo-500 to-indigo-605 bg-indigo-600 rounded-3xl p-5 text-white shadow-xl shadow-indigo-200/50 relative overflow-hidden"
          >
            <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10">
              <Sparkles className="w-36 h-36" />
            </div>

            <div className="flex items-center space-x-2 mb-3">
              <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-200" />
              <h4 className="text-xs font-black tracking-wider uppercase text-indigo-200">
                AI综合结论
              </h4>
            </div>

            <p className="text-xs leading-relaxed text-indigo-50 font-normal pb-1">
              最终得出：本月共需发展 <strong className="text-yellow-300 font-extrabold text-[15px]">{monthlyNewStudents}</strong> 名新学员，其中依靠日常拓展完成 <strong className="text-white font-extrabold text-[13.5px]">{newMonthlyDaily}</strong> 人；通过召开 <strong className="text-yellow-300 font-extrabold text-[15px]">{studyClassCount}</strong> 场研修班完成新学员引流 <strong className="text-white font-extrabold text-[13.5px]">{newMonthlyStudy}</strong> 人；通过召开 <strong className="text-yellow-300 font-extrabold text-[15px]">{salonClassCount}</strong> 场沙龙引流完成 <strong className="text-white font-extrabold text-[13.5px]">{newMonthlySalon}</strong> 人。
            </p>

            <button
              onClick={handleAddToTodo}
              className="mt-4 w-full py-2.5 bg-yellow-400 hover:bg-yellow-300 text-indigo-950 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              <Check className="w-4 h-4 text-indigo-950 font-bold" />
              <span>确认并添加为本月待办</span>
            </button>
          </motion.div>
        )}

      </section>

      {/* Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900/90 text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-xl z-50 flex items-center space-x-2 border border-slate-700"
          >
            <span className="w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">✓</span>
            <span>已添加至首页待办</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to avoid scroll cutoff */}
      <div className="h-6"></div>
    </div>
  );
}
