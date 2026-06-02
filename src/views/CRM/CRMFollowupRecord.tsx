import { 
  ChevronLeft, 
  Save, 
  Camera, 
  Mic, 
  Hash, 
  MessageSquare, 
  Calendar, 
  Star, 
  TrendingUp, 
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CRMFollowupRecordProps {
  customer: Customer;
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMFollowupRecord({ customer, onBack, onNavigate }: CRMFollowupRecordProps) {
  const [content, setContent] = useState('');
  const [stage, setStage] = useState(customer.trustStage);
  const [isImportant, setIsImportant] = useState(false);
  const [nextAction, setNextAction] = useState('');

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">记录跟进内容</h1>
        <button className="text-indigo-600 font-bold text-sm px-2">存草稿</button>
      </header>

      <div className="p-4 space-y-6">
        {/* 客户快照 */}
        <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex items-center space-x-3">
           <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">
             {customer.name[0]}
           </div>
           <div className="flex-1">
              <h3 className="text-sm font-bold text-gray-900">{customer.name}</h3>
              <p className="text-[10px] text-gray-400 font-medium">{customer.familiarity} · 关注{customer.childProblem.join(',')}</p>
           </div>
           <div className={cn(
             "px-3 py-1 rounded-full text-[10px] font-bold",
             customer.trustStage >= 3 ? "bg-green-50 text-green-600" : "bg-orange-50 text-orange-600"
           )}>
             阶段 {customer.trustStage}/5
           </div>
        </section>

        {/* 输入区 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
           <div className="space-y-3">
              <div className="flex justify-between items-center px-1">
                 <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">跟进正文</label>
                 <button className="flex items-center space-x-1 text-indigo-600">
                    <Mic className="w-4 h-4" />
                    <span className="text-[10px] font-bold">语音转文字</span>
                 </button>
              </div>
              <textarea 
                placeholder="记录聊天重点、家长反馈、以及你观察到的情绪变化..."
                value={content}
                onChange={e => setContent(e.target.value)}
                className="w-full bg-gray-50 border-0 rounded-2xl px-5 py-5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium min-h-[160px] resize-none"
              />
              <div className="flex space-x-3">
                 <button className="p-3 bg-gray-50 text-gray-400 rounded-xl border border-gray-100"><Camera className="w-5 h-5" /></button>
                 <button className="flex-1 px-4 py-3 bg-gray-50 text-gray-400 rounded-xl border border-gray-100 flex items-center space-x-2">
                    <Hash className="w-4 h-4" />
                    <span className="text-xs font-bold">添加标签 (如: 刚需、拒绝)</span>
                 </button>
              </div>
           </div>

           <div className="h-px bg-gray-50" />

           {/* 阶段变更 */}
           <div className="space-y-4">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest px-1">判断当前关系阶段</label>
              <div className="flex justify-between px-2">
                 {[1, 2, 3, 4, 5].map(v => (
                   <button 
                     key={v}
                     onClick={() => setStage(v)}
                     className={cn(
                       "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                       stage === v ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-110" : "bg-gray-100 text-gray-400"
                     )}
                   >{v}</button>
                 ))}
              </div>
              <p className="text-[10px] text-gray-400 text-center font-medium">
                {stage === 1 && "刚认识，还没深入交流过"}
                {stage === 2 && "对我有印象，偶尔互动"}
                {stage === 3 && "愿意聊孩子问题，有初步信任"}
                {stage === 4 && "认可扶鹰，甚至考虑购买"}
                {stage === 5 && "忠实粉丝或已成交"}
              </p>
           </div>

           <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center space-x-2">
                 <Star className={cn("w-5 h-5", isImportant ? "text-amber-500 fill-amber-500" : "text-gray-300")} />
                 <span className="text-xs font-bold text-gray-600">标记为重点关注</span>
              </div>
              <button 
                onClick={() => setIsImportant(!isImportant)}
                className={cn(
                  "w-12 h-6 rounded-full transition-colors relative",
                  isImportant ? "bg-indigo-600" : "bg-gray-200"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                  isImportant ? "left-7" : "left-1"
                )} />
              </button>
           </div>
        </section>

        {/* 设定下次行动 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-4">
           <div className="flex items-center space-x-2 text-gray-900 font-bold text-sm">
              <Clock className="w-5 h-5 text-indigo-600" />
              <span>下次行动计划</span>
           </div>
           <input 
             placeholder="下次打算聊什么/送什么资料？"
             value={nextAction}
             onChange={e => setNextAction(e.target.value)}
             className="w-full bg-gray-50 border-0 rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-indigo-500 font-medium"
           />
           <button className="flex items-center space-x-2 text-indigo-600 text-xs font-bold ml-1">
              <Calendar className="w-4 h-4" />
              <span>设定提醒日期: 3天后</span>
           </button>
        </section>

        <div className="pt-4">
           <button 
             onClick={onBack}
             className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm"
           >
              <span>完成本次记录</span>
              <Save className="w-4 h-4" />
           </button>
        </div>
      </div>
    </div>
  );
}
