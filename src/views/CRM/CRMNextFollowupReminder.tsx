import { 
  ChevronLeft, 
  Bell, 
  MessageSquare, 
  Clock, 
  ChevronRight, 
  Plus, 
  AlertCircle,
  Calendar,
  Sparkles,
  CheckCircle2,
  X
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CRMRemindersProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMReminders({ onBack, onNavigate }: CRMRemindersProps) {
  const [activeTab, setActiveTab] = useState<'today' | 'overdue' | 'future'>('today');

  const todayReminders = [
    { id: '1', name: '王女士', goal: '深挖孩子拖拉动机', stage: '开始聊问题', lastTime: '2天前' },
    { id: '2', name: '李大海', goal: '问候并介绍身份', stage: '刚认识', lastTime: '5天前' },
  ];

  const overdueReminders = [
    { id: '3', name: '张兴平', goal: '确认沙龙参加意愿', stage: '可转化', overdue: '3天' },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">跟进提醒</h1>
        <div className="w-8" />
      </header>

      <div className="bg-white px-4 py-3 sticky top-[60px] z-10 shadow-sm">
         <div className="flex p-1 bg-gray-50 rounded-2xl border border-gray-100">
           <TabButton active={activeTab === 'today'} onClick={() => setActiveTab('today')} label="今日待办" count={todayReminders.length} />
           <TabButton active={activeTab === 'overdue'} onClick={() => setActiveTab('overdue')} label="超期提醒" count={overdueReminders.length} variant="danger" />
           <TabButton active={activeTab === 'future'} onClick={() => setActiveTab('future')} label="未来计划" />
         </div>
      </div>

      <div className="p-4 space-y-6">
        {activeTab === 'today' && (
          <div className="space-y-4">
            {todayReminders.map(rem => (
              <ReminderCard key={rem.id} {...rem} onAction={() => onNavigate('crmAIFollowup', rem)} onDetail={() => onNavigate('crmDetail', rem)} />
            ))}
          </div>
        )}

        {activeTab === 'overdue' && (
          <div className="space-y-4">
             <div className="bg-orange-50 rounded-3xl p-4 border border-orange-100 flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <p className="text-xs text-orange-900 leading-relaxed font-medium">这些客户已超过约定时间，建议进行“轻触达”动作，保持存在感。</p>
             </div>
             {overdueReminders.map(rem => (
                <ReminderCard key={rem.id} {...rem} overdue={rem.overdue} onAction={() => onNavigate('crmAIFollowup', rem)} onDetail={() => onNavigate('crmDetail', rem)} />
             ))}
          </div>
        )}

        {activeTab === 'future' && (
          <div className="space-y-6 py-10 flex flex-col items-center justify-center text-gray-400">
             <Calendar className="w-16 h-16 opacity-30 mb-4" />
             <p className="text-sm font-bold">暂无未来记录，去定个位吧</p>
             <button onClick={() => onNavigate('crmList')} className="mt-4 text-xs text-indigo-600 font-bold bg-indigo-50 px-6 py-3 rounded-2xl border border-indigo-100 active:scale-95 transition-all">
                前往客户列表设置提醒
             </button>
          </div>
        )}
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[460px] px-6">
         <div className="grid grid-cols-2 gap-4">
            <button className="py-4 bg-white border border-gray-100 text-gray-600 rounded-2xl font-bold shadow-sm active:scale-95 transition-all flex items-center justify-center space-x-2 text-xs">
               <CheckCircle2 className="w-4 h-4" />
               <span>批量标记完成</span>
            </button>
            <button 
              onClick={() => onNavigate('crmAIHelper')}
              className="py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs"
            >
               <Sparkles className="w-4 h-4" />
               <span>批量生成触达话术</span>
            </button>
         </div>
      </div>
    </div>
  );
}

function TabButton({ active, label, onClick, count, variant }: { active: boolean; label: string; onClick: () => void; count?: number; variant?: 'danger' }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex-1 py-3 text-[11px] font-bold rounded-xl transition-all relative flex items-center justify-center space-x-1.5",
        active ? "bg-white text-indigo-600 shadow-sm" : "text-gray-400"
      )}
    >
      <span>{label}</span>
      {count !== undefined && count > 0 && (
        <span className={cn(
          "w-4 h-4 rounded-full flex items-center justify-center text-[7px] text-white",
          variant === 'danger' ? "bg-rose-500" : "bg-indigo-600"
        )}>{count}</span>
      )}
    </button>
  );
}

function ReminderCard({ name, goal, stage, lastTime, overdue, onAction, onDetail }: any) {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-4">
       <div className="flex justify-between items-start">
          <div className="flex items-center space-x-3">
             <div className="w-10 h-10 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-100">{name[0]}</div>
             <div>
                <h4 className="text-sm font-bold text-gray-900">{name}</h4>
                <p className="text-[10px] text-gray-400 font-medium">阶段：{stage}</p>
             </div>
          </div>
          {overdue && (
             <span className="text-[10px] bg-rose-50 text-rose-500 px-2 py-1 rounded-full font-bold border border-rose-100">超期 {overdue}</span>
          )}
       </div>
       <div className="p-3 bg-indigo-50/50 rounded-2xl border border-indigo-100">
          <div className="flex items-center space-x-1.5 text-indigo-600 font-bold text-[10px] uppercase tracking-wider mb-1">
             <Target className="w-3.5 h-3.5" />
             <span>跟进目标</span>
          </div>
          <p className="text-xs text-indigo-900 font-bold">{goal}</p>
       </div>
       <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={onAction}
            className="py-3 bg-indigo-600 text-white rounded-xl text-[11px] font-bold shadow-md shadow-indigo-100 flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
          >
             <Sparkles className="w-4 h-4" />
             <span>生成话术</span>
          </button>
          <button 
            onClick={onDetail}
            className="py-3 bg-white border border-gray-100 text-gray-600 rounded-xl text-[11px] font-bold flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
          >
             <ChevronRight className="w-4 h-4" />
             <span>查看档案</span>
          </button>
       </div>
    </div>
  );
}

function Target({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
  );
}
