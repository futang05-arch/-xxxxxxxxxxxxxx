import { 
  ChevronLeft, 
  UserPlus, 
  Gift, 
  MessageSquare, 
  Share2, 
  Users, 
  Award, 
  Heart, 
  Sparkles, 
  CheckCircle,
  Copy,
  Plus
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CRMReferralManageProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMReferralManage({ onBack, onNavigate }: CRMReferralManageProps) {
  const [activeTab, setActiveTab] = useState('我的转介绍');

  const referrals = [
    { id: 1, from: '张三妈', to: '邻居李姐', date: '2024-03-12', status: '已加微信', award: '赠送1次测评' },
    { id: 2, from: '王小明家长', to: '同班同学周周', date: '2024-03-15', status: '待沟通', award: '获赠1本经营月刊' },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">转介绍经营管理</h1>
        <button className="p-1 -mr-1">
          <Plus className="w-6 h-6 text-indigo-600" />
        </button>
      </header>

      <div className="p-4 space-y-6">
        {/* 经营现状 */}
        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 grid grid-cols-3 gap-2">
           <ReferralStat label="总转介绍" value="12" />
           <ReferralStat label="待跟进" value="3" color="orange" />
           <ReferralStat label="已奖励" value="9" color="green" />
        </section>

        {/* AI 心得 */}
        <section className="bg-pink-50 rounded-[32px] p-5 border border-pink-100 flex items-start space-x-3">
           <div className="bg-white p-2 rounded-xl text-pink-600 shadow-sm">
              <Gift className="w-5 h-5" />
           </div>
           <div className="space-y-1">
              <p className="text-xs font-bold text-gray-900">如何自然开口求推荐？</p>
              <p className="text-[10px] text-pink-600 font-medium leading-relaxed">
                秘籍：不要说“帮我带个人”，要说“咱们周围如果还有像您这样也关注孩子专注力的妈妈，欢迎带她来咱们群里交流，咱们一起学习。”
              </p>
           </div>
        </section>

        {/* 转介绍列表 */}
        <div className="space-y-4">
           {referrals.map(ref => (
             <motion.div 
               key={ref.id}
               initial={{ opacity: 0, x: -10 }}
               animate={{ opacity: 1, x: 0 }}
               className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 space-y-4"
             >
                <div className="flex items-center justify-between">
                   <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-100 text-[10px]">
                        {ref.from[0]}
                      </div>
                      <span className="text-xs font-bold text-gray-900">{ref.from} 推荐</span>
                   </div>
                   <span className={cn(
                     "px-2 py-0.5 rounded-full text-[9px] font-bold",
                     ref.status === '待沟通' ? "bg-orange-50 text-orange-600" : "bg-green-50 text-green-600"
                   )}>{ref.status}</span>
                </div>

                <div className="flex items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 justify-between">
                   <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase">被推荐人</p>
                      <p className="text-sm font-bold text-gray-900 mt-0.5">{ref.to}</p>
                   </div>
                   <button className="bg-indigo-600 p-2 rounded-xl text-white active:scale-95 transition-all">
                      <MessageSquare className="w-4 h-4" />
                   </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                   <div className="flex items-center space-x-2 text-gray-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-medium">{ref.date}</span>
                   </div>
                   <div className="flex items-center space-x-1.5 text-pink-600 font-bold text-[11px]">
                      <Award className="w-4 h-4" />
                      <span>{ref.award}</span>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* 裂变活动建议 */}
        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 space-y-4">
           <div className="flex items-center space-x-2">
              <Share2 className="w-5 h-5 text-indigo-600" />
              <h3 className="text-sm font-bold text-gray-900">推荐裂变话术模板</h3>
           </div>
           
           <div className="space-y-3">
              <TemplateCard title="感恩回馈话术" content="感谢您一直以来的信任。这一份《孩子情绪急救手册》，您可以分享给最好的朋友，她们扫码后您也可以获赠一份深度测评。" />
              <TemplateCard title="社群互助话术" content="咱们这个专家咨询群刚开。您可以邀请一位也关心孩子教育的朋友进群，这样咱们可以申请开启一对一问诊环节。" />
           </div>
        </section>
      </div>
    </div>
  );
}

function ReferralStat({ label, value, color = 'indigo' }: { label: string; value: string; color?: string }) {
  const colors = {
    indigo: "text-indigo-600",
    orange: "text-orange-600",
    green: "text-green-600"
  };
  return (
    <div className="flex flex-col items-center">
       <p className="text-[10px] text-gray-400 font-bold uppercase">{label}</p>
       <p className={cn("text-xl font-bold mt-0.5", colors[color as keyof typeof colors])}>{value}</p>
    </div>
  );
}

function TemplateCard({ title, content }: { title: string; content: string }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 space-y-2 hover:border-indigo-100 transition-colors">
       <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-gray-700">{title}</span>
          <Copy className="w-3.5 h-3.5 text-gray-300" />
       </div>
       <p className="text-[10px] text-gray-500 leading-relaxed italic">{content}</p>
    </div>
  );
}

function Calendar(props: any) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> }
