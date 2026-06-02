import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Shield, 
  Heart, 
  Users, 
  CreditCard, 
  ChevronRight, 
  Bell, 
  Moon, 
  HelpCircle, 
  LogOut, 
  BookOpen, 
  Headphones, 
  Settings,
  Share2,
  Lock,
  MessageSquare
} from 'lucide-react';
import { View } from '../types';

interface MineProps {
  onNavigate: (view: View, data?: any) => void;
}

export default function Mine({ onNavigate }: MineProps) {
  // Simulator state
  const [msgNotify, setMsgNotify] = useState(true);
  const [noDisturb, setNoDisturb] = useState(false);
  const [soundEffects, setSoundEffects] = useState(true);

  return (
    <div className="flex flex-col space-y-5 pt-6 pb-24 px-4 min-h-screen bg-gray-50/50">
      {/* Page Title */}
      <div className="flex items-center justify-between px-1">
        <h1 className="text-xl font-black text-gray-900 font-sans tracking-tight">我的</h1>
        <button 
          onClick={() => alert('设置功能暂未开放')}
          className="p-2 bg-white rounded-xl shadow-xs border border-gray-100 hover:bg-gray-50 active:scale-95 transition-all"
        >
          <Settings className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100/90 relative overflow-hidden">
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/40 rounded-full blur-2xl -mr-8 -mt-8 pointer-events-none" />

        <div className="flex items-center space-x-4 relative z-10">
          {/* Avatar Area */}
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-black border-2 border-white shadow-md shrink-0">
              M
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center shadow-xs">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </div>
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-black text-gray-900 leading-tight">明诀</h2>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full font-extrabold inline-block border border-blue-100/50 shadow-xs">
                二星院长
              </span>
              <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-full font-extrabold inline-block border border-emerald-100/50 shadow-xs">
                生命力：12级
              </span>
            </div>
          </div>

          <button 
            type="button"
            className="text-[11px] font-extrabold text-blue-600 bg-blue-50/80 hover:bg-blue-100/80 px-3 py-1.5 rounded-xl border border-blue-100 transition-all active:scale-95"
          >
            编辑资料
          </button>
        </div>

        {/* Stats Grid inside Profile Card */}
        <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-gray-100">
          <div className="bg-gray-55/40 p-3 rounded-2xl text-center border border-gray-100 flex flex-col justify-center">
            <span className="text-[10px] text-gray-400 font-bold block mb-1 flex items-center justify-center gap-1">
              <Heart className="w-3 h-3 text-rose-500 shrink-0" />
              幸福值
            </span>
            <span className="text-base font-black text-gray-800 font-mono">1000</span>
          </div>

          <div className="bg-gray-55/40 p-3 rounded-2xl text-center border border-gray-100 flex flex-col justify-center">
            <span className="text-[10px] text-gray-400 font-bold block mb-1 flex items-center justify-center gap-1">
              <Users className="w-3 h-3 text-blue-500 shrink-0" />
              团队人数
            </span>
            <span className="text-base font-black text-gray-800 font-mono">200</span>
          </div>

          <div className="bg-gray-55/40 p-3 rounded-2xl text-center border border-gray-100 flex flex-col justify-center">
            <span className="text-[10px] text-gray-400 font-bold block mb-1 flex items-center justify-center gap-1">
              <CreditCard className="w-3 h-3 text-orange-500 shrink-0" />
              钱包
            </span>
            <span className="text-base font-black text-orange-600 font-mono">¥3800</span>
          </div>
        </div>
      </div>

      {/* Interactive options list */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-1">
        <h3 className="text-xs font-black text-gray-400 px-2 pb-3 pt-1 uppercase tracking-wider">常用设置 & 开关</h3>

        <div className="flex items-center justify-between py-3 px-2 border-b border-gray-50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center">
              <Bell className="w-4 h-4 text-blue-600" />
            </div>
            <span className="text-xs font-bold text-gray-700">消息通知提醒</span>
          </div>
          <button 
            onClick={() => setMsgNotify(!msgNotify)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${msgNotify ? 'bg-blue-600' : 'bg-gray-200'}`}
          >
            <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${msgNotify ? 'translate-x-4' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between py-3 px-2 border-b border-gray-50">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center">
              <Moon className="w-4 h-4 text-purple-600" />
            </div>
            <span className="text-xs font-bold text-gray-700">勿扰模式 (免打扰)</span>
          </div>
          <button 
            onClick={() => setNoDisturb(!noDisturb)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${noDisturb ? 'bg-blue-600' : 'bg-gray-200'}`}
          >
            <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${noDisturb ? 'translate-x-4' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="flex items-center justify-between py-3 px-2">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center">
              <Share2 className="w-4 h-4 text-orange-600" />
            </div>
            <span className="text-xs font-bold text-gray-700">声音提示音效</span>
          </div>
          <button 
            onClick={() => setSoundEffects(!soundEffects)}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${soundEffects ? 'bg-blue-600' : 'bg-gray-200'}`}
          >
            <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${soundEffects ? 'translate-x-4' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>

      {/* Help & About */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 space-y-1">
        <h3 className="text-xs font-black text-gray-400 px-2 pb-3 pt-1 uppercase tracking-wider">帮助与系统</h3>

        {[
          { icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50', name: '产品使用手册', detail: '快速上手指南' },
          { icon: Headphones, color: 'text-emerald-600', bg: 'bg-emerald-50', name: '联系专家顾问 / 客服', detail: '10:00 - 20:00客服在线' },
          { icon: HelpCircle, color: 'text-amber-600', bg: 'bg-amber-50', name: '常见痛点应对问答', detail: '精选高频解法' },
          { icon: Shield, color: 'text-sky-600', bg: 'bg-sky-50', name: '用户隐私协议安全', detail: '查看政策详情' },
        ].map((item, id) => (
          <button
            key={id}
            onClick={() => alert(`已打开: ${item.name}`)}
            className="w-full flex items-center justify-between py-3 px-2 border-b border-gray-50 last:border-none hover:bg-gray-50 rounded-xl transition-all"
          >
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-xl ${item.bg} flex items-center justify-center`}>
                <item.icon className={`w-4 h-4 ${item.color}`} />
              </div>
              <div className="text-left">
                <span className="text-xs font-bold text-gray-700 block">{item.name}</span>
                <span className="text-[10px] text-gray-400 font-bold block mt-0.5">{item.detail}</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-300" />
          </button>
        ))}
      </div>

      {/* Log out section */}
      <button 
        onClick={() => alert('已安全退出当前会话')}
        className="w-full py-4 bg-rose-50 border border-rose-100 text-rose-600 rounded-3xl text-xs font-black shadow-sm flex items-center justify-center space-x-2 hover:bg-rose-150/40 active:scale-95 transition-all"
      >
        <LogOut className="w-4 h-4 shrink-0" />
        <span>退出系统登录</span>
      </button>

      {/* Version detail */}
      <div className="text-center text-[10px] text-gray-300 font-bold pt-2 font-mono">
        扶小鹰学员跟进系统 v3.8.2
      </div>
    </div>
  );
}
