import { ChevronLeft, Send, Sparkles, Mic, BrainCircuit, UserCheck, MessageCircle, AlertCircle, Info } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { TagUser } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AIPracticeProps {
  user: TagUser;
  stepName: string;
  onBack: () => void;
  autoPrompt?: string;
  otherProblems?: string[];
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: Date;
}

export default function AIPractice({ user, stepName, onBack, autoPrompt, otherProblems }: AIPracticeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [availableProblems, setAvailableProblems] = useState<string[]>(otherProblems || []);
  const [inputText, setInputText] = useState('');
  const [profile, setProfile] = useState({
    age: '9',
    grade: '小学',
    caregiver: '妈妈',
    emotion: '焦虑',
    stage: '初步信任',
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoPrompt) {
      const trigger = async () => {
        // User prompt
        const userMsg: ChatMessage = {
          id: 'user-0',
          role: 'user',
          content: autoPrompt,
          timestamp: new Date(),
        };
        setMessages([userMsg]);

        // Delay 1s and send AI response
        setTimeout(() => {
          let aiResponse = "";
          if (autoPrompt === '请帮我生成更多个性话术') {
            aiResponse = `为您生成针对${user.nickname}的个性化话术：\n\n"我看孩子现在三年级，正处于学习兴趣和习惯培养的黄金期。咱们可以先从‘任务拆解’做起，降低孩子的压力。"`;
          } else if (autoPrompt === '请帮我生成更多通用话术') {
            aiResponse = `为您生成针对当前服务阶段的通用话术：\n\n"最近扶鹰有一些非常棒的学习习惯培养案例，我想着您可能感兴趣，就把相关的核心内容整理了一下，您方便时可以听一听。"`;
          } else {
            aiResponse = `针对您反馈的“${autoPrompt}”问题，建议采取以下应对策略：\n\n【先同频再降频】：先肯定家长的顾虑，“我完全理解您的忙碌/担心，作为家长这种心情再正常不过了”。`;
          }

          const aiMsg: ChatMessage = {
            id: 'ai-0',
            role: 'assistant',
            content: aiResponse,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, aiMsg]);
        }, 1000);
      };
      trigger();
    }
  }, [autoPrompt, user.nickname]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text?: string, isProblemTrigger = false) => {
    const content = text || inputText;
    if (!content.trim()) return;

    // If it's one of the extra problems, remove it from available
    if (isProblemTrigger) {
      setAvailableProblems(prev => prev.filter(p => p !== content));
    }

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = "";
      if (content === '请帮我生成更多个性话术') {
        aiResponse = `为您生成针对${user.nickname}的个性化话术：\n\n"针对孩子最近表现出的抗拒心理，我们可以尝试‘情绪外化’的方法，让孩子把不开心的事情画出来，这样更方便我们找到切入点进行沟通。"`;
      } else if (content === '请帮我生成更多通用话术') {
        aiResponse = `为您生成更多通用话术：\n\n"最近我们刚好更新了一套家庭教育沟通模版，里面有很多实操的小技巧，您可以直接套用在和孩子的日常交流中。"`;
      } else if (content.includes('话术') || content.includes('生成')) {
        aiResponse = `为您生成更多针对${user.nickname}的深度沟通建议：\n\n"三年级的孩子已经开始有独立意识了，在讲学习机的使用时，可以把‘规则制定权’交给孩子一部分，增强他的参与感和责任感。"`;
      } else {
        // Problem strategies
        const strategies = [
          "建议采用【延迟满足】策略，先肯定对方的忙碌，建立情感共鸣，寻找微小的开口。",
          "这类问题的核心在于【价值不对等】，我们应该引导家长看到孩子目前的‘隐性隐患’。",
          "可以尝试通过【第三方视角】，分享一个类似的成功案例反馈，降低家长的防备心。"
        ];
        aiResponse = strategies[Math.floor(Math.random() * strategies.length)];
      }

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);
  };

  const generateSuggestion = () => {
    const suggestions = [
      "理解您的焦虑，其实很多家长在初期都有类似的担忧。我们要解决的不是孩子不爱学习，而是孩子在学习中感受到的压力。",
      "我能感受到您是非常负责任的家长。其实我们课程的核心是调整家庭教育的‘土壤’，当环境变了，孩子自然会发芽。",
      "没关系，我们可以先从一个小点开始尝试，比如刚才提到的‘给孩子选择权’，您可以先实验一下看看反馈。"
    ];
    const rand = suggestions[Math.floor(Math.random() * suggestions.length)];
    handleSend(rand);
  };

  return (
    <div className="bg-[#F8F9FA] h-screen flex flex-col overflow-hidden">
      <header className="px-4 py-4 bg-white border-b border-gray-100 flex items-center shrink-0 shadow-sm z-10">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">AI助手</h1>
        <div className="w-8" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        {/* Part 1: User Profile */}
        <section className="p-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-indigo-50 space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600 mb-2">
              <UserCheck className="w-4 h-4" />
              <h2 className="text-sm font-bold">对练用户：{user.nickname}</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <span className="font-bold shrink-0">孩子情况：</span>
                <Selector value={profile.age} placeholder="几" options={['3','4','5','6','7','8','9','10','11','12']} suffix="岁" onSelect={(v) => setProfile(p => ({...p, age: v}))} />
                <Selector value={profile.grade} placeholder="几" options={['学前', '小学', '初中', '高中', '大学']} suffix="年级" onSelect={(v) => setProfile(p => ({...p, grade: v}))} />
              </div>

              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <span className="font-bold shrink-0">家庭情况：</span>
                <Selector value={profile.caregiver} placeholder="抚养者" options={['爷爷', '奶奶', '爸爸', '妈妈', '其他']} onSelect={(v) => setProfile(p => ({...p, caregiver: v}))} />
                <Selector value={profile.emotion} placeholder="抚养者情绪" options={['吼叫', '焦虑', '冷漠', '抱怨', '温和']} onSelect={(v) => setProfile(p => ({...p, emotion: v}))} />
              </div>

              <div className="flex items-center space-x-2 text-xs text-gray-600">
                <span className="font-bold shrink-0">用户阶段：</span>
                <Selector value={profile.stage} placeholder="选择服务阶段" options={['建联', '初步信任', '已购课', '静默期', '上课中', '挽回期']} onSelect={(v) => setProfile(p => ({...p, stage: v}))} />
              </div>
            </div>
          </div>
        </section>

        {/* Part 2: Chat Area */}
        <section className="px-4 space-y-4 pb-10" ref={scrollRef}>
          {messages.map((msg) => (
             <div key={msg.id} className={cn(
               "flex group",
               msg.role === 'user' ? "justify-end" : "justify-start"
             )}>
                <div className={cn(
                   "max-w-[85%] p-4 rounded-2xl relative",
                   msg.role === 'user' 
                    ? "bg-indigo-600 text-white rounded-tr-none shadow-md shadow-indigo-100" 
                    : "bg-white text-gray-800 rounded-tl-none shadow-sm border border-gray-50 text-indigo-900"
                )}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap font-medium">{msg.content}</p>
                  <span className={cn(
                    "text-[9px] mt-2 block",
                    msg.role === 'user' ? "text-indigo-200" : "text-gray-400"
                  )}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
             </div>
          ))}

          {/* Problem Choice Buttons */}
          {messages.length >= 2 && availableProblems.length > 0 && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex flex-col space-y-2 pt-2 px-2"
             >
               <p className="text-[10px] text-gray-400 font-bold mb-1">您还可以咨询以下卡点：</p>
               {availableProblems.map(problem => (
                 <button
                   key={problem}
                   onClick={() => handleSend(problem, true)}
                   className="text-left bg-white border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold text-gray-700 shadow-sm hover:border-indigo-100 hover:text-indigo-600 transition-all flex items-center justify-between group"
                 >
                   <span>{problem}</span>
                   <Send className="w-3 h-3 text-gray-300 group-hover:text-indigo-500 transition-colors" />
                 </button>
               ))}
             </motion.div>
          )}

          {autoPrompt && messages.length === 1 && (
            <div className="flex justify-start">
               <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex items-center space-x-2">
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                 <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                 <span className="text-xs text-gray-400 ml-2">AI正在生成中...</span>
               </div>
            </div>
          )}
        </section>
      </div>

      {/* Part 3: Input Area (Hidden per requirements) */}
    </div>
  );
}

function Selector({ value, placeholder, options, onSelect, suffix }: { value: string; placeholder: string; options: string[]; onSelect: (v: string) => void; suffix?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button 
        onClick={() => setOpen(!open)}
        className={cn(
          "px-2 py-0.5 rounded bg-white border border-gray-200 text-[11px] min-w-[40px] flex items-center font-medium",
          value ? "text-indigo-600 border-indigo-200 bg-indigo-50/50" : "text-gray-400"
        )}
      >
        <span className="truncate max-w-[60px]">{value || placeholder}</span>
        {suffix && !value && <span className="ml-0.5">{suffix}</span>}
        <ChevronLeft className="-rotate-90 w-2.5 h-2.5 ml-1 shrink-0" />
      </button>
      
      <AnimatePresence>
        {open && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute bottom-full mb-2 left-0 w-32 bg-white shadow-2xl rounded-xl border border-gray-100 z-[100] py-2 overflow-hidden"
          >
            {options.map(opt => (
              <button 
                key={opt}
                onClick={(e) => { 
                  e.stopPropagation();
                  onSelect(opt); 
                  setOpen(false); 
                }}
                className="w-full px-3 py-2 text-xs text-left hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100"
              >
                {opt}{suffix || ''}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
