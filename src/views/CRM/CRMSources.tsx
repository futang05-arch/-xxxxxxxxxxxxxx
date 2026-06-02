import { 
  ChevronLeft, 
  Users, 
  UserPlus, 
  Award, 
  Target, 
  MessageSquare, 
  Zap, 
  Plus, 
  Sparkles, 
  Search,
  PieChart,
  Heart
} from 'lucide-react';
import { View } from '../../types';
import { cn } from '../../lib/utils';

interface CRMSourcesProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMSources({ onBack, onNavigate }: CRMSourcesProps) {
  const sources = [
    { id: 'acquaintance', name: '身边熟人', desc: '朋友、同学、邻居、宝妈群等', count: 23, pending: 5, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 'referral', name: '老客户转介绍', desc: '已信任、上过课的家长/Plus', count: 12, pending: 3, icon: UserPlus, color: 'text-green-500', bg: 'bg-green-50' },
    { id: 'school', name: '学校资源', desc: '老师、校长、家委会、家长群等', count: 8, pending: 2, icon: Award, color: 'text-pink-500', bg: 'bg-pink-50' },
    { id: 'community', name: '社区/机构', desc: '妇联、书店、亲子机构等机构', count: 5, pending: 1, icon: Target, color: 'text-purple-500', bg: 'bg-purple-50' },
    { id: 'moments', name: '朋友圈互动', desc: '点赞评论你的潜在家长', count: 4, pending: 0, icon: MessageSquare, color: 'text-orange-500', bg: 'bg-orange-50' },
    { id: 'offline', name: '线下活动', desc: '沙龙、研修班认识的朋友', count: 15, pending: 4, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">拓客对象分类</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        <section className="bg-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-indigo-100 flex items-center justify-between">
           <div className="space-y-1">
              <p className="text-sm font-bold opacity-90 truncate max-w-[200px]">“每段关系，都可能是一次连接”</p>
              <p className="text-[10px] opacity-70">盘点你的存量，让新机会自然发生</p>
           </div>
           <PieChart className="w-12 h-12 opacity-30" />
        </section>

        <div className="grid grid-cols-1 gap-4">
           {sources.map(source => (
             <div 
               key={source.id} 
               onClick={() => onNavigate('crmList', source)}
               className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 flex items-center space-x-4 active:scale-[0.98] transition-transform"
             >
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", source.bg, source.color)}>
                   <source.icon className="w-8 h-8" />
                </div>
                <div className="flex-1 space-y-1">
                   <div className="flex items-center justify-between">
                      <h3 className="text-[15px] font-bold text-gray-900">{source.name}</h3>
                      <div className="flex items-center space-x-3">
                         <span className="text-[11px] text-gray-400 font-medium">{source.count}人已录入</span>
                         <span className="text-[10px] text-orange-500 font-bold bg-orange-50 px-2 py-0.5 rounded-full">{source.pending}待跟进</span>
                      </div>
                   </div>
                   <p className="text-[11px] text-gray-400 leading-tight">{source.desc}</p>
                </div>
             </div>
           ))}
        </div>

        {/* AI Resource Assistant */}
        <section className="bg-amber-50 rounded-3xl p-5 border border-amber-100 space-y-3 mt-4">
           <div className="flex items-center space-x-2 text-amber-600 font-bold text-sm">
             <Sparkles className="w-5 h-5" />
             <span>AI 资源盘点助手</span>
           </div>
           <p className="text-xs text-amber-900 leading-relaxed font-medium">
             不知道去哪找新客户？让我帮你深度挖掘。点击下方开始对话模式。
           </p>
           <button className="w-full py-3 bg-white text-amber-600 rounded-2xl text-xs font-bold border border-amber-200 active:scale-95 transition-all">
             开始盘点身边隐形资源
           </button>
        </section>
      </div>
    </div>
  );
}
