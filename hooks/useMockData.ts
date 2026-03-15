
import { useQuery } from '@tanstack/react-query';
import { 
  MOCK_ACTIVITIES, 
  MOCK_BADGES, 
  MOCK_CHECKPOINTS, 
  MOCK_ROUTES, 
  MOCK_TEAMS, 
  MOCK_PARTICIPANTS, 
  MOCK_TREASURE_TASKS, 
  MOCK_TREASURE_REWARDS,
  MOCK_ACTIVITY_EVENTS,
  MOCK_CHECKIN_RECORDS,
  MOCK_RETENTION,
  MOCK_ADMINS
} from '../constants';

// 模拟网络延迟 (300ms - 800ms)
const simulateLatency = async <T>(data: T): Promise<T> => {
  const delay = Math.floor(Math.random() * 500) + 300;
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

// --- Admins ---

export const useAdmins = () => {
  const query = useQuery({
    queryKey: ['admins'],
    queryFn: () => simulateLatency(MOCK_ADMINS),
  });
  return { ...query, data: query.data ?? [] };
};

export const useAdmin = (id: string) => {
  const query = useQuery({
    queryKey: ['admin', id],
    queryFn: async () => {
      const admin = MOCK_ADMINS.find(a => a.id === id);
      return simulateLatency(admin);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Activities ---

export const useActivities = () => {
  const query = useQuery({
    queryKey: ['activities'],
    queryFn: () => simulateLatency(MOCK_ACTIVITIES),
  });
  return { ...query, data: query.data ?? [] };
};

export const useActivity = (id: string) => {
  const query = useQuery({
    queryKey: ['activity', id],
    queryFn: async () => {
      const activity = MOCK_ACTIVITIES.find(a => a.id === id);
      return simulateLatency(activity);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Badges ---

export const useBadges = (activityId?: string) => {
  const query = useQuery({
    queryKey: ['badges', activityId],
    queryFn: async () => {
      const data = activityId 
        ? MOCK_BADGES.filter(b => b.activityId === activityId)
        : MOCK_BADGES;
      return simulateLatency(data);
    }
  });
  return { ...query, data: query.data ?? [] };
};

export const useBadge = (id: string) => {
  const query = useQuery({
    queryKey: ['badge', id],
    queryFn: async () => {
      const data = MOCK_BADGES.find(b => b.id === id);
      return simulateLatency(data);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Checkpoints ---

export const useCheckpoints = (activityId?: string) => {
  const query = useQuery({
    queryKey: ['checkpoints', activityId],
    queryFn: async () => {
      const data = activityId
        ? MOCK_CHECKPOINTS.filter(cp => cp.goActivityId === activityId)
        : MOCK_CHECKPOINTS;
      return simulateLatency(data);
    }
  });
  return { ...query, data: query.data ?? [] };
};

export const useCheckpoint = (id: string) => {
  const query = useQuery({
    queryKey: ['checkpoint', id],
    queryFn: async () => {
      const data = MOCK_CHECKPOINTS.find(cp => cp.id === id);
      return simulateLatency(data);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Routes ---

export const useRoutes = (activityId?: string) => {
  const query = useQuery({
    queryKey: ['routes', activityId],
    queryFn: async () => {
      const data = activityId
        ? MOCK_ROUTES.filter(r => r.goActivityId === activityId)
        : MOCK_ROUTES;
      return simulateLatency(data);
    }
  });
  return { ...query, data: query.data ?? [] };
};

export const useRoute = (id: string) => {
  const query = useQuery({
    queryKey: ['route', id],
    queryFn: async () => {
      const data = MOCK_ROUTES.find(r => r.id === id);
      return simulateLatency(data);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Teams ---

export const useTeams = (activityId?: string) => {
  const query = useQuery({
    queryKey: ['teams', activityId],
    queryFn: async () => {
      const data = activityId
        ? MOCK_TEAMS.filter(t => t.activityId === activityId)
        : MOCK_TEAMS;
      return simulateLatency(data);
    }
  });
  return { ...query, data: query.data ?? [] };
};

// --- Participants ---

export const useParticipants = (activityId?: string) => {
  const query = useQuery({
    queryKey: ['participants', activityId],
    queryFn: async () => {
      const data = activityId
        ? MOCK_PARTICIPANTS.filter(p => p.activityId === activityId)
        : MOCK_PARTICIPANTS;
      return simulateLatency(data);
    }
  });
  return { ...query, data: query.data ?? [] };
};

export const useParticipant = (id: string) => {
  const query = useQuery({
    queryKey: ['participant', id],
    queryFn: async () => {
      const data = MOCK_PARTICIPANTS.find(p => p.id === id);
      return simulateLatency(data);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Treasure Tasks ---

export const useTreasureTasks = (activityId?: string) => {
  const query = useQuery({
    queryKey: ['treasureTasks', activityId],
    queryFn: async () => {
      const data = activityId
        ? MOCK_TREASURE_TASKS.filter(t => t.activityId === activityId)
        : MOCK_TREASURE_TASKS;
      return simulateLatency(data);
    }
  });
  return { ...query, data: query.data ?? [] };
};

export const useTreasureTask = (id: string) => {
  const query = useQuery({
    queryKey: ['treasureTask', id],
    queryFn: async () => {
      const data = MOCK_TREASURE_TASKS.find(t => t.id === id);
      return simulateLatency(data);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

export const useTreasureRewards = (taskId?: string) => {
  const query = useQuery({
    queryKey: ['treasureRewards', taskId],
    queryFn: async () => {
      const data = taskId
        ? MOCK_TREASURE_REWARDS.filter(r => r.taskId === taskId)
        : MOCK_TREASURE_REWARDS;
      return simulateLatency(data);
    },
    enabled: !!taskId
  });
  return { ...query, data: query.data ?? [] };
};

export const useTreasureReward = (id: string) => {
  const query = useQuery({
    queryKey: ['treasureReward', id],
    queryFn: async () => {
      const data = MOCK_TREASURE_REWARDS.find(r => r.id === id);
      return simulateLatency(data);
    },
    enabled: !!id,
  });
  return { ...query, data: query.data };
};

// --- Events ---

export const useEvents = () => {
  const query = useQuery({
    queryKey: ['events'],
    queryFn: () => simulateLatency(MOCK_ACTIVITY_EVENTS),
  });
  return { ...query, data: query.data ?? [] };
};

// --- CheckIn Records ---

export const useCheckInRecords = (userId?: string) => {
  const query = useQuery({
    queryKey: ['checkInRecords', userId],
    queryFn: async () => {
      const data = userId
        ? MOCK_CHECKIN_RECORDS.filter(r => r.userId === userId)
        : MOCK_CHECKIN_RECORDS;
      return simulateLatency(data);
    },
    enabled: !!userId
  });
  return { ...query, data: query.data ?? [] };
};

// --- Analytics / Dashboard ---

export const useDashboardOverview = (activityId?: string) => {
  return useQuery({
    queryKey: ['dashboard', activityId],
    queryFn: async () => {
      // 在真实应用中，这里会调用聚合接口
      // Currently mocking the aggregation logic
      
      const dailyParticipation = Array.from({ length: 30 }, (_, i) => {
        const day = i + 1;
        return {
          name: `03-${day.toString().padStart(2, '0')}`,
          users: Math.floor(Math.random() * 300) + 500 + (i * 5), 
        };
      });

      const stepDistribution = [
        { range: '0-2k', count: 450, color: '#94a3b8' },
        { range: '2k-5k', count: 1200, color: '#6366f1' },
        { range: '5k-8k', count: 2100, color: '#8b5cf6' },
        { range: '8k-10k', count: 1800, color: '#ec4899' },
        { range: '10k-15k', count: 950, color: '#f43f5e' },
        { range: '15k+', count: 320, color: '#fbbf24' },
      ];

      const hourlyActivity = [
        { time: '00:00', active: 120 }, { time: '04:00', active: 45 }, { time: '08:00', active: 850 },
        { time: '12:00', active: 620 }, { time: '16:00', active: 580 }, { time: '20:00', active: 1240 },
        { time: '23:00', active: 410 },
      ];

      const challengeProgress = [
        { name: '已达标', value: 3420, color: '#10b981' },
        { name: '挑战中', value: 7850, color: '#6366f1' },
        { name: '未开始', value: 1212, color: '#f1f5f9' },
      ];

      const stats = {
        users: { value: '12,482', trend: '+12.5%' },
        teams: { value: '342', trend: '+18' },
        checkIns: { value: '86,210', trend: '+8.2%' },
        avgSteps: { value: '6,420', trend: '+4.3%' },
      };

      return simulateLatency({
        dailyParticipation,
        stepDistribution,
        hourlyActivity,
        challengeProgress,
        stats,
        retention: MOCK_RETENTION
      });
    }
  });
};
