import { 
  ChevronLeft, 
  Plus, 
  Users, 
  BookOpen, 
  CheckCircle2, 
  Compass, 
  Sparkles, 
  ArrowRight,
  School,
  Building2,
  TreePine,
  Briefcase,
  Layers,
  Heart,
  Smile,
  Zap,
  HelpCircle,
  ChevronDown
} from 'lucide-react';
import { useState } from 'react';
import { View, Customer } from '../../types';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CRMResourceManageProps {
  onBack: () => void;
  onNavigate: (view: View, data?: any) => void;
}

const CHANNELS = [
  {
    category: '熟人与教育圈层',
    icon: Smile,
    color: 'text-indigo-600 bg-indigo-50',
    borderColor: 'border-indigo-100',
    items: [
      { id: 'parent_friends', label: '家长朋友', desc: '身边的亲戚、朋友中身为家长的群体', placeholder: '如：小龙妈妈、表姐阿丽' },
      { id: 'classmates_colleagues', label: '同学/同事朋友', desc: '老同学、前同事等建立有信任基础的同辈关系', placeholder: '如：大学老张、李组长' },
      { id: 'child_classmates', label: '孩子同学家长', desc: '孩子同班、同校或小区里经常一起玩的同学家长', placeholder: '如：轩轩爸爸、琪琪妈妈' }
    ]
  },
  {
    category: '学校与园所机构',
    icon: School,
    color: 'text-emerald-600 bg-emerald-50',
    borderColor: 'border-emerald-100',
    items: [
      { id: 'school_teachers', label: '学校教师（班主任、科任老师）', desc: '中小学校内有教职背景的熟人或联络人', placeholder: '如：王班主任、英语李老师' },
      { id: 'principal_resources', label: '校长/园长资源', desc: '学校或幼儿园的中高层管理干部关系', placeholder: '如：实验小学陈校长、张园长' },
      { id: 'kindergarten_staff', label: '幼儿园园所及老师', desc: '幼儿园在职幼教、保育员、或园所渠道', placeholder: '如：爱幼幼儿园林老师、保育员小周' }
    ]
  },
  {
    category: '垂直社群与圈层',
    icon: Users,
    color: 'text-teal-600 bg-teal-50',
    borderColor: 'border-teal-100',
    items: [
      { id: 'community_groups', label: '社区社群（业主群、邻里群）', desc: '高粘性的邻里群、业主交流群、生活圈子', placeholder: '如：3号楼林姐、邻居陈哥' },
      { id: 'mommy_circles', label: '宝妈圈层（母婴群、育儿交流群）', desc: '活跃的育儿讨论群、线上同城宝妈交流圈子', placeholder: '如：母婴群主美美、育儿达人小雅' },
      { id: 'hobby_class_parents', label: '兴趣班/培训班家长（美术、体育等）', desc: '在同一个课外辅导、特长班相识的家长群体', placeholder: '如：乐高班小志妈妈、钢琴课晴晴妈' }
    ]
  },
  {
    category: '私域与历史线索',
    icon: Layers,
    color: 'text-pink-600 bg-pink-50',
    borderColor: 'border-pink-100',
    items: [
      { id: 'old_client_referral', label: '老客户转介绍（含已服务家庭延伸关系）', desc: '已服务学员家长的推荐、延伸亲属等裂变网络', placeholder: '如：老会员子明妈妈引荐的堂姐' },
      { id: 'wechat_friends', label: '微信好友（未分类但有教育关联关系者）', desc: '好友列表中有孩子、处于教育适龄期的潜在家庭', placeholder: '如：微信好友秋水、代购小黄' },
      { id: 'moments_interactors', label: '朋友圈互动人群（转发、点赞评论教育内容者）', desc: '在日常教育话题下点赞互动、表达关切的弱关系群体', placeholder: '如：评论区晨晨妈、经常点赞的小何' },
      { id: 'historical_lists', label: '历史老名单（曾咨询、未成交、流失线索）', desc: '历史留存的潜客底盘、流失需二次激活的联系人', placeholder: '如：去年退班佳佳妈、曾咨询过的林幼爸' }
    ]
  }
];

export default function CRMResourceManage({ onBack, onNavigate }: CRMResourceManageProps) {
  // Input states mapping item id -> entered raw text
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };
  const [successModal, setSuccessModal] = useState<{ isOpen: boolean; count: number; importedNames: string[] }>({
    isOpen: false,
    count: 0,
    importedNames: []
  });

  // Split raw text into clean array of names
  const getNamesList = (text: string): string[] => {
    if (!text) return [];
    return text
      .split(/[,，\s\n、;；]+/) // Splits by multiple space, comma, newline, backslash, semicolon
      .map(name => name.trim())
      .filter(name => name.length > 0 && name.length <= 15);
  };

  // Helper to update text inputs
  const handleInputChange = (id: string, text: string) => {
    setInputs(prev => ({ ...prev, [id]: text }));
  };

  // Pre-load demo contacts for fast testing and great visuals
  const handleLoadDemo = () => {
    setInputs({
      parent_friends: '涵涵妈妈, 表姐陈阿美',
      school_teachers: '张班主任、李科任教师',
      mommy_circles: '母婴群小仙女 育儿达人琪琪妈',
      moments_interactors: '微信王阿姨,,隔壁敏敏爸爸'
    });
  };

  // Clear all fields
  const handleClear = () => {
    setInputs({});
  };

  // Count total contacts to import
  const totalImportCount = Object.keys(inputs).reduce((sum, key) => {
    return sum + getNamesList(inputs[key]).length;
  }, 0);

  // One-key save and generate leads
  const handleSaveAndGenerate = () => {
    const listToCreate: Customer[] = [];
    const allNames: string[] = [];

    CHANNELS.forEach(group => {
      group.items.forEach(item => {
        const rawText = inputs[item.id] || '';
        const names = getNamesList(rawText);
        
        names.forEach(name => {
          allNames.push(`${name} (${item.label})`);
          listToCreate.push({
            id: 'r_' + Date.now() + '_' + Math.floor(Math.random() * 100000),
            name: name,
            source: item.label, // Channel source label
            phone: '',
            city: '',
            job: '',
            childGrade: '',
            childProblem: [],
            parentStatus: [],
            trustStage: 0, // 初始建档阶段
            lastRecord: '通过人脉资源盘点一键精准创建',
            createdAt: '2026-05-22',
            isFollowing: false,
            timeline: [
              {
                date: '2026-05-22 12:00',
                content: `通过人脉资源盘点中《${group.category} - ${item.label}》渠道一键转换建立学员档案`,
                type: '建档'
              }
            ]
          });
        });
      });
    });

    if (listToCreate.length === 0) {
      alert('请至少在一个渠道中填写一个人脉昵称');
      return;
    }

    // Merge into localStorage list crm_customers
    const cached = localStorage.getItem('crm_customers');
    let existing: Customer[] = [];
    if (cached) {
      try {
        existing = JSON.parse(cached);
      } catch (e) {
        // ignore
      }
    } else {
      existing = [
        {
          id: 'c1',
          name: '王女士',
          source: '转介绍',
          phone: '138****8888',
          city: '杭州',
          job: '全职妈妈',
          childGrade: '三年级',
          childProblem: ['作业磨蹭'],
          parentStatus: ['焦虑'],
          trustStage: 2, 
          lastRecord: '昨日 14:00',
          createdAt: '2026-05-18',
          isFollowing: true,
          timeline: []
        },
        {
          id: 'c2',
          name: '李先生',
          source: '朋友圈',
          phone: '135****6666',
          city: '杭州',
          job: '企事业单位',
          childGrade: '初一',
          childProblem: ['逆反', '手机'],
          parentStatus: ['迷茫'],
          trustStage: 1, 
          lastRecord: '3天前',
          createdAt: '2026-05-12',
          isFollowing: false,
          timeline: []
        },
        {
          id: 'c3',
          name: '陈妈妈',
          source: '身边熟人',
          phone: '139****9999',
          city: '北京',
          job: '全职妈妈',
          childGrade: '五年级',
          childProblem: ['注意力不集中'],
          parentStatus: ['急躁'],
          trustStage: 3, 
          lastRecord: '刚刚',
          createdAt: '2026-05-22',
          isFollowing: true,
          timeline: []
        },
        {
          id: 'c4',
          name: '赵老师',
          source: '内容/社群',
          phone: '186****1234',
          city: '上海',
          job: '教育工作者',
          childGrade: '二年级',
          childProblem: ['识字慢'],
          parentStatus: ['稳定'],
          trustStage: 4, 
          lastRecord: '1小时前',
          createdAt: '2026-05-21',
          isFollowing: true,
          timeline: []
        }
      ];
    }

    const updated = [...listToCreate, ...existing];
    localStorage.setItem('crm_customers', JSON.stringify(updated));

    // Show success dialog
    setSuccessModal({
      isOpen: true,
      count: listToCreate.length,
      importedNames: allNames
    });
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-36">
      {/* 顶部标题栏 */}
      <header className="px-4 py-4 bg-white sticky top-0 z-20 flex items-center shadow-sm border-b border-gray-100">
        <button onClick={onBack} className="p-1 -ml-1">
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg text-gray-900">人脉资源盘点</h1>
        <div className="w-8 h-8" /> {/* Balance placeholder */}
      </header>

      <div className="p-4 space-y-6">
        {/* 盘点操作说明 */}
        <section className="bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-3xl p-5 border border-indigo-100/50 relative overflow-hidden text-left">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-indigo-700 flex items-center space-x-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
              <span>人脉资源高效盘点指南</span>
            </h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              请根据下方给出的标准教育客群拓客渠道，梳理微信、通讯录、社区甚至纸质名单。在对应格子里直接填写昵称，多个家庭昵称可使用<strong>空格“ ”</strong>、<strong>逗号“,”</strong>、<strong>顿号“、”</strong>或<strong>回车</strong>隔开，盘点完后点击底部一键精准建档。
            </p>
            {totalImportCount > 0 && (
              <div className="flex items-center space-x-3 pt-2">
                <button 
                  onClick={handleClear}
                  className="text-[11px] text-gray-400 hover:text-gray-600 font-bold px-3 py-1.5 rounded-xl border border-gray-200 bg-white transition-colors cursor-pointer"
                >
                  清空已填项
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 结构化渠道列表 */}
        <div className="space-y-6">
          {CHANNELS.map((group, groupIdx) => {
            const GroupIcon = group.icon;
            return (
              <div key={groupIdx} className="space-y-3">
                {/* 类别头部标题 */}
                <div 
                  onClick={() => toggleCategory(group.category)}
                  className="flex items-center justify-between p-2 hover:bg-gray-100/50 rounded-2xl cursor-pointer select-none transition-all"
                >
                  <div className="flex items-center space-x-2 pl-1 text-left">
                    <div className={cn("p-1.5 rounded-xl shadow-sm shrink-0", group.color)}>
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <h2 className="text-sm font-black text-gray-800 tracking-wider font-sans">{group.category}</h2>
                  </div>
                  
                  {/* 展开/收起 按钮指示器 */}
                  <div className="flex items-center space-x-1.5 pr-1">
                    <span className="text-[11px] text-indigo-600 font-bold">
                      {expandedCategories[group.category] ? '点击收起' : '点击展开'}
                    </span>
                    <motion.div
                      animate={{ rotate: expandedCategories[group.category] ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-indigo-600"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </div>
                </div>

                {/* 该类别下的渠道网格卡片 */}
                <AnimatePresence initial={false}>
                  {expandedCategories[group.category] && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: "auto", opacity: 1, marginTop: 4 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="space-y-4 overflow-hidden"
                    >
                      {group.items.map((item) => {
                        const typedText = inputs[item.id] || '';
                        const parsedNames = getNamesList(typedText);
                        const isOccupied = parsedNames.length > 0;

                        return (
                          <div 
                            key={item.id} 
                            className={cn(
                              "bg-white rounded-[24px] p-4 border transition-all duration-300 text-left relative overflow-hidden shadow-sm",
                              isOccupied 
                                ? "border-indigo-400 ring-2 ring-indigo-500/5" 
                                : "border-gray-100"
                            )}
                          >
                            {/* 装饰卡片小标 */}
                            {isOccupied && (
                              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 -mr-12 -mt-12 rounded-full pointer-events-none" />
                            )}

                            {/* 渠道标签和描述 */}
                            <div className="flex items-start justify-between">
                              <div className="space-y-0.5 max-w-[80%]">
                                <span className="font-bold text-gray-800 text-sm block tracking-tight">{item.label}</span>
                                <span className="text-[10px] text-gray-400 font-medium block leading-relaxed">{item.desc}</span>
                              </div>
                              
                              {/* 右上角已登记计数器 */}
                              {isOccupied ? (
                                <span className="text-[10px] bg-indigo-500 text-white px-2 py-0.5 rounded-full font-black animate-scaleIn">
                                  已盘点 {parsedNames.length} 人
                                </span>
                              ) : (
                                <span className="text-[9px] text-gray-300 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full font-bold">
                                  未填写
                                </span>
                              )}
                            </div>

                            {/* 昵称输入框 */}
                            <div className="mt-3">
                              <textarea
                                value={typedText}
                                onChange={(e) => handleInputChange(item.id, e.target.value)}
                                placeholder={item.placeholder}
                                rows={2}
                                className="w-full text-xs bg-gray-50/50 hover:bg-gray-50 focus:bg-white text-gray-800 border-none rounded-xl p-2.5 outline-none resize-none placeholder:text-gray-300 focus:ring-1 focus:ring-indigo-300/40 font-medium"
                              />
                            </div>

                            {/* 动态解析出来的人脉昵称气泡预览 */}
                            {isOccupied && (
                              <div className="mt-2.5 pt-2.5 border-t border-dashed border-gray-100 flex flex-wrap gap-1.5">
                                {parsedNames.map((name, nameIdx) => (
                                  <span 
                                    key={nameIdx} 
                                    className="bg-indigo-50/70 border border-indigo-100/50 text-indigo-700 text-[10px] px-2 py-0.5 rounded-lg font-bold flex items-center space-x-1"
                                  >
                                    <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full shrink-0" />
                                    <span>{name}</span>
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* 底部悬浮保存栏 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-gray-100 z-40 max-w-[460px] mx-auto flex items-center justify-between">
        <div className="text-left pl-1">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">当前总盘点</p>
          <p className="text-lg font-black text-gray-950 font-mono">
            <span className="text-indigo-600 text-xl font-black">{totalImportCount}</span> 位线索学员
          </p>
        </div>
        <button 
          onClick={handleSaveAndGenerate}
          disabled={totalImportCount === 0}
          className={cn(
            "px-6 py-4 rounded-2xl font-bold text-sm shadow-md transition-all active:scale-95 flex items-center space-x-2 outline-none border-none cursor-pointer",
            totalImportCount > 0 
              ? "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100" 
              : "bg-gray-100 text-gray-400 cursor-not-allowed shadow-none"
          )}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>保存并一键建档</span>
        </button>
      </div>

      {/* 批量新增结果弹窗 */}
      <AnimatePresence>
        {successModal.isOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-[400px] w-full shadow-2xl space-y-4 text-center border border-gray-50"
            >
              <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600 border border-indigo-100 shadow-sm animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="font-extrabold text-gray-900 text-lg">🎉 盘点建档成功！</h3>
                <p className="text-xs text-gray-400">成功一键按渠盘点转化生成学员档案</p>
              </div>

              {/* 导入预览列表 */}
              <div className="bg-gray-50/80 rounded-2xl p-4 max-h-[160px] overflow-y-auto text-left space-y-1.5 border border-gray-100/50 no-scrollbar">
                <span className="text-[10px] text-gray-400 font-bold block pb-1 border-b border-gray-200">本次建档列表如下 ({successModal.count}位)：</span>
                {successModal.importedNames.map((item, idx) => (
                  <p key={idx} className="text-xs text-gray-700 font-semibold flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{item}</span>
                  </p>
                ))}
              </div>

              <div className="bg-amber-50/50 rounded-xl p-3 border border-amber-100/50 flex items-start space-x-1.5 text-left">
                <HelpCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-800 font-medium leading-relaxed">
                  <strong>💡 院长指路</strong>：新生成的普通线索在<strong>“全部线索学员”</strong>选项中可以查看，建议立即使用<strong>“智能跟进”</strong>来进行个性化首轮加微建联方案。
                </p>
              </div>

              <button 
                onClick={() => {
                  setSuccessModal({ isOpen: false, count: 0, importedNames: [] });
                  onBack(); // Go back to pool
                }}
                className="w-full py-3.5 bg-indigo-600 text-white rounded-2xl text-sm font-bold shadow-lg shadow-indigo-100/80 hover:bg-indigo-700 active:scale-95 transition-all outline-none border-none cursor-pointer"
              >
                好的，去线索池看看
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
