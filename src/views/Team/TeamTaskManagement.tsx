import { 
  ChevronLeft, 
  Plus, 
  Target, 
  Users, 
  CheckCircle2, 
  Clock, 
  ChevronRight, 
  Calendar, 
  LayoutGrid,
  Sparkles,
  PieChart,
  MessageSquare
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';

interface TeamTaskManagementProps {
  onBack: () => void;
  onNavigate: (view: View) => void;
}

export default function TeamTaskManagement({ onBack, onNavigate }: TeamTaskManagementProps) {
  const [activeTab, setActiveTab] = useState<'active' | 'create'>('active');

  const tasks = [
    { id: '1', title: '周三朋友圈深挖痛点行动', target: '每人产出5个意向客户', participants: 18, completed: 12, deadline: '今日 22:00', status: '进行中' },
    { id: '2', title: '沉睡Plus客户特别大触达', target: '激活沉睡用户，转化线下沙龙', participants: 8, completed: 8, deadline: '已结束', status: '已结束' },
  ];

  const taskTypes = [
     { name: '今日拓客', icon: Target, color: 'text-pink-500', bg: 'bg-pink-50' },
     { name: '转介绍专场', icon: Users, color: 'text-indigo-500', bg: 'bg-indigo-50' },
     { name: '朋友圈互动', icon: MessageSquare, color: 'text-green-500', bg: 'bg-green-50' },
     { name: '案例分享', icon: Sparkles, color: 'text-amber-500', bg: 'bg-amber-50' }
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">团队任务管理</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        <div className="flex p-1 bg-white rounded-2xl border border-gray-100 shadow-sm">
           <button 
             onClick={() => setActiveTab('active')}
             className={cn(
               "flex-1 py-2.5 text-xs font-bold rounded-xl transition-all",
               activeTab === 'active' ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "text-gray-400"
             )}
           >
             进行中的任务 ({tasks.length})
           </button>
           <button 
             onClick={() => setActiveTab('create')}
             className={cn(
               "flex-1 py-2.5 text-xs font-bold rounded-xl transition-all",
               activeTab === 'create' ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "text-gray-400"
             )}
           >
             发布新任务
           </button>
        </div>

        {activeTab === 'active' ? (
          <div className="space-y-4">
             {tasks.map(task => (
               <div key={task.id} className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-900">{task.title}</h4>
                      <p className="text-[11px] text-indigo-500 font-bold mt-1 bg-indigo-50 px-2 py-0.5 rounded inline-block">目标：{task.target}</p>
                    </div>
                    <span className={cn(
                      "text-[10px] px-2 py-1 rounded-full font-bold",
                      task.status === '进行中' ? "bg-green-50 text-green-600 border border-green-100" : "bg-gray-100 text-gray-400"
                    )}>
                      {task.status}
                    </span>
                  </div>

                  <div className="space-y-3">
                     <div className="flex justify-between items-end">
                        <span className="text-[10px] text-gray-400 font-bold uppercase">参与热度</span>
                        <span className="text-[10px] font-bold text-gray-700">{task.completed}/{task.participants} 人完成</span>
                     </div>
                     <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full transition-all duration-1000", task.status === '进行中' ? "bg-indigo-600" : "bg-gray-300")} 
                          style={{ width: `${(task.completed / task.participants) * 100}%` }}
                        />
                     </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-gray-50">
                     <span className="text-[10px] text-gray-400 flex items-center">
                       <Clock className="w-3 h-3 mr-1" />
                       截止: {task.deadline}
                     </span>
                     <button className="text-[11px] text-indigo-600 font-bold flex items-center">
                       查看进度 <ChevronRight className="w-4 h-4 ml-0.5" />
                     </button>
                  </div>
               </div>
             ))}
          </div>
        ) : (
          <div className="space-y-6">
             <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-4">
                <div className="space-y-2">
                   <label className="text-[11px] font-bold text-gray-400">选择任务类型</label>
                   <div className="grid grid-cols-2 gap-3">
                      {taskTypes.map(type => (
                        <button key={type.name} className="flex items-center space-x-3 p-4 bg-gray-50 rounded-2xl border border-transparent active:border-indigo-500 active:bg-indigo-50 transition-all">
                           <div className={cn("p-2 rounded-xl", type.bg, type.color)}>
                              <type.icon className="w-4 h-4" />
                           </div>
                           <span className="text-xs font-bold text-gray-700">{type.name}</span>
                        </button>
                      ))}
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[11px] font-bold text-gray-400">任务名称</label>
                   <input 
                     type="text" 
                     placeholder="例如：周三拓客行动"
                     className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium"
                   />
                </div>

                <div className="space-y-2">
                   <label className="text-[11px] font-bold text-gray-400">任务目标</label>
                   <input 
                     type="text" 
                     placeholder="例如：每人新增3个咨询"
                     className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium"
                   />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                   <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-400">截止日期</label>
                      <input 
                        type="date" 
                        className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 font-medium h-[48px]"
                      />
                   </div>
                   <div className="space-y-2">
                      <label className="text-[11px] font-bold text-gray-400">截止时间</label>
                      <input 
                        type="time" 
                        className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 font-medium h-[48px]"
                      />
                   </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-2xl">
                   <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-indigo-600" />
                      <span className="text-xs font-bold text-indigo-900">需要团队打卡</span>
                   </div>
                   <div className="w-10 h-5 bg-indigo-600 rounded-full relative">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow-sm" />
                   </div>
                </div>

                <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm mt-4">
                   <Plus className="w-5 h-5" />
                   <span>发布任务并通知团队</span>
                </button>
             </section>
          </div>
        )}
      </div>
    </div>
  );
}
