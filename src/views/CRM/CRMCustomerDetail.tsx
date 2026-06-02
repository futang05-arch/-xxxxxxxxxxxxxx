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
  Zap,
  Target,
  Search
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CustomerDetailProps {
  customer: Customer & { nickname?: string };
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMCustomerDetail({ customer, onBack, onNavigate }: CustomerDetailProps) {
  const [activeTab, setActiveTab] = useState<'timeline' | 'ai'>('ai');

  const trustStages = [
    '建档',
    '加微建联',
    '微信沟通',
    '初步信任',
    '公益课绑定'
  ];

  const aiAdvice = {
    currentStage: trustStages[customer.trustStage] || '分析中',
    basis: '目前状态：家长已经主动描述孩子写作业拖拉，且在对话中表现出明显的焦虑情绪，但对“付费产品”还存在犹豫，处于典型的“问题深挖”阶段。',
    recommendation: '深挖细嚼：先共情 + 深挖问题。不要直接推课。建议通过分享一个同年龄段孩子的“拖拉转正”案例，引导家长产生对比，建立更深层的专业信任。',
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24 text-left">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">学员档案</h1>
        <button className="p-1 -mr-1 text-gray-400">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      {/* 顶部简报卡 */}
      <section className="bg-white p-6 pb-0 shadow-sm border-b border-gray-50">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-600 text-2xl font-bold border border-indigo-100 shadow-sm italic font-sans">
              {(customer.name || customer.nickname || '学员')[0]}
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{customer.name || customer.nickname || '普通学员'}</h2>
              <div className="flex items-center space-x-2 mt-1 text-left">
                <span className="text-xs bg-gray-50 text-gray-400 px-2 py-0.5 rounded-full font-medium">{customer.source || '暂未记录'}</span>
                <span className="text-xs bg-indigo-50 text-indigo-500 px-2 py-0.5 rounded-full font-bold">{customer.childGrade || '暂无年级'}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
             <button 
               onClick={() => onNavigate('crmTrustJudge', customer)}
               className="text-[10px] font-bold text-pink-600 bg-pink-50 px-3 py-1.5 rounded-2xl inline-block shadow-sm border border-pink-100 active:scale-95 transition-all"
             >
              {aiAdvice.currentStage}
            </button>
            <p className="text-[9px] text-gray-400 mt-1 font-bold">点击AI诊断阶段</p>
          </div>
        </div>

        {/* 标签区 */}
        <div className="flex flex-wrap gap-2 mb-6">
           {(customer.childProblem || []).map(p => (
             <span key={p} className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-100 flex items-center">
               <AlertCircle className="w-3 h-3 mr-1" />
               {p}
             </span>
           ))}
           {customer.parentStatus && (
             <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100 flex items-center">
               <Heart className="w-3 h-3 mr-1" />
               {Array.isArray(customer.parentStatus) ? customer.parentStatus.join('、') : customer.parentStatus}
             </span>
           )}
        </div>

        {/* Tab Switch */}
        <div className="flex border-b border-gray-100">
           <TabButton active={activeTab === 'ai'} onClick={() => setActiveTab('ai')} label="AI 经营建议" />
           <TabButton active={activeTab === 'timeline'} onClick={() => setActiveTab('timeline')} label="跟进时间线" />
        </div>
      </section>

      <div className="p-4 space-y-6">
        {activeTab === 'ai' ? (
          <div className="space-y-6">
            <section className="bg-white rounded-3xl p-5 shadow-sm border border-indigo-50 space-y-4">
               <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                    <ShieldCheck className="w-5 h-5" />
                    <span>AI 深度状态诊断</span>
                  </div>
                  <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
               </div>
               <div className="space-y-4">
                  <div className="p-4 bg-indigo-50 rounded-2xl space-y-2 border border-indigo-100">
                    <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider">经营依据</p>
                    <p className="text-xs text-indigo-900 leading-relaxed font-medium">{aiAdvice.basis}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-2xl space-y-2 border border-green-100">
                    <p className="text-[10px] font-bold text-green-400 uppercase tracking-wider text-left">下一步动作</p>
                    <p className="text-xs text-green-900 leading-relaxed font-bold">{aiAdvice.recommendation}</p>
                  </div>
               </div>
            </section>

            <section className="space-y-4">
               <div className="flex items-center justify-between px-1">
                  <div className="flex items-center space-x-2 text-gray-800 font-bold text-sm">
                    <Zap className="w-5 h-5 text-pink-500" />
                    <span>推荐跟进话术</span>
                  </div>
                  <button 
                    onClick={() => onNavigate('crmFollowupAdvice', customer)}
                    className="text-[10px] text-indigo-600 font-bold underline"
                  >换一组建议</button>
               </div>
               <div className="space-y-3">
                  <ScriptCard type="共情破冰" content="“特别能理解您的这种焦虑，其实三年级确实是一个分水岭，很多家长都会遇到类似的情况。咱们得先帮孩子找到动力源。”" />
                  <ScriptCard type="案例侧击" content="“正好我今天看到一个同龄孩子的案例，情况跟您家特别像，通过咱们的小技巧，一周就有改观，我发给您研究下？”" />
               </div>
            </section>

            <button 
              onClick={() => onNavigate('crmReminders', customer)}
              className="w-full py-4 bg-white border border-dashed border-indigo-300 rounded-3xl text-indigo-600 text-xs font-bold flex items-center justify-center space-x-2 active:bg-indigo-50 transition-all shadow-sm"
            >
              <Clock className="w-5 h-5" />
              <span>设置下次跟进提醒</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center px-1">
              <h3 className="text-sm font-bold text-gray-800">全流程经营记录</h3>
              <button 
                onClick={() => onNavigate('crmRecord', customer)}
                className="flex items-center text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full border border-indigo-100 shadow-sm active:scale-95 transition-all"
              >
                <Plus className="w-4 h-4 mr-1" />
                新增记录
              </button>
            </div>
            
            <div className="space-y-6 relative ml-3">
               <div className="absolute left-0 top-2 bottom-0 w-0.5 bg-gray-100" />
               <TimelineItem date="2026-05-12" title="沟通破冰" content="初步了解孩子三年级拖拉问题，家长表现出明显的对比心理，提到同事家孩子用了扶小鹰。" status="active" />
               <TimelineItem date="2026-05-10" title="建联完成" content="通过老客户张姐介绍加了微信，打招呼已通过，发送了院长名片。" />
            </div>
          </div>
        )}
      </div>

      {/* 底部固定操作 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-sm border-t border-gray-100 flex items-center space-x-3 z-30 max-w-[460px] mx-auto">
        <button 
          onClick={() => onNavigate('crmReminders', customer)}
          className="flex flex-col items-center space-y-1 text-gray-500 active:scale-95 transition-all text-left"
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[9px] font-bold">下次提醒</span>
        </button>
        <button 
          onClick={() => onNavigate('crmReferral', customer)}
          className="flex flex-col items-center space-y-1 text-gray-500 active:scale-95 transition-all"
        >
          <UserCheck className="w-5 h-5" />
          <span className="text-[9px] font-bold">转介绍</span>
        </button>
        <button 
          onClick={() => onNavigate('crmFollowupAdvice', customer)}
          className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all ml-2 text-sm"
        >
          <MessageSquare className="w-5 h-5" />
          <span>立即生成话术</span>
        </button>
      </div>
    </div>
  );
}

function TabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 py-3 text-sm font-bold transition-all relative",
        active ? "text-indigo-600" : "text-gray-400"
      )}
    >
      {label}
      {active && <motion.div layoutId="tabUnderlineDetail" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
    </button>
  );
}

function ScriptCard({ type, content }: { type: string; content: string }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 space-y-2 group text-left">
      <div className="flex justify-between items-center">
        <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-2 py-0.5 rounded uppercase tracking-wider">{type}</span>
        <button className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="w-4 h-4" /></button>
      </div>
      <p className="text-xs text-gray-700 leading-relaxed font-medium">{content}</p>
    </div>
  );
}

function TimelineItem({ date, title, content, status }: { date: string; title: string; content: string; status?: string }) {
  return (
    <div className="relative pl-6 text-left">
      <div className={cn(
        "absolute left-[-4px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-white shadow-sm transition-colors",
        status === 'active' ? "bg-indigo-500 scale-125" : "bg-gray-300"
      )} />
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 space-y-1">
        <div className="flex justify-between items-center">
          <span className="text-[11px] font-bold text-gray-900">{title}</span>
          <span className="text-[10px] text-gray-400">{date}</span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}
