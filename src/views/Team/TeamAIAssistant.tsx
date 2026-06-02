import { 
  ChevronLeft, 
  Sparkles, 
  MessageSquare, 
  Zap, 
  Copy, 
  RefreshCw, 
  Target, 
  Trophy, 
  TrendingUp, 
  Award,
  Users
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { Member, View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface TeamAIAssistantProps {
  onBack: () => void;
  initialType?: 'incentive' | 'review' | 'one-on-one';
  selectedMember?: Member | null;
}

export default function TeamAIAssistant({ onBack, initialType = 'incentive', selectedMember }: TeamAIAssistantProps) {
  const [type, setType] = useState(initialType);
  const [status, setStatus] = useState('积极');
  const [tone, setTone] = useState('有力量');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const statuses = ['积极', '低迷', '有人掉队', '刚有成功案例', '被拒绝较多'];
  const tones = ['温暖', '有力量', '接地气', '专业性'];

  const generateAI = () => {
    setIsGenerating(true);
    setResult(null);
    setTimeout(() => {
      if (type === 'incentive') {
        setResult({
          title: '团队激励全案',
          group: '“各位伙伴，今天咱们团队又刷新了拓客记录！刚才看到小春发出来的那个案例，我特别感慨。其实没有天生的销冠，只有持续打仗的院长和团队。今天，我也在学校门口跟3个家长开了口，示范已经打全了，接下来看大家的了！”',
          oneOnOne: '“刚才看到大家的反馈，我知道有些家长说话可能比较难听，但请记得：他们拒绝的不是你，而是还没看到价值的自己。咱们继续坚持，下午我带大家在群里磨一下这套‘共情破冰’的话术！”',
          callToAction: '今日午间行动：每人在朋友圈转发一次那段‘三年级现象’的视频，并配上咱们今天磨出的金句话术。',
          praise: '特别表扬王小春，能在被连续拒绝3次后依然保持高质量开口，这种韧性是咱们团队的魂。'
        });
      } else if (type === 'review') {
        setResult({
          title: '团队本周业绩复盘',
          summary: '本周团队整体极其活跃，拓客总人数86人，相比上周增长20%。主要增量来自于‘学校门口引流’任务。',
          problems: '转化环节存在卡点。很多家长加了微信，但停留在‘已读不回’，说明关系经营深度不够。',
          successCase: '李晓的‘老客户连环钩子’转化法，成交率极高，建议下周一早会全员学习。',
          nextSteps: '下周重点转向‘关系深度经营’。要求每个成员必须对至少5个潜在家长进行一次深度的‘一对一面诊预约’。',
          groupPost: '“伙伴们，本周战报出炉！咱们拓客增长20%！下周目标：把这些流量转化成真正的信任。院长下周三会亲自做一场示范讲座，大家把高意向家长约进来！”'
        });
      } else if (type === 'one-on-one' && selectedMember) {
        setResult({
          title: `针对 ${selectedMember.nickname} 的沟通辅导`,
          opening: `“小春，我看你这三天的拓客动作非常稳，这种执行力非常难得。但我发现你新增的客户里，约到1v1诊断的比例有点偏低，是不是在开口邀请那一块感觉有点别扭？”`,
          task: '建议你今天不再追求量，而是专门挑3个聊得比较好的家长，试着用我昨天分享的那套‘反向邀请法’去沟通。',
          script: `“我看您平时对孩子教育真的很上心，其实光靠聊可能还不够精准。我也刚入行没多久，但我院长说明后两天有空，我特别想帮您预约一个他的专业诊断，您看周末上午有时间吗？”`
        });
      }
      setIsGenerating(false);
    }, 1500);
  };

  useEffect(() => {
    if (initialType) setType(initialType);
  }, [initialType]);

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">AI 团队带队导师</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {/* 配置区 */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
           {/* 类型选择 */}
           <div className="flex p-1 bg-gray-50 rounded-2xl">
              <button 
                onClick={() => setType('incentive')}
                className={cn("flex-1 py-2 text-xs font-bold rounded-xl transition-all", type === 'incentive' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-400")}
              >精神激励</button>
              <button 
                onClick={() => setType('review')}
                className={cn("flex-1 py-2 text-xs font-bold rounded-xl transition-all", type === 'review' ? "bg-white text-indigo-600 shadow-sm" : "text-gray-400")}
              >团队复盘</button>
           </div>

           {type === 'incentive' && (
             <>
                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase">团队当前状态</label>
                  <div className="flex flex-wrap gap-2">
                     {statuses.map(s => (
                       <button 
                         key={s} 
                         onClick={() => setStatus(s)}
                         className={cn(
                           "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                           status === s ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                         )}
                       >{s}</button>
                     ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] font-bold text-gray-400 uppercase">选择话术语气</label>
                  <div className="flex flex-wrap gap-2">
                     {tones.map(t => (
                       <button 
                         key={t} 
                         onClick={() => setTone(t)}
                         className={cn(
                           "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
                           tone === t ? "bg-pink-600 border-pink-600 text-white shadow-md shadow-pink-100" : "bg-white border-gray-100 text-gray-500"
                         )}
                       >{t}</button>
                     ))}
                  </div>
                </div>
             </>
           )}

           {type === 'review' && (
             <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                <p className="text-xs text-amber-900 leading-relaxed font-medium">
                  AI 将根据本周团队拓客数、活跃成员、打卡记录、成功案例进行深度分析，生成复盘报告及下周行动号召。
                </p>
             </div>
           )}

           {type === 'one-on-one' && selectedMember && (
             <div className="flex items-center space-x-3 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">
                  {selectedMember.nickname[0]}
                </div>
                <div>
                   <p className="text-sm font-bold text-indigo-900">辅导对象：{selectedMember.nickname}</p>
                   <p className="text-[10px] text-indigo-400 font-medium">针对其“转化薄弱”进行专项话术指导</p>
                </div>
             </div>
           )}

           <button 
             onClick={generateAI}
             disabled={isGenerating}
             className="w-full py-4 bg-indigo-600 disabled:bg-indigo-200 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm mt-2"
           >
             {isGenerating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
             <span>{isGenerating ? 'AI带队规划中...' : `生成${type === 'incentive' ? '激励' : '复盘'}方案`}</span>
           </button>
        </section>

        {/* 结果区 */}
        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 pb-20"
            >
               <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm ml-1">
                 <Award className="w-5 h-5" />
                 <span>{result.title}</span>
               </div>

               {type === 'incentive' && (
                 <div className="space-y-4">
                    <ResultCard title="群发激励话术" content={result.group} badge="可直接转发" />
                    <ResultCard title="针对掉队成员鼓励" content={result.oneOnOne} />
                    <section className="bg-pink-50 rounded-3xl p-5 border border-pink-100 space-y-3">
                       <div className="flex items-center space-x-2 text-pink-600 font-bold text-sm">
                         <Target className="w-5 h-5" />
                         <span>今日行动号召 (CTA)</span>
                       </div>
                       <p className="text-xs text-pink-900 leading-relaxed font-bold">{result.callToAction}</p>
                    </section>
                 </div>
               )}

               {type === 'review' && (
                 <div className="space-y-4">
                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
                       <section className="space-y-2">
                          <div className="flex items-center space-x-2 text-gray-900 font-bold text-sm">
                             <TrendingUp className="w-4 h-4 text-green-500" />
                             <span>本周业绩概览</span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">{result.summary}</p>
                       </section>
                       <section className="space-y-2 border-t border-gray-50 pt-4">
                          <div className="flex items-center space-x-2 text-gray-900 font-bold text-sm">
                             <MessageSquare className="w-4 h-4 text-orange-500" />
                             <span>核心问题诊断</span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">{result.problems}</p>
                       </section>
                       <section className="space-y-2 border-t border-gray-50 pt-4">
                          <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm">
                             <Target className="w-4 h-4" />
                             <span>下周关键动作</span>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed font-bold">{result.nextSteps}</p>
                       </section>
                    </div>
                    <ResultCard title="团队群复盘话术" content={result.groupPost} badge="激励感强" />
                 </div>
               )}

               {type === 'one-on-one' && (
                 <div className="space-y-4">
                    <ResultCard title="一对一辅导开口" content={result.opening} />
                    <ResultCard title="具体辅导任务" content={result.task} />
                    <ResultCard title="推荐演示话术" content={result.script} badge="推荐复制" />
                 </div>
               )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ResultCard({ title, content, badge }: { title: string; content: string; badge?: string }) {
  return (
    <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-3 group">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <h4 className="text-[13px] font-bold text-gray-800">{title}</h4>
          {badge && <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded font-bold">{badge}</span>}
        </div>
        <button className="text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity"><Copy className="w-4 h-4" /></button>
      </div>
      <p className="text-xs text-gray-600 leading-relaxed font-medium">
        {content}
      </p>
    </div>
  );
}
