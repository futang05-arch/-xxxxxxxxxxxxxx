import { 
  ChevronLeft, 
  Sparkles, 
  Plus, 
  MessageSquare, 
  Clock, 
  MoreVertical,
  CheckCircle2,
  Calendar,
  AlertCircle,
  Copy,
  ChevronRight,
  ShieldCheck,
  UserCheck,
  Heart,
  Fingerprint,
  Zap,
  Target
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CustomerDetailProps {
  customer: Customer;
  onBack: () => void;
}

export default function CustomerDetail({ customer, onBack }: CustomerDetailProps) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'ai'>('ai');

  const trustStages = [
    '建档',
    '加微建联',
    '微信沟通',
    '初步信任',
    '公益课绑定'
  ];

  const aiAdvice = {
    currentStage: trustStages[customer.trustStage],
    basis: '家长已经主动描述孩子写作业拖拉，且在对话中表现出明显的焦虑情绪，但对“付费产品”还存在犹豫，处于典型的“问题深挖”阶段。',
    recommendation: '先共情 + 深挖问题。不要直接推课。建议通过分享一个同年龄段孩子的“拖拉转正”案例，引导家长产生对比，建立更深层的专业信任。',
    questions: [
      '“孩子除了拖拉，平时对自己感兴趣的事情态度怎么样？”',
      '“您觉得孩子拖拉，是因为不会做，还是单纯不想做？”',
      '“在您催促他的时候，他的情绪反应一般是怎样的？”'
    ],
    scripts: [
      { type: '开口/共情', content: '“特别能理解您的这种焦虑，其实三年级确实是一个分水岭，很多家长都会遇到类似的情况。孩子现在的拖拉，其实背后可能是在试探边界，也可能是缺乏某种动力。”' },
      { type: '轻触达', content: '“正好我今天看到一个三年级男孩子的案例，情况跟您家特别像，通过咱们的小技巧，一周时间就有明显改观，我发给您参考下。”' },
      { type: '产品转化', content: '“其实您可以先让孩子体验一下咱们的扶小鹰，它不是这种枯燥的补课，而是从习惯层面给孩子一个‘正向推手’。”' }
    ]
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">客户详情</h1>
        <button className="p-1 -mr-1 text-gray-400">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      {/* 顶部简报卡 */}
      <section className="bg-white p-6 pb-0 shadow-sm border-b border-gray-50">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 text-2xl font-bold">
              {customer.name[0]}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{customer.name}</h2>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs bg-gray-50 text-gray-400 px-2 py-0.5 rounded-full font-medium">{customer.source}</span>
                <span className="text-xs bg-indigo-50 text-indigo-500 px-2 py-0.5 rounded-full font-bold">{customer.childGrade}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] font-bold text-pink-600 bg-pink-50 px-3 py-1.5 rounded-2xl inline-block shadow-sm">
              {aiAdvice.currentStage}
            </div>
          </div>
        </div>

        {/* 标签区 */}
        <div className="flex flex-wrap gap-2 mb-6">
           {customer.childProblem.map(p => (
             <span key={p} className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100 flex items-center">
               <AlertCircle className="w-3 h-3 mr-1" />
               {p}
             </span>
           ))}
           <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 flex items-center">
             <Heart className="w-3 h-3 mr-1" />
             {customer.parentStatus}
           </span>
        </div>

        {/* Tab Switch */}
        <div className="flex border-b border-gray-100">
           <button 
             onClick={() => setActiveTab('ai')}
             className={cn(
               "flex-1 py-3 text-sm font-bold transition-all relative",
               activeTab === 'ai' ? "text-indigo-600" : "text-gray-400"
             )}
           >
             AI智能建议
             {activeTab === 'ai' && <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
           </button>
           <button 
             onClick={() => setActiveTab('timeline')}
             className={cn(
               "flex-1 py-3 text-sm font-bold transition-all relative",
               activeTab === 'timeline' ? "text-indigo-600" : "text-gray-400"
             )}
           >
             跟进记录
             {activeTab === 'timeline' && <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
           </button>
        </div>
      </section>

      <div className="p-4 bg-[#F8F9FA]">
        {activeTab === 'ai' ? (
          <div className="space-y-6">
            {/* 阶段判断 */}
            <section className="bg-white rounded-3xl p-5 shadow-sm border border-indigo-50 space-y-4">
               <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                 <ShieldCheck className="w-5 h-5" />
                 <span>信任阶段诊断</span>
               </div>
               <div className="space-y-4">
                  <div className="p-4 bg-indigo-50 rounded-2xl space-y-2 border border-indigo-100">
                    <p className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">判断依据</p>
                    <p className="text-xs text-indigo-900 leading-relaxed font-medium">{aiAdvice.basis}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-2xl space-y-2 border border-green-100">
                    <p className="text-[11px] font-bold text-green-400 uppercase tracking-wider">推荐动作</p>
                    <p className="text-xs text-green-900 leading-relaxed font-medium font-bold">{aiAdvice.recommendation}</p>
                  </div>
               </div>
            </section>

            {/* 推荐话术生成 */}
            <section className="space-y-4">
               <div className="flex items-center space-x-2 text-gray-800 font-bold text-sm ml-1">
                 <Zap className="w-5 h-5 text-pink-500" />
                 <span>推荐跟进话术</span>
               </div>
               <div className="space-y-3">
                  {aiAdvice.scripts.map((script, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex flex-col space-y-3 group">
                       <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded">{script.type}</span>
                         <button className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                           <Copy className="w-4 h-4" />
                         </button>
                       </div>
                       <p className="text-xs text-gray-700 leading-relaxed font-medium">{script.content}</p>
                    </div>
                  ))}
               </div>
            </section>

            {/* 追问策略 */}
            <section className="bg-white rounded-3xl p-5 shadow-sm border border-orange-50 space-y-4">
               <div className="flex items-center space-x-2 text-orange-600 font-bold text-sm">
                 <Target className="w-5 h-5" />
                 <span>关键追问点库</span>
               </div>
               <div className="space-y-3">
                  {aiAdvice.questions.map((q, idx) => (
                    <div key={idx} className="flex items-start space-x-3 p-3 bg-orange-50/50 rounded-2xl border border-orange-100">
                       <span className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-[10px] font-bold text-orange-600 shrink-0">{idx + 1}</span>
                       <p className="text-xs text-gray-700 font-medium">{q}</p>
                    </div>
                  ))}
               </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center px-2">
              <h3 className="text-sm font-bold text-gray-800">跟进时间线</h3>
              <button className="flex items-center text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full">
                <Plus className="w-4 h-4 mr-1" />
                新增记录
              </button>
            </div>
            
            <div className="space-y-6 relative ml-3">
               <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-gray-100" />
               
               <div className="relative pl-6">
                 <div className="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-indigo-500 border-2 border-white shadow-sm" />
                 <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 space-y-2">
                   <div className="flex justify-between items-center text-[11px]">
                     <span className="font-bold text-gray-900">沟通破冰记录</span>
                     <span className="text-gray-400">2026-05-12 14:00</span>
                   </div>
                   <p className="text-xs text-gray-600 leading-relaxed">
                     初步了解孩子三年级拖拉问题，家长表现出明显的对比心理，提到同事家孩子用了扶小鹰。
                   </p>
                 </div>
               </div>

               <div className="relative pl-6">
                 <div className="absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-300 border-2 border-white" />
                 <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 space-y-2">
                   <div className="flex justify-between items-center text-[11px]">
                     <span className="font-bold text-gray-900">建联完成</span>
                     <span className="text-gray-400">2026-05-10 10:00</span>
                   </div>
                   <p className="text-xs text-gray-600 leading-relaxed">
                     通过老客户张姐介绍加了微信，打招呼已通过，发送了院长名片。
                   </p>
                 </div>
               </div>
            </div>
          </div>
        )}
      </div>

      {/* 快捷操作条 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 flex items-center justify-between z-30 max-w-[460px] mx-auto">
        <button className="flex flex-col items-center space-y-1 text-gray-500 active:scale-95 transition-all">
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] font-bold">改约下次</span>
        </button>
        <button className="flex flex-col items-center space-y-1 text-gray-500 active:scale-95 transition-all">
          <Clock className="w-5 h-5" />
          <span className="text-[10px] font-bold">定时触达</span>
        </button>
        <button className="flex-1 max-w-[180px] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all ml-4">
          <MessageSquare className="w-5 h-5" />
          <span>立即生成话术</span>
        </button>
      </div>
    </div>
  );
}
