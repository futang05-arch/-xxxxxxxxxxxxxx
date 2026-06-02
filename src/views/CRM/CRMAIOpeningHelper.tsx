import { 
  ChevronLeft, 
  Sparkles, 
  Target, 
  MessageSquare, 
  Clock, 
  Zap, 
  Copy, 
  RefreshCw, 
  ArrowRight,
  Smile,
  ShieldCheck,
  UserPlus
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMAIOpeningHelperProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMAIOpeningHelper({ onBack, onNavigate }: CRMAIOpeningHelperProps) {
  const [target, setTarget] = useState('老朋友');
  const [relationship, setRelationship] = useState('一般');
  const [goal, setGoal] = useState('破冰打招呼');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const targets = ['老朋友', '邻居', '同学', '老客户', '学校教师', '机构负责人', '朋友圈互动', '家长群家长'];
  const relationships = ['很熟', '一般', '刚认识', '很久没联系', '对方有信任'];
  const goals = ['破冰打招呼', '发送扶鹰内容', '重新建立联系', '介绍自己身份', '切入孩子问题', '获得联系方式', '请求转介绍', '邀约活动'];

  const generateAIOpening = () => {
    setIsGenerating(true);
    setTimeout(() => {
      let suggestions = {
        natural: `“好久没见了，最近看你朋友圈发孩子参加比赛照片，感觉孩子长高了不少！想起来咱们上次见面还是在XX年前，最近怎么样？”`,
        relax: `“哈喽！今天刚好刷到你。看你家娃最近状态挺不错呀，是在哪上学呢？想跟你取取经哈哈。”`,
        formal: `“你好呀，很久没联系了。最近我转型在做家庭教育这一块，作为老友想跟你打个招呼。以后如果关于孩子教育（比如拖拉、手机之类）有想交流的，随时找我。”`
      };

      if (goal === '破冰打招呼') {
        suggestions = {
          natural: `“哈喽！好久没互动了，刚才翻朋友圈看见你的动态，感觉最近状态真不错。最近一直挺好吧？”`,
          relax: `“嗨嗨，好巧呀！刚好点开消息列表看到你，给你打个招呼。今天天气挺不错的，心情也要美美哒！”`,
          formal: `“你好，久未联络。最近整理朋友圈特意向您问候一声。希望您最近工作生活一切顺利。”`
        };
      } else if (goal === '发送扶鹰内容') {
        suggestions = {
          natural: `“你家孩子也快上小学了吧？我最近在看扶鹰家庭教育的一些内容，有一篇讲‘培养孩子学习自驱力’的方法特别实用，发给你看看，可能会有启发哦~”`,
          relax: `“哈喽哈喽，给你安利一期特别棒的扶鹰微课~ 讲怎么跟孩子高质量沟通的，我听完觉得超受用，直接转你啦，空了可以听听！”`,
          formal: `“您好。针对您之前关心的孩子学习习惯培养，我特意为您挑选了一份扶鹰的精选共享内容。内容非常系统，希望对您辅导孩子有所帮助，请您阅读。”`
        };
      }

      setResult({
        ...suggestions,
        advice: '对方如果回复简短，不要急着深挖，维持这种“轻触达”状态，下一周后再分享一个您所在的城市的家庭教育沙龙资讯。'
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
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">AI 自然开口建议</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">选择拓客对象</label>
              <div className="flex flex-wrap gap-2">
                 {targets.map(t => (
                   <button 
                     key={t}
                     onClick={() => setTarget(t)}
                     className={cn(
                       "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                       target === t ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                     )}
                   >{t}</button>
                 ))}
              </div>
           </div>

           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">选择关系状态</label>
              <div className="flex flex-wrap gap-2">
                 {relationships.map(r => (
                   <button 
                     key={r}
                     onClick={() => setRelationship(r)}
                     className={cn(
                       "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                       relationship === r ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                     )}
                   >{r}</button>
                 ))}
              </div>
           </div>

           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">开口目标</label>
              <div className="grid grid-cols-2 gap-2">
                 {goals.map(g => (
                   <button 
                     key={g}
                     onClick={() => setGoal(g)}
                     className={cn(
                       "px-3 py-3 rounded-xl text-[11px] font-bold border transition-all flex items-center justify-center text-center",
                       goal === g ? "bg-pink-600 border-pink-600 text-white shadow-md shadow-pink-100" : "bg-white border-gray-100 text-gray-500"
                     )}
                   >{g}</button>
                 ))}
              </div>
           </div>

           <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">补充对方信息 (选填)</label>
              <textarea 
                 placeholder="例如：她家孩子三年级，最近听说写作业很拖拉..."
                 className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-xs focus:ring-2 focus:ring-indigo-500 font-medium min-h-[80px]"
              />
           </div>

           <button 
             onClick={generateAIOpening}
             disabled={isGenerating}
             className="w-full py-4 bg-indigo-600 disabled:bg-indigo-200 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm"
           >
             {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
             <span>{isGenerating ? 'AI 正在琢磨话术...' : '生成自然开口建议'}</span>
           </button>
        </section>

        <AnimatePresence>
          {result && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 pb-12">
               <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm ml-1">
                  <ShieldCheck className="w-5 h-5" />
                  <span>AI 推荐开口建议</span>
               </div>
               
               <div className="space-y-4">
                  <ScriptCard title="最佳自然开口 (推荐)" content={result.natural} badge="点击复制" />
                  <ScriptCard title="轻松随意版" content={result.relax} />
                  <ScriptCard title="专业身份切入版" content={result.formal} />
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ScriptCard({ title, content, badge }: { title: string; content: string; badge?: string }) {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-3 group active:scale-[0.98] transition-transform">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
           <h4 className="text-[13px] font-bold text-gray-800">{title}</h4>
           {badge && <span className="text-[9px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded font-bold">{badge}</span>}
        </div>
        <button className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="w-4 h-4" /></button>
      </div>
      <p className="text-xs text-gray-600 leading-relaxed font-medium border-l-2 border-indigo-100 pl-3 italic">
         {content}
      </p>
    </div>
  );
}
