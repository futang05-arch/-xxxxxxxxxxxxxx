import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  Send, 
  Sparkles, 
  TrendingUp, 
  MessageSquare, 
  ChevronUp, 
  ChevronDown, 
  AlertCircle, 
  CheckCircle, 
  Award, 
  BookOpen, 
  History, 
  Play, 
  X, 
  Heart, 
  MapPin, 
  Activity, 
  Zap, 
  BrainCircuit, 
  Lock, 
  Unlock,
  Smile,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AbilityImprovementProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

interface SavedSession {
  id: string; // "practice-YYYY-MM-DD-HH-MM-SS"
  title: string;
  phaseId: string;
  phaseName: string;
  createTime: string;
  messages: { role: 'ai' | 'user'; content: string; timestamp: string }[];
  isCompleted: boolean;
  score?: number;
  reviewData?: any;
}

const PHASES = [
  { 
    id: 'preschool', 
    name: '幼儿段练习', 
    badge: '幼', 
    badgeColor: 'bg-purple-100 text-purple-700 border-purple-200',
    desc: '更轻松的开场引导，适合幼儿阶段练习。',
    opening: '唉最近正愁娃的英语启蒙呢，我自己发音不标准怕带偏，又怕教得枯燥她反而抵触。',
    dialogues: [
      '您说的简单。我也想带她读英语绘本来着，但她一听就跑去玩积木，我催急了她还发脾气，搞得我真的一点信心都没了。',
      '那咱们家的那个系统真的能解决发音问题吗？能让我不用像现在这样每天吼她吗？我真怕错过了启蒙期，后面上学落下一大截。'
    ]
  },
  { 
    id: 'low_grade', 
    name: '小学低段练习', 
    badge: '低', 
    badgeColor: 'bg-blue-100 text-blue-700 border-blue-200',
    desc: '问题更具体，适合小学低段表达训练。',
    opening: '最近辅导低年级孩子写语文算术真的头上冒火，每次一做题就开始拖拉磨蹭，说她两句又哭，真不知道怎么沟通才好。',
    dialogues: [
      '可不是嘛！每天写作业都要磨蹭到晚上十点，我都怀疑她是不是多动症或者理解力太差了。真羡慕那些能主动看书学习的小孩。',
      '您说习惯要从小培养，那具体怎么办呢？每次我坐她旁边盯着她就动，我一走开她就抠橡皮。我不可能天天不干活光盯着她啊。'
    ]
  },
  { 
    id: 'high_grade', 
    name: '小学高段练习', 
    badge: '高', 
    badgeColor: 'bg-orange-100 text-orange-700 border-orange-200',
    desc: '更完整的表达与追问，适合小学高段练习。',
    opening: '孩子现在马上要小升初了，数学英语感觉都跟不上，平常说他两句还学会顶嘴了，真是打也不是骂也不是，急死人。',
    dialogues: [
      '他现在自尊心强得很，我说一句他能顶十句，气得我脑门疼。以前成绩还算中上，现在天天跟狐朋狗友鬼混，快把我急疯了。',
      '小升初真的越来越严格，他这样佛系无所谓的态度怎么去拼别人啊？哎，您有什么好用的教辅或者方法推荐吗？至少让他能听进去意见。'
    ]
  }
];

export default function AbilityImprovement({ onBack, onNavigate }: AbilityImprovementProps) {
  // Navigation states: 'home' | 'chat' | 'review'
  const [activeTab, setActiveTab] = useState<'home' | 'chat' | 'review'>('home');
  const [showSelectModal, setShowSelectModal] = useState(false);
  const [sessions, setSessions] = useState<SavedSession[]>([]);
  const [selectedPhase, setSelectedPhase] = useState<typeof PHASES[0] | null>(null);
  
  // Active Chat states
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<SavedSession['messages']>([]);
  const [inputText, setInputText] = useState('');
  const [chatCompleted, setChatCompleted] = useState(false);
  const [savingStatus, setSavingStatus] = useState(false);
  const [surveySubmitted, setSurveySubmitted] = useState(false);
  const [surveyRating, setSurveyRating] = useState(0);
  const [surveyText, setSurveyText] = useState('');

  // active review states
  const [reviewScore, setReviewScore] = useState(0);
  const [reviewReport, setReviewReport] = useState<any>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Load saved sessions & questionnaire state from localStorage
  useEffect(() => {
    const cached = localStorage.getItem('ability_improvement_sessions');
    if (cached) {
      try {
        setSessions(JSON.parse(cached));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const saveSessionsToCache = (updated: SavedSession[]) => {
    setSessions(updated);
    localStorage.setItem('ability_improvement_sessions', JSON.stringify(updated));
  };

  // Scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeTab]);

  // Handle opening phase selection modal
  const handleOpenStart = () => {
    setSelectedPhase(PHASES[0]);
    setShowSelectModal(true);
  };

  // Check if all three stages have been completed at least once to unlock survey
  const getCompletedPhasesCount = () => {
    const completedPhaseIds = new Set(
      sessions.filter(s => s.isCompleted).map(s => s.phaseId)
    );
    return completedPhaseIds.size;
  };

  const isSurveyUnlocked = getCompletedPhasesCount() >= 3;

  // Start new Practice
  const handleConfirmStartPractice = () => {
    if (!selectedPhase) return;
    setShowSelectModal(false);

    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timeStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    const id = `practice-${Date.now()}`;

    const newMessages: SavedSession['messages'] = [
      {
        role: 'ai',
        content: selectedPhase.opening,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ];

    const newSession: SavedSession = {
      id,
      title: `练习-${timeStr}`,
      phaseId: selectedPhase.id,
      phaseName: selectedPhase.name,
      createTime: timeStr,
      messages: newMessages,
      isCompleted: false
    };

    const updated = [newSession, ...sessions];
    saveSessionsToCache(updated);

    // Setup active state
    setCurrentSessionId(id);
    setMessages(newMessages);
    setChatCompleted(false);
    setActiveTab('chat');
  };

  // Resume old active Practice
  const handleResumePractice = (session: SavedSession) => {
    setCurrentSessionId(session.id);
    setMessages(session.messages);
    
    const phase = PHASES.find(p => p.id === session.phaseId) || PHASES[0];
    setSelectedPhase(phase);

    // Check if review has been created
    if (session.isCompleted && session.reviewData) {
      setReviewScore(session.score || 85);
      setReviewReport(session.reviewData);
      setActiveTab('review');
    } else {
      setChatCompleted(false);
      setActiveTab('chat');
    }
  };

  // Manual save when Back from active practice
  const handleBackToHome = () => {
    if (activeTab === 'home') {
      onBack();
      return;
    }
    if (activeTab === 'chat' && currentSessionId) {
      // Find current and update session's messages
      const updated = sessions.map(s => {
        if (s.id === currentSessionId) {
          return { ...s, messages };
        }
        return s;
      });
      saveSessionsToCache(updated);
    }
    setActiveTab('home');
    setCurrentSessionId(null);
  };

  const handleSend = () => {
    if (!inputText.trim() || !selectedPhase) return;

    // 1. Add user message
    const userMsg = {
      role: 'user' as const,
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMsgs = [...messages, userMsg];
    setMessages(updatedMsgs);
    setInputText('');

    // Update in cached session silently
    if (currentSessionId) {
       const u = sessions.map(s => {
         if (s.id === currentSessionId) {
           return { ...s, messages: updatedMsgs };
         }
         return s;
       });
       saveSessionsToCache(u);
    }

    // Determine current user message index (how many user messages has been sent)
    const userMessageCount = updatedMsgs.filter(m => m.role === 'user').length;

    // AI Replies
    if (userMessageCount < 3) {
      setSavingStatus(true);
      setTimeout(() => {
        // Parent replies
        const aiReplyText = selectedPhase.dialogues[userMessageCount - 1] || "原来是这样，听您说了这么多真感觉找到懂我的人了。其实我就希望能有一个系统性的东西指引我们，不要每天辅导功课像打仗一样。";
        const aiMsg = {
          role: 'ai' as const,
          content: aiReplyText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        const nextMsgs = [...updatedMsgs, aiMsg];
        setMessages(nextMsgs);
        setSavingStatus(false);

        if (currentSessionId) {
           const u = sessions.map(s => {
             if (s.id === currentSessionId) {
               return { ...s, messages: nextMsgs };
             }
             return s;
           });
           saveSessionsToCache(u);
        }
      }, 1200);
    } else {
      // Chat limit reached (3 conversations done!)
      // Prompt review is ready
    }
  };

  // Helper score analyzer based on user answers
  const generateDynamicReview = (userReplies: string[], phaseName: string) => {
    // Generate simulated intelligent score (80 - 98) and structured feedback matching exactly PRD requirement
    const combinedLength = userReplies.join('').length;
    const baseScore = Math.min(98, Math.max(78, 80 + Math.floor(combinedLength / 12)));
    
    // Generate structural report mapping exactly the 5 dimensions
    return {
      score: baseScore,
      points: {
        empathy: {
          title: '共情感受',
          achieved: '您能够第一时间在言语上肯定家长的顾虑和不易，理解家长在面对孩子教育习惯、发音带偏等问题时的焦虑与疲惫，这极大地放下了家长的第一层心防，让对话走向双向沟通。',
          recommendation: '可以更好地引导家长吐露当时吵架或吼孩子的具体情境，增加情绪同频时长。例如，多套用一些类似“我特别懂您，现在做家长要考虑的事情太多了，不仅是启蒙，还得顾及孩子的面子情绪”等高情商话术。'
        },
        scene: {
          title: '细化场景',
          achieved: '有意识地引导深入场景之中。精准锚定了具体场景（如“跟积木竞争、读英语绘本发脾气”、“盯着写作业抠橡皮、一走开就不动”）进行切入解释，让家长感受到了你的极高专业度。',
          recommendation: '可以提醒家长注意孩子当前的物理环境和感官干扰。建议引导家长分享平时孩子做功课的书桌细节，了解究竟有哪些容易分心的杂物，把抽象的“不专注”落地成具体的“桌面物品收纳”行动。'
        },
        behavior: {
          title: '细化行为',
          achieved: '精确指出学员观察或了解到的学习动作习惯，比如强调了“建立专注前置打卡、共同定制今日小成就清单、提供选择权”。这打破了以往销售顾问只推销不解惑的老旧形象。',
          recommendation: '建议在对话中追问家长最近一次发脾气时，具体的互动动作顺序是怎样的。比如“孩子哭之前您说了什么、手指向了哪里”，深度深挖家长的具体教育行为，方能对症下药给出解决方案。'
        },
        feeling: {
          title: '细化感受',
          achieved: '精准抓住并抚慰家长心中的焦虑与迷茫。通过“您现在真是有劲使不出，看着别家孩子突飞猛进，心里干着急”这样的话语点破难受和无助，引发高度情感深层共鸣。 ',
          recommendation: '提示学员未来多加引导孩子在此过程中的感受，不光点破大人的抗拒焦急，更要点破孩子“越训斥越觉得受挫、写作业压力过大”的隐藏心理障碍，拉近大人和孩子、大人和我们机构之间的信任距离。'
        },
        consequence: {
          title: '细化后果',
          achieved: '肯定学员在对话最后清晰、有逻辑地阐发了关键危害与长足影响。打破了家长的“温水煮青蛙”佛系幻想，重申了如果在幼、低段没有培养好主动驱动机制，到了高年级自理学习将面临严重困难。',
          recommendation: '可以进一步把未来的升学或小升初的严肃后果用具体的数字拆解出来。比如“如果不趁现在的黄金窗口建立自我控制，等三年级后科目的信息量是现在的三倍，到时候恶性循环会更难逆转”，让说服力直接加倍。'
        }
      },
      goldenWords: {
        context: `(接家长说“孩子天天抠橡皮/磨蹭，真不知道怎么沟通，说两句就哭……” )`,
        script: `“太同意您说的了！我身边好多家长都后悔没早点理清规矩，孩子一哭大人一吼，谁家辅导作业不是一肚子委屈呢？对了咱们家娃现在平常放学，您带她读绘本或陪写作业时，咱们是直接开始还是有个准备工作？其实呀，这个阶段如果基础的主观驱动心没有打好，到了小学高段往往会演变成大人跟不上、孩子学会顶嘴抗拒的情况。咱们不如今天开始，尝试……”`,
        explanation: `该话术巧妙交融了五大维度：首先承接家长一肚子憋屈的情绪（共情感受、细化感受），接着引申到绘本和作业前置场景（细化场景、细化行为），再指明如果不纠正会导致小学高段抗拒的严重后果（细化后果），环环相扣，在不经意间展示了你作为资深教育咨询师的绝对功力！`
      }
    };
  };

  const handleTriggerReview = () => {
    if (!currentSessionId || !selectedPhase) return;
    
    // Extract user input messages
    const userReplies = messages.filter(m => m.role === 'user').map(m => m.content);
    if (userReplies.length === 0) return;

    const report = generateDynamicReview(userReplies, selectedPhase.name);
    
    // Update active session with score and status
    const updated = sessions.map(s => {
      if (s.id === currentSessionId) {
        return {
          ...s,
          isCompleted: true,
          score: report.score,
          reviewData: report
        };
      }
      return s;
    });

    saveSessionsToCache(updated);

    // Load review report state
    setReviewScore(report.score);
    setReviewReport(report);
    setActiveTab('review');
  };

  const handleClearSessions = (e: React.MouseEvent) => {
    e.stopPropagation();
    if(confirm('确定要清除所有练习记录吗？')) {
      saveSessionsToCache([]);
      setChatCompleted(false);
      setCurrentSessionId(null);
    }
  };

  // Submit survey
  const handleSurveySubmit = () => {
    if (surveyRating === 0) {
      alert('请先选择评分');
      return;
    }
    setSurveySubmitted(true);
    localStorage.setItem('ability_improvement_survey_submitted', 'true');
  };

  const currentCompletenessStr = `${Math.min(3, getCompletedPhasesCount())}/3`;

  return (
    <div className="bg-[#F8F9FA] min-h-screen flex flex-col relative text-gray-800">
      
      {/* HEADER BAR */}
      <header className="px-4 py-4 bg-white border-b border-gray-100 flex items-center justify-between shrink-0 shadow-sm z-35">
        <button 
          onClick={handleBackToHome} 
          className="p-1 -ml-1 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <span className="font-bold text-gray-900 text-base">
          {activeTab === 'home' && '能力提升'}
          {activeTab === 'chat' && (selectedPhase?.name || '模拟对练')}
          {activeTab === 'review' && 'AI 点评复盘'}
        </span>
        <div className="w-8 flex justify-end">
          {activeTab === 'home' && sessions.length > 0 && (
            <button 
              onClick={handleClearSessions}
              className="text-xs text-red-500 hover:text-red-700 transition-colors py-1 px-1 rounded"
              title="清除记录"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* RENDER PAGES COHERENTLY */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* ==================== PAGE 1: HOME ==================== */}
        {activeTab === 'home' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-5 pb-10">
            
            {/* PRACTICE PROGRESS MILESTONES */}
            <div className="bg-white rounded-2xl p-4 border border-indigo-50 shadow-sm relative">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center space-x-2">
                  <Award className="w-4.5 h-4.5 text-indigo-505 text-indigo-600" />
                  <span className="text-xs font-bold text-gray-800">扶小鹰挖需通关进度</span>
                </div>
                <span className="text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                  {currentCompletenessStr} 段通关
                </span>
              </div>

              {/* Milestones Indicator */}
              <div className="grid grid-cols-3 gap-3">
                {PHASES.map((p) => {
                  const isDone = sessions.some(s => s.phaseId === p.id && s.isCompleted);
                  return (
                    <div 
                      key={p.id} 
                      className={cn(
                        "rounded-xl p-3 border text-center transition-all relative flex flex-col justify-center items-center",
                        isDone 
                          ? "bg-indigo-50/20 border-indigo-200 text-indigo-900" 
                          : "bg-gray-50/50 border-gray-100 text-gray-400"
                      )}
                    >
                      <span className={cn(
                        "text-xs font-black w-6 h-6 rounded-full flex items-center justify-center mb-1",
                        isDone ? "bg-indigo-500 text-white shadow-sm" : "bg-gray-200 text-gray-500"
                      )}>
                        {p.badge}
                      </span>
                      <span className="text-[11px] font-bold">{p.name.replace('练习', '')}</span>
                      {isDone && (
                        <CheckCircle className="w-3.5 h-3.5 text-indigo-600 absolute top-1 right-1 fill-white" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* NEW PRACTICE ENTRY CARD */}
            <div className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-sm space-y-4">
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-gray-900">开始销售能力提升练习吧</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  点击后将直接进入聊天练习，系统会自动提供开场引导。
                </p>
              </div>
              <button
                onClick={handleOpenStart}
                className="w-full bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] transition-all text-white font-bold text-xs py-3.5 rounded-xl shadow-md flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 fill-white text-indigo-150" />
                <span>开始新练习</span>
              </button>
            </div>

            {/* RECENT SESSIONS LIST */}
            <div className="space-y-3">
              <div className="flex flex-col space-y-0.5">
                <h3 className="text-sm font-bold text-gray-900">最近会话</h3>
                <p className="text-[11px] text-gray-400">创建后可在这里继续之前的练习。</p>
              </div>

              {sessions.length === 0 ? (
                /* EMPTY STATE */
                <div className="bg-white rounded-2xl p-6 border border-dashed border-gray-200 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-500 flex items-center justify-center mx-auto">
                    <History className="w-6 h-6" />
                  </div>
                  <div className="space-y-1 max-w-[260px] mx-auto">
                    <p className="text-xs font-bold text-gray-700">还没有练习记录</p>
                    <p className="text-[11px] text-gray-400">
                      创建一轮练习，系统会自动为你生成开场引导。
                    </p>
                  </div>
                  <button 
                    onClick={handleOpenStart}
                    className="bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-bold text-xs px-4 py-2.5 rounded-xl transition-all"
                  >
                    开始第一轮练习
                  </button>
                </div>
              ) : (
                /* SESSION CARDS */
                <div className="space-y-3">
                  {sessions.map((session) => {
                    const isNew = !session.isCompleted;
                    return (
                      <div
                        key={session.id}
                        onClick={() => handleResumePractice(session)}
                        className="bg-white hover:border-indigo-100 active:border-indigo-200 border border-gray-100 rounded-xl p-4 shadow-sm transition-all cursor-pointer flex justify-between items-center group"
                      >
                        <div className="space-y-1.5 min-w-0 pr-2">
                          <div className="flex items-center space-x-2">
                            <span className={cn(
                              "text-[10px] uppercase font-black px-1.5 py-0.5 rounded border leading-none",
                              session.phaseId === 'preschool' && "bg-purple-50 text-purple-700 border-purple-200",
                              session.phaseId === 'low_grade' && "bg-blue-50 text-blue-700 border-blue-200",
                              session.phaseId === 'high_grade' && "bg-orange-50 text-orange-700 border-orange-200",
                            )}>
                              {session.phaseName.slice(0, 2)}
                            </span>
                            <span className="text-xs font-bold text-gray-800 truncate block max-w-[160px]">
                              {session.title}
                            </span>
                          </div>
                          
                          <div className="flex items-center space-x-2 text-[10px] text-gray-400">
                            <span>创建：{session.createTime.split(' ')[1]}</span>
                            <span>•</span>
                            <span>对话数：{session.messages.length}</span>
                          </div>
                        </div>

                        {/* Status Icon / Score */}
                        <div className="shrink-0 flex items-center space-x-1">
                          {isNew ? (
                            <span className="text-[10px] bg-orange-50 text-orange-600 font-bold px-2 py-0.5 rounded-full animate-pulse">
                              待对练中
                            </span>
                          ) : (
                            <div className="text-right">
                              <span className="text-xs font-black text-indigo-600">
                                {session.score}分
                              </span>
                              <span className="block text-[8px] text-gray-400 font-bold leading-none">AI 点评</span>
                            </div>
                          )}
                          <ChevronLeft className="w-4 h-4 text-gray-300 group-hover:text-indigo-500 transform rotate-180 transition-all" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== PAGE 3: CHAT ROOM ==================== */}
        {activeTab === 'chat' && selectedPhase && (
          <div className="flex-1 flex flex-col bg-slate-50 relative overflow-hidden h-full">
            
            {/* Conversation info banner */}
            <div className="px-4 py-2 bg-indigo-50 border-b border-indigo-100/40 flex items-center justify-between text-xs text-indigo-900">
              <span className="font-bold flex items-center space-x-1.5">
                <Smile className="w-4 h-4 text-indigo-600 fill-indigo-100" />
                <span>扮演角色：焦虑家长 (对练阶段: {selectedPhase.name})</span>
              </span>
              <span className="font-black">
                第 {Math.min(3, messages.filter(m => m.role === 'user').length + 1)}/3 轮对答
              </span>
            </div>

            {/* Chat list viewport */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4 no-scrollbar pb-24">
              
              {messages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "flex group",
                    m.role === 'user' ? "justify-end" : "justify-start"
                  )}
                >
                  <div className={cn(
                    "max-w-[85%] p-3.5 rounded-2xl relative shadow-sm",
                    m.role === 'user' 
                      ? "bg-indigo-600 text-white rounded-tr-none" 
                      : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
                  )}>
                    <p className="text-xs leading-relaxed font-semibold whitespace-pre-wrap">{m.content}</p>
                    <span className={cn(
                      "text-[9px] mt-1.5 block text-right font-medium",
                      m.role === 'user' ? "text-indigo-200" : "text-gray-400"
                    )}>
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              ))}

              {savingStatus && (
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 flex items-center space-x-1.5">
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                    <span className="text-[10px] text-gray-400 pl-1">家长打字中...</span>
                  </div>
                </div>
              )}

              {/* CHAT LIMIT EXHAUSTED CARD */}
              {messages.filter(m => m.role === 'user').length >= 3 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white/80 backdrop-blur border border-indigo-200 rounded-2xl p-5 text-center shadow-md space-y-3 mt-4"
                >
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
                    <Award className="w-5 h-5 fill-indigo-200" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold text-indigo-900">对练阶段已聊满三轮</p>
                    <p className="text-[10px] text-gray-500">
                      您已成功与该家长过了三手。请点击“触发 AI 点评”，由 AI 针对您的沟通技巧和销售思维进行 5 核心维度深度复盘并生成黄金话术。
                    </p>
                  </div>
                  <button
                    onClick={handleTriggerReview}
                    className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-extrabold text-xs py-2.5 rounded-xl shadow-md cursor-pointer animate-pulse"
                  >
                    🔍 触发 AI 深度点评复盘
                  </button>
                </motion.div>
              )}
            </div>

            {/* Bottom active Input area */}
            <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100/80 p-3 flex items-center space-x-2 z-10 shadow-lg">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && messages.filter(m => m.role === 'user').length < 3 && handleSend()}
                disabled={messages.filter(m => m.role === 'user').length >= 3}
                placeholder={
                  messages.filter(m => m.role === 'user').length >= 3 
                    ? "请点击上方触发点评" 
                    : "输入你想和客户进行表达的内容 (对练中...)"
                }
                className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-indigo-550 transition-all font-semibold"
              />
              
              <div className="flex items-center space-x-1 text-[10px] text-gray-400">
                 <span>{inputText.length}/2000</span>
              </div>

              <button
                onClick={handleSend}
                disabled={!inputText.trim() || messages.filter(m => m.role === 'user').length >= 3}
                className={cn(
                  "p-3 rounded-xl transition-all shadow-sm shrink-0 flex items-center justify-center",
                  inputText.trim() && messages.filter(m => m.role === 'user').length < 3
                    ? "bg-indigo-650 bg-indigo-600 hover:bg-indigo-700 text-white" 
                    : "bg-gray-105 bg-gray-100 text-gray-300 cursor-not-allowed"
                )}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== PAGE 4: REVIEW & REPORT (SINGLE PAGE CLOSED LOOP) ==================== */}
        {activeTab === 'review' && reviewReport && (
          <div className="flex-1 flex flex-col bg-slate-55 bg-slate-50 overflow-hidden h-full">
            
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5 pb-20 no-scrollbar">
              
              {/* REVIEW INTRO CARD */}
              <div className="bg-gradient-to-tr from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100/60 shadow-sm relative overflow-hidden">
                <div className="absolute -top-3 -right-3 w-16 h-16 bg-white/40 rounded-full blur-xl" />
                
                <div className="flex justify-between items-start mb-2.5">
                  <div className="space-y-0.5">
                    <span className="text-[10px] bg-indigo-100 text-indigo-805 text-indigo-800 px-2 py-0.5 rounded-full font-bold">
                      复盘摘要
                    </span>
                    <h3 className="text-base font-black text-gray-900 mt-1">先看重点，再查看完整点评</h3>
                  </div>
                  
                  {/* Huge score circle */}
                  <div className="bg-indigo-600 text-white rounded-2xl px-3 py-2 text-center shadow">
                    <p className="text-xs text-indigo-100 leading-none">综合分</p>
                    <p className="text-xl font-black leading-tight">{reviewScore}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  先抓住本轮最重要的亮点和改进建议，再结合完整内容继续复盘。
                </p>
              </div>

              {/* SECTION 1: 5 CORE SALES DIMENSIONS */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold text-indigo-900 tracking-wider uppercase flex items-center space-x-2">
                  <BrainCircuit className="w-4 h-4 text-indigo-600" />
                  <span>🔍 核心维度表现拆解 (结构化点评)</span>
                </h4>

                <div className="space-y-4">
                  {/* HEART: ❤️ 共情感受 */}
                  <div className="bg-white rounded-xl p-4.5 p-4 border border-gray-100 shadow-sm space-y-3">
                    <div className="flex items-center space-x-2 text-rose-500">
                      <Heart className="w-4.5 h-4.5 fill-rose-100" />
                      <h5 className="text-xs font-black text-gray-900">1. ❤️ 共情感受</h5>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      <div className="bg-green-50/50 p-2.5 rounded-lg border border-green-150 text-[11px] leading-relaxed">
                        <strong className="text-green-700 block mb-0.5">✓ 有做到的点</strong>
                        <p className="text-gray-600">{reviewReport.points.empathy.achieved}</p>
                      </div>
                      <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-150 text-[11px] leading-relaxed">
                        <strong className="text-amber-700 block mb-0.5">! 可以参考提示的点</strong>
                        <p className="text-gray-600">{reviewReport.points.empathy.recommendation}</p>
                      </div>
                    </div>
                  </div>

                  {/* LOCATION: 📍 细化场景 */}
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
                    <div className="flex items-center space-x-2 text-indigo-500">
                      <MapPin className="w-4.5 h-4.5 fill-indigo-100" />
                      <h5 className="text-xs font-black text-gray-900">2. 📍 细化场景</h5>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      <div className="bg-green-50/50 p-2.5 rounded-lg border border-green-150 text-[11px] leading-relaxed">
                        <strong className="text-green-700 block mb-0.5">✓ 有做到的点</strong>
                        <p className="text-gray-600">{reviewReport.points.scene.achieved}</p>
                      </div>
                      <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-150 text-[11px] leading-relaxed">
                        <strong className="text-amber-700 block mb-0.5">! 可以参考提示的点</strong>
                        <p className="text-gray-600">{reviewReport.points.scene.recommendation}</p>
                      </div>
                    </div>
                  </div>

                  {/* RUNNING: 🏃 细化行为 */}
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
                    <div className="flex items-center space-x-2 text-emerald-500">
                      <Activity className="w-4.5 h-4.5" />
                      <h5 className="text-xs font-black text-gray-900">3. 🏃 细化行为</h5>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      <div className="bg-green-50/50 p-2.5 rounded-lg border border-green-150 text-[11px] leading-relaxed">
                        <strong className="text-green-700 block mb-0.5">✓ 有做到的点</strong>
                        <p className="text-gray-600">{reviewReport.points.behavior.achieved}</p>
                      </div>
                      <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-150 text-[11px] leading-relaxed">
                        <strong className="text-amber-700 block mb-0.5">! 可以参考提示的点</strong>
                        <p className="text-gray-600">{reviewReport.points.behavior.recommendation}</p>
                      </div>
                    </div>
                  </div>

                  {/* MESSAGE: 🗣️ 细化感受 */}
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
                    <div className="flex items-center space-x-2 text-sky-505 text-sky-500">
                      <MessageSquare className="w-4.5 h-4.5 fill-sky-100" />
                      <h5 className="text-xs font-black text-gray-900">4. 🗣️ 细化感受</h5>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      <div className="bg-green-50/50 p-2.5 rounded-lg border border-green-150 text-[11px] leading-relaxed">
                        <strong className="text-green-700 block mb-0.5">✓ 有做到的点</strong>
                        <p className="text-gray-600">{reviewReport.points.feeling.achieved}</p>
                      </div>
                      <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-150 text-[11px] leading-relaxed">
                        <strong className="text-amber-700 block mb-0.5">! 可以参考提示的点</strong>
                        <p className="text-gray-600">{reviewReport.points.feeling.recommendation}</p>
                      </div>
                    </div>
                  </div>

                  {/* ALERT: ⚠️ 细化后果 */}
                  <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
                    <div className="flex items-center space-x-2 text-orange-500">
                      <AlertTriangle className="w-4.5 h-4.5" />
                      <h5 className="text-xs font-black text-gray-900">5. ⚠️ 细化后果</h5>
                    </div>
                    
                    <div className="space-y-2 mt-2">
                      <div className="bg-green-50/50 p-2.5 rounded-lg border border-green-150 text-[11px] leading-relaxed">
                        <strong className="text-green-700 block mb-0.5">✓ 有做到的点</strong>
                        <p className="text-gray-600">{reviewReport.points.consequence.achieved}</p>
                      </div>
                      <div className="bg-amber-50/50 p-2.5 rounded-lg border border-amber-150 text-[11px] leading-relaxed">
                        <strong className="text-amber-700 block mb-0.5">! 可以参考提示的点</strong>
                        <p className="text-gray-600">{reviewReport.points.consequence.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* SECTION 2: GOLDEN WORDS REFERENCE (💡 提示话术参考) */}
              <div className="bg-gradient-to-tr from-slate-900 via-slate-800 to-indigo-950 rounded-2xl p-5 text-white shadow-lg space-y-4">
                <div className="flex items-center space-x-2 text-yellow-300">
                  <Zap className="w-5 h-5 fill-yellow-300" />
                  <h4 className="text-xs font-black uppercase tracking-wider">💡 提示话术参考 (金牌话术流)</h4>
                </div>
                
                <div className="space-y-3">
                  <div className="text-[10px] text-indigo-300 font-bold bg-indigo-950/50 px-2 py-1 rounded w-fit border border-indigo-900">
                     当前切入口: {reviewReport.goldenWords.context}
                  </div>
                  
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs italic tracking-wide font-medium leading-relaxed font-sans text-yellow-50 overflow-hidden">
                     {reviewReport.goldenWords.script}
                  </div>
                  
                  <div className="text-[11px] text-slate-300 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5 space-y-1">
                     <span className="font-bold text-yellow-300 block">■ 话术核心妙处解析:</span>
                     <p>{reviewReport.goldenWords.explanation}</p>
                  </div>
                </div>
              </div>

              {/* FEEDBACK QUESTIONNAIRE ACCORDING TO RULES (完成全部三种类型才能解锁) */}
              <div className="bg-white rounded-2xl p-5 border border-indigo-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-gray-900 flex items-center space-x-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-600" />
                    <span>对练反馈调查问卷</span>
                  </h4>
                  
                  {isSurveyUnlocked ? (
                    <span className="text-[10px] bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-bold flex items-center space-x-1">
                      <Unlock className="w-3 h-3" />
                      <span>已解锁</span>
                    </span>
                  ) : (
                    <span className="text-[10px] bg-slate-100 text-slate-500 border border-slate-200 px-2 py-0.5 rounded-full font-bold flex items-center space-x-1">
                      <Lock className="w-3 h-3" />
                      <span>暂不可填写问卷</span>
                    </span>
                  )}
                </div>

                {!isSurveyUnlocked ? (
                  <div className="bg-slate-50 text-center p-4 rounded-xl space-y-2 border border-dashed border-slate-200">
                    <p className="text-xs font-bold text-gray-600">完成三种类型练习后可填写问卷</p>
                    <p className="text-[10px] text-gray-400">
                      您已通关：<span className="text-indigo-600 font-bold">{getCompletedPhasesCount()}/3</span>。完成幼儿、低段和高段全部练习后方能解锁反馈评比。
                    </p>
                  </div>
                ) : surveySubmitted ? (
                  <div className="bg-green-50 text-green-700 text-center p-4 rounded-xl border border-green-200 flex flex-col justify-center items-center space-y-1">
                     <CheckCircle className="w-8 h-8 fill-green-100 mb-1" />
                     <p className="text-xs font-bold">已提交反馈问卷</p>
                     <p className="text-[10px]">感谢您的真实反馈，我们将继续打磨 AI 模型表现！</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                     <p className="text-[11px] text-gray-400">请对本次 AI 的模拟真实度 & 话术实用性打分：</p>
                     
                     {/* Rating Star Selection */}
                     <div className="flex items-center justify-center space-x-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                           <button 
                             key={star} 
                             onClick={() => setSurveyRating(star)}
                             className="p-1 focus:outline-none"
                           >
                              <Award className={cn(
                                "w-7 h-7 transition-all duration-150",
                                surveyRating >= star ? "text-yellow-405 text-yellow-400 fill-yellow-400 scale-110" : "text-gray-200 hover:text-yellow-200"
                              )} />
                           </button>
                        ))}
                     </div>

                     <textarea
                       value={surveyText}
                       onChange={(e) => setSurveyText(e.target.value)}
                       placeholder="写下关于黄金话术或者焦虑家长的对练意见..."
                       className="w-full bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-xs focus:bg-white focus:outline-none font-medium h-20"
                     />

                     <button
                       onClick={handleSurveySubmit}
                       className="w-full bg-indigo-605 bg-indigo-600 text-white hover:bg-indigo-700 font-black text-xs py-2.5 rounded-xl transition-all shadow"
                     >
                       提交反馈
                     </button>
                  </div>
                )}
              </div>

              {/* FOOTER FOOTNOTES (DECLARATION) */}
              <p className="text-[10px] text-gray-400 text-center tracking-wide mt-2">
                以上内容由 AI 业务大模型生成，仅供练习复盘参考。
              </p>
            </div>

            {/* FIXED BOTTOM ACTION BAR */}
            <div className="bg-white border-t border-gray-100 p-3 flex items-center justify-between space-x-3 shadow-lg shrink-0">
              <button
                onClick={handleOpenStart}
                className="flex-1 bg-indigo-600 hover:bg-indigo-750 hover:bg-indigo-700 text-white font-extrabold text-xs py-3.5 rounded-xl transition-all shadow-md text-center cursor-pointer"
              >
                继续练习
              </button>
              <button
                onClick={() => {
                  setActiveTab('home');
                  setCurrentSessionId(null);
                }}
                className="flex-1 bg-gray-100 hover:bg-gray-150 hover:bg-gray-200 text-gray-700 font-extrabold text-xs py-3.5 rounded-xl transition-all text-center cursor-pointer"
              >
                返回会话
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ==================== SELECT PHASE POPUP MODAL ==================== */}
      <AnimatePresence>
        {showSelectModal && (
          <div className="fixed inset-0 z-[100] flex items-end justify-center">
            
            {/* Dark background overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSelectModal(false)}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Body sliding up */}
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="bg-white rounded-t-3xl w-full max-w-[460px] pb-8 pt-5 px-4 space-y-5 relative z-10 shadow-3xl"
            >
              
              {/* Top Handle bar */}
              <div className="w-10 h-1.5 bg-gray-25 bg-gray-200 rounded-full mx-auto" />

              <div className="flex justify-between items-start">
                <div className="space-y-0.5">
                  <h3 className="text-sm font-black text-gray-900">选择练习阶段</h3>
                  <p className="text-[11px] text-gray-400">根据当前针对的目标客户年龄段选择练习内容匹配难度。</p>
                </div>
                
                <button 
                  onClick={() => setShowSelectModal(false)}
                  className="p-1 -mr-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* OP-LIST */}
              <div className="space-y-3">
                {PHASES.map((p) => {
                  const isSelected = selectedPhase?.id === p.id;
                  const isCompleted = sessions.some(s => s.phaseId === p.id && s.isCompleted);
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedPhase(p)}
                      className={cn(
                        "p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center space-x-3",
                        isSelected 
                          ? "border-indigo-600 bg-indigo-50/20 shadow-sm" 
                          : "border-gray-100 hover:border-gray-25 bg-white"
                      )}
                    >
                      <span className={cn(
                        "text-xs font-black w-8 h-8 rounded-full flex items-center justify-center shrink-0 border shadow-sm",
                        p.badgeColor
                      )}>
                        {p.badge}
                      </span>
                      
                      <div className="flex-1 min-w-0">
                         <div className="flex items-center space-x-2">
                           <p className="text-xs font-black text-gray-800">{p.name}</p>
                           {isCompleted && (
                             <span className="text-[8px] font-black bg-indigo-100 text-indigo-700 px-1 py-0.5 rounded leading-none">
                               已通关
                             </span>
                           )}
                         </div>
                         <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed truncate">
                           {p.desc}
                         </p>
                      </div>

                      {/* Check radio */}
                      <div className={cn(
                        "w-4.5 h-4.5 rounded-full border-2 flex items-center justify-center shrink-0",
                        isSelected ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-300"
                      )}>
                        {isSelected && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ACTION BAR */}
              <div className="flex items-center justify-end space-x-4 pt-2">
                <button
                  onClick={() => setShowSelectModal(false)}
                  className="text-xs font-bold text-gray-500 hover:text-gray-800 transition-colors py-2 px-1 cursor-pointer"
                >
                  取消
                </button>
                <button
                  onClick={handleConfirmStartPractice}
                  className="bg-indigo-600 hover:bg-indigo-750 hover:bg-indigo-700 text-white font-extrabold text-xs py-2.5 px-6 rounded-xl transition-all shadow cursor-pointer"
                >
                  确认开始练习
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
