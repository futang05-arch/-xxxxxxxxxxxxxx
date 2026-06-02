import { 
  ChevronLeft, 
  Save, 
  Sparkles, 
  ChevronRight, 
  X
} from 'lucide-react';
import { useState } from 'react';
import { Customer, View } from '../../types';
import { cn } from '../../lib/utils';

interface AddCustomerProps {
  onBack: () => void;
  onSave: (customer: Partial<Customer>, generateAdvice: boolean) => void;
}

export default function AddCustomer({ onBack, onSave }: AddCustomerProps) {
  const [name, setName] = useState('');
  const [source, setSource] = useState('熟人');
  const [childAge, setChildAge] = useState('');
  const [childGrade, setChildGrade] = useState('小学');
  const [problems, setProblems] = useState<string[]>([]);
  const [parentStatus, setParentStatus] = useState('观望');
  const [trustStage, setTrustStage] = useState(1);
  const [notes, setNotes] = useState('');

  const sources = ['熟人', '转介绍', '学校', '社区', '活动', '朋友圈', '其他'];
  const grades = ['幼儿园', '学前', '一年级', '二年级', '三年级', '四年级', '五年级', '六年级', '初中', '高中'];
  const problemOptions = ['拖拉', '厌学', '手机', '叛逆', '情绪', '成绩', '亲子关系', '其他'];
  const statusOptions = ['焦虑', '观望', '抗拒', '求方法', '信任较高'];
  const trustStages = [
    '刚认识',
    '已加微信',
    '开始聊孩子问题',
    '有初步信任',
    '对扶鹰有兴趣',
    '可转化产品',
    '可发展合伙人'
  ];

  const toggleProblem = (p: string) => {
    if (problems.includes(p)) {
      setProblems(problems.filter(item => item !== p));
    } else {
      setProblems([...problems, p]);
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-32">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">新增客户</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
          {/* 基础字段 */}
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400">客户姓名/备注</label>
              <input 
                type="text" 
                placeholder="请输入客户姓名或备注"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400">客户来源</label>
              <div className="flex flex-wrap gap-2">
                {sources.map(s => (
                  <button 
                    key={s}
                    onClick={() => setSource(s)}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                      source === s ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-white border-gray-100 text-gray-500"
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 孩子信息 */}
          <div className="pt-6 border-t border-gray-50 space-y-4">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400">孩子年龄</label>
                  <input 
                    type="number" 
                    placeholder="岁"
                    value={childAge}
                    onChange={e => setChildAge(e.target.value)}
                    className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400">学级/年级</label>
                  <select 
                    value={childGrade}
                    onChange={e => setChildGrade(e.target.value)}
                    className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium appearance-none"
                  >
                    {grades.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400">孩子主要问题</label>
                <div className="flex flex-wrap gap-2">
                  {problemOptions.map(p => (
                    <button 
                      key={p}
                      onClick={() => toggleProblem(p)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                        problems.includes(p) ? "bg-pink-600 border-pink-600 text-white shadow-md shadow-pink-100" : "bg-white border-gray-100 text-gray-500"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
             </div>
          </div>

          {/* 信任阶段 & 状态 */}
          <div className="pt-6 border-t border-gray-50 space-y-4">
             <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400">家长状态</label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map(s => (
                    <button 
                      key={s}
                      onClick={() => setParentStatus(s)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                        parentStatus === s ? "bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-100" : "bg-white border-gray-100 text-gray-500"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
             </div>

             <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400">当前信任阶段</label>
                <div className="space-y-2">
                  {trustStages.map((stage, idx) => (
                    <button 
                      key={idx}
                      onClick={() => setTrustStage(idx + 1)}
                      className={cn(
                        "w-full px-4 py-3 rounded-2xl text-xs font-bold text-left transition-all border flex items-center justify-between",
                        trustStage === idx + 1 ? "bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm" : "bg-white border-gray-50 text-gray-500"
                      )}
                    >
                      <span>{idx + 1}. {stage}</span>
                      {trustStage === idx + 1 && <div className="w-4 h-4 bg-indigo-600 rounded-full border-4 border-indigo-200" />}
                    </button>
                  ))}
                </div>
             </div>
          </div>

          {/* 备注 */}
          <div className="pt-6 border-t border-gray-50 space-y-2">
            <label className="text-[11px] font-bold text-gray-400">备注</label>
            <textarea 
              placeholder="请输入其他客户信息或初步印象"
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
              className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 font-medium resize-none"
            />
          </div>
        </section>
      </div>

      {/* 底部按钮 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-gray-100 flex space-x-3 z-30 max-w-[460px] mx-auto">
        <button 
          onClick={() => onSave({ name, source, childAge, childGrade, childProblem: problems, parentStatus, trustStage, notes }, false)}
          className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold flex items-center justify-center space-x-2 active:scale-95 transition-all"
        >
          <Save className="w-5 h-5" />
          <span>保存客户</span>
        </button>
        <button 
          onClick={() => onSave({ name, source, childAge, childGrade, childProblem: problems, parentStatus, trustStage, notes }, true)}
          className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all"
        >
          <Sparkles className="w-5 h-5" />
          <span>保存并生成跟进建议</span>
        </button>
      </div>
    </div>
  );
}
