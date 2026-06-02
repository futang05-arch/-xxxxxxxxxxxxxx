import { 
  ChevronLeft, 
  Search, 
  Filter, 
  MessageSquare, 
  SearchIcon, 
  ChevronRight, 
  Sparkles, 
  Plus,
  Clock,
  Bell,
  Target
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';

interface CRMListProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMList({ onBack, onNavigate }: CRMListProps) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const customers: Customer[] = [
    {
      id: 'c1',
      name: '王女士',
      source: '转介绍',
      childGrade: '三年级',
      childProblem: ['拖拉'],
      parentStatus: ['焦虑'],
      trustStage: 3,
      lastRecord: '2026-05-14',
      nextFollowTime: '2026-05-16',
      timeline: []
    },
    {
      id: 'c2',
      name: '李大海',
      source: '身边熟人',
      childGrade: '初一',
      childProblem: ['手机'],
      parentStatus: ['抗拒'],
      trustStage: 1,
      lastRecord: '2026-05-10',
      nextFollowTime: '2026-05-15',
      timeline: []
    },
    {
      id: 'c3',
      name: '张老师',
      source: '学校资源',
      childGrade: '老师',
      childProblem: ['职业倦怠'],
      parentStatus: ['求方法'],
      trustStage: 4,
      lastRecord: '2026-05-12',
      timeline: []
    },
  ];

  const trustStages = [
    '刚认识',
    '已加微信',
    '开始聊问题',
    '有初步信任',
    '对扶鹰有兴趣',
    '可转化',
    '合伙人机会'
  ];

  const filters = [
    { id: 'all', name: '全部' },
    { id: 'today', name: '今日待跟进' },
    { id: 'intended', name: '有兴趣' },
    { id: 'silence', name: '沉默客户' },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">客户列表</h1>
        <button onClick={() => onNavigate('crmAdd')} className="p-1 -mr-1 text-indigo-600">
           <Plus className="w-6 h-6" />
        </button>
      </header>

      <div className="bg-white px-4 py-3 sticky top-[60px] z-10 shadow-sm space-y-3">
         <div className="bg-gray-50 flex items-center px-4 py-2.5 rounded-2xl border border-gray-100">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="搜索姓名、年级、关键词..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent border-0 p-0 text-sm focus:ring-0 w-full placeholder:text-gray-400 font-medium"
            />
         </div>
         <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1">
            {filters.map(f => (
              <button 
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border",
                  filter === f.id ? "bg-indigo-600 border-indigo-600 text-white" : "bg-white border-gray-100 text-gray-400"
                )}
              >
                {f.name}
              </button>
            ))}
         </div>
      </div>

      <div className="p-4 space-y-4">
         {customers.map(customer => (
           <div 
             key={customer.id} 
             className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 active:scale-[0.98] transition-transform space-y-4"
           >
              <div className="flex justify-between items-start">
                 <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 text-lg font-bold border border-indigo-100 italic">
                      {customer.name[0]}
                    </div>
                    <div>
                      <h4 className="text-[15px] font-bold text-gray-900">{customer.name}</h4>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[10px] bg-gray-50 text-gray-400 px-2 py-0.5 rounded font-medium">{customer.source}</span>
                        <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-bold">{customer.childGrade}</span>
                      </div>
                    </div>
                 </div>
                 <div className="text-right">
                    <div className={cn(
                      "text-[9px] font-bold px-2 py-1 rounded-full border shadow-sm inline-block",
                      customer.trustStage >= 5 ? "bg-green-50 text-green-600 border-green-100" : "bg-pink-50 text-pink-600 border-pink-100"
                    )}>
                      {trustStages[customer.trustStage - 1]}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 font-medium italic">上次: {customer.lastRecord}</p>
                 </div>
              </div>

              <div className="flex flex-wrap gap-2 py-2">
                 {customer.childProblem.map(p => (
                   <span key={p} className="text-[9px] bg-orange-50 text-orange-600 px-2 py-0.5 rounded font-bold border border-orange-100">{p}</span>
                 ))}
                 {customer.parentStatus.map(s => (
                   <span key={s} className="text-[9px] bg-indigo-50 text-indigo-500 px-2 py-0.5 rounded font-bold border border-indigo-100">{s}</span>
                 ))}
              </div>

              <div className="p-3 bg-gray-50 rounded-2xl border border-gray-100 relative group">
                 <div className="flex items-center justify-between mb-1">
                    <p className="text-[10px] text-indigo-600 font-bold flex items-center">
                       <Sparkles className="w-3 h-3 mr-1" />
                       AI 推荐动作
                    </p>
                    <ChevronRight className="w-3 h-3 text-gray-300 group-active:translate-x-1 transition-transform" />
                 </div>
                 <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                    {customer.trustStage === 1 ? '刚认识，建议分享一个与对方身份契合的“好习惯打卡”案例引流。' : '建议深挖一下孩子近期最让家长困扰的一个细节。'}
                 </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                 <button 
                   onClick={() => onNavigate('crmAIFollowup', customer)}
                   className="py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100 flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
                 >
                    <MessageSquare className="w-4 h-4" />
                    <span>生成话术</span>
                 </button>
                 <button 
                    onClick={() => onNavigate('crmDetail', customer)}
                    className="py-3 bg-white border border-gray-100 text-gray-600 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 active:scale-95 transition-all"
                 >
                    <SearchIcon className="w-4 h-4" />
                    <span>查看档案</span>
                 </button>
              </div>
           </div>
         ))}
      </div>

      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[460px] px-6">
         <button 
           onClick={() => onNavigate('crmAdd')}
           className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-2xl shadow-indigo-300 flex items-center justify-center space-x-2 active:scale-95 transition-all"
         >
           <Plus className="w-5 h-5" />
           <span>新增潜在客户</span>
         </button>
      </div>
    </div>
  );
}
