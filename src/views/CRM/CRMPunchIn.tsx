import { 
  ChevronLeft, 
  Camera, 
  MapPin, 
  Calendar, 
  Clock, 
  Trophy, 
  Users, 
  MessageSquare,
  Sparkles,
  Zap,
  Target,
  CheckCircle,
  Share2
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMPunchInProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMPunchIn({ onBack, onNavigate }: CRMPunchInProps) {
  const [hasPhoto, setHasPhoto] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const stats = [
    { label: '连续打卡', value: '12', unit: '天' },
    { label: '今日动作', value: '3', unit: '次' },
    { label: '团队战败', value: '第2', unit: '名' },
  ];

  const handlePunch = () => {
    setIsSuccess(true);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">拓客行动打卡</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {!isSuccess ? (
          <>
            {/* 统计看板 */}
            <section className="bg-indigo-600 rounded-[32px] p-6 text-white shadow-lg shadow-indigo-100 flex justify-between items-center">
               {stats.map((s, idx) => (
                 <div key={idx} className="flex flex-col items-center">
                    <p className="text-[10px] text-indigo-200 font-bold uppercase">{s.label}</p>
                    <div className="flex items-baseline space-x-0.5">
                       <p className="text-xl font-bold">{s.value}</p>
                       <span className="text-[10px] font-medium opacity-70">{s.unit}</span>
                    </div>
                 </div>
               ))}
            </section>

            {/* 打卡核心 */}
            <section className="bg-white rounded-[40px] p-8 shadow-sm border border-gray-50 flex flex-col items-center space-y-8 text-center">
               <div className="space-y-2">
                  <h2 className="text-lg font-bold text-gray-900 font-serif italic">“今日的行动，是未来的硕果”</h2>
                  <p className="text-xs text-gray-400 font-medium tracking-wide">上传一张外拓照片或记录文字即可打卡</p>
               </div>

               <button 
                 onClick={() => setHasPhoto(!hasPhoto)}
                 className={cn(
                   "w-full aspect-square max-w-[240px] rounded-[48px] border-2 border-dashed flex flex-col items-center justify-center transition-all",
                   hasPhoto ? "bg-indigo-50 border-indigo-200" : "bg-gray-50 border-gray-200 text-gray-300 active:scale-95"
                 )}
               >
                  {hasPhoto ? (
                    <div className="relative w-full h-full p-4">
                       <div className="w-full h-full bg-indigo-200 rounded-[36px] flex items-center justify-center overflow-hidden">
                          <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover" alt="punch" />
                       </div>
                       <div className="absolute top-8 right-8 bg-green-500 p-1.5 rounded-full text-white">
                          <CheckCircle className="w-4 h-4" />
                       </div>
                    </div>
                  ) : (
                    <>
                      <div className="w-16 h-16 bg-white rounded-3xl shadow-sm flex items-center justify-center mb-4">
                        <Camera className="w-8 h-8 text-indigo-600" />
                      </div>
                      <span className="text-xs font-bold text-indigo-600">点击拍照或上传图片</span>
                    </>
                  )}
               </button>

               <div className="w-full space-y-4">
                  <div className="relative">
                     <MapPin className="absolute left-4 top-4 w-4 h-4 text-indigo-600" />
                     <input 
                       placeholder="所在地点 (自动获取)"
                       className="w-full bg-gray-50 border-0 rounded-2xl pl-10 pr-4 py-4 text-xs font-medium focus:ring-2 focus:ring-indigo-500"
                       defaultValue="西湖区·学苑路实验二小"
                     />
                  </div>
                  <textarea 
                    placeholder="今日感悟（选填）：拓客3人，获得2个联系方式，感觉家长对‘拖拉’的回应最积极..."
                    className="w-full bg-gray-50 border-0 rounded-2xl px-5 py-4 text-xs font-medium focus:ring-2 focus:ring-indigo-500 min-h-[100px] resize-none"
                  />
               </div>

               <button 
                 onClick={handlePunch}
                 className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-bold shadow-xl shadow-indigo-200 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm"
               >
                  <Zap className="w-5 h-5 fill-white" />
                  <span>提交今日拓客战果</span>
               </button>
            </section>
          </>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center space-y-8 pt-10 text-center"
          >
             <div className="relative">
                <div className="absolute inset-0 bg-amber-400 blur-3xl opacity-20 animate-pulse" />
                <div className="relative bg-white p-8 rounded-[40px] shadow-xl border border-amber-50">
                   <Trophy className="w-20 h-20 text-amber-500 mx-auto" />
                   <h2 className="text-2xl font-black text-gray-900 mt-4 tracking-tight">打卡成功！</h2>
                   <p className="text-sm text-gray-400 font-bold mt-1">恭喜你完成今日拓客目标</p>
                </div>
             </div>

             <div className="space-y-3 w-full">
                <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50 text-left relative overflow-hidden">
                   <Sparkles className="absolute right-4 top-4 w-12 h-12 text-indigo-50 opacity-10" />
                   <p className="text-[10px] text-indigo-600 font-black uppercase">ACTION REWARD</p>
                   <h3 className="text-lg font-bold text-gray-900 mt-1">获得 20 经营积分</h3>
                   <p className="text-xs text-gray-400 mt-1">积分可用于解锁 AI 高级跟进报告</p>
                </div>

                <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-50 text-left">
                   <p className="text-[10px] text-amber-600 font-black uppercase">LEADERSHIP MOMENT</p>
                   <h3 className="text-[13px] font-bold text-gray-900 mt-1">您可以将本次打卡同步至“团队广场”</h3>
                   <p className="text-xs text-gray-400 mt-1">带动团队伙伴一起持续行动</p>
                </div>
             </div>

             <div className="w-full grid grid-cols-2 gap-3 pt-6">
                <button 
                  onClick={() => onBack()}
                  className="py-4 bg-gray-50 text-gray-400 rounded-2xl font-bold active:scale-95 transition-all text-xs"
                >返回首页</button>
                <button className="py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-xs">
                   <Share2 className="w-4 h-4" />
                   <span>分享到团队</span>
                </button>
             </div>
          </motion.div>
        )}

        {/* 底部提醒 */}
        {!isSuccess && (
          <section className="bg-amber-50 rounded-3xl p-5 border border-dashed border-amber-200 flex items-start space-x-3">
             <Target className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
             <p className="text-[11px] text-amber-900 font-medium leading-relaxed italic">
               “只有持续的微小行动，才能构筑起深厚的客户信任。” —— 院长经营信条
             </p>
          </section>
        )}
      </div>
    </div>
  );
}
