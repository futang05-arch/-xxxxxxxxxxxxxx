import { 
  ChevronLeft, 
  Sparkles, 
  Users, 
  User, 
  School,
  ArrowRight,
  Loader2,
  Check
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface SchoolResourcesProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function SchoolResources({ onBack, onNavigate }: SchoolResourcesProps) {
  const [generating, setGenerating] = useState<string | null>(null);
  const [strategies, setStrategies] = useState<Record<string, string>>({});

  const schools = [
    { id: 's1', name: '兴华实验小学', contact: '张教务主任', teachers: 120, status: '良好', lastContact: '2024-05-10' },
    { id: 's2', name: '育才第二中学', contact: '李副校长', teachers: 200, status: '初步对接', lastContact: '2024-05-12' },
    { id: 's3', name: '明珠中心幼儿园', contact: '园长助理王老师', teachers: 45, status: '稳定合作', lastContact: '2024-05-08' },
  ];

  const generateStrategy = (schoolId: string) => {
    setGenerating(schoolId);
    // 模拟AI生成过程
    setTimeout(() => {
      const school = schools.find(s => s.id === schoolId);
      const strategy = `针对${school?.name}的入校策略：\n1. 针对${school?.teachers}名教师进行“心理减压”主题讲座分流。\n2. 通过${school?.contact}协调家长公开课，重点切入“孩子拖拉”共性问题。\n3. 设计专属入校物料，植入扶鹰公益理念。`;
      setStrategies(prev => ({ ...prev, [schoolId]: strategy }));
      setGenerating(null);
    }, 2000);
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24">
      <header className="px-5 py-6 bg-white sticky top-0 z-20 shadow-sm border-b border-gray-50 flex items-center">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div className="flex-1 px-4 text-center mr-8">
           <h1 className="font-bold text-lg text-gray-900">学校资源列表</h1>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {schools.map((school) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={school.id} 
            className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-600">
                  <School className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{school.name}</h3>
                  <div className="flex items-center space-x-3 mt-1">
                     <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-bold">教师: {school.teachers}人</span>
                     <span className="text-[10px] bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-bold">{school.status}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-2 border-y border-gray-50">
               <div className="space-y-1">
                  <p className="text-[10px] text-gray-400">关键联系人</p>
                  <p className="text-xs font-bold text-gray-700 flex items-center">
                    <User className="w-3 h-3 mr-1" />
                    {school.contact}
                  </p>
               </div>
               <div className="space-y-1 text-right">
                  <p className="text-[10px] text-gray-400">最近联系</p>
                  <p className="text-xs font-bold text-gray-700">{school.lastContact}</p>
               </div>
            </div>

            {strategies[school.id] ? (
              <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
                <p className="text-[10px] text-indigo-600 font-bold mb-2 flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI 生成的入校策略
                </p>
                <p className="text-[11px] text-indigo-700/80 leading-relaxed whitespace-pre-wrap">
                  {strategies[school.id]}
                </p>
              </div>
            ) : (
              <button 
                onClick={() => generateStrategy(school.id)}
                disabled={generating === school.id}
                className={cn(
                  "w-full py-3 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 transition-all active:scale-95",
                  generating === school.id 
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                    : "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                )}
              >
                {generating === school.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>策略生成中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>AI 生成入校策略</span>
                  </>
                )}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
