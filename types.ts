
export enum ActivityStatus {
  NOT_STARTED = 0,
  ONGOING = 1,
  FINISHED = 2
}

// 管理员角色
export type AdminRole = 'SUPER_ADMIN' | 'EDITOR' | 'VIEWER';

// 管理员状态
export enum AdminStatus {
  ACTIVE = 1,
  INACTIVE = 0
}

// 打卡类型：个人或团队
export type CheckInType = 'individual' | 'team';

// 徽章触发类型
export type BadgeTriggerType = 'CHECKPOINT' | 'ROUTE_COMPLETION' | 'SOCIAL' | 'STEP_COUNT' | 'CUSTOM';

// 徽章分类
export type BadgeCategory = 'ACHIEVEMENT' | 'EVENT' | 'SOCIAL' | 'HONOR';

// 动态事件类型
export type ActivityEventType = 'STEP_UPDATE' | 'CHECK_IN' | 'BADGE_AWARD' | 'TREASURE_WON' | 'ITEM_USAGE' | 'TEAM_UPDATE';

// 道具效果大类
export type ItemEffectType = 'NONE' | 'INSTANT' | 'ONGOING';

// 道具具体功能
export type ItemEffectFunction = 'STEP_MOD' | 'SPEED_MOD' | 'SHIELD' | 'NONE';

// AdminUser 管理员模型
export interface AdminUser {
  id: string;
  username: string;
  nickname: string;
  avatar: string;
  role: AdminRole;
  status: AdminStatus;
  lastLogin: string;
  createdAt: string;
}

// Activity 活动模型
export interface Activity {
  id: string;
  name: string;        
  slogan?: string;     // 活动口号
  startTime: string;   
  endTime: string;     
  stepTarget: number;  
  status: ActivityStatus; 
  ruleDesc: string;    
  stepsPerKm: number;  
  participants: number; 
}

// Team 战队模型
export interface Team {
  id: string;
  activityId: string;
  name: string;
  logo: string;
  founderName: string;
  memberCount: number;
  totalSteps: number;
  totalDistance: number;
  createdAt: string;
}

// Badge 徽章模型
export interface Badge {
  id: string;
  activityId: string;
  name: string;
  code: string;           // 唯一标识
  icon: string;
  category: BadgeCategory;
  triggerType: BadgeTriggerType;
  triggerValue: string;   // 触发值，如站点ID或具体数值
  triggerDesc: string;    // 条件描述
  issuedCount: number;    // 发放数量
}

// ActivityEvent 动态事件模型
export interface ActivityEvent {
  id: string;
  type: ActivityEventType;
  userName: string;
  userAvatar: string;
  teamName?: string;
  description: string;
  time: string;
  value?: string | number;
}

// 留存分析模型
export interface CohortData {
  cohort: string;
  total: number;
  retention: number[]; // 留存率百分比数组
}

// TreasureTask 抽奖任务模型
export interface TreasureTask {
  id: string;
  taskId?: string; // Optional back-compat
  activityId: string;
  name: string;
  isActive: boolean;
  totalPoolCount: number; 
}

// TreasureReward 奖项/道具模型
export interface TreasureReward {
  id: string;
  taskId: string;
  prizeName: string;
  image: string;
  probability: number; 
  stock: number;
  wonCount: number;
  // 新增字段
  description?: string;     // 道具说明
  effectType?: ItemEffectType; // 效果类型
  effectFunction?: ItemEffectFunction; // 具体功能
  effectValue?: number;     // 效果数值 (步数 或 百分比)
  duration?: number;        // 持续时间 (分钟)
}

// Route 路线模型
export interface Route {
  id: string;
  goActivityId: string; 
  name: string;          
  description: string;   
  totalDistance: number; 
  stepPerKm: number;     
  finishedParticipants?: number; // 完成人数
  finishedTeams?: number;        // 完成战队数
}

// Checkpoint 打卡点模型
export interface Checkpoint {
  id: string;
  goActivityId: string;   
  routeId: string;        
  name: string;           
  description: string;    
  x: number;              
  y: number;              
  iconPath: string;       
  requiredStep: number;   
  sequence: number;       
  individualCount?: number; // 个人完成人数
  teamCount?: number;       // 战队完成人数
}

// Participant 活动参与用户模型
export interface Participant {
  id: string;
  activityId: string;    
  userId: string;        
  name: string;          
  nickname: string;      
  avatar: string;        
  totalSteps: number;    
  checkInCount: number;         // 累计总打卡次数
  individualCheckInCount: number; // 个人打卡次数
  teamCheckInCount: number;       // 团队打卡次数
  activeDays: number;           // 打卡天数
  checkInSteps: number;           // 累计总打卡步数
  individualCheckInSteps: number; // 个人打卡总步数
  teamCheckInSteps: number;       // 团队打卡总步数
  buffCount?: number;           // 增益BUFF次数
  debuffCount?: number;         // 减益BUFF次数
}

// CheckInRecord 打卡历史记录
export interface CheckInRecord {
  id: string;
  userId: string;
  activityId: string;
  activityName: string;
  steps: number;
  checkInTime: string;
  location?: string;
  type: CheckInType; // 打卡类型
}
