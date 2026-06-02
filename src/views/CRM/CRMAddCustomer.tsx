import { 
  ChevronLeft, 
  UserPlus, 
  Users, 
  MapPin, 
  Phone, 
  MessageSquare, 
  AlertCircle, 
  Smile, 
  ArrowRight, 
  CheckCircle2,
  Calendar,
  Sparkles,
  Zap,
  Layout,
  School,
  Compass,
  HeartHandshake,
  Share2,
  History
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface CRMAddCustomerProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function CRMAddCustomer({ onBack, onNavigate }: CRMAddCustomerProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    source: '家长朋友',
    phone: '',
    childGrade: '',
    childAge: '',
    problems: [] as string[],
    parentStatus: [] as string[],
    trustStage: 1,
  });

  const problems = ['拖拉', '厌学', '手机', '叛逆', '情绪', '成绩', '亲子冲突', '独立性'];
  const parentStatuses = ['焦虑', '观望', '抗拒', '求方法', '求学心强'];

  const sourceOptions = [
    '家长朋友', 
    '同学/同事朋友', 
    '孩子同学家长',
    '学校教师', 
    '校长/园长资源', 
    '幼儿园园所及老师',
    '社区社群（业主群、邻里群）', 
    '宝妈圈层（母婴群、育儿交流群）', 
    '兴趣班/培训班家长',
    '老客户转介绍',
    '微信好友', 
    '朋友圈互动人群',
    '历史老名单'
  ];

  const toggleItem = (list: string[], item: string, key: string) => {
    const newList = list.includes(item) ? list.filter(i => i !== item) : [...list, item];
    setFormData({ ...formData, [key]: newList });
  };

  const handleCreateCustomer = () => {
    const cached = localStorage.getItem('crm_customers');
    let currentCustomers = [];
    if (cached) {
      try {
        currentCustomers = JSON.parse(cached);
      } catch (e) {
        currentCustomers = [];
      }
    }
    const newCustomer = {
      id: `c_${Date.now()}`,
      name: formData.name || '未命名学员',
      source: formData.source,
      phone: formData.phone || '暂无电话',
      city: '杭州',
      job: '全职妈妈',
      childGrade: formData.childGrade || '三年级',
      childProblem: formData.problems.length > 0 ? formData.problems : ['作业磨蹭'],
      parentStatus: formData.parentStatus.length > 0 ? formData.parentStatus : ['焦虑'],
      trustStage: formData.trustStage || 1,
      lastRecord: '刚刚手动新建',
      createdAt: '2026-05-22',
      isFollowing: true,
      timeline: [
        {
          date: '2026-05-22 12:44',
          content: '手动登记新增学员档案',
          type: '建档'
        }
      ]
    };
    if (formData.phone) {
      localStorage.setItem(`member_phones_${newCustomer.id}`, JSON.stringify([formData.phone]));
    }
    const updated = [newCustomer, ...currentCustomers];
    localStorage.setItem('crm_customers', JSON.stringify(updated));
    onNavigate('crmHome');
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-10">
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">新增线索学员</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 space-y-6">
        {/* Step indicator */}
        <div className="flex items-center justify-center space-x-10 py-2">
           {[1, 2, 3].map(s => (
             <div key={s} className="relative">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all relative z-10",
                  step === s ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100 scale-110" : 
                  step > s ? "bg-green-500 text-white" : "bg-gray-100 text-gray-300"
                )}>
                  {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                {s < 3 && <div className={cn("absolute left-full top-1/2 -translate-y-1/2 w-10 h-0.5", step > s ? "bg-green-500" : "bg-gray-100")} />}
             </div>
           ))}
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-50 space-y-6">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
               <SectionHeader title="② 客户基础信息" />
               <div className="space-y-4">
                  <InputGroup 
                    label="客户姓名/常用昵称/备注" 
                    placeholder="例如：王小春家长" 
                    value={formData.name} 
                    onChange={v => setFormData({...formData, name: v})} 
                  />
                  
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      客户来源渠道 (可点击下方选项快速单选选择)
                    </label>
                    <div className="flex flex-wrap gap-1.5 pt-1 pb-2">
                      {sourceOptions.map(opt => {
                        const isSelected = formData.source === opt;
                        return (
                          <button
                            type="button"
                            key={opt}
                            onClick={() => setFormData({ ...formData, source: opt })}
                            className={cn(
                              "text-[10px] font-bold px-2.5 py-1.5 rounded-xl transition-all border shrink-0",
                              isSelected 
                                ? "bg-indigo-600 border-indigo-600 text-white shadow-sm" 
                                : "bg-white border-gray-200 text-gray-600 hover:border-gray-350"
                            )}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    <input 
                      type="text" 
                      placeholder="或在此自定义输入..."
                      value={formData.source}
                      onChange={e => setFormData({...formData, source: e.target.value})}
                      className="w-full bg-indigo-50/50 border border-indigo-100 rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-indigo-500 font-bold text-indigo-900"
                    />
                  </div>

                  <InputGroup 
                    label="电话号码（选填）" 
                    placeholder="请输入联系电话..." 
                    value={formData.phone} 
                    onChange={v => setFormData({...formData, phone: v.replace(/[^\d]/g, '')})} 
                  />
               </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
               <SectionHeader title="孩子学业与近期关注" />
               <div className="grid grid-cols-2 gap-4">
                  <InputGroup label="孩子年龄" placeholder="例如：8岁" value={formData.childAge} onChange={v => setFormData({...formData, childAge: v})} />
                  <InputGroup label="孩子年级" placeholder="例如：三年级" value={formData.childGrade} onChange={v => setFormData({...formData, childGrade: v})} />
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">关注的孩子卡点与问题 (可多选)</label>
                  <div className="flex flex-wrap gap-2">
                     {problems.map(p => (
                       <Chip key={p} active={formData.problems.includes(p)} onClick={() => toggleItem(formData.problems, p, 'problems')} label={p} variant="orange" />
                     ))}
                  </div>
               </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
               <SectionHeader title="家长目前心态" />
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">家长心态表现 (可多选)</label>
                  <div className="flex flex-wrap gap-2">
                     {parentStatuses.map(s => (
                       <Chip key={s} active={formData.parentStatus.includes(s)} onClick={() => toggleItem(formData.parentStatus, s, 'parentStatus')} label={s} variant="pink" />
                     ))}
                  </div>
               </div>
            </motion.div>
          )}

          <div className="flex space-x-3 pt-4 border-t border-gray-100">
             {step > 1 && (
               <button 
                 onClick={() => setStep(step - 1)}
                 className="flex-1 py-4 bg-gray-50 text-gray-500 rounded-2xl font-bold active:scale-95 transition-all text-sm"
               >上一步</button>
             )}
             <button 
               onClick={() => {
                 if (step < 3) setStep(step + 1);
                 else handleCreateCustomer();
               }}
               className="flex-[2] py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 flex items-center justify-center space-x-2 active:scale-95 transition-all text-sm"
             >
                <span>{step === 3 ? '新建学员档案' : '下一步'}</span>
                <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center space-x-2 border-l-4 border-indigo-600 pl-3">
       <h3 className="text-sm font-bold text-gray-900">{title}</h3>
    </div>
  );
}

function InputGroup({ label, placeholder, value, onChange }: { label: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
       <label className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">{label}</label>
       <input 
         type="text" 
         placeholder={placeholder}
         value={value}
         onChange={e => onChange(e.target.value)}
         className="w-full bg-gray-50 border-0 rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-indigo-500 font-medium"
       />
    </div>
  );
}

function Chip({ active, onClick, label, variant = 'gray' }: { active: boolean; onClick: () => void; label: string; variant?: string; key?: any }) {
  const variants = {
    gray: active ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-400 border border-gray-100",
    indigo: active ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "bg-indigo-50 text-indigo-400 border border-indigo-50",
    orange: active ? "bg-orange-500 text-white shadow-md shadow-orange-100" : "bg-orange-50 text-orange-400 border border-orange-50",
    pink: active ? "bg-pink-500 text-white shadow-md shadow-pink-100" : "bg-pink-50 text-pink-400 border border-pink-50",
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        "px-4 py-2 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap",
        variants[variant as keyof typeof variants]
      )}
    >
      {label}
    </button>
  );
}
