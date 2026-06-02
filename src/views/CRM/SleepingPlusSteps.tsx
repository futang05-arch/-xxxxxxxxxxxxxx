import React, { useState } from 'react';
import { Copy, ShieldCheck, Heart, AlertCircle, Sparkles, Target, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SleepingPlusStepsProps {
  stepIdx: number;
  copiedText: string | null;
  handleCopy: (text: string) => void;
}

export const SleepingPlusSteps: React.FC<SleepingPlusStepsProps> = ({
  stepIdx,
  copiedText,
  handleCopy
}) => {
  const [localCopiedText, setLocalCopiedText] = useState<string | null>(null);

  const triggerCopy = (text: string) => {
    handleCopy(text);
    setLocalCopiedText(text);
    setTimeout(() => setLocalCopiedText(null), 2000);
  };

  const isCopied = (text: string) => {
    return copiedText === text || localCopiedText === text;
  };

  // State Step 1 (Index 1)
  const [relationStage, setRelationStage] = useState<'刚认识' | '已认识但不熟' | '已开始聊孩子' | '已建立基础信任' | '愿意持续沟通'>('刚认识');

  // State Step 2 (Index 2)
  const [sleepingChildProblem, setSleepingChildProblem] = useState<string>('沉迷手机');
  const [sleepingProblemFrequency, setSleepingProblemFrequency] = useState<string>('经常发生');
  const [sleepingParentReaction, setSleepingParentReaction] = useState<string>('讲道理');
  const [sleepingExpectedDirection, setSleepingExpectedDirection] = useState<string>('主动学习');

  // State Step 3 (Index 3)
  const [sleepingChildEmotion, setSleepingChildEmotion] = useState<string>('不耐烦');
  const [sleepingParentResult, setSleepingParentResult] = useState<string>('没变化');

  // State Step 4 (Index 4)
  const [sleepingStopReason, setSleepingStopReason] = useState<string>('学了没用/没看到效果');
  const [sleepingEnergyState, setSleepingEnergyState] = useState<string>('能量中等，可以适量学习');
  const [sleepingLovedContent, setSleepingLovedContent] = useState<string[]>(['王博士的课']);

  // State Step 5 (Index 5)
  const [sleepingLearnAttitude, setSleepingLearnAttitude] = useState<string>('觉得道理都懂，不需要再学了');
  const [sleepingCorePainPoint, setSleepingCorePainPoint] = useState<string>('自己焦虑，情绪控制不住');

  // State Step 6 (Index 6)
  const [sleepingResponseStatus, setSleepingResponseStatus] = useState<string>('比较被动，说"好的""知道了"（敷衍）');
  const [sleepingMainConcern, setSleepingMainConcern] = useState<string>('怕自己做不到');

  // State Step 7 (Index 7)
  const [sleepingActionState, setSleepingActionState] = useState<string>('听了课，但还没开始践行');
  const [sleepingActionDifficulty, setSleepingActionDifficulty] = useState<string>('知道但做不到');

  return (
    <div className="space-y-4">
      {/* 1. 主动链接与破冰 */}
      {stepIdx === 0 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 动作：主动链接且真心关注</span>
          
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                <span>首次接触话术推荐 (示例)</span>
              </span>
              <button 
                type="button"
                onClick={() => triggerCopy(`现在家长真的都挺不容易的,白天忙工作，晚上还得管学习。我发现很多孩子一到这个阶段，家长都特别容易焦虑。刚刚看到您陪孩子特别有耐心，像您这样愿意认真陪伴孩子的家长，其实特别难得`)}
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isCopied(`现在家长真的都挺不容易的,白天忙工作，晚上还得管学习。我发现很多孩子一到这个阶段，家长都特别容易焦虑。刚刚看到您陪孩子特别有耐心，像您这样愿意认真陪伴孩子的家长，其实特别难得`) ? '已复制 ✓' : '复制话术'}</span>
              </button>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
              “现在家长真的都挺不容易的,白天忙工作，晚上还得管学习。我发现很多孩子一到这个阶段，家长都特别容易焦虑。刚刚看到您陪孩子特别有耐心，像您这样愿意认真陪伴孩子的家长，其实特别难得”
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-gray-800 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                <span>熟人版话术推荐 (示例)</span>
              </span>
              <button 
                type="button"
                onClick={() => triggerCopy(`我现在越来越觉得，做家长真的太难了,没有人教过我们，怎么当父母。看到你最近朋友圈发孩子学习那个事，您最近状态还好吗？`)}
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isCopied(`我现在越来越觉得，做家长真的太难了,没有人教过我们，怎么当父母。看到你最近朋友圈发孩子学习那个事，您最近状态还好吗？`) ? '已复制 ✓' : '复制话术'}</span>
              </button>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-100/60 select-all shadow-sm">
              “我现在越来越觉得，做家长真的太难了,没有人教过我们，怎么当父母。看到你最近朋友圈发孩子学习那个事，您最近状态还好吗？”
            </p>
          </div>
        </div>
      )}

      {/* 2. 建立情感与信任链接 */}
      {stepIdx === 1 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🤝 动作：持续聊天，建立极深好感度</span>
          
          <label className="text-[11px] font-bold text-gray-500 block mb-1">请研判家长当前的熟络关系阶段</label>
          <div className="flex flex-wrap gap-2">
            {(['刚认识', '已认识但不熟', '已开始聊孩子', '已建立基础信任', '愿意持续沟通'] as const).map(option => (
              <button
                key={option}
                type="button"
                onClick={() => setRelationStage(option)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                  relationStage === option 
                    ? "bg-indigo-600 border-indigo-600 text-white shadow-sm font-black" 
                    : "bg-gray-50 border-gray-150 text-gray-650 hover:bg-gray-100"
                )}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="bg-indigo-50/30 rounded-2xl p-4 border border-indigo-100/50 space-y-3">
            <div className="flex items-start space-x-2">
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-black shrink-0 mt-0.5">该阶段对应原则</span>
              <p className="text-xs text-indigo-900 leading-normal font-bold">
                {{
                  '刚认识': '刚认识：仅知姓名。侧重于以温柔、礼貌的朋友视角，不谈说大爱，通过朋友圈互动或轻松建联，降低或消除距离感。',
                  '已认识但不熟': '已认识但不熟：有基本打招呼但没开始掏底。侧重于结合日常生活场景、同城生活或突发天气等话题，关爱其日常生活，多关注她少谈大爱。',
                  '已开始聊孩子': '已开始聊孩子：提及具体年级或大致面临的管束瓶颈。扮演好懂她的倾听树洞、完全同频，不可过早去指导或兜售方法。',
                  '已建立基础信任': '已建立基础信任：能分享一些比较隐私的家长心得或挫败细节。肯定家长付出的良心，温和启发，用正向视角建立伙伴关系。',
                  '愿意持续沟通': '愿意持续沟通：沟通高频。侧重分享不需要打卡的、零压力的精巧脑图资料，建立长期的高频良性链接。'
                }[relationStage]}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-indigo-100/30">
              <span className="text-[11px] font-black text-indigo-900 flex items-center space-x-1">
                <span>推荐沟通话术</span>
              </span>
              <button 
                type="button"
                onClick={() => {
                  const sc = {
                    '刚认识': '“哈喽呀！前两天在朋友圈看见您分享的那篇关于孩子心理建设的文章，我也非常安利这个观点。对于现在的孩子，建立充足的安全感确实是第一步。您在育儿上很有生活智慧，向您学习！”',
                    '已认识但不熟': '“哈喽呀！现在白天忙、晚上还要盯着家庭生活开支，做家长真挺容易疲惫的。看您朋友圈最近带娃的状态真的很有耐心。咱们最近各方面都还顺利吗？”',
                    '已开始聊孩子': '“其实平时辅导孩子真是跟打仗一样，我也经常接到家长吐槽。孩子心思极其敏感，急了更容易拉扯。咱们先不急，站在他的难处去看一看他畏难背后的感受。”',
                    '已建立基础信任': '“特别理解您现在既盼着孩子好、又生怕使错劲的感觉。其实您已经做得很到位了，只要有一点细微的正面鼓励就极好。平时也要给自己腾点放松的余地哦，别太紧绷~”',
                    '愿意持续沟通': '“近期我刚好备了一份非常实用的《习惯落地高频无压沟通精美脑图》，随手发您。它不用强求完成，只是平时做个精美装饰贴在显眼位置，您拿着随便翻翻看看就好，零压力哈~”'
                  }[relationStage];
                  triggerCopy(sc);
                }}
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-850 flex items-center space-x-0.5 bg-transparent border-none cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>复制话术</span>
              </button>
            </div>

            <p className="text-xs text-indigo-950 font-semibold leading-relaxed bg-white p-3.5 rounded-xl border border-indigo-100 shadow-sm">
              {{
                '刚认识': '“哈喽呀！前两天在朋友圈看见您分享的那篇关于孩子心理建设的文章，我也非常安利这个观点。对于现在的孩子，建立充足的安全感确实是第一步。您在育儿上很有生活智慧，向您学习！”',
                '已认识但不熟': '“哈喽呀！现在白天忙、晚上还要盯着家庭生活开支，做家长真挺容易疲惫的。看您朋友圈最近带娃的状态真的很有耐心。咱们最近各方面都还顺利吗？”',
                '已开始聊孩子': '“其实平时辅导孩子真是跟打仗一样，我也经常接到家长吐槽。孩子心思极其敏感，急了更容易拉扯。咱们先不急，站在他的难处去看一看他畏难背后的感受。”',
                '已建立基础信任': '“特别理解您现在既盼着孩子好、又生怕使错劲的感觉。其实您已经做得很到位了，只要有一点细微的正面鼓励就极好。平时也要给自己腾点放松的余地哦，别太紧绷~”',
                '愿意持续沟通': '“近期我刚好备了一份非常实用的《习惯落地高频无压沟通精美脑图》，随手发您。它不用强求完成，只是平时做个精美装饰贴在显眼位置，您拿着随便翻翻看看就好，零压力哈~”'
              }[relationStage]}
            </p>
          </div>
        </div>
      )}

      {/* 3. 需求挖掘 */}
      {stepIdx === 2 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🚀 动作：开放提问，探索痛点</span>
          
          <div className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 space-y-4 shadow-inner">
            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>1. 孩子当前面临的头号问题 (单选)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['沉迷手机', '拖拉磨蹭', '叛逆顶嘴', '情绪暴躁', '厌学休学', '成绩下滑'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingChildProblem(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingChildProblem === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>2. 孩子核心卡点的发生频率 (单选)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['偶尔发生', '经常发生', '每天发生', '最近突然变严重', '已经持续很久'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingProblemFrequency(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingProblemFrequency === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>3. 家长当前日常主要的应对管束手段 (单选)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['催促', '讲道理', '吼叫', '冷处理', '没收手机', '放任管束', '和老师沟通'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingParentReaction(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingParentReaction === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>4. 家长期待最先改善的方向 (单选)</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['主动学习', '少玩手机', '亲子关系变好', '愿意沟通', '情绪稳定', '成绩提升'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingExpectedDirection(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingExpectedDirection === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>新问题探查版 话术</span>
              </span>
              <button 
                type="button"
                onClick={() => triggerCopy(`您可以和我说下最近让您最头疼的一件事是什么吗？当时您是怎么和孩子沟通、怎么处理的呀？`)}
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isCopied(`您可以和我说下最近让您最头疼的一件事是什么吗？当时您是怎么和孩子沟通、怎么处理的呀？`) ? '已复制 ✓' : '复制话术'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
              “您可以和我说下最近让您最头疼的一件事是什么吗？当时您是怎么和孩子沟通、怎么处理的呀？”
            </p>
          </div>

          {(() => {
            const hscript = `上次您提到过孩子在【${sleepingChildProblem}】上比较让您感到操心。这段时间悄悄过去，现在磨合有没有好转一些？还是跟之前差异不大？您最近自己状态放松一些吗？有没有比之前负担轻一点？`;
            return (
              <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                    <span>历史跟进回访版 话术</span>
                  </span>
                  <button 
                    type="button"
                    onClick={() => triggerCopy(hscript)}
                    className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isCopied(hscript) ? '已复制 ✓' : '复制话术'}</span>
                  </button>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                  “{hscript}”
                </p>
              </div>
            );
          })()}
        </div>
      )}

      {/* 4. 问题分析与家长归因 */}
      {stepIdx === 3 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🗣️ 动作：归因并卸下管教执念</span>
          
          <div className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 space-y-4">
            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">1. 孩子受到管束对抗时的情绪反应状况 (单选)</label>
              <div className="flex flex-wrap gap-1.5">
                {['抗拒', '冷漠', '暴躁', '不耐烦', '不说话', '情绪崩溃'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingChildEmotion(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingChildEmotion === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">2. 之后教育应对反馈的实际沟通效果极简反馈 (单选)</label>
              <div className="flex flex-wrap gap-1.5">
                {['孩子更抗拒', '暂时听话', '没变化', '关系更紧张', '家长更崩溃'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingParentResult(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingParentResult === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>动作一：分析真相 话术推荐</span>
              </span>
              <button 
                type="button"
                onClick={() => triggerCopy(`“您看，当时咱们用这个法子说完，孩子就是不声不响抗议，咱们自己也精疲力竭。因为在磨合中，指令一旦高压，孩子就本能防御，脑子里想的根本不是怎么反白，而是如何躲过这一波。所以只要孩子抗拒机制开启，我们说得越对，拉扯得越厉害。咱们可以试着换种姿势，孩子能接了，这事就好解决。”`)}
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 bg-transparent border-none cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isCopied(`“您看，当时咱们用这个法子说完，孩子就是不声不响抗议，咱们自己也精疲力竭。因为在磨合中，指令一旦高压，孩子就本能防御，脑子里想的根本不是怎么反白，而是如何躲过这一波。所以只要孩子抗拒机制开启，我们说得越对，拉扯得越厉害。咱们可以试着换种姿势，孩子能接了，这事就好解决。”`) ? '已复制 ✓' : '复制话术'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
              “您看，当时咱们用这个法子说完，孩子就是不声不响抗议，咱们自己也精疲力竭。因为在磨合中，指令一旦高压，孩子就本能防御，脑子里想的根本不是怎么反白，而是如何躲过这一波。所以只要孩子抗拒机制开启，我们说得越对，拉扯得越厉害。咱们可以试着换种姿势，孩子能接了，这事就好解决。”
            </p>
          </div>

          <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <span>动作二：柔和家长归因 话术推荐</span>
              </span>
              <button 
                type="button"
                onClick={() => triggerCopy(`“其实您做得非常好、非常有家庭责任心，只是现在的沟通法子实在太损耗您。大多数对抗都不是孩子存心作对，而是关系一旦绷紧，他的求生本能阻碍了他配合。我们要做的不是加大声音，而是退一步，把咱们绷紧的说话语态松掉。咱们不累，家庭就轻了。”`)}
                className="text-[10px] font-black text-indigo-600 hover:text-indigo-800 flex items-center space-x-0.5 bg-transparent border-none cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{isCopied(`“其实您做得非常好、非常有家庭责任心，只是现在的沟通法子实在太损耗您。大多数对抗都不是孩子存心作对，而是关系一旦绷紧，他的求生本能阻碍了他配合。我们要做的不是加大声音，而是退一步，把咱们绷紧的说话语态松掉。咱们不累，家庭就轻了。”`) ? '已复制 ✓' : '复制话术'}</span>
              </button>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
              “其实您做得非常好、非常有家庭责任心，只是现在的沟通法子实在太损耗您。大多数对抗都不是孩子存心作对，而是关系一旦绷紧，他的求生本能阻碍了他配合。我们要做的不是加大声音，而是退一步，把咱们绷紧的说话语态松掉。咱们不累，家庭就轻了。”
            </p>
          </div>
        </div>
      )}

      {/* 5. 消除顾虑与匹配科学方案 */}
      {stepIdx === 4 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🛡️ 动作：动态消除摩擦点与定制建议</span>
          
          <div className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 space-y-4 shadow-sm">
            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">1. 导致终止阶段性学习的真实原因 (单选)</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  '学了没用/没看到效果',
                  '太难了/做不到/有挫败感',
                  '没时间/太忙了',
                  '家人反对/不支持',
                  '体验不好/服务不到位',
                  '当时问题解决了，觉得不需要了',
                  '转到其他平台学习了',
                  '其他原因'
                ].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingStopReason(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all text-left pl-2.5 leading-snug active:scale-95",
                      sleepingStopReason === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">2. 研判家长当前真实的心力与能量状态 (单选)</label>
              <div className="flex flex-col gap-1.5">
                {[
                  '能量极低，完全动不起来',
                  '能量较低，只能做很少的事',
                  '能量中等，可以适量学习',
                  '能量还不错，愿意主动学习',
                  '能量很高，行动力很强'
                ].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingEnergyState(item)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all text-left pl-3 active:scale-95",
                      sleepingEnergyState === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">3. 之前学习中他最认可、最觉有温存和收获的部分 (可多选)</label>
              <div className="flex flex-wrap gap-1.5">
                {['王博士的课', '实操方法类的课', '案例分享', '同伴交流', '打卡践行', '其他'].map(item => {
                  const isSel = sleepingLovedContent.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        if (isSel) {
                          setSleepingLovedContent(sleepingLovedContent.filter(x => x !== item));
                        } else {
                          setSleepingLovedContent([...sleepingLovedContent, item]);
                        }
                      }}
                      className={cn(
                        "px-2.5 py-1 rounded-xl text-xs font-bold border transition-all active:scale-95",
                        isSel 
                          ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                          : "bg-white border-gray-205 text-gray-650 hover:bg-gray-50"
                      )}
                    >
                      {item} {isSel ? '✓' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {(() => {
              let coText = "特别理解您当下的抉择和选择，孩子成长节奏本就没有强制标准，怎么舒适放松就怎么来，绝对没有任何压力。";
              if (sleepingStopReason === '学了没用/没看到效果') {
                coText = "“我特别理解您的真实感受，花了这么多精力，看不到立竿见影效果的确会失落。其实很多伙伴都会卡在这个过度带。家庭磨合像是在黑暗中探路，并不是咱们学得没见效，而是需要给彼此的心态腾出缓冲松绑的时间，不需要逼着自己去拿到几分指标才叫合格，对不对？”";
              } else if (sleepingStopReason === '太难了/做不到/有挫败感') {
                coText = "“我也太赞同和心疼了。平时又要做好繁重的生活职责、又要辅导盯学习，精力早就被榨干了。如果连带着学习这事还要给自己扣分、增添挫败沮丧，那真是太心疼和憋气了。咱们必须轻装上阵、学得毫无功课感，先把自己的舒适圈搭好才对！”";
              } else if (sleepingStopReason === '没时间/太忙了') {
                coText = "“特别理解，大伙天天都忙得跟陀螺一样一刻不得闲，哪可能抽出雷打不动的时间泡在大本课程里听。咱们这绝对不要把学习弄成一种功课。平时洗碗洗头、拖地等公交随手秒开听几句就够了，主打的就是不耗精力不增压，最合适您！”";
              } else if (sleepingStopReason === '家人反对/不支持') {
                coText = "“我彻底明白！在家里只有咱们自己在吃力地跟着改变、其他成员还要冷眼甚至指指点点，那种四顾无援的委屈太真实太伤心了。所以咱们现在切记不要想带上家里人，也不要大张旗鼓试。安安静静做好自己一两处的省力降温，自己轻松变好了他自然能觉得惊艳！”";
              } else if (sleepingStopReason === '体验不好/服务不到位') {
                coText = "“听到您的真诚吐槽，我首先诚意满满跟您道谢，服务上以前不周延不完美的地方实在给您赔礼。您本来是想找到轻松依靠的，倒平添了糟心事真的很真实。关于这一点，我们内部正在全方位改写精细化支持。如果下次能有一星半点让您满意，都是我们的至上喜悦。”";
              } else if (sleepingStopReason === '当时问题解决了，觉得不需要了') {
                coText = "“好赞啊！这意味着上次您身体力行带着大伙走了一轮极佳的跨越，产生了实际成果！真的大为庆贺！当然孩子的每个上台阶时期，都会呈现出五花八门的突发小反复，咱们平时就把降温工具包备存着，一旦需要，零压力随时翻阅，极其轻松得心应手啦~”";
              } else if (sleepingStopReason === '转到其他平台学习了') {
                coText = "“这简直太令人赞赏了！无论采纳哪一流派的科学方式，能让孩子关系舒缓下来您都做了一个无与伦比的表率！各家在小动作上有些许打法参照，也极好。您愿意多角度多思路给孩子护航，他有您这样的妈妈真是莫大好福气！”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>动态顾虑共情化解 推荐话术</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(coText)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-850 flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(coText) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                    {coText}
                  </p>
                </div>
              );
            })()}

            {(() => {
              let lAdvice = "建议咱们不要一上来设定什么行动大框架，容易陷入内耗。本阶段不要求践行，以听舒缓情绪案例为主。保持每天一两句好话沟通，低耗能良性退让，保持心灵的正面充能即可。";
              if (sleepingEnergyState.includes('极低') || sleepingEnergyState.includes('较低')) {
                lAdvice = "“以您当前的元气状况，极不推荐给自己强求课程大动作，这只会凭空吃力。咱们来做‘最舒坦的调频’：\n第一阶段：仅在通勤或休息五分钟里随心看看或听听，零自检不设定目标，缓解自责焦虑为主；\n第二阶段：仅挑选极其简单的日常动作，比如在吃饭时默默听他吐槽，给予两个点头就可以，先用最小的成本享受关系破冰的正面幸福！”";
              } else if (sleepingEnergyState.includes('中等')) {
                lAdvice = "“建议咱们采取小幅前进、小量积累的策略。不用强推或者大面积打卡。每隔两三天抽空看一下我们给您预备的经典极简工具条，不写作业不写长篇记录，像在家里贴上脑图作为装饰一样，让自己在极其佛系的状态中体验改变的惊喜。”";
              } else {
                lAdvice = "“您现在的精神面貌和自驱力真心非常赞！极其适合进行全闭环式的精准练习。我们可以给您提供《量身定制家庭高能互动脑图》，并在践行群内每天和有一样力量的伙伴进行一句话轻装打卡，体验火箭般的跃变突破！”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>贴心学习状态建议 (无任何强推推销，纯自驱肯定)</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(lAdvice)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(lAdvice) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3.5 rounded-xl border border-gray-150 whitespace-pre-line select-all shadow-sm">
                    {lAdvice}
                  </p>
                </div>
              );
            })()}

            {(() => {
              let stepAct = "您可以看一下咱们王博士非常经典的一篇《轻松放手三步法》案例听一听或者读一读，只需要5分钟，看一遍就懂，不要求实践，先心神不负重就好。看您觉得可以吗？";
              if (sleepingLovedContent.includes('王博士的课')) {
                stepAct = "“您可以先从听王博士的《提升高危期孩子自信的三句话》小音频单节听起，仅10分钟，听完不用考核任何成效，先体会那股轻快的劲，看我们觉得要不要试一试？”";
              } else if (sleepingLovedContent.includes('实操方法类的课')) {
                stepAct = "“您可以试着拿几句《沟通解药精简版》里的极简句型，在孩子今晚吃苹果或洗澡时温存着轻轻念一念，可以说是无负担的一秒互动，完全没有任何考核阻碍哦，您看可以吗？”";
              } else if (sleepingLovedContent.includes('案例分享')) {
                stepAct = "“建议您可以随手瞄一眼那篇《磨蹭女孩的母亲：如何用佛系态度赢回主动性》的心路体会，字数极少特别解压，看完了心里顿时能舒缓一大半压力。您看咱们抽两分钟看下好吗？”";
              } else if (sleepingLovedContent.includes('同伴交流')) {
                stepAct = "“今天工作忙累的话，咱们在小践行群里就只敲一个拥抱的表情，静静看看大伙一起努力陪伴生活的真实状态，心里踏实就极好。没有任何别的要求哈~”";
              } else if (sleepingLovedContent.includes('打卡践行')) {
                stepAct = "“今天晚上的小任务是一个超级简单的微小尝试：当孩子上床闭眼后，在心里虔诚摸摸他的背，由衷对他说一句有你真的很窝心。零门槛完成，感受心灵回温。您觉得今晚能试试吗？”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>推荐下一步无压微行动 (柔和好玩)</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(stepAct)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(stepAct) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                    {stepAct}
                  </p>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* 6. 强调继续学习的重要性 */}
      {stepIdx === 5 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🗣️ 动作：价值重构与正向激励</span>
          
          <div className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 space-y-4">
            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">1. 家长对继续学习的防备态度 (单选)</label>
              <div className="flex flex-col gap-1.5">
                {[
                  '觉得学习没用，都是鸡汤',
                  '觉得道理都懂，不需要再学了',
                  '觉得学习有用但自己做不到',
                  '觉得学习有用但没时间学',
                  '愿意学习但不知道学什么',
                  '已经在主动学习了'
                ].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingLearnAttitude(item)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all text-left pl-3 active:scale-95",
                      sleepingLearnAttitude === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-205 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">2. 家中当前最大的磨合痛点 (单选)</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  '亲子关系差，说什么孩子都不听',
                  '孩子状态差，不上学/沉迷手机',
                  '自己焦虑，情绪控制不住',
                  '家庭氛围不好，经常吵架',
                  '夫妻关系有问题',
                  '其他'
                ].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingCorePainPoint(item)}
                    className={cn(
                      "px-2 px-1.5 rounded-xl text-xs font-bold border transition-all text-left pl-2.5 active:scale-95 leading-snug",
                      sleepingCorePainPoint === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-200 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {(() => {
              let rectValue = "“真的很理解您的状态，教育不是负重，千万别把自己扣那么死。咱们这里学课绝对不单是要为了孩子去努力改造，而是为了拯救和犒赏咱们自己劳顿的心神。是把盯着孩子心焦的精力，挪出一分来变成咱们自己轻松舒适的法宝，从‘为了孩子学’转向‘真正为了自我卸下内耗学’，怎么好玩随便来，绝对没有任何束缚。”";
              if (sleepingLearnAttitude === '觉得道理都懂，不需要再学了') {
                rectValue = "“我也非常赞同您的感受。实际上很多时候咱们不是缺大道理，而是缺‘做到的温存支持’。就好像我们都知道要有元气，但在家里忙碌一圈实在心力耗竭。咱们不再学空大口号，而是抱团找可以互相倾诉依靠的环境，把大目标拆成细微到极致的小游戏、小点缀，这样咱们自己心里面有源源不断的平稳和力量，家庭就奇妙改变了。”";
              } else if (sleepingLearnAttitude === '觉得学习没用，都是鸡汤') {
                rectValue = "“我百分百力挺您的观点！现在市面上空大言论简直满天飞，听到耳朵里全是对家长的绑架和说教，真让人反胃。咱们决不灌大道理，专门教最实用的小改变。怎么在暴脾气快上来时秒用‘降温法’，不当苦心婆心的监视者，当优雅松弛的指路人。这才是给咱们生活减灾的实在家伙。”";
              } else if (sleepingLearnAttitude === '觉得学习有用但自己做不到') {
                rectValue = "“我简直太共气懂您的心情了。大伙都是头一次摸索怎么当家长，每天外面受气回家还要辅导管教，精气神极度透支，要是听完课做不到还产生深深的愧疚和怀疑，那太憋气了。不用强逼自己拿一百分，哪怕十次吼叫里面，只有一次咱们记住了嘴唇稍微顿了一两秒，这就已经是一个巨大的、功德圆满的跃迁了！”";
              } else if (sleepingLearnAttitude === '觉得学习有用但没时间学') {
                rectValue = "“太心疼您了！平时工作和打理家务早就连轴转喘不过气来。咱们这绝不用您大片时间，洗碗刷锅放歌通勤甚至洗澡时，随手抓两三句经典耳熟，怎么零门槛怎么行，不设定考试包，完全是让您轻松开怀，咱们轻松了，家庭氛围自然会温柔地吹起一缕春风。”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>1. 科学学习意义价值重构 话术</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(rectValue)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(rectValue) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                    {rectValue}
                  </p>
                </div>
              );
            })()}

            {(() => {
              let painScript = "“其实您描述的孩子和咱们情绪上的磕碰，症结大都在于咱们绷着太多，稍有警觉立马全城回防。一旦咱们能够掌握那些不用耗损精力的、柔和的无指令高情商应对，不仅关系在不经意里疏落，咱们自己一摸脑门顿觉全身开阔、从未有过的解脱放松。”";
              if (sleepingCorePainPoint === '亲子关系差，说什么孩子都不听') {
                painScript = "“您说现在说什么孩子都不配合。其实在家庭里，‘关系就是最大的法’，关系差了说什么都是噪音。而关系的重建绝对不能期待对抗中的孩子改变，一定是由我们家长自己先做个高明的放松、多一份温柔、换一个眼色。当咱们的刺悄悄收了，孩子的防御也立刻在不经意里垮了，您要的配合就会迎刃而解。”";
              } else if (sleepingCorePainPoint === '孩子状态差，不上学/沉迷手机') {
                painScript = "“孩子如果把自己缩回屏幕里，甚至用不合群、不上学来防守，暗示他现在心里背负了天大的重荷。如果咱们的言语都是催促和焦虑，只会惊吓和驱赶他蜷缩得更紧。只有咱们自己学会稳住情绪底色、不带有命令语势，咱们才是孩子坚固的安全港。他的心安分在这里了，他就什么勇气都有了。”";
              } else if (sleepingCorePainPoint === '自己焦虑，情绪控制不住') {
                painScript = "“每次火冒三丈后产生的惭愧内省，实际上更容易进一步抽干咱们本就见底的心神、陷入极易焦虑的负向循环。要想化解这一切，咱们就应当给自己常备不耗精力的‘支持缓冲包’，比如平时随便听听王博士降温金词。咱们的情绪负荷小了，去摸孩子脊背的手才更有力量跟温度。”";
              } else if (sleepingCorePainPoint === '家庭氛围不好，经常吵架' || sleepingCorePainPoint === '夫妻关系有问题') {
                painScript = "“整天家里像战场一样火药味扑面，会让孩子高度紧绷而呈现出各种情绪上的反复。其实，扭转这一局面根本不要指望全员大改动，往往是有个人先开始换个极其优雅和退让的无命令姿态，用温情去破除冷板。当咱们大度包容率先活络，家里的春风自然吹走多年的隔阂。”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>2. 结合痛点的影响与赋能 话术</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(painScript)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(painScript) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                    {painScript}
                  </p>
                </div>
              );
            })()}

            <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  <span>3. 家长全程支持鼓励 话术推荐</span>
                </span>
                <button 
                  type="button"
                  onClick={() => triggerCopy(`“其实您已经极其优秀和了不起了！最主要一件事，是您比大多数家长都有反省精神、愿意腾出心思来探路改写亲子方法，这已经走在前面了。大多数人只会盲目怨恨发脾气，您真的给孩子树立了特别积极包容大度的好形象！先给自己默默点个大赞，您真的很称职、很赞！”`)}
                  className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isCopied(`“其实您已经极其优秀和了不起了！最主要一件事，是您比大多数家长都有反省精神、愿意腾出心思来探路改写亲子方法，这已经走在前面了。大多数人只会盲目怨恨发脾气，您真的给孩子树立了特别积极包容大度的好形象！先给自己默默点个大赞，您真的很称职、很赞！”`) ? '已复制 ✓' : '复制话术'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                “其实您已经极其优秀和了不起了！最主要一件事，是您比大多数家长都有反省精神、愿意腾出心思来探路改写亲子方法，这已经走在前面了。大多数人只会盲目怨恨发脾气，您真的给孩子树立了特别积极包容大度的好形象！先给自己默默点个大赞，您真的很称职、很赞！”
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 7. 沟通中建议是否愿意采纳 */}
      {stepIdx === 6 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🗣️ 动作：意愿判定与无压全身而退台阶</span>
          
          <div className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 space-y-4">
            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">1. 沟通中家长流露出的回应态度 (单选)</label>
              <div className="flex flex-col gap-1.5 row-span-2">
                {[
                  '很积极，主动说要试试',
                  '比较被动，说"好的""知道了"（敷衍）',
                  '有顾虑，提出具体的担心',
                  '明确拒绝，说"不用了""再说吧"',
                  '不表态，转移话题'
                ].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingResponseStatus(item)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all text-left pl-3 active:scale-95",
                      sleepingResponseStatus === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-205 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">2. 伴随回应暴露出的隐藏首要顾虑 (单选)</label>
              <div className="flex flex-wrap gap-1.5">
                {['怕自己做不到', '怕没时间', '怕没用', '怕家人不支持'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingMainConcern(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingMainConcern === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-205 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {(() => {
              let jText = "状态研判：家长目前生活能量耗损极大或带有少许防御心理。绝对不要督促其行动，第一原则是以百分之百的包容让其感到毫无摩擦压力。";
              if (sleepingResponseStatus === '很积极，主动说要试试') {
                jText = "状态研判：家长极度认可并拥有高阶的心力！此时请果敢发去极致简短、小步快跑的落地指引，乘胜追击达成小胜利、并奉上盛大赞许！";
              } else if (sleepingResponseStatus === '比较被动，说"好的""知道了"（敷衍）') {
                jText = "状态研判：对方有敷衍或防守、不想建立深层社交承揽。绝不催其作答，随和地给两个日常玩笑的顺水人情，退回到纯净朋友轨道。";
              } else if (sleepingResponseStatus === '有顾虑，提出具体的担心') {
                jText = `状态研判：家长其实改变心极强！但在【${sleepingMainConcern}】上流露出不自信与对反复的担忧。多给不为难承诺、匹配佛系过渡包。`;
              } else if (sleepingResponseStatus === '明确拒绝，说"不用了""再说吧"') {
                jText = "状态研判：对方可能目前对家庭或者先前方式带有极大抵触、心神亏空。绝不强售、绝对捍卫其拒绝的权利，给予盛大的真挚与体面。";
              }
              return (
                <div className="bg-amber-50/40 border border-amber-100 rounded-2xl p-4 space-y-1">
                  <span className="text-[10px] font-black text-amber-800 block">🔍 意愿研判深度解析</span>
                  <p className="text-xs text-amber-900 leading-normal font-bold">
                    {jText}
                  </p>
                </div>
              );
            })()}

            {(() => {
              let respS = "“哈喽哈，完全赞同，先把紧绷的日子理顺、感觉怎么舒服怎么躺。咱们随时在微信这，像朋友圈一样平时无聊聊天解闷，真不用急于表态。”";
              if (sleepingResponseStatus === '很积极，主动说要试试') {
                respS = "“太棒啦！听到您这股爽利的劲，连我都被深深鼓舞充能了。我把博士那一套专门降负的5分钟极速要诀先发在这，您今晚洗头通勤顺便瞄一眼，有任何细微的小开怀，都欢迎第一时间发到微信砸我，给大伙也乐一乐~！”";
              } else if (sleepingResponseStatus === '比较被动，说"好的""知道了"（敷衍）') {
                respS = "“哈哈收到收到！平时忙得一摊事连轴转，您忙您的去，微信平时收到这个完全可以无视哈。只要偶然瞄上一眼能给您带句好话、松弛一下眉头就算我们起到作用啦，完全不设定别的哈！”";
              } else if (sleepingResponseStatus === '有顾虑，提出具体的担心') {
                if (sleepingMainConcern === '怕自己做不到') {
                  respS = "“特别理解，在家里累了一圈，还得要求自己像圣人一样面面俱到，那真要命了。咱们不当完美的家长，也不要求坚持和不生气！哪怕十次里面，只有一次咱们注意到了说话稍微顿了顿、或者多摸了孩子一下背，这就已是大富大贵的突破了，您尽可以宽心对待~”";
                } else if (sleepingMainConcern === '怕没时间') {
                  respS = "“太懂了！一睁眼全是扯皮锁碎。咱们这绝对不要您腾挪专门时间，平时洗头、拖地在旁边像听伴奏带一样随开随听几秒钟哪怕就一句，不知不觉就懂了孩子不配合作祟那底盘，比您之后大声吼叫节省了一万倍力气，超划算的！”";
                } else if (sleepingMainConcern === '怕没用') {
                  respS = "“我相当感同身受。平时坑踩得多、确实有点畏难。实不相瞒咱们退敌的招数都不是空无缥缈的心灵鸡汤，全是一招打中下巴的无声小巧劲，不需大动作推行，今晚您用了，孩子那股子小刺可能立马就在惊愕中收了，咱们不妨轻松瞧瞧看~”";
                } else {
                  respS = "“明白！一个人在改变，其他人还在后面泼冷水，真是累煞人也。所以咱们千万别带上家里人，免得反起摩擦。咱们自己掌握降温核心，自己少发火不犯胃痛，咱们自己乐在其中最划算，全不管他人阻力哈！”";
                }
              } else if (sleepingResponseStatus === '明确拒绝，说"不用了""再说吧"') {
                respS = "“我一百分表示对您的感谢和尊重！平时大家事务繁多，加上这种磨合周期实在容易疲劳和全然心凉，这时候谁都想退出来清静，太可以理解了。这段日子咱们完全不想打码打卡和习惯践行等劳心事，清清爽爽做自己最要紧。随时在微信祝您天天能有个好胃口！”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>针对现状匹配 推荐话术</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(respS)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(respS) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 whitespace-pre-line select-all shadow-sm">
                    {respS}
                  </p>
                </div>
              );
            })()}

            <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  <span>核心动作：退路话术 (让对方感到真正零包袱)</span>
                </span>
                <button 
                  type="button"
                  onClick={() => triggerCopy(`“您全然不用给自己扣压力包哈，平时就当我是微信里一个唠家常的普通哥们，随时哪天看电视或累了吐槽两句，微信拍拍我，随时都在呢。您自己的放松是全家平缓的首要根基，祝今晚好梦开心哈~”`)}
                  className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isCopied(`“您全然不用给自己扣压力包哈，平时就当我是微信里一个唠家常的普通哥们，随时哪天看电视或累了吐槽两句，微信拍拍我，随时都在呢。您自己的放松是全家平缓的首要根基，祝今晚好梦开心哈~”`) ? '已复制 ✓' : '复制话术'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                “您全然不用给自己扣压力包哈，平时就当我是微信里一个唠家常的普通哥们，随时哪天看电视或累了吐槽两句，微信拍拍我，随时都在呢。您自己的放松是全家平缓的首要根基，祝今晚好梦开心哈~”
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 8. 是否已继续学习 */}
      {stepIdx === 7 && (
        <div className="space-y-4 text-left">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider block">🗣️ 动作：激活自驱意志与肯定其小胜利</span>
          
          <div className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 space-y-4">
            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">1. 学员跟进后的实际行动践行状态 (单选)</label>
              <div className="flex flex-col gap-1.5">
                {[
                  '已经开始学习，并且有收获',
                  '已经开始学习，但遇到困难',
                  '听了课，但还没开始践行',
                  '还没开始，忘记了/没时间',
                  '还没开始，不想学',
                  '明确拒绝'
                ].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingActionState(item)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all text-left pl-3 active:scale-95",
                      sleepingActionState === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-205 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-[11px] font-black text-gray-500 block mb-1.5">2. 期间面临的最核心外部实际摩擦阻碍 (单选)</label>
              <div className="flex flex-wrap gap-1.5">
                {['没时间坚持', '知道但做不到', '孩子不配合', '家人泼冷水', '学完没效果'].map(item => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setSleepingActionDifficulty(item)}
                    className={cn(
                      "px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95",
                      sleepingActionDifficulty === item 
                        ? "bg-indigo-600 border-indigo-600 text-white font-semibold" 
                        : "bg-white border-gray-205 text-gray-650 hover:bg-gray-50"
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            {(() => {
              let grS = "“您愿意为了家庭和谐尝试挪动一星半点，这已经比九成以上的家长都要大度负责得多了！给您的这一份执着的胸怀和前行的步伐点一万个最美的大赞！”";
              if (sleepingActionState === '已经开始学习，并且有收获') {
                grS = "“太令人惊喜和感动了！真没想到您这么睿智，一上手就把新章法妥帖落地开花了！能跟孩子在这么微小的节点建立快乐的良性闭环，这不单纯代表着宝贝渴望被爱，更彰显了您在应对摩擦上超高超凡的落实情商，简直值得所有人学习和称由！”";
              } else if (sleepingActionState === '已经开始学习，但遇到困难') {
                grS = "“能跨出尝试的第一步就已经极其优秀和成功了！练习嘛，跟开荒一样总归会有反复打滑或者卡点起泡，这是万分自然的螺旋上升规律哈。您别丧气，能在对抗剧烈的情况下迈出这脚，这已经是在家庭教育树上一大傲人丰碑了，由衷给您喝彩！”";
              } else if (sleepingActionState === '听了课，但还没开始践行') {
                grS = "“赞啊！咱们在打仗一样的生活重托里。能把博士的音频多抽空倾听了解底牌，这已经是天大的功劳了。千万千万别背负践行包袱。大脑默默有了这个正面感知和心理靠山，改变就已经在暗暗铺垫了，您太赞了！”";
              } else if (sleepingActionState === '还没开始，忘记了/没时间' || sleepingActionState === '还没开始，不想学') {
                grS = "“没动静实在太合适了！真的完全不必有一丝亏欠自责，大伙精力就那么多，不把自己绷死也是种完美的自我解禁。当前不践行先躺下默默舒缓神智，才是最通透的战略性蓄能。赞许您的理智！”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>1. 看见微妙成长 的高亮赞赏话术</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(grS)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(grS) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                    {grS}
                  </p>
                </div>
              );
            })()}

            {(() => {
              let diffS = "“我相当感同身受，道理都听懂，要在一朝一夕变成润物无声的小动作的确需要多方周旋，不用苛责自己做到绝对无死角，咱们先以自己不憋出情绪内耗为中心就行。”";
              if (sleepingActionDifficulty === '知道但做不到') {
                diffS = "“我特别共情‘道理都懂但做不到’的深切无力，其实全天下带娃的哪个不是这样？大伙都是血肉之躯在外面撑着一整摊。脑子知道了，情绪一上头嘴上总是打滑。所以别气馁。咱们不搞宏大长期作战。十回里有两回在快爆发时把紧扣的牙关松了松、或者自言自语出去倒杯凉水，这就已经是您伟大而传奇的绝佳落地了，大可尽情自夸！”";
              } else if (sleepingActionDifficulty === '没时间坚持') {
                diffS = "“精力都快见底了，还要每天给自己加作业写报告打卡这谁能绷住？所以我们必须要大幅缩水坚持的门槛。比如一周七天都不动。唯独在孩子考完或者周末一个温情时刻，轻轻一言不发递过去一个洗干净的大苹果摸他个头。这一次在记忆里闪光的微型坚持完爆一万字大空践行！”";
              } else if (sleepingActionDifficulty === '孩子不配合') {
                diffS = "“宝贝一开始不搭理和配合是极其必然的防卫反射，你想他先入为主可能觉得：‘妈妈又去充了电，指不定要弄新花招套牢自己’，所以当然满是防御刺。咱们千万别急躁追求立竿见效。静止不动，单方面做自我放松，等孩子那股防御机制察觉不到威胁了，配合的纽带才柔和长出。”";
              } else if (sleepingActionDifficulty === '家人泼冷水') {
                diffS = "“在家里自己艰难地往前踩一步、旁边最亲近的队友居然冷言冷语挖苦，那真是能叫人气得心口生疼，太憋闷伤感了！所以我们要极力回避引起队友的任何多余谈兴和配合期待。不要让他看作业。自己轻捏手脚，自己得到孩子的少许回搂就偷偷自得其乐，自己轻松，队友那股泼冷水的戏码自己就没了戏码。”";
              } else if (sleepingActionDifficulty === '学完没效果') {
                diffS = "“付出了温存却没有立马的回响，的确极伤人心。其实亲子的习惯扭转类似于春风拂雪，表面看不见消溶，但春风的温度已深入雪层地下。孩子已经在捕捉和适应咱们看他时不带有怒气的无声变化。请多点纯净的佛系放松。春天总有花开之时。”";
              }
              return (
                <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                      <span>2. 针对面临困难的心灵抚平与包容话术</span>
                    </span>
                    <button 
                      type="button"
                      onClick={() => triggerCopy(diffS)}
                      className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isCopied(diffS) ? '已复制 ✓' : '复制话术'}</span>
                    </button>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3.5 rounded-xl border border-gray-150 whitespace-pre-line select-all shadow-sm flex-1">
                    {diffS}
                  </p>
                </div>
              );
            })()}

            <div className="bg-indigo-50/20 border border-indigo-100 rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-indigo-950 flex items-center space-x-1">
                  <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                  <span>3. 匹配下一步微小胜利建议 (零阻力、无难度)</span>
                </span>
                <button 
                  type="button"
                  onClick={() => triggerCopy(`“咱们下一轮的任务就更不值一提了：在孩子和咱们对话或在家里吃零食聊天时。咱们仅仅专注于一件事——认真听他说，不去纠偏、不给长篇指教、不去数落，就是听并带着柔和眼神点头两下就可以。就这么一个小点，每天两分钟。咱们不追求满分，顺其自然最开心，好不好嘛~”`)}
                  className="text-[10px] font-black text-indigo-600 hover:text-indigo-85s flex items-center space-x-0.5 active:scale-95 transition-all bg-transparent border-none cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{isCopied(`“咱们下一轮的任务就更不值一提了：在孩子和咱们对话或在家里吃零食聊天时。咱们仅仅专注于一件事——认真听他说，不去纠偏、不给长篇指教、不去数落，就是听并带着柔和眼神点头两下就可以。就这么一个小点，每天两分钟。咱们不追求满分，顺其自然最开心，好不好嘛~”`) ? '已复制 ✓' : '复制话术'}</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed font-semibold bg-white p-3 rounded-xl border border-gray-150 select-all shadow-sm">
                “咱们下一轮的任务就更不值一提了：在孩子和咱们对话或在家里吃零食聊天时。咱们仅仅专注于一件事——认真听他说，不去纠偏、不给长篇指教、不去数落，就是听并带着柔和眼神点头两下就可以。就这么一个小点，每天两分钟。咱们不追求满分，顺其自然最开心，好不好嘛~”
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
