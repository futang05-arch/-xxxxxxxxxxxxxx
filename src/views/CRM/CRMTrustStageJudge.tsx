import { 
  ChevronLeft, 
  Sparkles, 
  Target, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  UserCheck, 
  Plus,
  RefreshCw,
  Zap,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMTrustStageJudgeProps {
  customer: Customer;
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMTrustStageJudge({ customer, onBack, onNavigate }: CRMTrustStageJudgeProps) {
  const [isJudging, setIsJudging] = useState(false);
  const [result, setResult] = useState<any>(null);

  const trustStages = [
    '建档',
    '加微建联',
    '微信沟通',
    '初步信任',
    '公益课绑定'
  ];

  const handleJudge = () => {
    setIsJudging(true);
    setTimeout(() => {
      setResult({
        stageIndex: 3, // 0-indexed index for '初步信任'
        basis: '通过最近三次沟通，家长高频提到“邻居推荐”和“想要具体方法”，且主动拍照反馈了孩子的作业情况。这说明她已经放下了防御心，进入了寻找解决方案的阶段。',
        emotions: '焦虑感 80%，解决意愿 90%',
        salesAdvice: '目前最忌讳“直接报价”。家长现在需要的是确定性能否解决她孩子的问题，而不是课程本身。',
        nextStep: '邀约本周六的线下沙龙。侧重“同城家长交流”感，弱化课程推介，让其在真实场景中看到更多案例反馈，完成最后信任闭环。',
        scripts: [
          '“特别能理解您的这种焦虑，我也一直在想怎么能更精准地帮到您。”',
          '“正好这周六我们在市区有个面对面的小沙龙，几个三年级家长都会来，咱们当面聊聊可能更透彻？”'
        ]
      });
      setIsJudging(false);
    }, 1800);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">信任阶段诊断</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {/* 指引卡 */}
        <section className="bg-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-indigo-100 space-y-3 relative overflow-hidden">
           <ShieldCheck className="absolute right-[-10px] bottom-[-10px] w-24 h-24 opacity-10" />
           <p className="text-sm font-bold italic opacity-90">“信任是经营出来的，不是卖出来的。”</p>
           <p className="text-xs opacity-70 leading-relaxed">
             AI 将根据您录入的档案和沟通记录，判断当前最真实的关系阶段，为您提供精准的“破冰/推进”策略。
           </p>
        </section>

        {/* 客户卡片 */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex items-center space-x-4">
           <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
             {customer.name[0]}
           </div>
           <div>
              <p className="text-sm font-bold text-gray-900">{customer.name}</p>
              <p className="text-[10px] text-gray-400 font-medium">当前标记阶段：{trustStages[customer.trustStage !== undefined ? customer.trustStage : 1]}</p>
           </div>
        </div>

        <button 
          onClick={handleJudge}
          disabled={isJudging}
          className="w-full py-4 bg-indigo-600 disabled:bg-indigo-300 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all"
        >
          {isJudging ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          <span>{isJudging ? 'AI 正在深度思考...' : '开始 AI 阶段诊断'}</span>
        </button>

        <AnimatePresence>
          {result && (
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-6 pb-12"
            >
              {/* 信任阶梯 */}
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest text-center">当前信任阶梯</h3>
                  <div className="space-y-2">
                     {trustStages.map((stage, idx) => {
                       const isCurrent = idx === result.stageIndex;
                       const isPast = idx < result.stageIndex;
                       return (
                         <div key={idx} className="flex items-center space-x-3">
                            <div className={cn(
                              "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all",
                              isCurrent ? "bg-indigo-600 text-white scale-110 shadow-md" : 
                              isPast ? "bg-green-500 text-white" : "bg-gray-100 text-gray-300"
                            )}>
                              {isPast ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                            </div>
                            <p className={cn(
                              "text-xs font-bold transition-all",
                              isCurrent ? "text-indigo-600 scale-105" : 
                              isPast ? "text-gray-400" : "text-gray-300"
                            )}>{stage}</p>
                            {isCurrent && <Zap className="w-4 h-4 text-amber-500 ml-auto animate-pulse" />}
                         </div>
                       );
                     })}
                  </div>
              </section>

              {/* 核心判断 */}
              <div className="space-y-4">
                 <DiagnosticCard title="诊断依据" content={result.basis} color="indigo" icon={TrendingUp} />
                 <DiagnosticCard title="推荐策略" content={result.nextStep} color="green" icon={Target} bold />
                 <section className="bg-orange-50 rounded-3xl p-5 border border-orange-100 space-y-2">
                    <p className="text-[10px] font-bold text-orange-600 uppercase tracking-wider">避坑指南 (不建议做)</p>
                    <p className="text-xs text-orange-900 leading-relaxed font-medium">{result.salesAdvice}</p>
                 </section>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 <button 
                   onClick={() => onNavigate('crmAIFollowup', customer)}
                   className="py-4 bg-white border border-gray-100 text-indigo-600 rounded-2xl text-xs font-bold shadow-sm active:scale-95 transition-all"
                 >生成推进话术</button>
                 <button className="py-4 bg-indigo-600 text-white rounded-2xl text-xs font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all">
                    <span>确定切换阶段</span>
                    <ArrowRight className="w-4 h-4" />
                 </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DiagnosticCard({ title, content, color, icon: Icon, bold }: { title: string; content: string; color: string; icon: any; bold?: boolean }) {
  const styles = {
    indigo: "bg-indigo-50 border-indigo-100 text-indigo-900",
    green: "bg-green-50 border-green-100 text-green-900",
  };
  const titleStyles = {
    indigo: "text-indigo-400",
    green: "text-green-500",
  };

  return (
    <div className={cn("rounded-3xl p-5 border space-y-2", styles[color as keyof typeof styles])}>
       <div className="flex items-center space-x-2">
          <Icon className={cn("w-4 h-4", titleStyles[color as keyof typeof titleStyles])} />
          <p className={cn("text-[10px] font-bold uppercase tracking-wider", titleStyles[color as keyof typeof titleStyles])}>{title}</p>
       </div>
       <p className={cn("text-xs leading-relaxed", bold ? "font-bold" : "font-medium")}>{content}</p>
    </div>
  );
}
