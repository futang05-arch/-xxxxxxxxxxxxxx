import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Flame, Calendar, Gift } from 'lucide-react';
import { ActivityItem } from '../types';
import { cn } from '../lib/utils';

// Core five high-value activities with generated high-quality cartoon images
const initialActivities: ActivityItem[] = [
  {
    id: 'cruise',
    name: '年度游学',
    image: '/src/assets/images/activity_cruise_1779704927111.png',
    time: '2025.7.1 - 2026.6.30',
    reward: '全家免费参加邮轮游学！',
    bgColor: 'bg-blue-50/60 hover:bg-blue-50',
    textColor: 'text-blue-600',
    accentColor: 'text-indigo-600',
  },
  {
    id: 'member_card',
    name: '零售会员卡',
    image: '/src/assets/images/activity_member_card_1779704947163.png',
    time: '2025.9.1 - 2026.8.31',
    reward: '零售扶小鹰奖励会员卡！',
    bgColor: 'bg-purple-50/60 hover:bg-purple-50',
    textColor: 'text-purple-600',
    accentColor: 'text-indigo-600',
  },
  {
    id: 'marathon',
    name: '零售马拉松',
    image: '/src/assets/images/activity_marathon_1779704962767.png',
    time: '2025.9.1 - 2026.8.31',
    reward: '扶小鹰马拉松，月月领奖金！',
    bgColor: 'bg-orange-50/60 hover:bg-orange-50',
    textColor: 'text-orange-600',
    accentColor: 'text-indigo-600',
  },
  {
    id: 'helping',
    name: '实践助人榜',
    image: '/src/assets/images/activity_helping_1779704977892.png',
    time: '2025.9.1 - 2026.8.31',
    reward: '华为笔记本、平板等你来领取！',
    bgColor: 'bg-teal-50/60 hover:bg-teal-50',
    textColor: 'text-teal-600',
    accentColor: 'text-indigo-600',
  },
  {
    id: 'eagle',
    name: '扶小鹰激活榜单',
    image: '/src/assets/images/activity_eagle_1779704997264.png',
    time: '2025.9.1 - 2026.8.31',
    reward: '零售扶小鹰，游学积分能倍增！',
    bgColor: 'bg-rose-50/60 hover:bg-rose-50',
    textColor: 'text-rose-600',
    accentColor: 'text-indigo-600',
  },
];

interface ActivityCenterProps {
  onBack: () => void;
}

export default function ActivityCenter({ onBack }: ActivityCenterProps) {
  const [activities] = useState<ActivityItem[]>(initialActivities);

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-12 flex flex-col text-left">
      {/* 3.1 极简吸顶导航条 */}
      <header className="bg-white px-4 py-4.5 border-b border-gray-100 sticky top-0 z-20 flex items-center justify-between shrink-0 shadow-sm relative">
        {/* 左侧回退动作键 */}
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-650 active:scale-95 transition-all cursor-pointer border-none outline-none z-10"
          aria-label="返回"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        
        {/* 复合文本区 */}
        <div className="absolute inset-x-0 mx-auto flex flex-col items-center justify-center text-center pointer-events-none">
          <h1 className="font-bold text-base text-gray-900 leading-tight">活动中心</h1>
        </div>

        {/* 右侧空占位符以确保标题完美居中 */}
        <div className="w-9 h-9 z-10" />
      </header>

      {/* 3.3 主力活动卡片列表大盘 */}
      <section className="px-4 py-4 flex-1">
        <div className="space-y-4">
          {activities.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-white p-4.5 rounded-3xl shadow-sm border border-gray-100 flex items-center space-x-4 cursor-pointer group hover:shadow-md transition-all duration-300 relative overflow-hidden"
            >
              {/* 图像左底座 */}
              <div className={cn(
                "w-20 h-20 rounded-2xl flex items-center justify-center p-2.5 shrink-0 transition-all duration-300",
                item.bgColor
              )}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain shrink-0 transition-transform duration-300 group-hover:scale-[1.05]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* 右侧内容 */}
              <div className="flex-1 min-w-0 space-y-2.5">
                {/* 标题 & 进行中 标签 */}
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900 group-hover:text-indigo-650 text-sm leading-tight transition-colors duration-300 truncate">
                    {item.name}
                  </h3>
                  <span className="shrink-0 ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-green-50 text-green-600 border border-green-100/50">
                    进行中
                  </span>
                </div>

                {/* 活动跨度 & Calendar icon */}
                <div className="flex items-center justify-between text-[11px] text-gray-500 font-medium">
                  <span className="font-mono flex items-center">
                    <span className="mr-1">📅</span>
                    {item.time}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                </div>

                {/* 活动奖励面板 */}
                <div className="flex items-start text-[11px] font-semibold text-gray-700 space-x-1 bg-gray-50 p-2 rounded-xl border border-gray-100/50">
                  <Gift className="w-3.5 h-3.5 text-indigo-500 shrink-0 mt-0.5" />
                  <span className="text-left line-clamp-2 leading-tight">
                    {item.reward}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
