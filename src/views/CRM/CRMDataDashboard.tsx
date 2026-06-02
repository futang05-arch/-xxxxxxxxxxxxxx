import { 
  ChevronLeft, 
  TrendingUp, 
  Users, 
  UserPlus, 
  Clock, 
  Target, 
  Calendar, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Download,
  BarChart3,
  PieChart as PieChartIcon
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';

interface CRMDataDashboardProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMDataDashboard({ onBack, onNavigate }: CRMDataDashboardProps) {
  const [timeRange, setTimeRange] = useState('本周');

  const growData = [
    { name: 'Mon', value: 4 },
    { name: 'Tue', value: 7 },
    { name: 'Wed', value: 5 },
    { name: 'Thu', value: 12 },
    { name: 'Fri', value: 8 },
    { name: 'Sat', value: 15 },
    { name: 'Sun', value: 10 },
  ];

  const targetData = [
    { name: '建立关系', value: 45, color: '#6366f1' },
    { name: '产生信任', value: 25, color: '#8b5cf6' },
    { name: '意向咨询', value: 20, color: '#d946ef' },
    { name: '最终转化', value: 10, color: '#f43f5e' },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">拓客数据看板</h1>
        <button className="p-1 -mr-1">
          <Filter className="w-6 h-6 text-gray-400" />
        </button>
      </header>

      <div className="p-4 space-y-6">
        {/* 时间筛选 */}
        <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-gray-50">
           {['本日', '本周', '本月', '全年'].map(range => (
             <button 
               key={range}
               onClick={() => setTimeRange(range)}
               className={cn(
                 "flex-1 py-2 text-[11px] font-bold rounded-xl transition-all",
                 timeRange === range ? "bg-indigo-600 text-white shadow-sm" : "text-gray-400"
               )}
             >{range}</button>
           ))}
        </div>

        {/* 核心指标 */}
        <section className="grid grid-cols-2 gap-4">
           <StatCard label="新增客户" value="24" trend="+12%" up={true} icon={UserPlus} />
           <StatCard label="跟进次数" value="156" trend="+5%" up={true} icon={Clock} />
           <StatCard label="信任跃迁" value="8" trend="-2%" up={false} icon={TrendingUp} color="indigo" />
           <StatCard label="转化成果" value="3" trend="+30%" up={true} icon={Target} color="pink" />
        </section>

        {/* 新增趋势图 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-4">
           <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900">客户增长趋势</h3>
              <BarChart3 className="w-5 h-5 text-gray-300" />
           </div>
           <div className="h-[200px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={growData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 600 }} 
                    />
                    <YAxis 
                      hide={true}
                    />
                    <Tooltip 
                      cursor={{ fill: '#f3f4f6', radius: 10 }}
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="value" fill="#6366f1" radius={[10, 10, 0, 0]} barSize={20} />
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </section>

        {/* 转化漏斗分析 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
           <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-gray-900">经营转化漏斗</h3>
              <PieChartIcon className="w-5 h-5 text-gray-300" />
           </div>
           
           <div className="flex items-center">
              <div className="w-1/2 h-[180px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie 
                         data={targetData} 
                         innerRadius={45} 
                         outerRadius={70} 
                         paddingAngle={5} 
                         dataKey="value"
                       >
                          {targetData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                       </Pie>
                       <Tooltip />
                    </PieChart>
                 </ResponsiveContainer>
              </div>
              <div className="w-1/2 space-y-3">
                 {targetData.map(item => (
                   <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                         <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                         <span className="text-[10px] text-gray-500 font-bold">{item.name}</span>
                      </div>
                      <span className="text-[10px] text-gray-900 font-bold">{item.value}%</span>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        {/* Bottom actions */}
        <div className="flex space-x-3">
           <button className="flex-1 py-4 bg-indigo-50 text-indigo-600 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 active:scale-95 transition-all">
              <Download className="w-4 h-4" />
              <span>导出经营报表</span>
           </button>
           <button className="flex-1 py-4 bg-white border border-gray-100 text-gray-400 rounded-2xl text-xs font-bold active:scale-95 transition-all">
              更多深度分析
           </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, trend, up, icon: Icon, color = 'indigo' }: { label: string; value: string; trend: string; up: boolean; icon: any; color?: string }) {
  return (
    <div className="bg-white rounded-[32px] p-5 shadow-sm border border-gray-50 space-y-3">
       <div className={cn(
         "w-10 h-10 rounded-2xl flex items-center justify-center",
         color === 'indigo' ? "bg-indigo-50 text-indigo-600" : "bg-pink-50 text-pink-600"
       )}>
          <Icon className="w-5 h-5" />
       </div>
       <div className="space-y-0.5">
          <p className="text-[10px] text-gray-400 font-bold uppercase">{label}</p>
          <div className="flex items-baseline space-x-2">
             <p className="text-xl font-bold text-gray-900">{value}</p>
             <div className={cn(
               "flex items-center text-[10px] font-bold",
               up ? "text-green-500" : "text-rose-500"
             )}>
                {up ? <ArrowUpRight className="w-3 h-3 mr-0.5" /> : <ArrowDownRight className="w-3 h-3 mr-0.5" />}
                {trend}
             </div>
          </div>
       </div>
    </div>
  );
}
