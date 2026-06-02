import { 
  ChevronLeft, 
  Sparkles, 
  Copy, 
  MessageSquare, 
  Users, 
  CheckCircle2,
  RefreshCw,
  Zap,
  Target
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AIOpeningHelperProps {
  onBack: () => void;
}

export default function AIOpeningHelper({ onBack }: AIOpeningHelperProps) {
  const [object, setObject] = useState('老朋友');
  const [relationship, setRelationship] = useState('一般');
  const [goal, setGoal] = useState('建立连接');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const objects = ['老朋友', '邻居', '学校老师', '机构负责人', '老客户', '朋友圈客户'];
  const relationships = ['熟悉', '一般', '刚认识', '很久没联系'];
  const goals = ['建立连接', '介绍身份', '获得联系方式', '切入孩子问题', '请求转介绍'];

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setResult({
        natural: '“好久不见呀！前两天在学校门口看到你家孩子，感觉又长高了不少呢。最近孩子学习压力大吗？”',
        easy: '“哈喽哈喽，最近怎么样？看你朋友圈分享的孩子作品太棒了！我也在带孩子做相关的，可以交流下不？”',
        formal: '“您好。我是扶鹰教育的院长明诀，也是一名从业多年的家庭教育指导师。关注您一段时间了，发现您对孩子的教育非常用心...”',
        rejection: '“没关系的，理解最近大家都挺忙的。以后关于孩子在这方面的困惑，随时欢迎咱们私下交流。”',
        nextStep: '如果对方回复“还行”，可以追问“是比较省心，还是您已经磨合出一套方法了？”进一步引导其分享。'
      });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">AI开口助手</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {/* 选择区域 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400">1. 拓客对象</label>
              <div className="flex flex-wrap gap-2">
                 {objects.map(v => (
                   <button 
                     key={v} 
                     onClick={() => setObject(v)}
                     className={cn(
                       "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                       object === v ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                     )}
                   >
                     {v}
                   </button>
                 ))}
              </div>
           </div>

           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400">2. 当前关系</label>
              <div className="flex flex-wrap gap-2">
                 {relationships.map(v => (
                   <button 
                     key={v} 
                     onClick={() => setRelationship(v)}
                     className={cn(
                       "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                       relationship === v ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                     )}
                   >
                     {v}
                   </button>
                 ))}
              </div>
           </div>

           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400">3. 拓客目标</label>
              <div className="flex flex-wrap gap-2">
                 {goals.map(v => (
                   <button 
                     key={v} 
                     onClick={() => setGoal(v)}
                     className={cn(
                       "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                       goal === v ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                     )}
                   >
                     {v}
                   </button>
                 ))}
              </div>
           </div>

           <button 
             onClick={handleGenerate}
             disabled={isGenerating}
             className="w-full py-4 bg-indigo-600 disabled:bg-indigo-300 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 mt-2 flex items-center justify-center space-x-2 active:scale-95 transition-all"
           >
             {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
             <span>{isGenerating ? 'AI思考中...' : '生成开口话术'}</span>
           </button>
        </section>

        {/* 结果区域 */}
        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 pb-12"
            >
              <div className="space-y-4">
                 <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm ml-1">
                   <Target className="w-5 h-5" />
                   <span>AI生成结果</span>
                 </div>

                 <ScriptCard title="自然开口版" content={result.natural} badge="推荐" badgeColor="bg-indigo-50 text-indigo-600" />
                 <ScriptCard title="轻松沟通版" content={result.easy} />
                 <ScriptCard title="更正式版本" content={result.formal} />
                 <ScriptCard title="被拒绝后的回应" content={result.rejection} />
              </div>

              <section className="bg-pink-50 rounded-3xl p-5 border border-pink-100 space-y-3">
                 <div className="flex items-center space-x-2 text-pink-600 font-bold text-sm">
                   <Zap className="w-5 h-5" />
                   <span>下一步追问建议</span>
                 </div>
                 <p className="text-xs text-pink-900 leading-relaxed font-medium">
                   {result.nextStep}
                 </p>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ScriptCard({ title, content, badge, badgeColor }: { title: string; content: string; badge?: string; badgeColor?: string }) {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-3 group">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h4 className="text-sm font-bold text-gray-800">{title}</h4>
          {badge && <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-bold", badgeColor)}>{badge}</span>}
        </div>
        <button className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
           <Copy className="w-5 h-5" />
        </button>
      </div>
      <p className="text-xs text-gray-600 leading-relaxed font-medium">
        {content}
      </p>
    </div>
  );
}
