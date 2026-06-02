export type View = 'home' | 'mine' | 'calendar' | 'team' | 'profile' | 'intelligence' | 'tags' | 'aiPractice' | 'moments' | 'smartReply' | 'smartAnalysis' 
  | 'crmHome' | 'crmTasks' | 'crmSources' | 'crmList' | 'crmAdd' | 'crmDetail' | 'crmOpening' | 'crmFollowupAdvice' | 'crmTrustJudge' | 'crmRecord' | 'crmReminders' | 'crmPunch' | 'crmReview' | 'crmReferral' | 'crmResource' | 'crmDashboard' | 'crmPractice' | 'crmSchoolResources' | 'crmAgencyResources' | 'crmAIFollowup' | 'crmAIHelper' | 'crmAIOpening' | 'crmIntent'
  | 'teamManageHome' | 'teamMemberDetail' | 'teamTaskManage' | 'teamAIHelper' | 'examPlan' | 'abilityImprovement' | 'activityCenter' | 'dynamicsDetail';

export interface ActivityItem {
  id: string;               // 唯一活动指纹标识 (e.g., 'cruise')
  name: string;             // 活动名称大标题 (e.g., '年度游学')
  image: string;            // 本地经打包编译转译生成的 png 文件路径
  time: string;             // 明确规整的活动周期范围 (e.g., '2025.7.1 - 2026.6.30')
  reward: string;           // 该级活动核心奖励文案 (e.g., '全家免费参加邮轮游学！')
  bgColor: string;          // 卡通插画大底座的定制柔和着色类
  textColor: string;        // 字体备用标识渲染色
  accentColor: string;      // 整体主题色彩标识
}

export interface Customer {
  id: string;
  name: string;
  source: string;
  familiarity?: string;
  phone?: string;
  city?: string;
  job?: string;
  isFollowing?: boolean;
  noDisturb?: boolean;
  createdAt?: string;
  wechat?: string;
  childAge?: string;
  childGrade?: string;
  childGender?: string;
  childProblem: string[];
  parentStatus: string[];
  trustStage: number; // 1-7
  lastRecord?: string;
  nextFollowTime?: string;
  nextFollowGoal?: string;
  notes?: string;
  fromView?: View;
  timeline: { date: string; content: string; type: string; feedback?: string; scriptUsed?: string }[];
}

export interface TagUser {
  id: string;
  nickname: string;
  avatar: string;
  type: 'intended' | 'sleeping' | 'bound';
  trustStage?: number;
  childGrade?: string;
  source?: string;
  isFollowing?: boolean;
  noDisturb?: boolean;
  intendedProduct?: string;
  purchasedProduct?: string;
  childProblem?: string[];
  watchHours?: number;
  sleepDuration?: number;
  highIntentSub?: number;
  isHighIntent?: boolean;
  studentStage?: string;
}

export interface Member {
  id: string;
  nickname: string;
  level: string;
  timeTag: string;
  lastActive: string;
  completeness: number;
  coreProblem: string;
  revenue: number;
  tags: string[];
  phone?: string;
  noDisturb?: boolean;
  role?: string;
  joinDate?: string;
  monthlyGoal?: number;
  monthlyProgress?: number;
  performanceData?: {
    weeklyProspects: number;
    weeklyNewCustomers: number;
    weeklyFollowups: number;
    weeklyConversions: number;
    pendingFollowups: number;
    consecutiveCheckins: number;
  };
  status?: '积极' | '正常' | '需关注';
  watchHours?: number;
  childGrade?: string;
  childGender?: string;
  childProblem?: string[];
  parentStatus?: string[];
  source?: string;
  initialTab?: 'base' | 'child' | 'family' | 'history' | 'followup';
  isHighIntent?: boolean;
  intendedProduct?: string;
  studentStage?: string;
  purchasedProduct?: string;
  sleepDuration?: string;
  studentLayer?: string;
  studiedCourses?: string[];
  isFocused?: boolean;
  backView?: View;
}

export interface Task {
  id: string;
  type: 'performance' | 'followup';
  title: string;
  content: string;
  date: string;
  time: string;
}

export interface DynamicItem {
  id: string;               // 唯一指纹标识 (e.g. 'b-1', 'w-2')
  type: 'broadcast' | 'warning' | 'case';  // 三种状态主导类型
  typeName: string;         // 展示类型中文字符串
  title: string;            // 动态大标题
  content: string;          // 核心事件及数值说明简述
  time: string;             // 信息生成时间错点
  member?: {                // 状态所属的扶鹰学员/合伙人档案（可选）
    name: string;
    role: string;
    phone?: string;
  };
  details?: string;         // 详情弹窗内的最深度长文剖析复盘
  tags?: string[];          // 卡底标签集（在弹窗辅助中按需引用，主列表屏蔽）
  actionLabel?: string;     // 主动督导文案建议
  actionType?: 'call' | 'chat' | 'view'; // 主动作类型分类
}
