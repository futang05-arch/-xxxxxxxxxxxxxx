import { 
  ChevronLeft, 
  Target, 
  Activity, 
  MapPin, 
  UserPlus, 
  MessageSquare, 
  Heart, 
  Sparkles, 
  CheckCircle2, 
  Plus,
  Clock
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMTasksProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMTasks({ onBack, onNavigate }: CRMTasksProps) {
  const [completed, setCompleted] = useState<string[]>([]);

  const taskCategories = [
    {
      id: 'prospecting',
      title: '新增客户任务',
      tasks: [
        { id: 't1', title: '今天新增3位潜在客户', detail: '从小动作开始，记录第一印象', icon: UserPlus, color: 'text-indigo-500' },
        { id: 't2', title: '从朋友圈互动筛选2位家长', detail: '主动触达点赞评论的家长', icon: MessageSquare, color: 'text-pink-500' },
        { id: 't3', title: '线下主动认识1位家长', detail: '突破舒适区，真实链接', icon: MapPin, color: 'text-orange-500' },
      ]
    },
    {
      id: 'nurturing',
      title: '关系维护任务',
      tasks: [
        { id: 't4', title: '给3位老朋友发问候', detail: '不推销，只关心现状', icon: Heart, color: 'text-rose-500' },
        { id: 't5', title: '给2位老客户做轻触达', detail: '同步最近的教育干货', icon: Sparkles, color: 'text-amber-500' },
      ]
    },
    {
      id: 'referral',
      title: '转介绍任务',
      tasks: [
        { id: 't6', title: '向2位高信任客户请求转介绍', detail: '信任背书是最高效的动作', icon: UserPlus, color: 'text-green-500' },
      ]
    }
  ];

  const handleToggleTask = (id: string) => {
    if (completed.includes(id)) {
      setCompleted(completed.filter(i => i !== id));
    } else {
      setCompleted([...completed, id]);
    }
  };

  const progress = Math.round((completed.length / 6) * 100);

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">今日拓客任务</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {/* 进度概览 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50">
           <div className="flex justify-between items-end mb-4">
              <div className="space-y-1">
                 <p className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">今日目标进度</p>
                 <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-bold text-gray-900">{completed.length}</span>
                    <span className="text-gray-400 font-medium">/ 6 个动作</span>
                 </div>
              </div>
              <div className="text-right">
                 <p className="text-2xl font-bold text-indigo-600">{progress}%</p>
                 <p className="text-[10px] text-gray-400 font-bold">已完成</p>
              </div>
           </div>
           <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-indigo-600 rounded-full shadow-lg shadow-indigo-100"
              />
           </div>
        </section>

        {/* 任务列表 */}
        {taskCategories.map(cat => (
          <section key={cat.id} className="space-y-3">
             <h3 className="text-sm font-bold text-gray-800 ml-1">{cat.title}</h3>
             <div className="space-y-3">
               {cat.tasks.map(task => (
                 <div 
                   key={task.id} 
                   className={cn(
                     "bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm border transition-all",
                     completed.includes(task.id) ? "opacity-60 grayscale border-gray-100" : "border-gray-50"
                   )}
                 >
                   <div className="flex items-center space-x-3">
                      <div className={cn("p-2 rounded-xl bg-opacity-10", task.color, "bg-current")}>
                         <task.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                         <p className={cn("text-xs font-bold leading-tight", completed.includes(task.id) ? "line-through text-gray-400" : "text-gray-800")}>
                           {task.title}
                         </p>
                         <p className="text-[10px] text-gray-400 mt-1">{task.detail}</p>
                      </div>
                   </div>
                   <div className="flex items-center space-x-2">
                      {!completed.includes(task.id) && (
                        <button 
                          onClick={() => onNavigate('crmAIOpening')}
                          className="p-1.5 text-indigo-500 bg-indigo-50 rounded-lg active:scale-95 transition-all"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button 
                        onClick={() => handleToggleTask(task.id)}
                        className={cn(
                          "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all",
                          completed.includes(task.id) ? "bg-indigo-600 border-indigo-600 text-white" : "border-gray-200 text-transparent"
                        )}
                      >
                         <CheckCircle2 className="w-5 h-5" />
                      </button>
                   </div>
                 </div>
               ))}
             </div>
          </section>
        ))}

        {/* AI 助攻 */}
        <div className="bg-indigo-50 rounded-3xl p-5 border border-indigo-100 space-y-3">
           <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
              <Sparkles className="w-5 h-5" />
              <span>AI 任务动态推荐</span>
           </div>
           <p className="text-xs text-indigo-900 leading-relaxed font-medium">
             根据最近的数据，您这周新增客户较多，但待跟进客户也很多。建议今天优先执行“关系维护任务”，避免客户流失。
           </p>
        </div>
      </div>

      <AnimatePresence>
        {completed.length > 0 && completed.length % 2 === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-6 left-4 right-4 bg-indigo-600 text-white p-6 rounded-3xl shadow-2xl z-50 flex flex-col items-center space-y-4"
          >
             <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
             </div>
             <div className="text-center">
                <p className="text-lg font-bold">动作有效！</p>
                <p className="text-xs opacity-70 mt-1">已完成一次主动连接，是否立即记录客户档案？</p>
             </div>
             <div className="flex space-x-3 w-full">
                <button 
                   onClick={() => onNavigate('crmAdd')}
                   className="flex-1 py-3 bg-white text-indigo-600 rounded-xl text-xs font-bold active:scale-95 transition-all"
                >新增客户档案</button>
                <button 
                   onClick={() => setCompleted([])} // For dev/demo
                   className="flex-1 py-3 bg-white/10 text-white rounded-xl text-xs font-bold active:scale-95 transition-all border border-white/20"
                >继续拓客</button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
