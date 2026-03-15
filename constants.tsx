
import { Activity, ActivityStatus, Route, Checkpoint, Participant, TreasureTask, TreasureReward, CohortData, CheckInRecord, Badge, Team, ActivityEvent, AdminUser, AdminStatus } from './types';

export const MOCK_ADMINS: AdminUser[] = [
  {
    id: 'adm-1',
    username: 'admin',
    nickname: '超级管理员',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin1',
    role: 'SUPER_ADMIN',
    status: AdminStatus.ACTIVE,
    lastLogin: '2024-03-20 15:30:00',
    createdAt: '2023-01-01'
  },
  {
    id: 'adm-2',
    username: 'editor_1',
    nickname: '内容策划-小王',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Wang',
    role: 'EDITOR',
    status: AdminStatus.ACTIVE,
    lastLogin: '2024-03-19 10:20:00',
    createdAt: '2023-06-15'
  },
  {
    id: 'adm-3',
    username: 'viewer_1',
    nickname: '运营数据-小李',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Li',
    role: 'VIEWER',
    status: AdminStatus.INACTIVE,
    lastLogin: '2024-02-10 09:00:00',
    createdAt: '2023-11-20'
  }
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'act-1',
    name: '2024 春季环湖悦跑',
    slogan: '每一步都是对生活的热爱',
    startTime: '2024-03-01T08:00',
    endTime: '2024-03-31T20:00',
    stepTarget: 50000,
    status: ActivityStatus.ONGOING,
    ruleDesc: '环绕西湖的线上打卡挑战，旨在推广健康生活。累计完成 50,000 步即可获得实体奖牌。',
    stepsPerKm: 1200,
    participants: 4521,
  }
];

export const MOCK_ACTIVITY_EVENTS: ActivityEvent[] = [
  {
    id: 'ev-1',
    type: 'STEP_UPDATE',
    userName: '张小凡',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    description: '步数更新',
    value: '8,542',
    time: '刚刚'
  },
  {
    id: 'ev-2',
    type: 'CHECK_IN',
    userName: '王大锤',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bailey',
    description: '完成了打卡',
    value: '断桥亭',
    time: '2分钟前'
  },
  {
    id: 'ev-3',
    type: 'BADGE_AWARD',
    userName: '李清照',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Annie',
    description: '解锁了徽章',
    value: '环湖英雄',
    time: '5分钟前'
  },
  {
    id: 'ev-4',
    type: 'TREASURE_WON',
    userName: '张小凡',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    description: '开启宝箱获得了',
    value: '定制运动水壶',
    time: '12分钟前'
  },
  {
    id: 'ev-5',
    type: 'ITEM_USAGE',
    userName: '王大锤',
    userAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bailey',
    description: '对 [张小凡] 使用了道具',
    value: '鼓励手势',
    time: '18分钟前'
  },
  {
    id: 'ev-6',
    type: 'TEAM_UPDATE',
    userName: '阿里跑跑团',
    userAvatar: 'https://api.dicebear.com/7.x/shapes/svg?seed=AliRun',
    description: '新增了团队步数',
    value: '12,500',
    time: '25分钟前'
  }
];

export const MOCK_TEAMS: Team[] = [
  {
    id: 'team-1',
    activityId: 'act-1',
    name: '阿里跑跑团',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=AliRun',
    founderName: '张小凡',
    memberCount: 45,
    totalSteps: 1254000,
    totalDistance: 1045,
    createdAt: '2024-03-05'
  },
  {
    id: 'team-2',
    activityId: 'act-1',
    name: '杭电步兵连',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=HDU',
    founderName: '王大锤',
    memberCount: 32,
    totalSteps: 854200,
    totalDistance: 712,
    createdAt: '2024-03-08'
  },
  {
    id: 'team-3',
    activityId: 'act-1',
    name: '西湖晨跑社',
    logo: 'https://api.dicebear.com/7.x/shapes/svg?seed=WestLake',
    founderName: '李清照',
    memberCount: 18,
    totalSteps: 421000,
    totalDistance: 350,
    createdAt: '2024-03-10'
  }
];

export const MOCK_BADGES: Badge[] = [
  {
    id: 'badge-1',
    activityId: 'act-1',
    name: '初见断桥',
    code: 'BDG_断桥_01',
    icon: 'https://api.dicebear.com/7.x/shapes/svg?seed=断桥',
    category: 'ACHIEVEMENT',
    triggerType: 'CHECKPOINT',
    triggerValue: 'cp-1',
    triggerDesc: '到达断桥亭打卡点',
    issuedCount: 3241
  },
  {
    id: 'badge-2',
    activityId: 'act-1',
    name: '环湖英雄',
    code: 'BDG_COMPLETE_ACT1',
    icon: 'https://api.dicebear.com/7.x/shapes/svg?seed=Hero',
    category: 'HONOR',
    triggerType: 'ROUTE_COMPLETION',
    triggerValue: 'route-1',
    triggerDesc: '完成西湖断桥残雪全线打卡',
    issuedCount: 856
  },
  {
    id: 'badge-3',
    activityId: 'act-1',
    name: '推广达人',
    code: 'BDG_SOCIAL_MASTER',
    icon: 'https://api.dicebear.com/7.x/shapes/svg?seed=Share',
    category: 'SOCIAL',
    triggerType: 'SOCIAL',
    triggerValue: '5',
    triggerDesc: '累计分享活动超过 5 次',
    issuedCount: 420
  }
];

export const MOCK_RETENTION: CohortData[] = [
  { cohort: '2024-W10 (03-04)', total: 1240, retention: [100, 65.4, 45.2, 38.1, 32.5, 29.1] },
  { cohort: '2024-W11 (03-11)', total: 1580, retention: [100, 62.1, 42.8, 35.5, 31.0] },
  { cohort: '2024-W12 (03-18)', total: 2100, retention: [100, 58.9, 39.5, 33.2] },
];

export const MOCK_PARTICIPANTS: Participant[] = [
  {
    id: 'part-1',
    activityId: 'act-1',
    userId: 'user-101',
    name: '张小凡',
    nickname: '凡事看开',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    totalSteps: 32540,
    checkInCount: 18,
    individualCheckInCount: 10,
    teamCheckInCount: 8,
    activeDays: 12,
    checkInSteps: 28400,
    individualCheckInSteps: 15400,
    teamCheckInSteps: 13000,
    buffCount: 5,
    debuffCount: 1,
  },
  {
    id: 'part-2',
    activityId: 'act-1',
    userId: 'user-102',
    name: '王大锤',
    nickname: '锤头霸',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bailey',
    totalSteps: 12050,
    checkInCount: 6,
    individualCheckInCount: 4,
    teamCheckInCount: 2,
    activeDays: 5,
    checkInSteps: 9800,
    individualCheckInSteps: 7000,
    teamCheckInSteps: 2800,
    buffCount: 2,
    debuffCount: 8,
  }
];

export const MOCK_CHECKIN_RECORDS: CheckInRecord[] = [
  { id: 'rec-1', userId: 'user-101', activityId: 'act-1', activityName: '2024 春季环湖悦跑', steps: 8520, checkInTime: '2024-03-15 20:12:05', location: '断桥', type: 'individual' },
  { id: 'rec-2', userId: 'user-101', activityId: 'act-1', activityName: '2024 春季环湖悦跑', steps: 7420, checkInTime: '2024-03-14 19:45:12', location: '白堤', type: 'individual' },
  { id: 'rec-3', userId: 'user-101', activityId: 'act-1', activityName: '2024 春季环湖悦跑', steps: 1205, checkInTime: '2024-03-13 18:30:00', location: '苏堤', type: 'team' },
  { id: 'rec-4', userId: 'user-101', activityId: 'act-1', activityName: '2024 春季环湖悦跑', steps: 6500, checkInTime: '2024-03-12 21:05:44', location: '雷峰塔', type: 'team' },
  { id: 'rec-5', userId: 'user-101', activityId: 'act-1', activityName: '2024 春季环湖悦跑', steps: 3200, checkInTime: '2024-03-11 17:50:30', type: 'individual' },
  { id: 'rec-6', userId: 'user-102', activityId: 'act-1', activityName: '2024 春季环湖悦跑', steps: 4500, checkInTime: '2024-03-15 12:00:00', type: 'individual' },
];

export const MOCK_TREASURE_TASKS: TreasureTask[] = [
  { id: 'tt-1', activityId: 'act-1', name: '环湖悦跑-惊喜盲盒', isActive: true, totalPoolCount: 1205 }
];

export const MOCK_TREASURE_REWARDS: TreasureReward[] = [
  { 
    id: 'tr-1', 
    taskId: 'tt-1', 
    prizeName: '定制运动水壶', 
    image: 'https://picsum.photos/seed/prize1/200/200', 
    probability: 5, 
    stock: 50, 
    wonCount: 12,
    description: '高品质运动水壶，环湖跑限定版。',
    effectType: 'NONE'
  },
  { 
    id: 'tr-2', 
    taskId: 'tt-1', 
    prizeName: '疾风步数卡', 
    image: 'https://picsum.photos/seed/prize2/200/200', 
    probability: 10, 
    stock: 200, 
    wonCount: 45,
    description: '使用后立即获得 2000 步数奖励。',
    effectType: 'INSTANT',
    effectFunction: 'STEP_MOD',
    effectValue: 2000
  },
  { 
    id: 'tr-3', 
    taskId: 'tt-1', 
    prizeName: '谢谢参与', 
    image: 'https://picsum.photos/seed/prize3/200/200', 
    probability: 60, 
    stock: 99999, 
    wonCount: 773,
    description: '再接再厉！',
    effectType: 'NONE'
  },
  {
    id: 'tr-4',
    taskId: 'tt-1',
    prizeName: '飞毛腿加速',
    image: 'https://picsum.photos/seed/prize4/200/200',
    probability: 5, 
    stock: 100, 
    wonCount: 20,
    description: '接下来的 30 分钟内，打卡步数计算增加 20%。',
    effectType: 'ONGOING',
    effectFunction: 'SPEED_MOD',
    effectValue: 20,
    duration: 30
  }
];

export const MOCK_ROUTES: Route[] = [
  { 
    id: 'route-1', 
    goActivityId: 'act-1', 
    name: '西湖断桥残雪线', 
    description: '断桥出发线。', 
    totalDistance: 5000, 
    stepPerKm: 50,
    finishedParticipants: 1245,
    finishedTeams: 42
  },
];

export const MOCK_CHECKPOINTS: Checkpoint[] = [
  { id: 'cp-1', goActivityId: 'act-1', routeId: 'route-1', name: '断桥亭', requiredStep: 1000, description: '打卡第一站。', x: 120.155, y: 30.265, iconPath: 'https://picsum.photos/seed/cp1/400/300', sequence: 1, individualCount: 2840, teamCount: 1520 }
];
