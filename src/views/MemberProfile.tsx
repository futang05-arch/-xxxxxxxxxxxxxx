import { ChevronLeft, Phone, Calendar as CalendarIcon, Wallet, Users, Info, Plus, MessageSquare, X, Lock, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Member } from '../types';
import { cn } from '../lib/utils';

interface MemberProfileProps {
  member: Member;
  onBack: () => void;
}

const isTabPending = (tab: 'base' | 'child' | 'family' | 'history' | 'followup', completeness: number) => {
  if (completeness >= 100) return false;
  
  // Decide which tabs need completion based on completeness level
  if (completeness < 70) {
    return tab === 'base' || tab === 'child' || tab === 'family';
  } else if (completeness < 80) {
    return tab === 'child' || tab === 'family';
  } else {
    return tab === 'family';
  }
};


export default function MemberProfile({ member, onBack }: MemberProfileProps) {
  const [activeTab, setActiveTab] = useState<'base' | 'child' | 'family' | 'history' | 'followup'>(() => {
    const initial = member.initialTab;
    if (initial) return initial;
    return 'base';
  });

  const [phones, setPhones] = useState<string[]>(() => {
    const key = `member_phones_${member.id}`;
    const cached = localStorage.getItem(key);
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return member.phone ? [member.phone] : ['13888888888'];
  });

  const [newPhoneInput, setNewPhoneInput] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const savePhones = (newPhones: string[]) => {
    setPhones(newPhones);
    const key = `member_phones_${member.id}`;
    localStorage.setItem(key, JSON.stringify(newPhones));
  };

  const [followups, setFollowups] = useState<Array<{ id: number; date: string; type: string; text: string }>>([
    { id: 1, date: '2026-05-20 15:30', type: '微信', text: '向家长发送了周末关怀，分享了如何帮助高年级孩子攻克拖延焦躁症微课。家长非常认可，对我们的服务细节赞不绝口。' },
    { id: 2, date: '2026-05-18 10:15', type: '电话', text: '5分钟随访电话：针对作业磨洋工问题，指导家长先做肯定式倾听，孩子逆反心理已有降温趋势。' },
    { id: 3, date: '2026-05-15 16:45', type: '社群', text: '邀请家长加入“家长心力能量提升训练营”3天体验群，家长已顺利自愿扫码入群。' }
  ]);
  const [newType, setNewType] = useState<string>('微信');
  const [newText, setNewText] = useState<string>('');

  const handleAddFollowup = () => {
    if (!newText.trim()) return;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newRecord = {
      id: Date.now(),
      date: formattedDate,
      type: newType,
      text: newText.trim()
    };
    setFollowups([newRecord, ...followups]);
    setNewText('');
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">学员档案</h1>
        <div className="w-8" />
      </header>

      {/* Part 1: Basic Info */}
      <section className="bg-white p-5 m-4 rounded-2xl shadow-sm space-y-4">
        <div className="flex items-center justify-between space-x-4">
          <div className="flex items-center space-x-4 flex-1">
            <div className="w-16 h-16 rounded-full bg-indigo-50 border-2 border-indigo-100 flex items-center justify-center text-xl font-bold text-indigo-600">
              {member.nickname[0]}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{member.nickname}</h2>
              <div className="flex items-center text-gray-400 text-xs mt-1">
                <Phone className="w-3 h-3 mr-1" />
                <span>{phones[0] || '暂无电话'}</span>
              </div>
            </div>
          </div>
          <div className="flex-shrink-0 text-right">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs border border-indigo-100/50">
               {member.completeness ?? 80}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
           <div className="bg-gray-50 p-2.5 rounded-xl">
             <div className="flex items-center text-[10px] text-gray-400 mb-1">
                <CalendarIcon className="w-3 h-3 mr-1" />
                绑定到期
             </div>
             <p className="text-xs font-bold text-gray-700">2026-12-31</p>
           </div>
           <div className="bg-gray-50 p-2.5 rounded-xl">
             <div className="flex items-center text-[10px] text-gray-400 mb-1">
                <CalendarIcon className="w-3 h-3 mr-1" />
                会员到期
             </div>
             <p className="text-xs font-bold text-gray-700">2026-10-30</p>
           </div>
           <div className="bg-indigo-50 p-2.5 rounded-xl">
             <div className="flex items-center text-[10px] text-indigo-400 mb-1">
                <Wallet className="w-3 h-3 mr-1" />
                个人业绩
             </div>
             <p className="text-xs font-bold text-indigo-600">¥899</p>
           </div>
           <div className="bg-blue-50 p-2.5 rounded-xl">
             <div className="flex items-center text-[10px] text-blue-400 mb-1">
                <Users className="w-3 h-3 mr-1" />
                团队业绩
             </div>
             <p className="text-xs font-bold text-blue-600">¥499</p>
           </div>
        </div>
      </section>

      {/* Part 2: Tabs */}
      <div className="px-4 sticky top-[68px] bg-[#F8F9FA] z-10 py-2">
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100 overflow-x-auto scrollbar-none">
          {(['base', 'child', 'family', 'history', 'followup'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex-1 py-1.5 px-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center justify-center space-x-1",
                activeTab === tab 
                  ? "bg-indigo-600 text-white shadow-md font-black" 
                  : "text-gray-500 hover:bg-gray-50 font-semibold"
              )}
            >
              <span>
                {tab === 'base' ? '基础信息' : tab === 'child' ? '孩子情况' : tab === 'family' ? '家庭情况' : tab === 'history' ? '历史行为' : '跟进记录'}
              </span>
              {isTabPending(tab, member.completeness ?? 80) && (
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      <section className="px-4 mt-2">
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-6">
          {activeTab === 'base' && (() => {
            const sourceValue = member.source || "口碑介绍";
            const finalSourceOptions = Array.from(new Set([sourceValue, '推荐人分享', '微信好友', '口碑介绍', '社群转化', '线下沙龙', '朋友圈推荐']));
            
            const cityValue = "杭州";
            const finalCityOptions = ['杭州', '北京', '上海', '广州', '深圳', '成都', '武汉'];

            const jobOptions = ['全职妈妈', '企事业单位', '商务/管理', '教育工作者', '自由职业'];

            return (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* 第一信息项：联系电话 */}
                <div className="space-y-2.5 text-left pb-4 border-b border-gray-50">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-bold text-gray-800 block">联系电话</label>
                    <span className="text-[10px] text-gray-400 font-bold">({phones.length}/3)</span>
                  </div>

                  {/* 已有的电话号码列表 */}
                  <div className="space-y-2">
                    {phones.map((pNum, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-gray-50 hover:bg-gray-100/50 p-2.5 px-3.5 rounded-xl border border-gray-100/60 transition-colors">
                        <div className="flex items-center space-x-2">
                          <span className="w-5 h-5 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-600">
                            {idx + 1}
                          </span>
                          <span className="text-xs font-mono font-bold text-gray-700">{pNum}</span>
                        </div>
                        <button 
                          onClick={() => {
                            const updated = phones.filter((_, i) => i !== idx);
                            savePhones(updated);
                          }}
                          className="p-1 text-gray-400 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors border-none outline-none bg-transparent cursor-pointer"
                          title="删除号码"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* 添加新电话号码输入框 */}
                  {phones.length < 3 ? (
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center space-x-2">
                        <input 
                          type="tel"
                          value={newPhoneInput}
                          onChange={(e) => {
                            setNewPhoneInput(e.target.value.replace(/[^\d]/g, ''));
                            setPhoneError('');
                          }}
                          placeholder="请输入联系电话..."
                          maxLength={11}
                          className="flex-1 text-xs bg-gray-50 focus:bg-white text-gray-800 border border-gray-200/80 focus:border-indigo-500/50 rounded-xl p-2.5 outline-none font-medium transition-all"
                        />
                        <button 
                          onClick={() => {
                            const trimmed = newPhoneInput.trim();
                            if (!trimmed) {
                              setPhoneError('电话号码不能为空');
                              return;
                            }
                            if (trimmed.length < 7) {
                              setPhoneError('电话号码过短');
                              return;
                            }
                            if (phones.includes(trimmed)) {
                              setPhoneError('该号码已存在');
                              return;
                            }
                            const updated = [...phones, trimmed];
                            savePhones(updated);
                            setNewPhoneInput('');
                          }}
                          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs transition-colors cursor-pointer border-none flex items-center space-x-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>添加</span>
                        </button>
                      </div>
                      {phoneError && (
                        <p className="text-[10px] text-rose-500 font-bold pl-1">{phoneError}</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-[10px] text-gray-400 font-medium pl-1">
                      💡 已达上限（最多3个联系电话）。如需更改，请先删除已有号码。
                    </p>
                  )}
                </div>

                <Field label="来源渠道" value={sourceValue} options={finalSourceOptions} />
                <Field label="所在城市" value={cityValue} options={finalCityOptions} />
                <Field label="职业" value="全职妈妈" options={jobOptions} />
              </div>
            );
          })()}

          {activeTab === 'child' && (() => {
            const gradeValue = member.childGrade || "学前";
            const finalGradeOptions = Array.from(new Set([gradeValue, '学前小学1-3', '小学4-6', '初中', '高中', '大学']));
            
            const genderValue = member.childGender || "男孩";
            const finalGenderOptions = Array.from(new Set([genderValue, '男孩', '女孩']));
            
            const problemValue = member.childProblem?.[0] || member.coreProblem || "休学厌学";
            const finalProblemOptions = Array.from(new Set([problemValue, '休学厌学', '拖拉', '叛逆', '沉迷手机', '情绪暴躁', '不写作业', '顶嘴', '自卑', '社交差']));
            
            return (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <Field label="年级" value={gradeValue} options={finalGradeOptions} />
                <Field label="性别" value={genderValue} options={finalGenderOptions} />
                <Field label="成绩" value="年级前列" options={['年级前列', '班级中上', '班级后端']} />
                <Field label="在校师生关系" value="经常起冲突" options={['良好', '正常', '经常起冲突', '孤僻']} />
                <Field label="主要问题" value={problemValue} options={finalProblemOptions} />
              </div>
            );
          })()}

          {activeTab === 'family' && (() => {
            const parentStatusValue = member.parentStatus?.[0] || "焦虑";
            const finalParentStatusOptions = Array.from(new Set([parentStatusValue, '焦虑', '吼叫', '冷漠', '平和', '其他']));
            
            return (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <Field label="谁带孩子" value="父母带" options={['父母带', '爷爷奶奶带', '亲戚带', '其他人带']} />
                <Field label="陪伴时间" value="偶尔陪伴" options={['经常陪伴', '偶尔陪伴', '很少陪伴']} />
                <Field label="管教方式" value="强掌控弱鼓励" options={['强掌控强鼓励', '强掌控弱鼓励', '弱掌控强鼓励', '弱掌控弱鼓励']} />
                <Field label="夫妻关系" value="良好" options={['良好', '分居', '离异', '单亲']} />
                <Field label="抚养者情绪" value={parentStatusValue} options={finalParentStatusOptions} />
              </div>
            );
          })()}

          {activeTab === 'history' && (
            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
               <HistoryItem label="专栏学习记录" value="已学习《院长训练营》等5个专栏" />
               <HistoryItem label="线下课/训练营" value="第2405届院长班（杭州）" />
               <HistoryItem label="直播观看记录" value="已观看直播12场，累计18.5小时" />
               <HistoryItem label="扶小鹰学习记录" value="今日已学习30分钟，打卡第15天" />
               <div className="pt-2 border-t border-gray-50 flex justify-between">
                 <HistoryItem label="他的推荐人" value="明诀" />
                 <HistoryItem label="他推荐的" value="23人" />
               </div>
            </div>
          )}

          {activeTab === 'followup' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
               {/* 录入跟进记录 Section */}
               <div className="bg-gradient-to-tr from-indigo-50/70 to-purple-50/70 rounded-2xl p-4 border border-indigo-100/50 space-y-4">
                 <h3 className="text-xs font-black text-indigo-950 flex items-center space-x-1.5 uppercase tracking-wider">
                   <div className="w-5 h-5 bg-indigo-600 rounded-lg text-white flex items-center justify-center font-bold text-xs">✍</div>
                   <span>新增学员跟进记录</span>
                 </h3>
                 
                 <div className="space-y-3.5">
                   {/* 方式选择 */}
                   <div>
                     <span className="text-[10px] text-indigo-600 font-bold block mb-1.5">沟通载体</span>
                     <div className="flex gap-2">
                       {['微信', '电话', '社群', '面谈'].map((type) => (
                         <button
                           key={type}
                           onClick={() => setNewType(type)}
                           className={cn(
                             "px-3 py-1.5 rounded-xl text-xs font-bold border transition-all active:scale-95 cursor-pointer",
                             newType === type 
                               ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                               : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700"
                           )}
                         >
                           {type}
                         </button>
                       ))}
                     </div>
                   </div>

                   {/* 记录内容 */}
                   <div>
                     <span className="text-[10px] text-indigo-600 font-bold block mb-1.5">沟通详情与备忘</span>
                     <textarea
                       value={newText}
                       onChange={(e) => setNewText(e.target.value)}
                       placeholder="写下今日触达家长的结果（如：分享自驱力微课、反馈良好等）..."
                       className="w-full text-xs p-3.5 rounded-xl border border-gray-200 focus:border-indigo-500 focus:outline-none min-h-[90px] bg-white text-gray-700 font-medium shadow-inner"
                     />
                   </div>

                   {/* 提交按钮 */}
                   <button
                     onClick={handleAddFollowup}
                     className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all active:scale-95 flex items-center justify-center space-x-1 cursor-pointer border-none"
                   >
                     <span>确认添加这条记录</span>
                   </button>
                 </div>
               </div>

               {/* 列表记录 Section */}
               <div className="space-y-3 text-left">
                  <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">历史沟通日志 ({followups.length})</h3>
                  <div className="space-y-3.5">
                    {followups.map((item) => (
                      <div key={item.id} className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100/60 text-left space-y-1.5 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className={cn(
                            "px-1.5 py-0.5 rounded font-black",
                            item.type === '微信' ? "bg-emerald-50 text-emerald-700" :
                            item.type === '电话' ? "bg-blue-50 text-blue-700" :
                            item.type === '社群' ? "bg-purple-50 text-purple-700" :
                            "bg-orange-50 text-orange-700"
                          )}>
                            {item.type}
                          </span>
                          <span className="text-gray-400 font-mono font-medium">{item.date}</span>
                        </div>
                        <p className="text-xs text-gray-700 leading-relaxed font-semibold">{item.text}</p>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          )}
        </div>
      </section>

      {/* AI成长规划板块 */}
      <section className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-5 text-left border border-gray-100/80">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
             <div className="p-1.5 bg-indigo-50 rounded-xl text-indigo-600">
               <Sparkles className="w-4 h-4 text-indigo-600 fill-indigo-200 animate-pulse" />
             </div>
             <h3 className="text-sm font-extrabold text-gray-950 font-sans tracking-tight">AI成长规划</h3>
          </div>

          {(() => {
            const completenessValue = member.completeness ?? 80;
            if (completenessValue < 80) {
              return (
                <div className="space-y-6 text-center py-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="max-w-sm mx-auto space-y-4">
                    <div className="inline-flex p-4 bg-amber-50 rounded-full text-amber-500 animate-bounce">
                      <Lock className="w-8 h-8" />
                    </div>
                    <h3 className="text-base font-extrabold text-gray-900 font-sans tracking-tight">🔒 AI成长规划尚未解锁</h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                      基于扶鹰育儿大模型，需学员档案完成度达到 <span className="font-extrabold text-indigo-600">80%以上</span> 才能激活并生成精细化的阶梯式学习建议。该学员当前档案完成度仅为 <span className="font-extrabold text-rose-500">{completenessValue}%</span>。
                    </p>
                    <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/80 text-left space-y-2">
                      <p className="text-[11px] font-bold text-gray-400">💡 推荐立即补充以下维度档案：</p>
                      <ul className="space-y-1.5 text-xs text-indigo-600 font-bold">
                        <li onClick={() => setActiveTab('child')} className="cursor-pointer flex items-center space-x-2 bg-white px-3 py-2.5 rounded-xl shadow-sm hover:text-indigo-800 border border-gray-150/40">
                          <span>👉 完善<b>【孩子情况】</b>中磨合卡点 (预计提升+15%)</span>
                        </li>
                        <li onClick={() => setActiveTab('family')} className="cursor-pointer flex items-center space-x-2 bg-white px-3 py-2.5 rounded-xl shadow-sm hover:text-indigo-800 border border-gray-150/40">
                          <span>👉 完善<b>【家庭关系】</b>夫妻育儿分歧 (预计提升+15%)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div className="space-y-6 text-left animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* 规划大脑头部卡片 */}
                <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 bg-indigo-600 rounded-3xl p-5 text-white space-y-3 shadow-md shadow-indigo-100 relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 -mr-16 -mt-16 rounded-full opacity-50 z-0" />
                   <div className="relative z-10 flex items-center space-x-1">
                     <div className="bg-white/20 p-1 rounded-lg text-white">
                       <Sparkles className="w-4 h-4 text-amber-200 fill-amber-200 animate-pulse" />
                     </div>
                     <span className="text-xs font-black tracking-widest text-indigo-100 uppercase">FUYING Parent AI Model</span>
                   </div>
                   <h3 className="text-lg font-bold font-sans tracking-tight">已生成 {member.nickname} 专属扶鹰成长规划</h3>
                   <p className="text-[11px] text-indigo-100/90 leading-relaxed font-semibold">
                     基于学员关注课程痛点以及档案中记录的家庭抚养共识度，AI已自动精算并得出【解决家庭问题】和【自我成长】双轨复兴教育路径。
                   </p>
                </div>

                {/* 解决家庭问题 路径图 */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 pl-1">
                     <div className="w-1.5 h-4 bg-indigo-600 rounded-full" />
                     <h3 className="text-sm font-extrabold text-gray-950 font-sans tracking-tight">一、家庭问题拆弹路径 (解决日常痛点)</h3>
                  </div>

                  <div className="border-l-2 border-dashed border-indigo-200 ml-4 pl-5 space-y-6 relative">
                     {/* 第1站 */}
                     <div className="relative">
                        <div className="absolute -left-[29px] top-1.5 w-4 h-4 bg-indigo-600 rounded-full border-4 border-white shadow-sm" />
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/70 space-y-1">
                           <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-black text-indigo-600">第一阶段：打通链接·消除对抗</span>
                              <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-lg font-bold">19.9 门诊营</span>
                           </div>
                           <h4 className="text-xs font-bold text-gray-800 font-sans">课程工具：《19.9家庭教育门诊营》</h4>
                           <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                              <b>核心实践动作</b>：学会“不愤怒表达法”。阻断每天对作业、拖拉的高分贝质问，让被高压包围的孩子卸下心理防御，重新建立愿意说话的安全场场域。
                           </p>
                        </div>
                     </div>

                     {/* 第2站 */}
                     <div className="relative">
                        <div className="absolute -left-[29px] top-1.5 w-4 h-4 bg-indigo-300 rounded-full border-4 border-white shadow-sm" />
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/70 space-y-1">
                           <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-black text-slate-705">第二阶段：重塑关系·改写气场</span>
                              <span className="text-[10px] bg-pink-50 text-pink-700 px-2 py-0.5 rounded-lg font-bold">实践班</span>
                           </div>
                           <h4 className="text-xs font-bold text-gray-800 font-sans">核心进阶：《498 元黄金实践班》</h4>
                           <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                              <b>核心实践动作</b>：重塑家庭抚养观念一致性。在日常纠纷中练习“肯定倾听式”语态，不再为了高分而争吵，转而投资孩子的稳定心智安全。目标让关系破冰发生。
                           </p>
                        </div>
                     </div>

                     {/* 第3站 */}
                     <div className="relative">
                        <div className="absolute -left-[29px] top-1.5 w-4 h-4 bg-indigo-200 rounded-full border-4 border-white shadow-sm" />
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/70 space-y-1">
                           <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-black text-slate-600">第三阶段：自驱突破·自主计划</span>
                              <span className="text-[10px] bg-teal-50 text-teal-750 px-2 py-0.5 rounded-lg font-bold">心智规划</span>
                           </div>
                           <h4 className="text-xs font-bold text-gray-800 font-sans">心智引擎：《扶小鹰AI智能训练器》</h4>
                           <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                              <b>核心实践动作</b>：基于学习机与思维脑图，将外部催促转化为孩子自己对时间的规划。利用科学规划器进行学习目标量化切分。
                           </p>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 解决家长自我成长 路径图 */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center space-x-2 pl-1">
                     <div className="w-1.5 h-4 bg-indigo-300 rounded-full" />
                     <h3 className="text-sm font-extrabold text-gray-950 font-sans tracking-tight">二、自我成长修持路径 (家长降温自修)</h3>
                  </div>

                  <div className="border-l-2 border-dashed border-indigo-200 ml-4 pl-5 space-y-6 relative">
                     {/* 第1站 */}
                     <div className="relative">
                        <div className="absolute -left-[29px] top-1.5 w-4 h-4 bg-indigo-400 rounded-full border-4 border-white shadow-sm" />
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/70 space-y-1">
                           <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-black text-indigo-600">阶段一：情绪解绑·自我悦纳</span>
                              <span className="text-[10px] bg-orange-50 text-orange-700 px-2 py-0.5 rounded-lg font-bold">180 父母班</span>
                           </div>
                           <h4 className="text-xs font-bold text-gray-800 font-sans">修持课程：《180天高分训练营：父母智慧课》</h4>
                           <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                              <b>实修精要</b>：解离自己面对考卷时的生理窒息感，克服由家长童年焦虑投射而来的控制欲，停止在孩子面前反复唠叨、叹气。做情绪稳定的父母。
                           </p>
                        </div>
                     </div>

                     {/* 第2站 */}
                     <div className="relative">
                        <div className="absolute -left-[29px] top-1.5 w-4 h-4 bg-indigo-300 rounded-full border-4 border-white shadow-sm" />
                        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100/70 space-y-1">
                           <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-black text-slate-705">阶段二：立德守界·温柔有力</span>
                              <span className="text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded-lg font-bold">长期修养</span>
                           </div>
                           <h4 className="text-xs font-bold text-gray-800 font-sans">终身学习：《家庭教育导师系统班》</h4>
                           <p className="text-[11px] text-gray-500 leading-relaxed font-medium">
                              <b>实修精要</b>：从“委曲求全、生闷气的牺牲型父母”升修至“自尊自律温柔有力的能量双亲”。
                           </p>
                        </div>
                     </div>
                  </div>
                </div>

                {/* 分享一键复制 */}
                <div className="pt-2">
                  <button 
                    onClick={() => {
                      const shareText = `【扶鹰AI学员专属定制成长规划】\n学员：${member.nickname}\n核心卡点：厌学、缺乏自驱力\n两轨精细上课路线：\n1. 家庭问题：19.9门诊营 -> 498黄金实践班 -> 扶小鹰心智智能系统\n2. 家长成长：180天高分智慧课 -> 终身导师修心系统班\n家长自勉：停止高分贝说教，共同栽种健康的家庭大树。`;
                      navigator.clipboard.writeText(shareText);
                      alert('专属AI规划书复制成功！您可以立即粘贴分享给家长微信。');
                    }}
                    className="w-full py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black flex items-center justify-center space-x-2 shadow-md shadow-indigo-150 transform active:scale-[0.98] transition-all cursor-pointer border-none"
                  >
                     <Sparkles className="w-4 h-4 fill-white text-white animate-pulse" />
                     <span>⭐ 生成并复制AI成长规划书 (分享给家长)</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      </section>
    </div>
  );
}

function Field({ label, value, options }: { label: string; value: string; options: string[] }) {
  return (
    <div className="space-y-2.5">
      <label className="text-sm font-bold text-gray-800 block">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs transition-all border",
              opt === value 
                ? "bg-indigo-50 border-indigo-200 text-indigo-700 font-bold" 
                : "bg-gray-50 border-gray-50 text-gray-400"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function HistoryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <h4 className="text-xs font-bold text-gray-400 mb-1">{label}</h4>
      <p className="text-sm text-gray-700 font-medium">{value}</p>
    </div>
  );
}
