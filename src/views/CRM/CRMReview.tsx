import { 
  ChevronLeft, 
  Target, 
  TrendingUp, 
  TrendingDown, 
  MessageSquare, 
  Sparkles, 
  Smile, 
  ArrowRight, 
  CheckCircle, 
  Lightbulb,
  Zap,
  Calendar,
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMReviewProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMReview({ onBack, onNavigate }: CRMReviewProps) {
  const [period, setPeriod] = useState('本周');

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">拓客工作复盘</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {/* 时间筛选 */}
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-50">
           {['昨日', '本周', '本月'].map(p => (
             <button 
               key={p}
               onClick={() => setPeriod(p)}
               className={cn(
                 "flex-1 py-2 text-xs font-bold rounded-xl transition-all",
                 period === p ? "bg-indigo-600 text-white" : "text-gray-400"
               )}
             >{p}</button>
           ))}
        </div>

        {/* 数据复盘快照 */}
        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 space-y-6">
           <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900">本周经营成果</h3>
              <Calendar className="w-5 h-5 text-gray-300" />
           </div>
           
           <div className="grid grid-cols-2 gap-4">
              <ReviewStat label="新开档案" value="12" sub="完成率 80%" up={true} />
              <ReviewStat label="深度交流" value="5" sub="转化率 24%" up={true} color="pink" />
           </div>
           
           <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
              <p className="text-[11px] text-gray-400 font-bold uppercase">最近一个关键动作</p>
              <div className="flex items-center space-x-3">
                 <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                 </div>
                 <p className="text-xs text-gray-800 font-medium">成功与“马园长”建立了初步信任</p>
              </div>
           </div>
        </section>

        {/* AI 复盘建议 */}
        <section className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-[32px] p-6 text-white shadow-xl shadow-indigo-100 space-y-6">
           <div className="flex items-center space-x-2">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
                 <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold">AI 智能复盘报告</h3>
           </div>

           <div className="space-y-4">
              <div className="space-y-2">
                 <p className="text-[10px] text-white/60 font-black uppercase tracking-widest">亮点发现</p>
                 <p className="text-xs font-medium leading-relaxed">
                   你在处理“拒绝”时的共情力度比上周提升了40%，客户留存时间显著增加。
                 </p>
              </div>
              <div className="space-y-2">
                 <p className="text-[10px] text-white/60 font-black uppercase tracking-widest">待改进点</p>
                 <p className="text-xs font-medium leading-relaxed">
                   周末的回复响应稍慢，平均 4 小时，建议开启“工作日外自动回复”或预留周末15分钟集中处理。
                 </p>
              </div>
           </div>

           <button className="w-full py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-xs font-bold transition-all flex items-center justify-center space-x-2">
              <span>查看完整深度分析报告</span>
              <ArrowUpRight className="w-4 h-4" />
           </button>
        </section>

        {/* 下一阶段计划 */}
        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 space-y-4">
           <div className="flex items-center space-x-2 text-gray-900 font-bold text-sm">
              <Layers className="w-5 h-5 text-indigo-600" />
              <span>下周拓客方向建议</span>
           </div>
           
           <div className="space-y-3">
              <PlanItem icon={Lightbulb} text="主攻：三年级家长群体（本周咨询热度最高）" />
              <PlanItem icon={Target} text="目标：提升 3 位 3 阶段客户到 4 阶段" />
              <PlanItem icon={MessageSquare} text="策略：多分享关于‘情绪控制’的干货笔记" />
           </div>
        </section>

        <button className="w-full py-5 bg-white border border-gray-100 text-gray-400 rounded-3xl text-sm font-bold active:scale-95 transition-all">
           生成复盘图表并导出
        </button>
      </div>
    </div>
  );
}

function ReviewStat({ label, value, sub, up, color = 'indigo' }: { label: string; value: string; sub: string; up: boolean; color?: string }) {
  return (
    <div className="space-y-1">
       <p className="text-[11px] text-gray-400 font-bold uppercase">{label}</p>
       <div className="flex items-baseline space-x-1.5">
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          <div className={cn("flex items-center text-[10px] font-bold", up ? "text-green-500" : "text-rose-500")}>
             {up ? <TrendingUp className="w-3 h-3 mr-0.5" /> : <TrendingDown className="w-3 h-3 mr-0.5" />}
             {sub}
          </div>
       </div>
    </div>
  );
}

function PlanItem({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-2xl border border-dotted border-gray-200">
       <Icon className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
       <p className="text-[11px] text-gray-700 font-medium leading-relaxed">{text}</p>
    </div>
  );
}
