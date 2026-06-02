import { Search, ChevronLeft, Lightbulb, Phone, MessageSquareText, MessageCircle, MessageSquare, ChevronRight, BellOff, Check, Copy, ChevronDown, ChevronUp, Star, Send, Mic, Maximize2, Minimize2, Image } from 'lucide-react';
import { useState, useEffect, ChangeEvent } from 'react';
import { Member } from '../types';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface TeamFollowUpProps {
  onBack: () => void;
  onSelectMember: (member: Member) => void;
  onSmartFollowUp: (member: Member) => void;
  initialFilter?: string;
}

const isUserHighIntent = (user: Member): boolean => {
  if (user.isHighIntent === true) return true;
  if (user.isHighIntent === false) return false;
  return user.watchHours !== undefined && user.watchHours > 0.5;
};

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
    return `【心理建设话术】${nickname}，孩子在${grade}阶段出现负面心态，这时候最需要的是家长的情感赋能和正向确认。我们的「${product}」有非常多落地实操的能量支持工具，带家长一起练习建立温馨良性的亲子对话场，快来一起加入吧！`;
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

export default function TeamFollowUp({ onBack, onSelectMember, onSmartFollowUp, initialFilter }: TeamFollowUpProps) {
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
                text = "小孩五年级了。在学校和人社交处得挺差的，孩子在家里有一些悲观、负面的消极心态。夫妻俩平时沟通冷漠，不太爱管.高意向";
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
        status: 'idle'
      }
    }));
  };

  const [members, setMembers] = useState<Member[]>([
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
      watchHours: 0.1, // 6 minutes -> 0-30分钟
      noDisturb: false,
      childGrade: '小四',
      childProblem: ['厌学'],
      studentStage: '③精准挖需',
      intendedProduct: '19.9',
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
      watchHours: 2.0, // 120 minutes -> 60分钟以上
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
      watchHours: 0.5, // 30 minutes -> 0-30分钟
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
      watchHours: 0.8, // 48 minutes -> 30-60分钟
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
      watchHours: 12.5, // >60 mins -> 60分钟以上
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
      watchHours: 0.25, // 15 mins -> 0-30分钟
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
      watchHours: 0.4, // 24 mins -> 0-30分钟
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
      watchHours: 48, // >60 mins -> 60分钟以上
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
  ]);

  const [activeTag, setActiveTag] = useState('全部');
  const [activeLayer, setActiveLayer] = useState(initialFilter || '全部');
  const [activeDuration, setActiveDuration] = useState('全部');
  const [activeTimeRange, setActiveTimeRange] = useState('全部');
  const [activeIntendedProduct, setActiveIntendedProduct] = useState('全部');
  const [activePurchasedProduct, setActivePurchasedProduct] = useState('全部');
  const [activeSleepDuration, setActiveSleepDuration] = useState('全部');
  const [showOnlyFocused, setShowOnlyFocused] = useState(false);
  const [activeCategoryTab, setActiveCategoryTab] = useState<'level' | 'layer' | 'duration' | 'timeRange' | 'intendedProduct' | 'purchasedProduct' | 'sleepDuration'>('layer');
  const [searchQuery, setSearchQuery] = useState('');
  const isSleepingFilterActive = activeLayer === '沉睡Plus' || activeLayer === '沉睡已付费';

  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editingField, setEditingField] = useState<'grade' | 'stage' | 'problem' | null>(null);
  const [tempProblems, setTempProblems] = useState<string[]>([]);
  const [expandedUserIds, setExpandedUserIds] = useState<{ [key: string]: boolean }>({});
  const [copiedUserId, setCopiedUserId] = useState<string | null>(null);

  const handleSelectLayer = (val: string) => {
    setActiveLayer(val);
    setActiveIntendedProduct('全部');
    setActivePurchasedProduct('全部');
    setActiveSleepDuration('全部');
  };

  const getLevelCount = (lvl: string) => {
    if (lvl === '全部') return members.length;
    return members.filter(m => m.level.trim().toLowerCase() === lvl.trim().toLowerCase()).length;
  };

  const levelOptions = [
    { name: '全部', count: getLevelCount('全部') },
    { name: 'Svip', count: getLevelCount('Svip') },
    { name: 'Plus', count: getLevelCount('Plus') },
    { name: '搭档', count: getLevelCount('搭档') },
    { name: '超级会员', count: getLevelCount('超级会员') },
    { name: '院长', count: getLevelCount('院长') },
  ];

  const getLayerCount = (layerName: string) => {
    if (layerName === '全部') return members.length;
    return members.filter(m => m.studentLayer === layerName).length;
  };

  const layerOptions = [
    { name: '全部', count: getLayerCount('全部') },
    { name: '高意向', count: getLayerCount('高意向') },
    { name: '已绑定', count: getLayerCount('已绑定') },
    { name: '沉睡Plus', count: getLayerCount('沉睡Plus') },
    { name: '沉睡已付费', displayName: `沉睡已付费(${getLayerCount('沉睡已付费')})` },
    { name: '在学已付费', displayName: `在学已付费(${getLayerCount('在学已付费')})` }
  ];

  const getDurationCount = (dur: string) => {
    if (dur === '全部') return members.length;
    return members.filter(m => {
      const hours = m.watchHours || 0;
      const mins = hours * 60;
      if (dur === '0-30分钟') return mins <= 30;
      if (dur === '30-60分钟') return mins > 30 && mins <= 60;
      if (dur === '60分钟以上') return mins > 60;
      return false;
    }).length;
  };

  const durationOptions = [
    { name: '全部', count: getDurationCount('全部') },
    { name: '0-30分钟', count: getDurationCount('0-30分钟') },
    { name: '30-60分钟', count: getDurationCount('30-60分钟') },
    { name: '60分钟以上', count: getDurationCount('60分钟以上') }
  ];

  const getTimeRangeCount = (val: string) => {
    if (val === '全部') return members.length;
    return members.filter(m => m.timeTag === val).length;
  };

  const timeRangeOptions = [
    { name: '全部', count: getTimeRangeCount('全部') },
    { name: '7天内注册', count: getTimeRangeCount('7天内注册') },
    { name: '30天内注册', count: getTimeRangeCount('30天内注册') },
    { name: '7天内到期', count: getTimeRangeCount('7天内到期') },
    { name: '30天内到期', count: getTimeRangeCount('30天内到期') }
  ];

  const getIntendedCount = (prod: string) => {
    if (prod === '全部') {
      return members.filter(m => m.studentLayer === '高意向' || m.studentLayer === '已绑定').length;
    }
    return members.filter(m => (m.studentLayer === '高意向' || m.studentLayer === '已绑定') && m.intendedProduct === prod).length;
  };

  const getPurchasedCount = (prod: string) => {
    if (prod === '全部') {
      return members.filter(m => m.studentLayer === '沉睡Plus' || m.studentLayer === '沉睡已付费' || m.studentLayer === '在学已付费').length;
    }
    return members.filter(m => (m.studentLayer === '沉睡Plus' || m.studentLayer === '沉睡已付费' || m.studentLayer === '在学已付费') && m.purchasedProduct === prod).length;
  };

  const getSleepDurationCount = (dur: string) => {
    if (dur === '全部') {
      return members.filter(m => m.studentLayer === '沉睡Plus' || m.studentLayer === '沉睡已付费').length;
    }
    return members.filter(m => (m.studentLayer === '沉睡Plus' || m.studentLayer === '沉睡已付费') && m.sleepDuration === dur).length;
  };

  const intendedProductOptions = [
    { name: '全部', count: getIntendedCount('全部') },
    { name: '19.9', count: getIntendedCount('19.9') },
    { name: '实践班', count: getIntendedCount('实践班') },
    { name: '扶小鹰', count: getIntendedCount('扶小鹰') },
    { name: '180父母训练营', count: getIntendedCount('180父母训练营') }
  ];

  const purchasedProductOptions = [
    { name: '全部', count: getPurchasedCount('全部') },
    { name: '19.9', count: getPurchasedCount('19.9') },
    { name: '实践班', count: getPurchasedCount('实践班') },
    { name: '扶小鹰', count: getPurchasedCount('扶小鹰') },
    { name: '180父母训练营', count: getPurchasedCount('180父母训练营') },
    { name: '其他', count: getPurchasedCount('其他') }
  ];

  const sleepDurationOptions = [
    { name: '全部', count: getSleepDurationCount('全部') },
    { name: '3-6个月', count: getSleepDurationCount('3-6个月') },
    { name: '6-12个月', count: getSleepDurationCount('6-12个月') },
    { name: '12个月以上', count: getSleepDurationCount('12个月以上') }
  ];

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

  const filteredMembers = members.filter(m => {
    // 重点关注过滤
    if (showOnlyFocused && !m.isFocused) {
      return false;
    }

    // 搜索词过滤：支持名字、昵称、手机号
    const lowerQuery = searchQuery.trim().toLowerCase();
    if (lowerQuery) {
      const matchSearch = m.nickname.toLowerCase().includes(lowerQuery) || 
                          (m.phone && m.phone.includes(lowerQuery)) ||
                          m.level.toLowerCase().includes(lowerQuery);
      if (!matchSearch) return false;
    }

    // 级别筛选
    if (activeTag !== '全部') {
      if (m.level.toLowerCase() !== activeTag.toLowerCase()) return false;
    }

    // 学员分层筛选
    if (activeLayer !== '全部') {
      if (m.studentLayer !== activeLayer) return false;
    }

    // 注册/到期时间筛选
    if (activeTimeRange !== '全部') {
      if (m.timeTag !== activeTimeRange) return false;
    }

    // 看课时长筛选
    if (activeDuration !== '全部') {
      const hours = m.watchHours || 0;
      const mins = hours * 60;
      if (activeDuration === '0-30分钟') {
        if (mins > 30) return false;
      } else if (activeDuration === '30-60分钟') {
        if (mins <= 30 || mins > 60) return false;
      } else if (activeDuration === '60分钟以上') {
        if (mins <= 60) return false;
      }
    }

    // 意向产品筛选
    if ((activeLayer === '高意向' || activeLayer === '已绑定') && activeIntendedProduct !== '全部') {
      if (m.intendedProduct !== activeIntendedProduct) return false;
    }

    // 已购产品筛选
    if ((activeLayer === '沉睡Plus' || activeLayer === '沉睡已付费' || activeLayer === '在学已付费') && activePurchasedProduct !== '全部') {
      if (m.purchasedProduct !== activePurchasedProduct) return false;
    }

    // 沉睡时长筛选
    if ((activeLayer === '沉睡Plus' || activeLayer === '沉睡已付费') && activeSleepDuration !== '全部') {
      if (m.sleepDuration !== activeSleepDuration) return false;
    }

    return true;
  });

  const renderFollowUpCard = (member: Member, isFullscreen = false) => {
    const isSleepingFilterActive = member.studentLayer === '沉睡Plus' || member.studentLayer === '沉睡已付费';
    const chat = getMemberChat(member.id);
    const isRecording = isMicRecording[member.id] || false;
    const typingVal = userTypingText[member.id] || '';

    const goProfile = () => {
      const mappedMember = {
        ...member,
        coreProblem: member.childProblem?.join('、') || member.coreProblem,
        tags: member.childProblem && member.childProblem.length > 0 ? [...member.childProblem] : member.tags,
      };
      onSelectMember(mappedMember);
    };

    return (
      <div 
        key={member.id} 
        className={cn(
          isFullscreen 
            ? "w-full h-full bg-white relative overflow-hidden text-left flex flex-col p-6 text-sm"
            : "w-full h-auto bg-white rounded-3xl p-4 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-md border border-gray-100 hover:border-indigo-200/95 relative overflow-hidden text-left flex flex-col justify-between transition-all"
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
                  member.studentLayer === '沉睡Plus' && "bg-slate-100 text-slate-705 border-slate-200/50",
                  member.studentLayer === '沉睡已付费' && "bg-slate-100 text-slate-705 border-slate-200/50",
                  member.studentLayer === '在学已付费' && "bg-emerald-50 text-emerald-700 border-emerald-100/50",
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
              {member.studentLayer === '在学已付费' && (
                <div className="text-[9px] text-indigo-655 font-bold mt-0.5 truncate max-w-[150px]">
                  已学课程：{getStudiedCoursesStr(member)}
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
            {/* 重点关注 按钮 */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setMembers(prev => prev.map(m => m.id === member.id ? { ...m, isFocused: !m.isFocused } : m));
              }}
              className={cn(
                "p-1.5 rounded-xl border flex items-center justify-center gap-1 transition-all active:scale-[0.93] shrink-0 cursor-pointer shadow-xs text-[10px] font-bold px-2 py-1",
                member.isFocused 
                  ? "bg-amber-500 border-amber-500 text-white" 
                  : "bg-slate-50 border-gray-200 text-gray-500 hover:bg-slate-100"
              )}
            >
              <Star className={cn("w-3 h-3 shrink-0", member.isFocused ? "fill-white text-white" : "text-gray-400 fill-none")} />
              <span>重点关注</span>
            </button>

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
               className="p-1.5 bg-slate-50 hover:bg-slate-100/90 text-gray-600 border border-gray-200/85 rounded-xl flex items-center justify-center transition-all active:scale-95 shrink-0 cursor-pointer shadow-xs"
               title={isFullscreen ? "缩小" : "全屏"}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5 text-indigo-550 shrink-0" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5 text-indigo-550 shrink-0" />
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
                        <span className="text-[9px] text-gray-405 block">孩子遇到问题：</span>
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
                        <span className="text-[9px] text-gray-405 block">当前就读年级：</span>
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
                        <span className="text-[9px] text-gray-405 block">家长沟通情绪：</span>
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
              <span className="text-[9px] text-gray-405 font-extrabold px-1">AI学员助手</span>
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
              <span className="text-[9px] text-gray-455 font-extrabold px-1">AI学员助手</span>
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
                className="w-full bg-gray-50 focus:bg-white border border-gray-150 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 pr-20 text-xs font-bold text-gray-855 focus:outline-none transition-all placeholder-gray-455 font-sans shadow-xs"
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
    <div className="bg-[#F8F9FA] min-h-screen">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">学员管理</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-4">
        {/* Part 1: Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
          <input 
            type="text" 
            placeholder="输入名字/手机号/昵称搜索学员"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border-0 rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-indigo-500 shadow-sm font-medium"
          />
        </div>

        {/* Part 2: Advanced Dynamic Filters Card */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100/80 space-y-3">
          {/* Row 1: Filter categories and their active selections */}
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-1 scrollbar-none">
            {(() => {
              const filterCategories = [
                { id: 'level', label: '学员级别', currentValue: activeTag, count: levelOptions.find(o => o.name === activeTag)?.count || 0 },
                { id: 'layer', label: '学员跟进', currentValue: activeLayer, count: layerOptions.find(o => o.name === activeLayer)?.count || 0 },
                { id: 'duration', label: '看课时长', currentValue: activeDuration, count: durationOptions.find(o => o.name === activeDuration)?.count || 0 },
                { id: 'timeRange', label: '注册/到期', currentValue: activeTimeRange, count: timeRangeOptions.find(o => o.name === activeTimeRange)?.count || 0 },
              ];

              const showIntended = activeLayer === '高意向' || activeLayer === '已绑定';

              if (showIntended) {
                filterCategories.push({
                  id: 'intendedProduct',
                  label: '意向产品',
                  currentValue: activeIntendedProduct,
                  count: intendedProductOptions.find(o => o.name === activeIntendedProduct)?.count || 0
                });
              }

              const isTabAvailable = filterCategories.some(c => c.id === activeCategoryTab);
              const effectiveTab = isTabAvailable ? activeCategoryTab : 'layer';

              return (
                <>
                  <button
                    type="button"
                    onClick={() => setShowOnlyFocused(!showOnlyFocused)}
                    className={cn(
                      "px-3 py-1.5 text-xs font-bold rounded-xl border flex items-center gap-1.5 transition-all shrink-0 select-none active:scale-95",
                      showOnlyFocused
                        ? "bg-amber-500 border-amber-500 text-white shadow-sm font-bold"
                        : "bg-amber-50/60 border-amber-100 text-amber-700 hover:border-amber-200 hover:bg-amber-100/30"
                    )}
                  >
                    <Star className={cn("w-3.5 h-3.5 transition-transform", showOnlyFocused ? "text-white fill-white" : "text-amber-500 fill-none")} />
                    <span>重点关注({members.filter(m => m.isFocused).length})</span>
                  </button>

                  {filterCategories.map((cat) => {
                    const isActive = cat.id === effectiveTab;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategoryTab(cat.id as any)}
                        className={cn(
                          "px-3 py-1.5 text-xs font-semibold rounded-xl border flex items-center gap-1 transition-all shrink-0 select-none",
                          isActive
                            ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                            : "bg-gray-50/50 border-gray-100/80 text-gray-600 hover:border-indigo-150 hover:bg-indigo-50/30"
                        )}
                      >
                        <span className={cn(isActive ? "text-indigo-100" : "text-gray-400")}>{cat.label}：</span>
                        <span className="font-bold">{cat.currentValue}</span>
                        <ChevronDown className={cn("w-3 h-3 transition-transform shrink-0", isActive ? "text-indigo-100 rotate-180" : "text-gray-400")} />
                      </button>
                    );
                  })}
                </>
              );
            })()}
          </div>

          {/* Row 2: Selectable Choices for active selection category */}
          <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pt-2.5 border-t border-gray-50 scrollbar-none">
            {(() => {
              const filterCategories = [
                { id: 'level', label: '学员级别', currentValue: activeTag, count: levelOptions.find(o => o.name === activeTag)?.count || 0 },
                { id: 'layer', label: '学员跟进', currentValue: activeLayer, count: layerOptions.find(o => o.name === activeLayer)?.count || 0 },
                { id: 'duration', label: '看课时长', currentValue: activeDuration, count: durationOptions.find(o => o.name === activeDuration)?.count || 0 },
                { id: 'timeRange', label: '注册/到期', currentValue: activeTimeRange, count: timeRangeOptions.find(o => o.name === activeTimeRange)?.count || 0 },
              ];

              const showIntended = activeLayer === '高意向' || activeLayer === '已绑定';

              if (showIntended) {
                filterCategories.push({
                  id: 'intendedProduct',
                  label: '意向产品',
                  currentValue: activeIntendedProduct,
                  count: intendedProductOptions.find(o => o.name === activeIntendedProduct)?.count || 0
                });
              }

              const isTabAvailable = filterCategories.some(c => c.id === activeCategoryTab);
              const effectiveTab = isTabAvailable ? activeCategoryTab : 'layer';

              return (
                <div className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none flex-1">
                  {effectiveTab === 'level' && levelOptions.map(o => (
                    <button
                      key={o.name}
                      type="button"
                      onClick={() => setActiveTag(o.name)}
                      className={cn(
                        "px-2.5 py-1 text-xs rounded-xl border transition-all shrink-0 select-none",
                        activeTag === o.name
                          ? "bg-indigo-50 border-indigo-250 text-indigo-700 font-bold shadow-sm"
                          : "bg-gray-50/20 border-gray-100/75 text-gray-500 hover:border-gray-250 hover:bg-gray-50"
                      )}
                    >
                      {o.name}({o.count})
                    </button>
                  ))}

                  {effectiveTab === 'layer' && layerOptions.map(o => {
                    const labelText = o.displayName || `${o.name}(${o.count})`;
                    return (
                      <button
                        key={o.name}
                        type="button"
                        onClick={() => handleSelectLayer(o.name)}
                        className={cn(
                          "px-2.5 py-1 text-xs rounded-xl border transition-all shrink-0 select-none",
                          activeLayer === o.name
                            ? "bg-indigo-50 border-indigo-255 text-indigo-700 font-bold shadow-sm"
                            : "bg-gray-50/20 border-gray-100/75 text-gray-500 hover:border-gray-255 hover:bg-gray-50"
                        )}
                      >
                        {labelText}
                      </button>
                    );
                  })}

                  {effectiveTab === 'duration' && durationOptions.map(o => (
                    <button
                      key={o.name}
                      type="button"
                      onClick={() => setActiveDuration(o.name)}
                      className={cn(
                        "px-2.5 py-1 text-xs rounded-xl border transition-all shrink-0 select-none",
                        activeDuration === o.name
                          ? "bg-indigo-50 border-indigo-250 text-indigo-700 font-bold shadow-sm"
                          : "bg-gray-50/20 border-gray-100/75 text-gray-500 hover:border-gray-250 hover:bg-gray-50"
                      )}
                    >
                      {o.name}({o.count})
                    </button>
                  ))}

                  {effectiveTab === 'timeRange' && timeRangeOptions.map(o => (
                    <button
                      key={o.name}
                      type="button"
                      onClick={() => setActiveTimeRange(o.name)}
                      className={cn(
                        "px-2.5 py-1 text-xs rounded-xl border transition-all shrink-0 select-none",
                        activeTimeRange === o.name
                          ? "bg-indigo-50 border-indigo-250 text-indigo-700 font-bold shadow-sm"
                          : "bg-gray-50/20 border-gray-100/75 text-gray-500 hover:border-gray-250 hover:bg-gray-50"
                      )}
                    >
                      {o.name}({o.count})
                    </button>
                  ))}

                  {effectiveTab === 'intendedProduct' && intendedProductOptions.map(o => (
                    <button
                      key={o.name}
                      type="button"
                      onClick={() => setActiveIntendedProduct(o.name)}
                      className={cn(
                        "px-2.5 py-1 text-xs rounded-xl border transition-all shrink-0 select-none",
                        activeIntendedProduct === o.name
                          ? "bg-indigo-50 border-indigo-250 text-indigo-700 font-bold shadow-sm"
                          : "bg-gray-50/20 border-gray-100/75 text-gray-550 hover:border-gray-250 hover:bg-gray-50"
                      )}
                    >
                      {o.name}({o.count})
                    </button>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>

        {/* Part 3: Member List */}
        <div className="space-y-4 pb-10">
          {filteredMembers.map((member) => renderFollowUpCard(member, false))}
        </div>
      </div>

      {/* Edit Grade or Pain Point Overlay Modal */}
      <AnimatePresence>
        {editingUserId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setEditingUserId(null);
                setEditingField(null);
              }}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl z-50 text-left"
            >
              <h3 className="text-base font-extrabold text-gray-900 mb-4">
                {editingField === 'grade' 
                  ? '选择孩子年级' 
                  : editingField === 'stage' 
                  ? '选择跟进阶段' 
                  : '选择主要痛点/核心卡点'}
              </h3>

              {editingField === 'grade' ? (
                <div className="grid grid-cols-3 gap-2">
                  {['小一', '小二', '小三', '小四', '小五', '小六', '初一', '初二', '初三', '高一', '高二', '高三'].map(g => {
                    const currentUser = members.find(u => u.id === editingUserId);
                    const isSelected = currentUser?.childGrade === g;
                    return (
                      <button
                        key={g}
                        onClick={() => {
                          handleUpdateUserField(editingUserId!, 'childGrade', g);
                          setEditingUserId(null);
                          setEditingField(null);
                        }}
                        className={cn(
                          "py-2.5 px-1 rounded-xl text-xs font-black border transition-all text-center",
                          isSelected 
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                            : "bg-gray-50 border-gray-100 text-gray-650 hover:border-indigo-150"
                        )}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              ) : editingField === 'stage' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-1">
                    {(isSleepingFilterActive
                      ? ['① 主动链接破冰', '② 重建情感信任', '③ 精准挖需', '④ 家长归因', '⑤ 了解停止学习原因', '⑥ 强调继续学习重要性']
                      : ['①主动破冰', '②建立情感连接', '③精准挖需', '④家长归因', '⑤给学习建议', '⑥塑造课程/产品价值', '⑦异议处理和关单']
                    ).map(s => {
                      const currentUser = members.find(u => u.id === editingUserId);
                      const isSelected = currentUser?.studentStage === s;
                      return (
                        <button
                          key={s}
                          onClick={() => {
                            handleUpdateUserField(editingUserId!, 'studentStage', s);
                            setEditingUserId(null);
                            setEditingField(null);
                          }}
                          className={cn(
                            "py-2.5 px-4 rounded-xl text-xs font-bold border transition-all flex items-center justify-between text-left",
                            isSelected 
                              ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                              : "bg-gray-50 border-gray-100 text-gray-655 hover:border-indigo-150"
                          )}
                        >
                          <span>{s}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0" />}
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
                        handleUpdateUserField(editingUserId!, 'studentStage', undefined);
                        setEditingUserId(null);
                        setEditingField(null);
                      }}
                      className="flex-1 py-2.5 bg-rose-50 border border-rose-100 text-rose-600 rounded-xl text-xs font-bold hover:bg-rose-100/50 transition-all opacity-95 hover:opacity-100"
                    >
                      清除卡点/不设阶段
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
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
                            "py-2.5 px-3 rounded-xl text-xs font-bold border transition-all flex items-center justify-between",
                            isSelected 
                              ? "bg-rose-50 border-rose-200 text-rose-600" 
                              : "bg-gray-50 border-gray-100 text-gray-655 hover:border-rose-150"
                          )}
                        >
                          <span>{p}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-rose-500 shrink-0" />}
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
                      className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-md shadow-indigo-100"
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
    </div>
  );
}
