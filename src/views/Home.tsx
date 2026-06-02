import { useState, useEffect, ReactNode, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Users2,
  Layers, 
  TrendingUp, 
  Cpu, 
  Calendar as CalendarIcon, 
  ChevronRight,
  Wallet,
  ArrowUpCircle,
  Award,
  Target,
  X,
  Flag,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Activity,
  Sparkles,
  Search,
  MessageSquare,
  Clock,
  ListTodo,
  Check,
  Star,
  Lightbulb,
  Copy,
  Mic,
  Send,
  Maximize2,
  Minimize2,
  Image
} from 'lucide-react';
import { View, Member } from '../types';
import { cn } from '../lib/utils';

interface HomeProps {
  onNavigate: (view: View, data?: any) => void;
}

const getSleepDays = (member: Member): number => {
  if (member.sleepDuration === '3-6个月') return 120;
  if (member.sleepDuration === '6-12个月') return 240;
  if (member.sleepDuration === '12个月以上') return 400;
  return 90;
};

const getStudiedCoursesStr = (member: Member): string => {
  if (member.studiedCourses && member.studiedCourses.length > 0) {
    return member.studiedCourses.join('、');
  }
  if (member.nickname === '赵敏') return '实践班、180父母训练营';
  if (member.nickname === '韩梅梅') return '19.9、绽放班';
  return '19.9';
};

const getHighIntentTag = (member: Member): string => {
  if (member.nickname === '王小丽') return '参加过公益沙龙';
  if (member.nickname === '肖晓') return '看课时长>60分钟';
  if (member.id === '3') return '超时未付款';
  if (member.id === '4') return '报名后退款';
  if (member.id === '5') return '看课时长>60分钟';
  if (member.id === '6') return '超时未付款';
  if (member.id === '7') return '参加过公益沙龙';
  if (member.id === '8') return '看课时长>60分钟';
  const tags = [
    '参加过公益沙龙',
    '超时未付款',
    '报名后退款',
    '看课时长>30分钟',
    '看课时长>60分钟'
  ];
  const idx = (member.nickname || '').charCodeAt(0) % tags.length;
  return tags[idx] || '参加过公益沙龙';
};

export default function Home({ onNavigate }: HomeProps) {
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showPlanningModal, setShowPlanningModal] = useState(false);
  const [annualGoals, setAnnualGoals] = useState<any>(null);
  const [planningStep, setPlanningStep] = useState(1); // 1: Form, 2: Result
  const [planningAccepted, setPlanningAccepted] = useState(false);
  const [planningAnswers, setPlanningAnswers] = useState<Record<number, string>>({});

  const [monthlyTodos, setMonthlyTodos] = useState<any>(null);
  const [todosExpanded, setTodosExpanded] = useState(false);
  const [examPlanConfirmed, setExamPlanConfirmed] = useState(false);

  const [members, setMembers] = useState<Member[]>([]);
  const [activeSubLayer, setActiveSubLayer] = useState<string>('高意向');

  // Conversation and custom AI identification area states
  const [memberChats, setMemberChats] = useState<Record<string, any>>(() => {
    const stored = localStorage.getItem('member_chats');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return {};
  });

  const [userTypingText, setUserTypingText] = useState<Record<string, string>>({});
  const [isMicRecording, setIsMicRecording] = useState<Record<string, boolean>>({});
  
  // Temporary interactive edit fields per member active chat session
  const [tempMemberProblems, setTempMemberProblems] = useState<Record<string, string[]>>({});
  const [tempGrade, setTempGrade] = useState<Record<string, string>>({});
  const [tempEmotions, setTempEmotions] = useState<Record<string, string[]>>({});
  const [fullscreenMemberId, setFullscreenMemberId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('member_chats', JSON.stringify(memberChats));
  }, [memberChats]);

  // Lazy chat message getter
  const getMemberChat = (memberId: string) => {
    if (memberChats[memberId]) {
      return memberChats[memberId];
    }
    return {
      memberId,
      messages: [
        {
          id: 'init-' + memberId,
          sender: 'ai',
          text: `请语音或文字描述该学员的：
① 孩子问题
② 孩子年龄和在校情况
③ 家庭的基本情况
我会帮你生成精准跟进策略~`,
          time: '刚刚'
        }
      ],
      confirmedSummary: null,
      currentRecognized: null,
      status: 'idle'
    };
  };

  const handleUserTyping = (memberId: string, val: string) => {
    setUserTypingText(prev => ({
      ...prev,
      [memberId]: val
    }));
  };

  const handleToggleTempProblem = (memberId: string, prob: string) => {
    setTempMemberProblems(prev => {
      const current = prev[memberId] || [];
      const updated = current.includes(prob) 
        ? current.filter((p: string) => p !== prob) 
        : [...current, prob];
      return { ...prev, [memberId]: updated };
    });
  };

  const handleSetTempGrade = (memberId: string, grade: string) => {
    setTempGrade(prev => ({
      ...prev,
      [memberId]: grade
    }));
  };

  const handleToggleTempEmotion = (memberId: string, emotion: string) => {
    setTempEmotions(prev => {
      const current = prev[memberId] || [];
      const updated = current.includes(emotion) 
        ? current.filter((e: string) => e !== emotion) 
        : [...current, emotion];
      return { ...prev, [memberId]: updated };
    });
  };

  const extractFieldsFromInput = (text: string) => {
    const problems: string[] = [];
    if (text.includes('拖') || text.includes('慢') || text.includes('磨蹭') || text.includes('拖延') || text.includes('磨迹') || text.includes('墨迹') || text.includes('写作业') || text.includes('不爱做作业')) problems.push('拖拉');
    if (text.includes('厌学') || text.includes('不想上学') || text.includes('不想去上课') || text.includes('学不下') || text.includes('学不进') || text.includes('排斥学习')) problems.push('厌学');
    if (text.includes('对抗') || text.includes('不理') || text.includes('顶嘴') || text.includes('冲突') || text.includes('吵架') || text.includes('犟') || text.includes('倔')) problems.push('对抗');
    if (text.includes('心态') || text.includes('负面') || text.includes('消极') || text.includes('气馁') || text.includes('难受') || text.includes('自卑')) problems.push('负面心态');
    if (text.includes('游戏') || text.includes('手机') || text.includes('电脑') || text.includes('网络') || text.includes('迷恋') || text.includes('看电视') || text.includes('上网')) problems.push('游戏沉迷');
    if (text.includes('社交') || text.includes('朋友') || text.includes('不合群') || text.includes('同学') || text.includes('同伴') || text.includes('关系差')) problems.push('社交问题');

    if (problems.length === 0) problems.push('拖拉');

    let grade = '小一';
    if (text.includes('一年级') || text.includes('小一')) grade = '小一';
    else if (text.includes('二年级') || text.includes('小二')) grade = '小二';
    else if (text.includes('三年级') || text.includes('小三')) grade = '小三';
    else if (text.includes('四年级') || text.includes('小四')) grade = '小四';
    else if (text.includes('五年级') || text.includes('小五')) grade = '小五';
    else if (text.includes('六年级') || text.includes('小六')) grade = '小六';
    else if (text.includes('初一') || text.includes('七年级') || text.includes('初中')) grade = '初一';
    else if (text.includes('初二') || text.includes('八年级')) grade = '初二';
    else if (text.includes('初三') || text.includes('九年级')) grade = '初三';
    else if (text.includes('高一')) grade = '高一';
    else if (text.includes('高二')) grade = '高二';
    else if (text.includes('高三')) grade = '高三';

    const emotions: string[] = [];
    if (text.includes('冷漠') || text.includes('不管') || text.includes('冷淡') || text.includes('不闻不问')) emotions.push('冷漠');
    if (text.includes('暴躁') || text.includes('吼他') || text.includes('生气') || text.includes('情绪崩溃') || text.includes('吼叫') || text.includes('骂他')) emotions.push('暴躁');
    if (text.includes('焦虑') || text.includes('愁') || text.includes('急') || text.includes('失眠') || text.includes('着急')) emotions.push('焦虑');
    if (text.includes('温和') || text.includes('客气') || text.includes('好好') || text.includes('平静') || text.includes('温柔')) emotions.push('温和');
    if (text.includes('理性') || text.includes('理智') || text.includes('讲道理') || text.includes('科学')) emotions.push('理性');

    if (emotions.length === 0) emotions.push('焦虑');

    return { problems, grade, emotions };
  };

  const generateInteractiveFollowupStrategy = (problems: string[], grade: string, emotions: string[], nickname: string) => {
    const probStr = problems.length > 0 ? problems.join('和') : '学业行为卡点';
    const emoStr = emotions.length > 0 ? emotions.join('加上') : '略显焦虑';
    return `💡 **AI 专属高成效定制跟进策略 [已锁定 ${nickname} 的家长情况]**：

孩子当前处于 **${grade}** 重大成长过渡期，核心问题包含 **${probStr}**。看家长自陈情绪当前处于 **${emoStr}** 状态，存在典型的伴学冲突和方法真空。

**🎯 【核心干预三部曲】**：
1. **家长生理阻记卸载**：
   告诉家长孩子 **${probStr}** 在生理化学上主要是大脑有意注意损耗和前额叶多巴胺受阻，而不是孩子成心跟父母报复。卸荷家长的道德嫌恶与暴躁情绪，是建立新习惯的前提！
2. **极弱摩擦带练契约**：
   设计每日一卡点带练（仅10分钟），完成后给孩子正向零食或代币反馈。陪伴督导协助分析大脑波形对比（针对家长嫌繁琐情绪提供无脑减负帮扶）。
3. **专家物理引流破壳**：
   建议跟合伙人协同，切入物理高科技脑电设备2.0，唤醒孩子探秘自主感，消解无聊低品质说教，平稳跨越摩擦危机。`;
  };

  const handleSendMessage = (memberId: string, text: string) => {
    if (!text.trim()) return;

    const chat = getMemberChat(memberId);
    
    const userMsg = {
      id: 'msg-user-' + Date.now(),
      sender: 'user' as const,
      text,
      time: '刚刚'
    };

    const updatedMessages = [...chat.messages, userMsg];
    setUserTypingText(prev => ({ ...prev, [memberId]: '' }));

    setMemberChats(prev => ({
      ...prev,
      [memberId]: {
        ...chat,
        messages: updatedMessages,
        status: chat.confirmedSummary ? 'replying' : 'recognizing'
      }
    }));

    if (chat.confirmedSummary) {
      // If already confirmed summary, offer conversational feedback
      setTimeout(() => {
        const targetMember = members.find(m => m.id === memberId);
        const nickname = targetMember?.nickname || '';
        const grade = chat.confirmedSummary?.grade || '该阶段';
        const pbs = chat.confirmedSummary?.problems?.join('、') || '行为卡点';

        const replyText = `💬 **AI 智慧伴学对话 [针对学员 ${nickname} 家长：${chat.confirmedSummary.parentEmotion?.join('、')} / 孩子：${pbs}]**：
您的反馈“${text}”我已充分记录。

针对孩子读 **${grade}** 产生的这种摩擦，最好的应对公式是：**“接纳情绪 + 极简化指令”**。
- **话术引导**：‘姐，咱孩子挺聪明的，大脑爆发力很强，只是一写作业前额叶容易缺能。咱们别催他，晚点我带着孩子来解读下他的客观脑波谱对比。’
- **配套行动**：建议安排辅导老师给孩子发送“7天闭环新版本高强飞车特权”，极力唤起他的好胜心，从物理脑神经端切入。`;

        setMemberChats(prev => ({
          ...prev,
          [memberId]: {
            ...chat,
            messages: [...updatedMessages, {
              id: 'msg-ai-custom-' + Date.now(),
              sender: 'ai' as const,
              text: replyText,
              time: '刚刚'
            }],
            status: 'idle'
          }
        }));
      }, 1200);
    } else {
      // Need to run recognition
      setTimeout(() => {
        const { problems, grade, emotions } = extractFieldsFromInput(text);

        // Update active temp fields
        setTempMemberProblems(prev => ({ ...prev, [memberId]: problems }));
        setTempGrade(prev => ({ ...prev, [memberId]: grade }));
        setTempEmotions(prev => ({ ...prev, [memberId]: emotions }));

        const probText = problems.join('、');
        const emoText = emotions.join('、');

        const aiText = `🎯 **AI 极速识别分析成功**！
基于您的描述，大脑后台为您提取了关键标签：
• **孩子问题**：${probText || '未识别'}
• **孩子年级**：${grade}
• **家长情绪**：${emoText || '理性'}

您可以在下面对这些字段进行人工校准，核对无误后点击**确认保存**，我将同步置顶档案至最高优先级，并极速开启专属跟进干预方案：`;

        const aiMsg = {
          id: 'msg-ai-rec-' + Date.now(),
          sender: 'ai' as const,
          text: aiText,
          time: '刚刚',
          isInteractiveRecognized: true
        };

        setMemberChats(prev => ({
          ...prev,
          [memberId]: {
            ...chat,
            messages: [...updatedMessages, aiMsg],
            currentRecognized: { problems, grade, parentEmotion: emotions },
            status: 'idle'
          }
        }));
      }, 1200);
    }
  };

  const handleSimulateMic = (memberId: string) => {
    const isRecordingNow = isMicRecording[memberId];

    if (isRecordingNow) {
      // Stop
      setIsMicRecording(prev => ({ ...prev, [memberId]: false }));
      
      const targetMember = members.find(m => m.id === memberId);
      const nickname = targetMember?.nickname || '';
      let text = "这孩子快读六年级了，做事特别拖拉，今天快九点了还没写完。而且跟妈妈叛逆起冲突对抗，不爱学习迷上了玩游戏手机。家长十分暴躁。";
      
      if (nickname === '王小丽') {
        text = "孩子目前初二了，脾气挺倔、倔强对抗，很不爱做作业，天天看手机迷上玩游戏。妈妈现在很焦虑，急死了。";
      } else if (nickname === '肖晓') {
        text = "小孩五年级了。在学校和人社交处得挺差的，孩子在家里有一些悲观、负面的消极心态。夫妻俩平时沟通冷漠，不太爱管。";
      } else if (nickname === '李丽') {
        text = "孩子一年级，拖延走神得挺严重，写字总是磨磨蹭蹭的。虽然我努力温和理性沟通，其实我暗暗有些高度焦虑。";
      }

      handleSendMessage(memberId, text);
    } else {
      // Start
      setIsMicRecording(prev => ({ ...prev, [memberId]: true }));
      setUserTypingText(prev => ({ ...prev, [memberId]: '正在模拟语音录入中... 🎙' }));

      // Automatically terminate recording after 1.8s
      setTimeout(() => {
        setIsMicRecording(prev => {
          if (prev[memberId]) {
            setTimeout(() => {
              const targetMember = members.find(m => m.id === memberId);
              const nickname = targetMember?.nickname || '';
              let text = "这孩子快读六年级了，做事特别拖拉，今天快九点了还没写完。而且跟妈妈叛逆起冲突对抗，不爱学习迷上了玩游戏手机。家长十分暴躁。";
              
              if (nickname === '王小丽') {
                text = "孩子目前初二了，脾气挺倔、倔强对抗，很不爱做作业，天天看手机迷上玩游戏。妈妈现在很焦虑，急死了。";
              } else if (nickname === '肖晓') {
                text = "小孩五年级了。在学校和人社交处得挺差的，孩子在家里有一些悲观、负面的消极心态。夫妻俩平时沟通冷漠，不太爱管。";
              } else if (nickname === '李丽') {
                text = "孩子一年级，拖延走神得挺严重，写字总是磨磨蹭蹭的。虽然我努力温和理性沟通，其实我暗暗有些高度焦虑。";
              }
              handleSendMessage(memberId, text);
            }, 100);
            return { ...prev, [memberId]: false };
          }
          return prev;
        });
      }, 1800);
    }
  };

  const handleImageUpload = (memberId: string, event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileName = file.name;
    const textMsg = `📸 [已上传微信聊天截图: ${fileName}]`;

    const chat = getMemberChat(memberId);
    
    const userMsg = {
      id: 'msg-user-img-' + Date.now(),
      sender: 'user' as const,
      text: textMsg,
      time: '刚刚'
    };

    const updatedMessages = [...chat.messages, userMsg];
    
    setUserTypingText(prev => ({ ...prev, [memberId]: '' }));

    setMemberChats(prev => ({
      ...prev,
      [memberId]: {
        ...chat,
        messages: updatedMessages,
        status: 'recognizing'
      }
    }));

    setTimeout(() => {
      let textContent = "这孩子快读初一了，做事特别拖延，玩手机非常沉迷。家长感到极度焦虑无助。";
      const targetMember = members.find(m => m.id === memberId);
      const nickname = targetMember?.nickname || '';
      if (nickname === '赵敏') {
        textContent = "孩子上一年级，学习拖拖拉拉的，老是要家长催。妈妈感到冷漠或焦虑交织。";
      } else if (nickname === '韩梅梅') {
        textContent = "初二阶段，对抗心重不爱学习，天天抱着手机玩游戏，跟家长对抗、不听话。家长现在容易暴躁。";
      } else if (nickname === '李丽') {
        textContent = "孩子今年上高一，开始有明显的厌学消极心态。家长目前希望能温柔一些，但依旧表现焦虑。";
      } else if (nickname === '王小丽') {
        textContent = "初二阶段，玩游戏沉迷，逃避写作业。家长极度焦虑。";
      } else if (nickname === '肖晓') {
        textContent = "五年级负面心态，游戏沉迷。家长表现冷漠。";
      }

      const { problems, grade, emotions } = extractFieldsFromInput(textContent);

      setTempMemberProblems(prev => ({ ...prev, [memberId]: problems }));
      setTempGrade(prev => ({ ...prev, [memberId]: grade }));
      setTempEmotions(prev => ({ ...prev, [memberId]: emotions }));

      const probText = problems.join('、');
      const emoText = emotions.join('、');

      const aiText = `🎯 **AI 极速识别分析成功（已完成对您上传的微信聊天截图解析）**！
基于截图中的沟通语境，我们为您高效提取了关键标签：
• **孩子问题**：${probText || '未识别'}
• **孩子年级**：${grade}
• **家长情绪**：${emoText || '理性'}

您能在此进行最后的微调。核对无误后点击**确认保存**，我将同步置顶档案至最高优先级，并极速开启专属跟进干预方案：`;

      const aiMsg = {
        id: 'msg-ai-rec-' + Date.now(),
        sender: 'ai' as const,
        text: aiText,
        time: '刚刚',
        isInteractiveRecognized: true
      };

      setMemberChats(prev => ({
        ...prev,
        [memberId]: {
          ...chat,
          messages: [...updatedMessages, aiMsg],
          currentRecognized: { problems, grade, parentEmotion: emotions },
          status: 'idle'
        }
      }));
    }, 1200);

    event.target.value = '';
  };

  const handleConfirmFields = (memberId: string) => {
    const chat = getMemberChat(memberId);
    const problems = tempMemberProblems[memberId] || [];
    const grade = tempGrade[memberId] || '小一';
    const emotions = tempEmotions[memberId] || ['焦虑'];

    // Lock interactive messages in this chat session
    const updatedMessages = chat.messages.map((m: any) => {
      if (m.isInteractiveRecognized) {
        return {
          ...m,
          isConfirmed: true
        };
      }
      return m;
    });

    const targetMember = members.find(m => m.id === memberId);
    const nickname = targetMember?.nickname || '学员';

    const solutionText = generateInteractiveFollowupStrategy(problems, grade, emotions, nickname);

    const solutionMsg = {
      id: 'msg-ai-sol-' + Date.now(),
      sender: 'ai' as const,
      text: solutionText,
      time: '刚刚',
      isStrategy: true
    };

    setMemberChats(prev => ({
      ...prev,
      [memberId]: {
        ...chat,
        messages: [...updatedMessages, solutionMsg],
        confirmedSummary: { problems, grade, parentEmotion: emotions },
        currentRecognized: null
      }
    }));

    // Save actual student details back to the list and localStorage
    const updatedMembers = members.map(m => {
      if (m.id === memberId) {
        return {
          ...m,
          childGrade: grade,
          childProblem: problems
        };
      }
      return m;
    });

    setMembers(updatedMembers);
    localStorage.setItem('team_members', JSON.stringify(updatedMembers));
  };

  const handleTriggerEditFields = (memberId: string) => {
    const chat = getMemberChat(memberId);
    const p = chat.confirmedSummary?.problems || ['拖拉'];
    const g = chat.confirmedSummary?.grade || '小一';
    const e = chat.confirmedSummary?.parentEmotion || ['焦虑'];

    setTempMemberProblems(prev => ({ ...prev, [memberId]: p }));
    setTempGrade(prev => ({ ...prev, [memberId]: g }));
    setTempEmotions(prev => ({ ...prev, [memberId]: e }));

    const aiMsg = {
      id: 'msg-ai-re-edit-' + Date.now(),
      sender: 'ai' as const,
      text: `✍️ **请重新校对该家长的基本情况**。修改下方多维标签后点击确认，我将立即更新您的置顶卡片并重算转化闭环话术：`,
      time: '刚刚',
      isInteractiveRecognized: true
    };

    setMemberChats(prev => ({
      ...prev,
      [memberId]: {
        ...chat,
        messages: [...chat.messages, aiMsg],
        confirmedSummary: null
      }
    }));
  };

  const followUpMembers = members.filter(m => m.studentLayer !== '在学已付费');

  useEffect(() => {
    const loadMembers = () => {
      const stored = localStorage.getItem('team_members');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          const updated = parsed.map((m: any) => {
            if (m.nickname === '王小丽') {
              return {
                ...m,
                childGrade: undefined,
                childProblem: [],
                studentStage: undefined,
                intendedProduct: undefined,
              };
            }
            return m;
          });
          setMembers(updated);
          localStorage.setItem('team_members', JSON.stringify(updated));
          return;
        } catch (e) {}
      }
      
      const defaultMembers: Member[] = [
        {
          id: '1',
          nickname: '王小丽',
          level: 'Svip',
          timeTag: '30天内注册',
          lastActive: '2026-4-19',
          completeness: 50,
          coreProblem: '孩子休学厌学',
          revenue: 899,
          tags: ['Svip'],
          phone: '13800000001',
          watchHours: 0.1,
          noDisturb: false,
          childGrade: undefined,
          childProblem: [],
          studentStage: undefined,
          intendedProduct: undefined,
          isHighIntent: true,
          studentLayer: '高意向',
          isFocused: true
        },
        {
          id: '2',
          nickname: '肖晓',
          level: '院长',
          timeTag: '7天内到期',
          lastActive: '2026-2-03',
          completeness: 82,
          coreProblem: '孩子社交差',
          revenue: 877,
          tags: ['院长'],
          phone: '13800000002',
          watchHours: 2.0,
          noDisturb: false,
          childGrade: '小三',
          childProblem: ['社交问题'],
          studentStage: '⑥塑造课程/产品价值',
          intendedProduct: '扶小鹰',
          isHighIntent: true,
          studentLayer: '高意向',
          isFocused: true
        },
        {
          id: '3',
          nickname: '李丽',
          level: 'Plus',
          timeTag: '7天内注册',
          lastActive: '2026-1-01',
          completeness: 30,
          coreProblem: '孩子不写作业',
          revenue: 499,
          tags: ['Plus'],
          phone: '13800000003',
          watchHours: 0.5,
          noDisturb: false,
          childGrade: '小一',
          childProblem: ['拖拉'],
          studentStage: '①主动破冰',
          intendedProduct: '19.9',
          isHighIntent: false,
          studentLayer: '已绑定',
          isFocused: false
        },
        {
          id: '4',
          nickname: '张艺',
          level: '搭档',
          timeTag: '30天内到期',
          lastActive: '2025–3-08',
          completeness: 45,
          coreProblem: '孩子拖延',
          revenue: 2999,
          tags: ['搭档'],
          phone: '13800000004',
          watchHours: 0.8,
          noDisturb: false,
          childGrade: '小二',
          childProblem: ['拖拉'],
          studentStage: '② 重建情感信任',
          intendedProduct: '实践班',
          isHighIntent: false,
          studentLayer: '沉睡Plus',
          sleepDuration: '3-6个月',
          purchasedProduct: '19.9',
          isFocused: false
        },
        {
          id: '5',
          nickname: '赵敏',
          level: '超级会员',
          timeTag: '新学员',
          lastActive: '2026-5-10',
          completeness: 75,
          coreProblem: '游戏玩不停',
          revenue: 1299,
          tags: ['超级会员'],
          phone: '13911112222',
          watchHours: 12.5,
          noDisturb: false,
          childGrade: '初二',
          childProblem: ['游戏沉迷'],
          studentStage: '④家长归因',
          intendedProduct: '180父母训练营',
          isHighIntent: false,
          studentLayer: '在学已付费',
          purchasedProduct: '180父母训练营',
          studiedCourses: ['实践班', '180父母训练营'],
          isFocused: false
        },
        {
          id: '6',
          nickname: '马国庆',
          level: 'Svip',
          timeTag: '已休学',
          lastActive: '2026-3-15',
          completeness: 60,
          coreProblem: '对抗不沟通',
          revenue: 300,
          tags: ['Svip'],
          phone: '13555556666',
          watchHours: 0.25,
          noDisturb: false,
          childGrade: '初一',
          childProblem: ['对抗'],
          studentStage: '⑤ 了解停止学习原因',
          intendedProduct: '实践班',
          isHighIntent: false,
          studentLayer: '沉睡已付费',
          sleepDuration: '6-12个月',
          purchasedProduct: '19.9',
          isFocused: false
        },
        {
          id: '7',
          nickname: '陈静',
          level: 'Plus',
          timeTag: '沉睡超长',
          lastActive: '2025-01-20',
          completeness: 40,
          coreProblem: '学习不主动',
          revenue: 1500,
          tags: ['Plus'],
          phone: '13666667777',
          watchHours: 0.4,
          noDisturb: true,
          childGrade: '小五',
          childProblem: ['厌学'],
          studentStage: '⑥ 强调继续学习重要性',
          intendedProduct: '扶小鹰',
          isHighIntent: false,
          studentLayer: '沉睡已付费',
          sleepDuration: '12个月以上',
          purchasedProduct: '其他',
          isFocused: false
        },
        {
          id: '8',
          nickname: '韩梅梅',
          level: '院长',
          timeTag: '非常积极',
          lastActive: '2026-05-25',
          completeness: 90,
          coreProblem: '社交情绪差',
          revenue: 5800,
          tags: ['院长'],
          phone: '13777778888',
          watchHours: 48,
          noDisturb: false,
          childGrade: '小六',
          childProblem: ['社交问题', '负面心态'],
          studentStage: '⑥塑造课程/产品价值',
          intendedProduct: '180父母训练营',
          isHighIntent: true,
          studentLayer: '在学已付费',
          purchasedProduct: '扶小鹰',
          studiedCourses: ['19.9', '绽放班'],
          isFocused: false
        }
      ];
      setMembers(defaultMembers);
      localStorage.setItem('team_members', JSON.stringify(defaultMembers));
    };

    loadMembers();

    const confirmed = localStorage.getItem('exam_plan_confirmed') === 'true';
    setExamPlanConfirmed(confirmed);

    const data = sessionStorage.getItem('exam_plan_monthly_todos');
    if (data) {
      try {
        setMonthlyTodos(JSON.parse(data));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  useEffect(() => {
    if (members.length > 0) {
      localStorage.setItem('team_members', JSON.stringify(members));
    }
  }, [members]);

  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<'grade' | 'stage' | 'problem' | null>(null);
  const [tempProblems, setTempProblems] = useState<string[]>([]);
  const [expandedUserIds, setExpandedUserIds] = useState<{ [key: string]: boolean }>({});
  const [copiedUserId, setCopiedUserId] = useState<string | null>(null);

  const isUserHighIntent = (user: Member): boolean => {
    if (user.isHighIntent === true) return true;
    if (user.isHighIntent === false) return false;
    return user.watchHours !== undefined && user.watchHours > 0.5;
  };

  const handleToggleHighIntent = (id: string) => {
    setMembers(prev => prev.map(m => {
      if (m.id === id) {
        const current = isUserHighIntent(m);
        return {
          ...m,
          isHighIntent: !current
        };
      }
      return m;
    }));
  };

  const handleUpdateUserField = (id: string, field: 'intendedProduct' | 'childGrade' | 'studentStage' | 'childProblem', value: any) => {
    setMembers(prev => prev.map(m => {
      if (m.id === id) {
        return {
          ...m,
          [field]: value
        };
      }
      return m;
    }));
  };

  const toggleExpand = (id: string) => {
    setExpandedUserIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleCopyText = (text: string, userId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedUserId(userId);
    setTimeout(() => {
      setCopiedUserId(null);
    }, 2000);
  };

  const generateFollowupScript = (user: Member): string => {
    const nickname = user.nickname || '家长';
    const grade = user.childGrade || '孩子';
    const problems = user.childProblem && user.childProblem.length > 0 ? user.childProblem.join('、') : '';
    const product = user.intendedProduct || '19.9';
    
    const hasProcrastination = problems.includes('拖') || problems.includes('延') || problems.includes('磨蹭') || problems.includes('慢') || problems.includes('注意力') || problems.includes('走神') || problems.includes('习惯') || problems.includes('认真') || problems.includes('听拉') || problems.includes('拖拉');
    const hasRebellion = problems.includes('对抗') || problems.includes('叛逆') || problems.includes('逆反');
    const hasGame = problems.includes('游戏') || problems.includes('手机') || problems.includes('网络') || problems.includes('沉迷');
    const hasNegative = problems.includes('负面') || problems.includes('心态') || problems.includes('情绪');
    const hasSocial = problems.includes('社交') || problems.includes('人际') || problems.includes('学校') || problems.includes('同伴') || problems.includes('问题');
    const hasAntiStudy = problems.includes('厌学') || problems.includes('不爱学习') || problems.includes('排斥');

    if (hasProcrastination) {
      if (product === '19.9') {
        return `【习惯提升话术】${nickname}，得知孩子上${grade}了，写作业有些拖拉磨蹭。其实这个年级的习惯非常关键。我们下周刚好有一期19.9元父母习惯破局营，两星期的陪伴式带练，专门针对写作业慢、拖延等问题。特别推荐您花一包烟钱报名学习，我会全程指导您帮孩子建立自驱力！`;
      } else if (product === '扶小鹰') {
        return `【扶小鹰推荐话术】${nickname}，孩子上${grade}写作业拖拉磨蹭，很多时候是底层的专注力、计划感较弱。我们的智能教育硬件「扶小鹰」能够以游戏化的方式科学唤醒专注力并引导孩子自我管理，特别适合这个阶段的孩子，现在订购还有专属1v1诊断服务呢！`;
      } else {
        return `【自驱跟进话术】${nickname}，孩子上${grade}，写作业拖延会严重影响接下来的学习节奏。我们专门针对自驱力培养的「${product}」下周开班，能够帮孩子从根本上解决内驱力不足、拖延磨蹭等症状，建议尽早加入噢！`;
      }
    }

    if (hasAntiStudy) {
      return `【学习动力话术】${nickname}，孩子读${grade}出现对学习排斥、厌学的情绪，家长千万别硬逼。这通常是孩子在学习中缺乏“胜任感”。我们下期专门讲动作方法、重建孩子学习信心的「${product}」对解决这种卡点非常有效，建议给孩子一个改变的契机。`;
    }

    if (hasRebellion) {
      return `【沟通破冰话术】${nickname}，孩子上${grade}正处于敏感期，容易对抗和逆反。硬碰硬只会让距离越来越远。咱们的「${product}」有完整的家庭沟通黄金法则和情绪管理方案，很多家长学完后孩子都变得愿意倾听、主动分享了，诚邀您一起来体验！`;
    }

    if (hasGame) {
      return `【游戏管理话术】${nickname}，孩子在${grade}对手机和游戏有些沉迷，这后面往往折射出孩子在现实中缺乏归属感或价值感。咱们的「${product}」提供了一套科学的屏幕管理协议和多维习惯替代法，可以有效帮孩子平稳脱敏、拉回现实，建议了解一下！`;
    }

    if (hasNegative) {
      return `【心理建设话术】${nickname}，孩子在${grade}阶段出现负面心态，这时候最需要的是家长的情感赋能 and 正向确认。我们的「${product}」有非常多落地实操的能量支持工具，带家长一起练习建立温馨良性的亲子对话场，快来一起加入吧！`;
    }

    if (hasSocial) {
      return `【社交指导话术】${nickname}，孩子在学校的社交人际和沟通表现，直接影响他的自尊 and 安全感。咱们「${product}」课程中特设了同理心培养和校园社交适应力板块，可以很好地帮这个阶段的宝贝度过社交心理关卡，真心建议您报一期学习。`;
    }

    // Fallback defaults based on products
    if (product === '19.9') {
      return `【快速促成话术】${nickname}，您看刚好下周有新一期19.9元破局营。这个低成本的体验课包含习惯自测、多节干货，还有我的一对一伴学督促。两周下来就能把孩子的问题理清，咱们可以直接扫这个码报名开启啦！`;
    } else if (product === '扶小鹰') {
      return `【扶小鹰推荐话术】${nickname}，为了更好地给${grade}的宝贝提供高专注练习，我最推荐咱们的旗舰智能伙伴「扶小鹰」，它采用科学的专注力养成法，已经助力成千上万家庭完成自驱力蜕变，越早给孩子配上效果越好。`;
    } else {
      return `【跟进话术】${nickname}，孩子正处在${grade}成长关键期，任何育儿困局越早干预效果越好。我们的「${product}」课程将系统教您如何调整亲子沟通模式、建立自律习惯。今日报名还有专属福利，期待与您一起共学！`;
    }
  };

  const handleUpdateTodoValue = (key: string, change: number, max: number) => {
    if (!monthlyTodos) return;
    const updated = { ...monthlyTodos };
    const currentValues = updated.currentValues || {};
    const currentVal = currentValues[key] !== undefined ? currentValues[key] : 0;
    const newVal = Math.max(0, Math.min(max, currentVal + change));
    
    updated.currentValues = {
      ...currentValues,
      [key]: newVal
    };
    
    setMonthlyTodos(updated);
    sessionStorage.setItem('exam_plan_monthly_todos', JSON.stringify(updated));
  };

  const [tempGoals, setTempGoals] = useState({
    points: '',
    performance: '',
    deans: '',
    partners: ''
  });

  const categories = [
    { name: '学员管理', subtitle: '我的共学圈学员', icon: Users, color: 'bg-blue-100 text-blue-600', view: 'team' as View },
    { name: '意向学员跟进', subtitle: '建立转化信任度', icon: Activity, color: 'bg-teal-100 text-teal-600', view: 'crmIntent' as View },
    { name: '沉睡PLUS跟进', subtitle: '重新唤醒沉睡PLUS', icon: Layers, color: 'bg-green-100 text-green-600', view: 'tags' as View, badge: 2 },
    { name: '团队管理', subtitle: '培养我的梯队', icon: Flag, color: 'bg-amber-100 text-amber-600', view: 'teamManageHome' as View },
    { name: '能力提升', subtitle: '个性化能力成长', icon: TrendingUp, color: 'bg-orange-100 text-orange-600', view: 'abilityImprovement' as View },
    { name: '活动中心', subtitle: '最新活动抢先知', icon: CalendarIcon, color: 'bg-blue-100 text-blue-600', view: 'activityCenter' as View, badge: 1 },
  ];

  const tasks = [
    { 
      id: '1', 
      type: '【实战播报】', 
      content: '院长您今日已完成3位获客示范！团队活力值+20%', 
      time: '2026-5-15 10:08',
      variant: 'text-blue-600'
    },
    { 
      id: '2', 
      type: '【成员预警】', 
      content: '合伙人李晓已连续3天未打卡拓客，建议进行鼓励', 
      time: '2026-5-15 13:06',
      variant: 'text-slate-500'
    },
    { 
      id: '3', 
      type: '【成功案例】', 
      content: '团队王春华成功转化1位三年级拖拉案例客户，快去总结经验', 
      time: '2026-5-15 18:09',
      variant: 'text-emerald-600'
    },
  ];

  const renderFollowUpCard = (member: Member, index: number, isFullscreen = false) => {
    const isSleepingFilterActive = member.studentLayer === '沉睡Plus' || member.studentLayer === '沉睡已付费';
    const chat = getMemberChat(member.id);
    const isRecording = isMicRecording[member.id] || false;
    const typingVal = userTypingText[member.id] || '';

    const goProfile = () => {
      const mappedMember = {
        ...member,
        coreProblem: member.childProblem?.join('、') || member.coreProblem,
        tags: member.childProblem && member.childProblem.length > 0 ? [...member.childProblem] : member.tags,
        backView: 'home'
      };
      onNavigate('profile', mappedMember);
    };

    return (
      <div 
        key={member.id} 
        className={cn(
          isFullscreen 
            ? "w-full h-full bg-white relative overflow-hidden text-left flex flex-col p-6 text-sm"
            : "w-[325px] h-auto shrink-0 bg-white rounded-3xl p-4 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md border border-gray-100 hover:border-indigo-200/95 relative overflow-hidden text-left flex flex-col justify-between transition-all"
        )}
      >
        {/* Header parts */}
        <div className="relative z-10 flex items-center justify-between pb-2.5 border-b border-gray-100 pt-0.5 shrink-0">
          <div className="flex items-center space-x-2.5 cursor-pointer flex-1 min-w-0" onClick={goProfile}>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-indigo-600 ring-2 ring-white rounded-xl flex items-center justify-center text-white font-extrabold shadow-sm overflow-hidden text-sm shrink-0">
              {member.nickname[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="font-extrabold text-gray-900 text-xs hover:text-indigo-600 transition-colors truncate max-w-[85px]">{member.nickname}</h3>
                <span className="text-[9px] bg-indigo-50 text-indigo-700 px-1.5 py-0.2 rounded-sm font-black whitespace-nowrap">
                  {member.level}
                </span>
                <span className={cn(
                  "text-[9px] font-black px-1.5 py-0.2 rounded-sm border whitespace-nowrap",
                  member.studentLayer === '高意向' && "bg-emerald-50 text-emerald-700 border-emerald-100/50",
                  member.studentLayer === '沉睡Plus' && "bg-slate-100 text-slate-700 border-slate-200/50",
                  member.studentLayer === '沉睡已付费' && "bg-slate-100 text-slate-700 border-slate-200/50",
                  member.studentLayer === '已绑定' && "bg-blue-50 text-blue-700 border-blue-100/50"
                )}>
                  {member.studentLayer}
                </span>
              </div>
              {isSleepingFilterActive && (
                <div className="text-[9px] text-rose-500 font-bold mt-0.5">
                  已沉睡{getSleepDays(member)}日
                </div>
              )}
              {member.studentLayer === '高意向' && (
                <div className="text-[9px] text-emerald-650 font-bold mt-0.5 flex items-center gap-1">
                  <span className="bg-emerald-50 text-emerald-700 px-1 py-0.2 rounded border border-emerald-150 text-[8px] font-black shadow-xs truncate max-w-[130px]">
                    {getHighIntentTag(member)}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-1 shrink-0 ml-1">
            {/* 高意向 开关 */}
            {!isSleepingFilterActive && (!isFullscreen && index >= 3) && (
              <div className="flex items-center space-x-1 bg-gray-50/55 px-1.5 py-0.5 rounded-full border border-gray-100 border-none bg-transparent">
                <span className="text-[9px] text-gray-405 font-bold">意向</span>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleHighIntent(member.id);
                  }}
                  className={cn(
                    "relative inline-flex h-3 w-[26px] shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                    isUserHighIntent(member) ? "bg-blue-600" : "bg-gray-200"
                  )}
                >
                  <span
                    className={cn(
                      "pointer-events-none inline-block h-2 w-2 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
                      isUserHighIntent(member) ? "translate-x-3.5" : "translate-x-0"
                    )}
                  />
                </button>
              </div>
            )}

            {/* 全屏 / 缩小 按钮 */}
            <button
               onClick={(e) => {
                 e.stopPropagation();
                 if (isFullscreen) {
                   setFullscreenMemberId(null);
                 } else {
                   setFullscreenMemberId(member.id);
                 }
               }}
               className="p-1.5 bg-slate-50 hover:bg-slate-100/90 text-gray-600 border border-gray-200/85 rounded-xl flex items-center justify-center transition-all active:scale-90 shrink-0 cursor-pointer shadow-xs"
               title={isFullscreen ? "缩小" : "全屏"}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5 text-indigo-555 shrink-0" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5 text-indigo-555 shrink-0" />
              )}
            </button>
          </div>
        </div>

        {/* 1) Fixed 置顶 summary area (if confirmed) */}
        {chat.confirmedSummary && (
          <div className="mt-2 bg-gradient-to-r from-amber-50 to-orange-50/40 border border-amber-150/70 rounded-2xl px-2.5 py-1.5 flex items-center justify-between text-left shrink-0 shadow-xs">
            <div className="text-[9.5px] leading-relaxed text-amber-900 font-black font-sans flex-1">
              <span className="bg-amber-100 text-amber-850 text-[8.5px] font-black px-1 py-0.5 rounded mr-1 shadow-xs border border-amber-200/55 shrink-0">
                📌 档案置顶
              </span>
              年级：<span className="text-gray-800">{chat.confirmedSummary.grade}</span> | 
              情绪：<span className="text-gray-800">{chat.confirmedSummary.parentEmotion?.join('、')}</span> | 
              痛点：<span className="text-gray-800">{chat.confirmedSummary.problems?.join('、')}</span>
            </div>
            <button 
              type="button" 
              onClick={(e) => {
                e.stopPropagation();
                handleTriggerEditFields(member.id);
              }} 
              className="text-[9.5px] text-indigo-600 hover:text-indigo-800 font-black flex items-center border border-indigo-200 hover:bg-white px-2 py-0.5 rounded-lg shrink-0 transition-all cursor-pointer bg-white shadow-xs"
            >
              修改
            </button>
          </div>
        )}

        {/* 2) Chat Messages list */}
        <div 
          className="flex-1 overflow-y-auto space-y-2.5 pr-0.5 py-2.5 text-xs text-left scrollbar-thin shrink-0 min-h-0 max-h-[280px]"
          ref={(el) => {
            if (el) {
              el.scrollTop = el.scrollHeight;
            }
          }}
        >
          {chat.messages.map((msg: any) => {
            const isAi = msg.sender === 'ai';
            return (
              <div key={msg.id} className={cn("flex flex-col space-y-1 w-full", isAi ? 'items-start' : 'items-end')}>
                <div className="flex items-center space-x-1 px-1">
                  <span className="text-[9px] text-gray-400 font-extrabold tracking-wide">
                    {isAi ? 'AI学员助手' : '我'}
                  </span>
                </div>
                
                <div className={cn(
                  "px-3 py-2 rounded-2xl max-w-[92%] font-semibold leading-relaxed relative text-[11px] shadow-sm",
                  isAi 
                    ? "bg-gray-50 text-gray-800 rounded-tl-xs text-left border border-gray-100" 
                    : "bg-indigo-600 text-white rounded-tr-xs text-left"
                )}>
                  
                  <div className={cn(
                    "whitespace-pre-line leading-normal font-sans",
                    msg.id?.startsWith('init-') ? "text-[13.5px] font-extrabold leading-relaxed text-indigo-950" : "font-medium text-[11px]"
                  )}>
                    {msg.text}
                  </div>

                  {/* Editing card inside AI recognized message */}
                  {msg.isInteractiveRecognized && !msg.isConfirmed && (
                    <div className="mt-2.5 bg-white text-gray-800 p-2.5 rounded-2xl border border-gray-150 space-y-2.5 shadow-md select-text">
                      <div className="text-[10.5px] font-black text-indigo-700 pb-1 border-b border-gray-100 flex items-center space-x-1 shrink-0">
                        <span>📝 校对标签</span>
                      </div>

                      {/* Problems selector */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-gray-405 font-extrabold block">孩子遇到问题：</span>
                        <div className="flex flex-wrap gap-1">
                          {['拖拉', '厌学', '对抗', '负面心态', '游戏沉迷', '社交问题'].map(prob => {
                            const active = (tempMemberProblems[member.id] || []).includes(prob);
                            return (
                              <button
                                key={prob}
                                type="button"
                                onClick={() => handleToggleTempProblem(member.id, prob)}
                                className={cn(
                                  "px-2 py-0.5 rounded-lg text-[9.5px] font-black border transition-all cursor-pointer shadow-xs active:scale-[0.95]",
                                  active 
                                    ? "bg-indigo-50 border-indigo-300 text-indigo-700 font-extrabold" 
                                    : "bg-gray-50 border-gray-100 text-gray-650"
                                )}
                              >
                                {prob}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Grades selector */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-gray-405 font-extrabold block">当前就读年级：</span>
                        <div className="relative">
                          <select
                            value={tempGrade[member.id] || '小一'}
                            onChange={(e) => handleSetTempGrade(member.id, e.target.value)}
                            className="w-full bg-gray-50 border border-gray-150 text-[10.5px] px-2 py-1 rounded-xl font-bold text-gray-855 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                          >
                            {['小一', '小二', '小三', '小四', '小五', '小六', '初一', '初二', '初三', '高一', '高二', '高三'].map(g => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Parents emotion mood */}
                      <div className="space-y-1">
                        <span className="text-[9px] text-gray-405 font-extrabold block">家长沟通情绪：</span>
                        <div className="flex flex-wrap gap-1">
                          {['冷漠', '暴躁', '焦虑', '温和', '理性'].map(em => {
                            const active = (tempEmotions[member.id] || []).includes(em);
                            return (
                              <button
                                key={em}
                                type="button"
                                onClick={() => handleToggleTempEmotion(member.id, em)}
                                className={cn(
                                  "px-2 py-0.5 rounded-lg text-[9.5px] font-black border transition-all cursor-pointer shadow-xs active:scale-[0.95]",
                                  active 
                                    ? "bg-indigo-50 border-indigo-300 text-indigo-700 font-extrabold" 
                                    : "bg-gray-50 border-gray-100 text-gray-650"
                                )}
                              >
                                {em}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Verify confirm action trigger */}
                      <button
                        type="button"
                        onClick={() => handleConfirmFields(member.id)}
                        className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white border-none rounded-xl text-[10.5px] font-black flex items-center justify-center space-x-1 outline-none shadow-sm active:scale-[0.95] transition-all cursor-pointer"
                      >
                        <Check className="w-3 h-3 text-white" />
                        <span>核对正确，确认保存并且置顶</span>
                      </button>
                    </div>
                  )}

                </div>
              </div>
            );
          })}

          {/* Simple typing loader state */}
          {chat.status === 'recognizing' && (
            <div className="flex flex-col space-y-1 w-full items-start">
              <span className="text-[9px] text-gray-400 font-extrabold px-1">AI学员助手</span>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-xs px-3 py-2 text-[10.5px] inline-flex items-center space-x-1.5">
                <div className="flex space-x-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className="text-gray-550 font-bold">语义分析提取中...</span>
              </div>
            </div>
          )}

          {chat.status === 'replying' && (
            <div className="flex flex-col space-y-1 w-full items-start">
              <span className="text-[9px] text-gray-450 font-extrabold px-1">AI学员助手</span>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl rounded-tl-xs px-3 py-2 text-[10.5px] inline-flex items-center space-x-1.5">
                <div className="flex space-x-1 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-bounce" />
                </div>
                <span className="text-gray-555 font-bold">正在规划跟进策略及干预方案...</span>
              </div>
            </div>
          )}
        </div>

        {/* 3) Foot typing & mic sim controller */}
        <div className="pt-2 border-t border-gray-100 shrink-0">
          <div className="flex items-center space-x-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={typingVal}
                onChange={(e) => handleUserTyping(member.id, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSendMessage(member.id, typingVal);
                  }
                }}
                placeholder="请文字或语音描述，或上传微信聊天截图..."
                className="w-full bg-gray-50 focus:bg-white border border-gray-150 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 pr-20 text-xs font-bold text-gray-855 focus:outline-none transition-all placeholder-gray-450 font-sans shadow-xs"
              />
              <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center space-x-1">
                <button
                  type="button"
                  onClick={() => {
                    const inputEl = document.getElementById(`screenshot-upload-${member.id}`);
                    if (inputEl) inputEl.click();
                  }}
                  className="w-8 h-8 rounded-lg text-gray-455 hover:bg-gray-100 hover:text-indigo-600 flex items-center justify-center active:scale-90 transition-all cursor-pointer border-none bg-transparent"
                  title="上传微信聊天截图"
                >
                  <Image className="w-4 h-4" />
                </button>
                <input
                  type="file"
                  id={`screenshot-upload-${member.id}`}
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload(member.id, e)}
                />
                <button
                  type="button"
                  disabled={!typingVal.trim()}
                  onClick={() => handleSendMessage(member.id, typingVal)}
                  className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 hover:bg-slate-900 hover:text-white disabled:bg-transparent disabled:text-gray-300 flex items-center justify-center active:scale-90 transition-all border-none cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Microphone simulation trigger */}
            <button
              type="button"
              onClick={() => handleSimulateMic(member.id)}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center shadow-xs transition-all active:scale-[0.95] cursor-pointer shrink-0 border",
                isRecording
                  ? "bg-rose-500 text-white animate-pulse border-rose-600"
                  : "bg-indigo-50 text-indigo-655 hover:bg-indigo-150 border-indigo-100"
              )}
              title="语音描述"
            >
              <Mic className={cn("w-4.5 h-4.5", isRecording && "animate-bounce")} />
            </button>
          </div>
        </div>

      </div>
    );
  };

  return (
    <div className="flex flex-col space-y-4 pt-6 pb-24 px-4">
      {/* Merged Deans basic info & Monthly Performance Card */}
      <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-5">
        <div>
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center space-x-1.5 text-left">
              <span className="w-1.5 h-4 bg-blue-600 rounded-full shrink-0" />
              <h3 className="text-base font-black text-gray-800 font-sans">业绩概览</h3>
            </div>
            <span className="text-xs text-gray-400 font-bold">2025年9月-今天</span>
          </div>
          
          <div className="bg-gray-50/55 rounded-2xl p-3.5 border border-gray-100 space-y-3.5">
            {/* 第一行 */}
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-gray-100">
               <div className="flex-1 text-center">
                <span className="text-xs text-gray-400 font-bold block mb-0.5">年度总业绩</span>
                <span className="text-base font-black text-gray-900 font-mono">¥30,800</span>
              </div>
              <div className="w-[1px] h-7 bg-gray-250/60 shrink-0" />
              <div className="flex-1 text-center">
                <span className="text-xs text-gray-400 font-bold block mb-0.5">考察积分</span>
                <span className="text-sm font-black text-blue-600 font-mono">
                  48分 <span className="text-xs text-gray-400 font-normal">（第一阶段）</span>
                </span>
              </div>
            </div>
            
            {/* 第二行 */}
            <div className="grid grid-cols-5 gap-1.5 text-center">
              {[
                { label: '扶小鹰', value: '50台', isHigh: true },
                { label: '线下课', value: '¥200' },
                { label: '训练营', value: '¥200' },
                { label: '专栏', value: '¥500' },
                { label: '实物', value: '¥1000' }
              ].map((item, id) => (
                <div key={id} className="bg-white py-2 px-1 rounded-xl border border-gray-100/80 shadow-xs flex flex-col justify-center items-center">
                  <span className="text-[10.5px] text-gray-400 font-bold mb-0.5 truncate w-full">{item.label}</span>
                  <span className={cn(
                    "text-xs font-black font-mono leading-none whitespace-nowrap",
                    item.isHigh ? "text-blue-600" : "text-gray-700"
                  )}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {!annualGoals && (
          <button 
            onClick={() => onNavigate('examPlan')}
            className="mt-4 w-full py-3 bg-blue-50 text-blue-600 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 border border-blue-100 active:scale-[0.98] transition-all"
          >
            <Target className="w-4 h-4" />
            <span>AI考察积分规划</span>
          </button>
        )}

        {/* 本月待办 Card */}
        {examPlanConfirmed && monthlyTodos && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-gradient-to-tr from-slate-50 to-blue-50/20 rounded-2xl p-4 border border-blue-100/50 shadow-sm"
          >
            <div 
              onClick={() => setTodosExpanded(!todosExpanded)}
              className={cn(
                "flex items-center justify-between cursor-pointer select-none transition-all",
                todosExpanded ? "pb-3.5 border-b border-blue-100/30 mb-3.5" : ""
              )}
            >
              <div className="flex items-center space-x-1.5">
                <div className="w-6 h-6 rounded-lg bg-blue-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                  <ListTodo className="w-3.5 h-3.5" />
                </div>
                <h4 className="text-xs font-black text-gray-800 tracking-wide uppercase">本月待办</h4>
                <span className="flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm leading-none shrink-0">
                  3
                </span>
              </div>
              <div className="flex items-center space-x-1.5 shrink-0">
                <span className="text-[10px] bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">
                  实时进度对比
                </span>
                {todosExpanded ? (
                  <ChevronUp className="w-4 h-4 text-blue-500 hover:text-blue-600 transition-colors" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-blue-500 hover:text-blue-600 transition-colors" />
                )}
              </div>
            </div>

            {todosExpanded && (
              <div className="space-y-3.5 font-sans">
                {/* Task 1: Total New Students */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-gray-700">🎯 月度总目标：发展新学员</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-gray-800 font-mono">
                        {monthlyTodos.currentValues?.monthlyNewStudents || 0}
                      </span>
                      <span className="text-gray-400 font-normal">/</span>
                      <span className="text-blue-600 font-extrabold font-mono">{monthlyTodos.monthlyNewStudents}人</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-blue-500 h-full transition-all duration-300 rounded-full" 
                      style={{ width: `${Math.min(100, Math.max(0, ((monthlyTodos.currentValues?.monthlyNewStudents || 0) / (monthlyTodos.monthlyNewStudents || 1)) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* Task 2: Daily Expansion */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600 flex items-center gap-1 text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                      日常拓展新学员
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-gray-800 font-mono">
                        {monthlyTodos.currentValues?.newMonthlyDaily || 0}
                      </span>
                      <span className="text-gray-400 font-normal">/</span>
                      <span className="text-teal-600 font-bold font-mono">{monthlyTodos.newMonthlyDaily}人</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1 overflow-hidden">
                    <div 
                      className="bg-teal-500 h-full transition-all duration-300 rounded-full" 
                      style={{ width: `${Math.min(100, Math.max(0, ((monthlyTodos.currentValues?.newMonthlyDaily || 0) / (monthlyTodos.newMonthlyDaily || 1)) * 100))}%` }}
                    />
                  </div>
                </div>

                {/* Task 3: Study Class Count & Study Class Students */}
                <div className="space-y-1.5 bg-blue-50/50 p-2.5 rounded-xl border border-blue-100/30">
                  <div className="flex justify-between items-center text-xs mb-1 bg-white/70 px-2 py-1 rounded-lg">
                    <span className="text-[11px] font-bold text-gray-700 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      研修班召开场数
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-gray-800 font-mono text-[11px]">
                        {monthlyTodos.currentValues?.studyClassCount || 0}
                      </span>
                      <span className="text-gray-400 text-[10px]">/</span>
                      <span className="text-blue-600 font-bold text-[11px]">{monthlyTodos.studyClassCount}场</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 text-[11px] pl-2.5">└── 研修班引流新学员</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-gray-800 font-mono text-[11px]">
                        {monthlyTodos.currentValues?.newMonthlyStudy || 0}
                      </span>
                      <span className="text-gray-404 text-[10px]">/</span>
                      <span className="text-blue-600 font-bold text-[11px]">{monthlyTodos.newMonthlyStudy}人</span>
                    </div>
                  </div>
                </div>

                {/* Task 4: Salon Class Count & Salon Class Students */}
                <div className="space-y-1.5 bg-blue-50/20 p-2.5 rounded-xl border border-blue-100/25">
                  <div className="flex justify-between items-center text-xs mb-1 bg-white/70 px-2 py-1 rounded-lg">
                    <span className="text-[11px] font-bold text-gray-700 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                      沙龙召开场数
                    </span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-gray-800 font-mono text-[11px]">
                        {monthlyTodos.currentValues?.salonClassCount || 0}
                      </span>
                      <span className="text-gray-400 text-[10px]">/</span>
                      <span className="text-blue-600 font-bold text-[11px]">{monthlyTodos.salonClassCount}场</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 text-[11px] pl-2.5">└── 沙龙引流新学员</span>
                    <div className="flex items-center space-x-1.5">
                      <span className="font-bold text-gray-800 font-mono text-[11px]">
                        {monthlyTodos.currentValues?.newMonthlySalon || 0}
                      </span>
                      <span className="text-gray-400 text-[10px]">/</span>
                      <span className="text-blue-600 font-bold text-[11px]">{monthlyTodos.newMonthlySalon}人</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {annualGoals && (
          <div className="mt-6 pt-4 border-t border-gray-50">
            <div className="mb-4">
              <h3 className="text-sm font-bold text-gray-800 flex items-center">
                <Target className="w-4 h-4 mr-1 text-blue-500" />
                年度目标达成
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <GoalProgressItem label="积分目标" value={`${annualGoals.points}分`} progress={28} color="text-blue-600" bgColor="bg-blue-50" />
              <GoalProgressItem label="业绩目标" value={`¥${annualGoals.performance}`} progress={19} color="text-emerald-600" bgColor="bg-emerald-50" />
              <GoalProgressItem label="团队目标" value={`${annualGoals.deans}院长/${annualGoals.partners}搭档`} progress={30} color="text-blue-600" bgColor="bg-blue-50" />
            </div>
            {!planningAccepted && (
              <button 
                onClick={() => setShowPlanningModal(true)}
                className="mt-6 w-full py-3.5 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl text-sm font-bold flex items-center justify-center space-x-2 shadow-lg shadow-blue-100 active:scale-[0.98] transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>年度目标智能规划</span>
              </button>
            )}
          </div>
        )}
      </section>

      {/* Weekly Planning Area */}
      {planningAccepted && (
        <section className="bg-white rounded-2xl p-5 shadow-sm border border-blue-50">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800 flex items-center">
              <CalendarIcon className="w-4 h-4 mr-1.5 text-blue-500" />
              本周动作列表
            </h3>
            <span className="text-[10px] text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-bold">由AI智能规划生成</span>
          </div>
          
          <div className="flex space-x-3 overflow-x-auto pb-4 no-scrollbar -mx-1 px-1">
            <WeeklyActionItemHorizontal day="周一" title="整理名单" desc="分层跟进名单" />
            <WeeklyActionItemHorizontal day="周二" title="私聊对话" desc="深挖家长痛点" />
            <WeeklyActionItemHorizontal day="周三" title="预约诊断" desc="案例圈引流" />
            <WeeklyActionItemHorizontal day="周四" title="沙龙筹备" desc="物料场控制确认" />
            <WeeklyActionItemHorizontal day="周五" title="成交冲刺" desc="高意向逼单" />
            <WeeklyActionItemHorizontal day="周六" title="线下沙龙" desc="现场转面诊" />
            <WeeklyActionItemHorizontal day="周日" title="沙龙复盘" desc="客户标签沉淀" />
          </div>

          <button 
            onClick={() => {
              setPlanningStep(2);
              setShowPlanningModal(true);
            }}
            className="mt-6 w-full py-2.5 text-blue-600 bg-blue-50 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 active:scale-[0.98] transition-all border border-blue-100"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>查看年度业绩规划</span>
          </button>
        </section>
      )}

      {/* Part 3: Grid Menu (Gold Coin Area) - Arranged side-by-side as circles */}
      <section className="bg-white rounded-3xl p-5 shadow-sm space-y-4 border border-gray-100 text-left">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-4 bg-blue-600 rounded-full shrink-0" />
            <h3 className="text-sm font-black text-gray-800 font-sans">核心功能</h3>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-1 justify-items-center pt-1">
          {[
            { name: '学员管理', icon: Users, color: 'bg-indigo-50 text-indigo-600 border border-indigo-100/70', view: 'team' as View },
            { name: '团队管理', icon: Users2, color: 'bg-indigo-50 text-indigo-600 border border-indigo-100/70', view: 'teamManageHome' as View },
            { name: '能力提升', icon: TrendingUp, color: 'bg-indigo-50 text-indigo-600 border border-indigo-100/70', view: 'abilityImprovement' as View },
            { name: '活动中心', icon: CalendarIcon, color: 'bg-indigo-50 text-indigo-600 border border-indigo-100/70', view: 'activityCenter' as View, badge: 1 },
          ].map((cat) => (
            <motion.button
              key={cat.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(cat.view)}
              className="flex flex-col items-center focus:outline-none"
            >
              <div className={`w-14 h-14 rounded-full ${cat.color} flex items-center justify-center shrink-0 shadow-sm relative transition-colors`}>
                <cat.icon className="w-6 h-6" />
                {cat.badge !== undefined && (
                  <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white shadow-sm ring-2 ring-white font-mono">
                    {cat.badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-gray-700 mt-2 text-center tracking-tight leading-none">
                {cat.name}
              </span>
            </motion.button>
          ))}
        </div>
      </section>

      {/* Part 3.5: Students to Follow up (待跟进学员) */}
      <section className="bg-white rounded-3xl p-5 shadow-sm space-y-5 border border-gray-100/90 text-left">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-1.5 flex-1">
            <span className="w-1.5 h-4 bg-blue-600 rounded-full shrink-0" />
            <h3 className="text-sm font-black text-gray-800 font-sans">待跟进学员</h3>
            {(() => {
              const count = members.filter(m => m.studentLayer !== '在学已付费').length;
              return count > 0 && (
                <span className="flex items-center justify-center bg-rose-500 text-white text-[10px] font-extrabold w-5 h-5 rounded-full shadow-sm ring-2 ring-white font-mono shrink-0">
                  {count}
                </span>
              );
            })()}
          </div>
          <button
            onClick={() => onNavigate('team', { initialFilter: '全部' })}
            className="text-[10px] bg-blue-50 text-blue-600 font-extrabold px-3 py-1 rounded-full shadow-sm hover:bg-blue-100 active:scale-95 transition-all cursor-pointer border-none"
          >
            更多学员
          </button>
        </div>

        {/* Member cards aligned and formatted in horizontal scroll track */}
        <div className="flex space-x-4 overflow-x-auto pb-4 pt-1 no-scrollbar -mx-4 px-4 select-none scroll-smooth">
          {(() => {
            const followUpMembers = members.filter(m => m.studentLayer !== '在学已付费');
            
            if (followUpMembers.length === 0) {
              return (
                <div className="w-full py-8 text-center bg-gray-50/45 rounded-2xl border border-dashed border-gray-150/80 flex flex-col items-center justify-center space-y-1">
                  <p className="text-xs text-gray-400 font-bold">该分层暂无需要跟进的学员</p>
                  <p className="text-[10px] text-gray-300 font-medium font-sans">一切井井有条，继续保持！</p>
                </div>
              );
            }

            return followUpMembers.map((member, index) => {
              return renderFollowUpCard(member, index, false);
            });
          })()}
        </div>
      </section>

      {/* Part 4: Dynamic Activities */}
      <section className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 mb-6 text-left">
        <div className="flex justify-between items-center mb-4 select-none">
          <div className="flex items-center space-x-1.5">
            <span className="w-1.5 h-4 bg-indigo-600 rounded-full shrink-0" />
            <h3 className="text-sm font-black text-gray-800 font-sans tracking-tight">最新动态</h3>
          </div>
          <button 
            type="button"
            onClick={() => onNavigate('dynamicsDetail')}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-bold flex items-center space-x-0.5 border-none bg-transparent cursor-pointer select-none py-1 px-2 rounded-lg hover:bg-indigo-50 transition-all font-sans"
          >
            <span>进入动态大厅</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="space-y-3.5">
          {tasks.map((task, idx) => {
            const tabTarget = idx === 0 ? 'broadcast' : idx === 1 ? 'warning' : 'case';
            return (
              <div 
                key={task.id} 
                onClick={() => onNavigate('dynamicsDetail', { initialTab: tabTarget })}
                className="group p-3 hover:bg-neutral-50 rounded-2xl transition-all cursor-pointer border border-transparent hover:border-gray-100 flex items-start space-x-3 text-left select-none"
              >
                <div className={cn(
                  "p-1.5 rounded-xl shrink-0 mt-0.5",
                  idx === 0 && "bg-emerald-50 text-emerald-600",
                  idx === 1 && "bg-amber-50 text-amber-600",
                  idx === 2 && "bg-purple-50 text-purple-600"
                )}>
                  {idx === 0 && <Sparkles className="w-4 h-4" />}
                  {idx === 1 && <Activity className="w-4 h-4" />}
                  {idx === 2 && <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12.5px] leading-relaxed font-semibold text-gray-700 group-hover:text-indigo-600 transition-colors">
                    <span className="font-bold mr-1">{task.type}</span>
                    <span>{task.content}</span>
                  </p>
                  <div className="flex items-center space-x-2 mt-1.5">
                    <span className="text-[10px] text-gray-400 font-mono">{task.time}</span>
                    <span className="text-[9px] text-indigo-500 font-bold opacity-0 group-hover:opacity-100 transition-all">点击看实战拆解 ➔</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Inline edit sheet/overlay */}
      <AnimatePresence>
        {editingUserId && editingField && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setEditingUserId(null);
                setEditingField(null);
              }}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />
            
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-md bg-white rounded-t-3xl p-6 shadow-2xl z-10 space-y-5 pb-8 text-left"
            >
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h3 className="text-sm font-black text-gray-900">
                  {editingField === 'grade' ? '修改孩子年级' : editingField === 'stage' ? '修改跟进阶段' : '选择主要痛点'}
                </h3>
                <button
                  onClick={() => {
                    setEditingUserId(null);
                    setEditingField(null);
                  }}
                  className="p-1 rounded-full hover:bg-gray-100"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {editingField === 'grade' ? (
                <div className="grid grid-cols-4 gap-2">
                  {['小一', '小二', '小三', '小四', '小五', '小六', '初一', '初二', '初三', '高一', '高二', '高三'].map(g => (
                    <button
                      key={g}
                      onClick={() => {
                        handleUpdateUserField(editingUserId!, 'childGrade', g);
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className={cn(
                        "py-3 rounded-xl text-xs font-bold border transition-all",
                        members.find(m => m.id === editingUserId)?.childGrade === g
                          ? "bg-blue-50 border-blue-200 text-blue-600 font-extrabold"
                          : "bg-gray-50 border-gray-100 text-gray-600 hover:border-blue-150"
                      )}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              ) : editingField === 'stage' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                    {(() => {
                      const userLayer = members.find(m => m.id === editingUserId)?.studentLayer;
                      const isSleeping = userLayer === '沉睡Plus' || userLayer === '沉睡已付费';
                      const options = isSleeping
                         ? ['① 主动链接破冰', '② 重建情感信任', '③ 精准挖需', '④ 家长归因', '⑤ 了解停止学习原因', '⑥ 强调继续学习重要性']
                        : ['①主动破冰', '②建立情感连接', '③精准挖需', '④家长归因', '⑤给学习建议', '⑥塑造课程/产品价值', '⑦异议处理和关单'];
                      
                      return options.map(s => {
                        const isSelected = members.find(m => m.id === editingUserId)?.studentStage === s;
                        return (
                          <button
                            key={s}
                            onClick={() => {
                              handleUpdateUserField(editingUserId!, 'studentStage', s);
                              setEditingUserId(null);
                              setEditingField(null);
                            }}
                            className={cn(
                              "py-3 px-3 rounded-xl text-xs font-bold border transition-all truncate text-left flex items-center justify-between",
                              isSelected
                                ? "bg-blue-50 border-blue-200 text-blue-600"
                                : "bg-gray-50 border-gray-100 text-gray-600 hover:border-blue-150"
                            )}
                          >
                            <span className="truncate">{s}</span>
                          </button>
                        );
                      });
                    })()}
                  </div>
                  <div className="pt-2 border-t border-gray-50 flex space-x-2">
                    <button
                      onClick={() => {
                        handleUpdateUserField(editingUserId!, 'studentStage', undefined);
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-slate-50 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100/50 transition-all"
                    >
                      清除卡点/不设阶段
                    </button>
                    {/* Clear selection */}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {['拖拉', '厌学', '对抗', '负面心态', '游戏沉迷', '社交问题'].map(p => {
                      const isSelected = tempProblems.includes(p);
                      return (
                        <button
                          key={p}
                          onClick={() => {
                            if (isSelected) {
                              setTempProblems(prev => prev.filter(item => item !== p));
                            } else {
                              setTempProblems(prev => [...prev, p]);
                            }
                          }}
                          className={cn(
                            "py-3 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-between",
                            isSelected 
                              ? "bg-indigo-50 border-indigo-200 text-indigo-600 font-extrabold" 
                              : "bg-gray-50 border-gray-100 text-gray-600 hover:border-indigo-150"
                          )}
                        >
                          <span>{p}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-indigo-500 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex space-x-3 pt-2">
                    <button
                      onClick={() => {
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-gray-50 border border-gray-100 text-gray-500 rounded-xl text-xs font-bold transition-all hover:bg-gray-100/50"
                    >
                      取消
                    </button>
                    <button
                      onClick={() => {
                        handleUpdateUserField(editingUserId!, 'childProblem', tempProblems);
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-100"
                    >
                      确定保存
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Goal Setting Modal */}
      <AnimatePresence>
        {showGoalModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGoalModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">设定2026年度目标</h3>
                <button onClick={() => setShowGoalModal(false)} className="p-1 text-gray-400">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500">年度积分目标</label>
                  <div className="relative">
                    <input 
                      type="number"
                      placeholder="输入积分值"
                      className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500"
                      value={tempGoals.points}
                      onChange={e => setTempGoals(prev => ({...prev, points: e.target.value}))}
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-xs">分</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500">年度业绩目标</label>
                  <div className="relative">
                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm">¥</span>
                     <input 
                      type="number"
                      placeholder="输入业绩目标"
                      className="w-full bg-gray-50 border-0 rounded-xl pl-8 pr-4 py-3 text-sm focus:ring-2 focus:ring-blue-500"
                      value={tempGoals.performance}
                      onChange={e => setTempGoals(prev => ({...prev, performance: e.target.value}))}
                    />
                  </div>
                </div>           <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500">年度团队目标</label>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <input 
                        type="number"
                        placeholder="院长人数"
                        className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500"
                        value={tempGoals.deans}
                        onChange={e => setTempGoals(prev => ({...prev, deans: e.target.value}))}
                      />
                    </div>
                    <div className="relative">
                      <input 
                        type="number"
                        placeholder="搭档人数"
                        className="w-full bg-gray-50 border-0 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500"
                        value={tempGoals.partners}
                        onChange={e => setTempGoals(prev => ({...prev, partners: e.target.value}))}
                      />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setAnnualGoals(tempGoals);
                    setShowGoalModal(false);
                  }}
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-colors"
                >
                  保存目标
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Intelligent Planning Modal */}
      <AnimatePresence>
        {showPlanningModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowPlanningModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-lg max-h-[90vh] bg-white rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="px-6 py-4 flex items-center justify-between shrink-0 border-b border-gray-50">
                <h3 className="text-lg font-bold text-gray-900">年度目标智能规划</h3>
                <button onClick={() => setShowPlanningModal(false)} className="p-2 text-gray-400">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 scroll-smooth custom-scrollbar">
                {planningStep === 1 ? (
                  <div className="space-y-8">
                    <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
                      <p className="text-sm text-blue-900 leading-relaxed font-medium">
                        根据您设置的2026年积分<span className="text-blue-600 font-bold">{annualGoals?.points}分</span>、业绩<span className="text-blue-600 font-bold">{annualGoals?.performance}万</span>、<span className="text-blue-600 font-bold">{annualGoals?.deans}名院长</span>、<span className="text-blue-600 font-bold">{annualGoals?.partners}名搭档</span>的年度目标，完善如下信息后，我将为您生成目标规划：
                      </p>
                    </div>

                    <div className="space-y-8">
                      <PlanningFormItem 
                         label="1. 您所在的城市是：" 
                         options={['一线', '二线', '三线', '县城', '村镇']} 
                         value={planningAnswers[1]}
                         onChange={val => setPlanningAnswers(prev => ({...prev, 1: val}))}
                      />
                      <PlanningFormItem 
                         label="2. 您每周能投入多少时间在扶鹰：" 
                         options={['1-7小时', '7-14小时', '21-28小时', '全职']} 
                         value={planningAnswers[2]}
                         onChange={val => setPlanningAnswers(prev => ({...prev, 2: val}))}
                      />
                      <PlanningFormItem 
                         label="3. 您现在微信里有多少家长：" 
                         options={['0-50个', '50-100个', '100-200个', '200-500个', '500以上']} 
                         value={planningAnswers[3]}
                         onChange={val => setPlanningAnswers(prev => ({...prev, 3: val}))}
                      />
                      <PlanningFormItem 
                         label="4. 您最擅长讲的沙龙主题是：" 
                         options={['习惯', '亲子关系', '厌学', '手机', '青春期', '升学焦虑', '其他']} 
                         value={planningAnswers[4]}
                         onChange={val => setPlanningAnswers(prev => ({...prev, 4: val}))}
                      />
                      <PlanningFormItem 
                         label="5. 您认为自己最卡的地方是：" 
                         options={['获客少', '信任不足', '不会跟进', '不会逼单', '不会复购', '时间不够', '其他']} 
                         value={planningAnswers[5]}
                         onChange={val => setPlanningAnswers(prev => ({...prev, 5: val}))}
                      />
                    </div>

                    <button 
                      onClick={() => setPlanningStep(2)}
                      disabled={Object.keys(planningAnswers).length < 5}
                      className="w-full py-4 bg-indigo-600 disabled:bg-gray-200 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 transition-all text-lg"
                    >
                      生成职能规划
                    </button>
                  </div>
                ) : (
                  <div className="space-y-10 pb-10">
                    <section className="space-y-4">
                      <div className="flex items-center space-x-2 text-indigo-600">
                        <Wallet className="w-5 h-5" />
                        <h4 className="text-base font-bold">一、先算清楚：50万意味着什么？</h4>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-5 space-y-4 text-sm text-gray-700 leading-relaxed border border-gray-100">
                        <p>如果做<span className="font-bold text-gray-900">“课程+学习机组合”</span>，一组大概是 7000元左右。</p>
                        <p>年度目标50万，相当于：84组成交，也就是一年大概要成交80–85个家庭。</p>
                        <div className="p-4 bg-white rounded-xl border border-indigo-50 shadow-sm">
                           <p className="font-bold text-indigo-600 mb-2">核心月度目标：</p>
                           <p>84组 ÷ 12个月 = 每月7组左右。</p>
                           <p className="mt-2">每月成交7个家庭，月销售额约4.2万，全年约50万。</p>
                        </div>
                        <p className="text-gray-500 text-xs italic">你之前每月不到2万，大概是每月成交3组左右。也就是说，不是要从0开始，而是要从每月3组，提升到每月7组。这个目标有挑战，但不是离谱目标。</p>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center space-x-2 text-indigo-600">
                        <Search className="w-5 h-5" />
                        <h4 className="text-base font-bold">二、你的优势和卡点问题</h4>
                      </div>
                      <div className="space-y-3">
                         <div className="flex items-start space-x-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                           <div className="p-1.5 bg-emerald-100 rounded-lg text-emerald-650 shrink-0"><CheckCircle2 className="w-4 h-4" /></div>
                           <div>
                             <p className="text-sm font-bold text-emerald-900">优势</p>
                             <p className="text-xs text-emerald-700 mt-1 leading-relaxed">你是学校老师，天然有信任感。你擅长讲课，适合做沙龙和讲座。</p>
                           </div>
                         </div>
                         <div className="flex items-start space-x-3 p-4 bg-slate-50/75 rounded-2xl border border-slate-200">
                           <div className="p-1.5 bg-slate-100 rounded-lg text-slate-500 shrink-0"><Activity className="w-4 h-4" /></div>
                           <div>
                             <p className="text-sm font-bold text-slate-900">卡点</p>
                             <p className="text-xs text-slate-650 mt-1 leading-relaxed">微信好友只有300人，家长只有50人，流量池太小。每月新增潜在家长只有10个，远远不够。</p>
                           </div>
                         </div>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center space-x-2 text-indigo-600">
                        <Target className="w-5 h-5" />
                        <h4 className="text-base font-bold">三、年度目标拆解</h4>
                      </div>
                      <div className="space-y-3">
                        <TimelineItem phase="第一阶段 (1-3月)" content="月销从2万到3万。核心：补流量池、固定朋友圈节奏、跑通讲座转化。" />
                        <TimelineItem phase="第二阶段 (4-8月)" content="月销稳定到4–5万。核心：每月稳定4–5场沙龙，每场沉淀精准家长。" />
                        <TimelineItem phase="第三阶段 (9-12月)" content="月销冲到5–6万。核心：老客转介绍、复购、组合成交、节假日节点转化。" />
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center space-x-2 text-indigo-600">
                        <CalendarIcon className="w-5 h-5" />
                        <h4 className="text-base font-bold">四、月度动作拆解</h4>
                      </div>
                      <div className="space-y-6">
                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                          <p className="text-sm font-bold text-gray-900 underline underline-offset-4 decoration-indigo-600">1. 每月4–5场线下沙龙</p>
                          <p className="text-xs text-gray-600 leading-relaxed font-medium">建议主题：</p>
                          <ul className="space-y-2">
                             <li className="text-xs text-gray-700 flex items-start"><span className="mr-2 text-indigo-500 font-bold">①</span> 孩子写作业拖拉，家长越催越崩溃怎么办</li>
                             <li className="text-xs text-gray-700 flex items-start"><span className="mr-2 text-indigo-500 font-bold">②</span> 孩子成绩上不去，根源可能不是不努力</li>
                             <li className="text-xs text-gray-700 flex items-start"><span className="mr-2 text-indigo-500 font-bold">③</span> 孩子不爱学习，背后到底是什么心理原因</li>
                          </ul>
                          <div className="text-[10px] bg-indigo-50 text-indigo-600 p-2 rounded-lg italic font-medium">到场家长(15人) → 加微信(10人左右) → 填孩子情况表(8人左右) → 预约1v1深度沟通(5人左右) → 最终成交(2-3人)</div>
                        </div>

                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                          <p className="text-sm font-bold text-gray-900 underline underline-offset-4 decoration-indigo-600">2. 每月朋友圈节奏</p>
                          <p className="text-xs text-gray-600 leading-relaxed">每周发5条，保持稳定人设：一线老师+家庭教育陪伴者+懂孩子的人。</p>
                          <div className="space-y-2">
                             <ScheduleRow day="周一" type="教育观点" example="孩子写作业拖拉，很多时候不是懒..." />
                             <ScheduleRow day="周二" type="案例复盘" example="昨天一个三年级妈妈说，孩子每天..." />
                             <ScheduleRow day="周三" type="方法分享" example="家长想让孩子听话，第一步不是讲道理..." />
                             <ScheduleRow day="周四" type="讲座预告" example="周六聊聊孩子厌学和亲子沟通..." />
                             <ScheduleRow day="周日" type="活动/用户反馈" example="妈妈说终于知道自己问题出在哪了..." />
                          </div>
                        </div>

                        <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                          <p className="text-sm font-bold text-gray-900 underline underline-offset-4 decoration-indigo-600">3. 每月老用户激活</p>
                          <div className="space-y-3">
                            <SmallBox title="方式一：关怀回访" content="“最近孩子状态怎么样？上次提到的变化现在...” 目的：重连服务关系。" />
                            <SmallBox title="方式二：邀请反馈" content="“我最近在整理案例，想听听你的变化...” 目的：积累口碑素材。" />
                            <SmallBox title="方式三：转介绍" content="“朋友被这些困境困扰，可以让她来听听沙龙看清楚...” 目的：裂变新家长。" />
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center space-x-2 text-indigo-600">
                        <Activity className="w-5 h-5" />
                        <h4 className="text-base font-bold">五、周动作拆解</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <MetricCard label="发朋友圈" value="5条" />
                        <MetricCard label="新增家长" value="15-20人" />
                        <MetricCard label="深聊家长" value="8-10人" />
                        <MetricCard label="1v1诊断" value="6-8人" />
                        <MetricCard label="线下沙龙" value="1场" />
                        <MetricCard label="成交" value="1-2单" />
                      </div>
                    </section>

                    <section className="space-y-4">
                      <div className="flex items-center space-x-2 text-indigo-600">
                        <Clock className="w-5 h-5" />
                        <h4 className="text-base font-bold">六、每日动作拆解</h4>
                      </div>
                      <div className="space-y-4 bg-gray-50 rounded-3xl p-5 border border-gray-100">
                         <DayPlan day="周一" task="整理名单 + 发教育观点" details="整理名单，分层家长。发一条教育观点圈。" />
                         <DayPlan day="周二" task="私聊深挖痛点" details="每天抽1小时，私聊5-8个。少推销多提问。" />
                         <DayPlan day="周三" task="预约诊断 + 发案例朋友圈" details="引导家长意识到孩子问题深度。" />
                         <DayPlan day="周四" task="准备周末沙龙" details="邀约确认，物料准备。" />
                         <DayPlan day="周五" task="重点成交跟进" details="对高意向、徘徊中的家长重点出击。" />
                         <div className="p-4 bg-indigo-600 text-white rounded-2xl shadow-lg -mx-2 shadow-indigo-100">
                           <p className="text-sm font-bold flex items-center"><Award className="w-4 h-4 mr-2" />周六/日：主战场</p>
                           <p className="text-[11px] mt-1 opacity-90 leading-relaxed font-medium">线下沙龙+会后诊断。重点：现场加微、现场填表、现场面诊。</p>
                         </div>
                      </div>
                    </section>

                    {!planningAccepted && (
                      <button 
                         onClick={() => {
                           setPlanningAccepted(true);
                           setShowPlanningModal(false);
                         }}
                         className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl shadow-blue-200 active:scale-95 transition-all sticky bottom-0"
                      >
                         接受规划并形成任务
                      </button>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {fullscreenMemberId && (() => {
          const m = members.find(member => member.id === fullscreenMemberId);
          if (!m) return null;
          return (
            <motion.div 
              key="fullscreen-chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 backdrop-blur-xs select-none"
              onClick={() => setFullscreenMemberId(null)}
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="bg-white w-full max-w-2xl h-[85vh] rounded-3xl overflow-hidden shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                {renderFollowUpCard(m, 0, true)}
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}

function PlanningFormItem({ label, options, value, onChange }: { label: string; options: string[]; value?: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-gray-800">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold border transition-all",
              value === opt 
                ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-100" 
                : "bg-white border-gray-100 text-gray-500 hover:border-blue-200"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function GoalProgressItem({ label, value, progress, color, bgColor }: { label: string; value: string; progress: number; color: string; bgColor: string }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center text-center space-y-2">
      <div className="relative w-12 h-12">
        <svg className="w-12 h-12 -rotate-90">
          <circle cx="24" cy="24" r={radius} fill="transparent" stroke="#E5E7EB" strokeWidth="3" />
          <circle 
            cx="24" cy="24" r={radius} 
            fill="transparent" 
            stroke="currentColor" 
            strokeWidth="3"
            strokeDasharray={circumference}
            style={{ strokeDashoffset }}
            className={cn(color, "transition-all duration-1000 ease-out")}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-900">{progress}%</span>
      </div>
      <div className="space-y-0.5">
        <p className="text-[10px] text-gray-400 mb-0.5 truncate">{label}</p>
        <p className={cn("text-xs font-bold font-mono whitespace-nowrap", color)}>{value}</p>
      </div>
    </div>
  );
}

function TimelineItem({ phase, content }: { phase: string; content: string }) {
  return (
    <div className="flex items-start space-x-3">
      <div className="w-1 h-12 bg-blue-100 rounded-full shrink-0 relative">
         <div className="absolute top-0 left-0 w-full h-4 bg-blue-500 rounded-full" />
      </div>
      <div>
        <p className="text-xs font-bold text-gray-900">{phase}</p>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{content}</p>
      </div>
    </div>
  );
}

function ScheduleRow({ day, type, example }: { day: string; type: string; example: string }) {
  return (
    <div className="grid grid-cols-[40px,1fr] gap-2 items-start py-1.5 border-b border-gray-100 last:border-0">
      <span className="text-[10px] font-bold text-blue-600">{day}</span>
      <div>
        <p className="text-[11px] font-bold text-gray-900">{type}</p>
        <p className="text-[10px] text-gray-400 italic">“{example}”</p>
      </div>
    </div>
  );
}

function SmallBox({ title, content }: { title: string; content: string }) {
  return (
    <div className="p-3 bg-white rounded-xl border border-gray-100 shadow-sm">
      <p className="text-[11px] font-bold text-gray-900 mb-1">{title}</p>
      <p className="text-[10px] text-gray-500 leading-relaxed font-medium">{content}</p>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3 bg-white rounded-xl border border-blue-50 shadow-sm text-center">
      <p className="text-[10px] text-gray-400 font-medium mb-1">{label}</p>
      <p className="text-xs font-bold text-blue-600">{value}</p>
    </div>
  );
}

function DayPlan({ day, task, details }: { day: string; task: string; details: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center space-x-2">
        <span className="w-8 h-4 rounded bg-blue-50 text-blue-600 text-[10px] font-bold flex items-center justify-center">{day}</span>
        <span className="text-xs font-bold text-gray-800">{task}</span>
      </div>
      <p className="text-[10px] text-gray-500 pl-10 leading-relaxed font-medium">{details}</p>
    </div>
  );
}

function WeeklyActionItemHorizontal({ day, title, desc }: { day: string; title: string; desc: string }) {
  return (
    <div className="group flex flex-col items-start p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100 min-w-[140px]">
      <div className="w-full flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold text-blue-600 bg-white px-1.5 py-0.5 rounded shadow-sm">{day}</span>
      </div>
      <p className="text-[12px] font-bold text-gray-800 leading-tight mb-1 truncate w-full">{title}</p>
      <p className="text-[10px] text-gray-400 leading-relaxed line-clamp-2">{desc}</p>
    </div>
  );
}

function WeeklyActionItem({ day, title, desc }: { day: string; title: string; desc: string }) {
  return (
    <div className="group flex items-start space-x-3 p-3 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100">
      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[11px] font-bold text-blue-600 shadow-sm shrink-0 font-mono">
        {day}
      </div>
      <div className="flex-1">
        <p className="text-[13px] font-bold text-gray-800 leading-tight mb-1">{title}</p>
        <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2">{desc}</p>
      </div>
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] text-gray-400 mb-1">{label}</span>
      <span className="text-sm font-bold text-gray-800">{value}</span>
    </div>
  );
}

function PerformanceItem({ 
  label, 
  value, 
  isBold = false, 
  align = 'left', 
  labelSizeClass = 'text-[10px]' 
}: { 
  label: string; 
  value: ReactNode; 
  isBold?: boolean; 
  align?: 'left' | 'center'; 
  labelSizeClass?: string; 
}) {
  return (
    <div className={cn("flex flex-col min-w-[70px]", align === 'center' ? 'items-center text-center' : 'items-start text-left')}>
      <span className={cn("text-gray-400 mb-1 truncate", labelSizeClass)}>{label}</span>
      <span className={`text-xs ${isBold ? 'text-gray-900 font-bold' : 'text-gray-600 font-medium'} font-mono whitespace-nowrap`}>
        {value}
      </span>
    </div>
  );
}
