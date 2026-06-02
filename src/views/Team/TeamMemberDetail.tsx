import { 
  ChevronLeft, 
  Sparkles, 
  Target, 
  TrendingUp, 
  Clock, 
  MessageSquare, 
  AlertCircle, 
  CheckCircle2, 
  UserCheck, 
  ShieldCheck, 
  Zap, 
  MoreVertical,
  Flame,
  LayoutGrid
} from 'lucide-react';
import { useState } from 'react';
import { Member, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface TeamMemberDetailProps {
  member: Member;
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function TeamMemberDetail({ member, onBack, onNavigate }: TeamMemberDetailProps) {
  const [activeTab, setActiveTab] = useState<'performance' | 'ai'>('ai');

  const abilityTags = ['拓客积极', '怕拒绝', '执行力强', '会共情'];
  const problems = [
    '不是不会说，而是不敢开口',
    '有客户但跟进节奏不足',
    '遇到拒绝容易放弃'
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-20">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">成员详情</h1>
        <button className="p-1 -mr-1 text-gray-400">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      {/* 成员基础信息 */}
      <section className="bg-white p-6 shadow-sm border-b border-gray-50">
        <div className="flex items-center space-x-4 mb-6">
           <div className="w-16 h-16 bg-amber-50 rounded-3xl flex items-center justify-center text-amber-600 text-2xl font-bold border-2 border-amber-100 shadow-sm">
             {member.nickname[0]}
           </div>
           <div className="flex-1">
             <div className="flex items-center space-x-2">
               <h2 className="text-xl font-bold text-gray-900">{member.nickname}</h2>
               <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded font-bold">{member.role || '合伙人'}</span>
             </div>
             <p className="text-[11px] text-gray-400 mt-1 font-medium">加入时间：{member.joinDate || '2026-03-15'}</p>
           </div>
           <div className="text-right">
              <div className="text-[10px] text-gray-400 font-bold bg-gray-50 px-2 py-1 rounded truncate">
                目标完成度: {Math.round((member.monthlyProgress || 0) / (member.monthlyGoal || 1) * 100) || 45}%
              </div>
           </div>
        </div>

        {/* 核心数据 */}
        <div className="grid grid-cols-4 gap-2 mb-6">
           <StatBox label="拓客数" value={member.performanceData?.weeklyProspects || 0} />
           <StatBox label="新增客户" value={member.performanceData?.weeklyNewCustomers || 0} />
           <StatBox label="转化数" value={member.performanceData?.weeklyConversions || 0} />
           <StatBox label="待跟进" value={member.performanceData?.pendingFollowups || 0} />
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
             AI辅导建议
             {activeTab === 'ai' && <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
           </button>
           <button 
             onClick={() => setActiveTab('performance')}
             className={cn(
               "flex-1 py-3 text-sm font-bold transition-all relative",
               activeTab === 'performance' ? "text-indigo-600" : "text-gray-400"
             )}
           >
             过程表现
             {activeTab === 'performance' && <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
           </button>
        </div>
      </section>

      <div className="p-4 space-y-6">
        {activeTab === 'ai' ? (
          <div className="space-y-6">
            {/* 能力标签 */}
            <section className="space-y-3">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">AI 能力诊断</h3>
              <div className="flex flex-wrap gap-2">
                 {abilityTags.map(tag => (
                   <span key={tag} className="text-[11px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100">
                     {tag}
                   </span>
                 ))}
              </div>
            </section>

            {/* 主要问题 */}
            <section className="bg-white rounded-3xl p-5 shadow-sm border border-orange-50 space-y-4">
               <div className="flex items-center space-x-2 text-orange-600 font-bold text-sm">
                 <AlertCircle className="w-5 h-5" />
                 <span>当前主要痛点</span>
               </div>
               <div className="space-y-2">
                 {problems.map((p, idx) => (
                   <div key={idx} className="flex items-start space-x-3 p-3 bg-orange-50/50 rounded-2xl border border-orange-100">
                      <span className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-[10px] font-bold text-orange-600 shrink-0">{idx + 1}</span>
                      <p className="text-xs text-gray-700 font-medium">{p}</p>
                   </div>
                 ))}
               </div>
            </section>

            {/* 辅导建议 */}
            <section className="bg-white rounded-3xl p-5 shadow-sm border border-indigo-50 space-y-4">
               <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                 <Zap className="w-5 h-5" />
                 <span>AI 针对性辅导</span>
               </div>
               <div className="space-y-4">
                  <div className="space-y-2">
                     <p className="text-[11px] font-bold text-indigo-400">院长带队任务：</p>
                     <p className="text-xs text-indigo-900 leading-relaxed font-medium bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                        今天核心是帮Ta“破冰”。建议陪跑Ta去学校门口观察一次，Ta负责观察，你负责示范一次完整的开口流程。
                     </p>
                  </div>
                  <div className="space-y-2">
                     <p className="text-[11px] font-bold text-green-500">建议沟通话术：</p>
                     <div className="p-4 bg-green-50 rounded-2xl border border-green-100 italic text-xs text-green-900">
                        “小春，我看到你这几天一直很努力在约人，虽然还没成交，但你的动作频率已经很棒了。今天我刚好要去学校那边，咱们一起去见两个家长，我给你打个样？”
                     </div>
                  </div>
               </div>
            </section>
          </div>
        ) : (
          <div className="space-y-6">
            <section className="bg-white rounded-3xl p-5 shadow-sm space-y-4">
               <div className="flex items-center space-x-2 text-gray-800 font-bold text-sm">
                 <Flame className="w-5 h-5 text-orange-500" />
                 <span>动作稳定性</span>
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-orange-50 rounded-2xl text-center">
                     <p className="text-[10px] text-orange-400 font-bold mb-1">连续打卡</p>
                     <p className="text-xl font-bold text-orange-600">{member.performanceData?.consecutiveCheckins || 0} <span className="text-xs">天</span></p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-2xl text-center">
                     <p className="text-[10px] text-indigo-400 font-bold mb-1">活跃时间</p>
                     <p className="text-sm font-bold text-indigo-600">{member.lastActive}</p>
                  </div>
               </div>
            </section>
          </div>
        )}
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 flex space-x-3 z-30 max-w-[460px] mx-auto">
        <button 
          onClick={() => onNavigate('teamAIHelper', { member, type: 'one-on-one' })}
          className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs"
        >
          <MessageSquare className="w-4 h-4" />
          <span>生成一对一沟通话术</span>
        </button>
        <button className="flex-1 py-4 bg-white border border-gray-100 text-gray-600 rounded-2xl font-bold flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs">
          <LayoutGrid className="w-4 h-4" />
          <span>布置今日任务</span>
        </button>
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="bg-gray-50 rounded-2xl p-3 text-center border border-gray-100">
       <p className="text-[9px] text-gray-400 font-bold uppercase mb-1">{label}</p>
       <p className="text-base font-bold text-gray-900">{value}</p>
    </div>
  );
}
