import { 
  ChevronLeft, 
  Sparkles, 
  Users, 
  User, 
  Building2,
  ArrowRight,
  Loader2,
  Check,
  MapPin
} from 'lucide-react';
import { useState } from 'react';
import { View } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface AgencyResourcesProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

export default function AgencyResources({ onBack, onNavigate }: AgencyResourcesProps) {
  const [generating, setGenerating] = useState<string | null>(null);
  const [strategies, setStrategies] = useState<Record<string, string>>({});

  const agencies = [
    { id: 'a1', name: '万科城物业服务中心', contact: '王经理', staff: 15, status: '初步意向', type: '社区空间' },
    { id: 'a2', name: '贝尔机器人培训', contact: '教务负责人陈老师', staff: 25, status: '资源互换', type: '异业机构' },
    { id: 'a3', name: '晨曦亲子书店', contact: '主理人林女士', staff: 5, status: '良好', type: '社区合作伙伴' },
  ];

  const generateStrategy = (agencyId: string) => {
    setGenerating(agencyId);
    // 模拟AI生成过程
    setTimeout(() => {
      const agency = agencies.find(a => a.id === agencyId);
      const strategy = `针对${agency?.name}的进驻策略：\n1. 异业合作：针对${agency?.staff}名员工提供家庭教育福利课，提升其服务黏性。\n2. 资源互换：在${agency?.type}显著位置放置扶鹰公益读书角，精准导流意向家长。\n3. 定制化联合活动：开展周末“父母茶话会”，借${agency?.name}场地优势沉淀私域。`;
      setStrategies(prev => ({ ...prev, [agencyId]: strategy }));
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
           <h1 className="font-bold text-lg text-gray-900">社区/机构资源列表</h1>
        </div>
      </header>

      <div className="p-4 space-y-4">
        {agencies.map((agency) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={agency.id} 
            className="bg-white rounded-3xl p-5 shadow-sm border border-gray-50 space-y-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                  <Building2 className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{agency.name}</h3>
                  <div className="flex items-center space-x-3 mt-1">
                     <span className="text-[10px] bg-purple-50 text-purple-600 px-2 py-0.5 rounded-full font-bold">{agency.type}</span>
                     <span className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-bold">员工: {agency.staff}人</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 py-2 border-y border-gray-50">
               <div className="space-y-1">
                  <p className="text-[10px] text-gray-400">主要联系人</p>
                  <p className="text-xs font-bold text-gray-700 flex items-center">
                    <User className="w-3 h-3 mr-1" />
                    {agency.contact}
                  </p>
               </div>
               <div className="space-y-1 text-right">
                  <p className="text-[10px] text-gray-400">合作状态</p>
                  <p className="text-xs font-bold text-indigo-600">{agency.status}</p>
               </div>
            </div>

            {strategies[agency.id] ? (
              <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
                <p className="text-[10px] text-purple-600 font-bold mb-2 flex items-center">
                  <Sparkles className="w-3 h-3 mr-1" />
                  AI 生成的进驻策略
                </p>
                <p className="text-[11px] text-purple-700/80 leading-relaxed whitespace-pre-wrap">
                  {strategies[agency.id]}
                </p>
              </div>
            ) : (
              <button 
                onClick={() => generateStrategy(agency.id)}
                disabled={generating === agency.id}
                className={cn(
                  "w-full py-3 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 transition-all active:scale-95",
                  generating === agency.id 
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed" 
                    : "bg-purple-600 text-white shadow-lg shadow-purple-100"
                )}
              >
                {generating === agency.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>策略生成中...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>AI 生成进驻策略</span>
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
