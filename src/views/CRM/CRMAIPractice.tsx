import { 
  ChevronLeft, 
  MessageSquare, 
  Mic, 
  Zap, 
  Play, 
  RotateCcw, 
  ShieldCheck, 
  Star, 
  UserCircle,
  Sparkles,
  Info
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMAIPracticeProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMAIPractice({ onBack, onNavigate }: CRMAIPracticeProps) {
  const [mode, setMode] = useState('opening');
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'user', content: '（系统设定）你是一位比较焦虑的小学家长，我是你的邻居小王。' },
    { role: 'ai', content: '唉，小王啊。别提了，我这心都要跟着孩子碎了，他成天就知道抱着那个平板，作业催十遍也不动一下。你说这可怎么办啊？' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const scenes = [
    { id: 'opening', name: '开口破冰', desc: '练习自然开启话题' },
    { id: 'pain', name: '深挖痛点', desc: '练习通过提问找卡点' },
    { id: 'object', name: '处理拒绝', desc: '练习化解拒绝和疑虑' },
    { id: 'close', name: '促成行动', desc: '练习邀约或促成转化' },
  ];

  const handleSend = () => {
    if (!inputValue) return;
    const newMsg = { role: 'user', content: inputValue };
    setMessages([...messages, newMsg]);
    setInputValue('');
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: '你说得轻巧。咱们做家长的哪个没试过好好跟孩子商量？但他就是油盐不进呀。你刚才提到的那个方法，真的管用吗？' }]);
    }, 1000);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen flex flex-col">
      <header className="px-4 py-4 bg-white shadow-sm border-b border-gray-50 flex items-center shrink-0">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">AI 拓客实战对连</h1>
        <button className="p-1 -mr-1">
          <RotateCcw className="w-5 h-5 text-gray-400" />
        </button>
      </header>

      {!isActive ? (
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
           <div className="bg-indigo-600 rounded-3xl p-6 text-white space-y-4">
              <div className="flex items-center space-x-2">
                 <Sparkles className="w-5 h-5" />
                 <span className="text-sm font-bold">实操模拟室</span>
              </div>
              <h2 className="text-xl font-bold">今天想对练哪个环节？</h2>
              <p className="text-xs text-indigo-100 opacity-80">
                真实模拟家长心理和拒绝场景，帮助你打磨话术，做到开口不尴尬。
              </p>
           </div>

           <div className="grid grid-cols-2 gap-4">
              {scenes.map(s => (
                <button 
                  key={s.id}
                  onClick={() => setMode(s.id)}
                  className={cn(
                    "p-5 rounded-3xl border flex flex-col items-start space-y-3 transition-all active:scale-95 text-left",
                    mode === s.id ? "bg-white border-indigo-600 shadow-lg shadow-indigo-100" : "bg-white border-gray-50 text-gray-400"
                  )}
                >
                   <div className={cn("p-2 rounded-xl", mode === s.id ? "bg-indigo-600 text-white" : "bg-gray-50 text-gray-300")}>
                      {s.id === 'opening' && <Zap className="w-5 h-5" />}
                      {s.id === 'pain' && <MessageSquare className="w-5 h-5" />}
                      {s.id === 'object' && <ShieldCheck className="w-5 h-5" />}
                      {s.id === 'close' && <Play className="w-5 h-5" />}
                   </div>
                   <div>
                      <p className={cn("text-xs font-bold", mode === s.id ? "text-gray-900" : "text-gray-400")}>{s.name}</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">{s.desc}</p>
                   </div>
                </button>
              ))}
           </div>

           <section className="bg-white rounded-3xl p-5 border border-amber-100 flex items-start space-x-3">
              <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <div>
                 <p className="text-xs font-bold text-gray-900">今日对练规则</p>
                 <p className="text-[10px] text-gray-500 leading-relaxed mt-1">
                   模拟正在焦虑作业问题的家长。你的目标是：完成共情并成功获得家长的信任指数达到 80%。
                 </p>
              </div>
           </section>

           <div className="pt-4">
              <button 
                onClick={() => setIsActive(true)}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm"
              >
                 <Play className="w-4 h-4 fill-white" />
                 <span>开始模拟场景</span>
              </button>
           </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col overflow-hidden bg-white">
          <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-50">
             {messages.filter(m => m.role !== 'user' || !m.content.includes('系统设定')).map((m, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 className={cn(
                   "flex items-start space-x-3",
                   m.role === 'user' ? "flex-row-reverse space-x-reverse" : ""
                 )}
               >
                  <div className={cn(
                    "w-8 h-8 rounded-full shrink-0 flex items-center justify-center",
                    m.role === 'ai' ? "bg-amber-100" : "bg-indigo-600 text-white"
                  )}>
                     {m.role === 'ai' ? <UserCircle className="w-5 h-5 text-amber-600" /> : <UserCircle className="w-5 h-5" />}
                  </div>
                  <div className={cn(
                    "max-w-[75%] px-4 py-3 rounded-2xl text-xs font-medium leading-relaxed relative",
                    m.role === 'ai' ? "bg-white text-gray-700 shadow-sm rounded-tl-none border border-gray-100" : "bg-indigo-600 text-white rounded-tr-none"
                  )}>
                     {m.content}
                  </div>
               </motion.div>
             ))}
          </div>

          {/* AI Score HUD */}
          <div className="px-4 py-2 bg-indigo-50 border-y border-indigo-100 flex items-center justify-between">
             <div className="flex items-center space-x-2">
                <p className="text-[10px] font-bold text-indigo-600">拓客信任值</p>
                <div className="w-32 h-1.5 bg-indigo-100 rounded-full overflow-hidden">
                   <div className="w-1/2 h-full bg-indigo-500" />
                </div>
             </div>
             <div className="flex items-center space-x-1">
                <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                <span className="text-[10px] font-bold text-indigo-900">45/100</span>
             </div>
          </div>

          <div className="p-4 bg-white border-t border-gray-100 flex items-center space-x-3">
             <button className="p-3 bg-gray-50 text-gray-400 rounded-2xl"><Mic className="w-5 h-5" /></button>
             <input 
               type="text" 
               placeholder="输入你的话术..."
               value={inputValue}
               onChange={e => setInputValue(e.target.value)}
               onKeyDown={e => e.key === 'Enter' && handleSend()}
               className="flex-1 bg-gray-50 border-0 rounded-2xl px-5 py-3 text-xs focus:ring-2 focus:ring-indigo-500 font-medium"
             />
             <button 
               onClick={handleSend}
               disabled={!inputValue}
               className="p-3 bg-indigo-600 disabled:bg-indigo-200 text-white rounded-2xl shadow-sm active:scale-95 transition-all"
             >
                <Zap className="w-5 h-5" />
             </button>
          </div>
        </div>
      )}
    </div>
  );
}
