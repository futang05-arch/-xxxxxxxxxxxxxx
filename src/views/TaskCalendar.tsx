import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { useState } from 'react';

interface TaskCalendarProps {
  onBack: () => void;
}

export default function TaskCalendar({ onBack }: TaskCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 3, 1)); // April 2026

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const tasks = [
    '【业绩速递】 团队成员王小春达成10台扶小鹰售卖！',
    '【用户跟进】Plus春华已经沉睡30填了...',
    '【用户跟进】 团队成员李晓名下已有50位沉睡Plus...'
  ];

  return (
    <div className="bg-white min-h-screen flex flex-col">
      <header className="px-4 py-4 border-b border-gray-100 flex items-center bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">任务日历</h1>
        <div className="w-8" />
      </header>

      <div className="p-4 flex items-center justify-between">
        <h2 className="text-xl font-bold font-mono">
          {format(currentMonth, 'yyyy年MM月')}
        </h2>
        <div className="flex space-x-4">
          <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-1 rounded-full hover:bg-gray-100">
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-1 rounded-full hover:bg-gray-100">
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-px bg-gray-100 mb-px">
        {['日', '一', '二', '三', '四', '五', '六'].map(day => (
          <div key={day} className="bg-white py-2 text-center text-xs font-medium text-gray-400">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-px flex-1 overflow-y-auto">
        {/* Empty cells for previous month padding */}
        {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
          <div key={`empty-${i}`} className="bg-[#FAFAFA] min-h-[140px]" />
        ))}
        
        {days.map(day => (
          <div key={day.toString()} className="bg-white min-h-[140px] p-1 border-b border-r border-gray-50 group hover:bg-indigo-50/10 transition-colors">
            <div className={`text-[10px] font-bold mb-1 w-5 h-5 flex items-center justify-center rounded-sm ${isSameDay(day, new Date(2026, 3, 30)) ? 'bg-indigo-600 text-white' : 'text-gray-400'}`}>
              {format(day, 'd')}
            </div>
            <div className="space-y-1">
              {tasks.slice(0, format(day, 'd') === '15' || format(day, 'd') === '20' ? 2 : 1).map((task, i) => (
                <div key={i} className="flex items-start space-x-1 p-1 rounded bg-[#F8F9FF] border border-[#EBEFFF] text-[#636EDF]">
                  <div className="w-1 h-1 rounded-full bg-red-500 mt-1 shrink-0" />
                  <div className="text-[8px] leading-[1.2] line-clamp-2">
                    {task}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
