
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useActivities } from '../hooks/useMockData';

interface ActivityContextType {
  currentActivityId: string;
  setActivityId: (id: string) => void;
  isLoading: boolean;
}

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export const ActivityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { data: activities, isLoading } = useActivities();
  
  const [currentActivityId, setCurrentActivityId] = useState<string>(() => {
    return localStorage.getItem('currentActivityId') || '';
  });

  // 当活动数据加载完成，且当前没有选中的 ID 时，自动选中最新的活动
  useEffect(() => {
    if (!isLoading && activities.length > 0 && !currentActivityId) {
      const defaultId = activities[activities.length - 1].id;
      setCurrentActivityId(defaultId);
    }
  }, [activities, isLoading, currentActivityId]);

  // 当 ID 变更时，同步到 localStorage
  useEffect(() => {
    if (currentActivityId) {
      localStorage.setItem('currentActivityId', currentActivityId);
    }
  }, [currentActivityId]);

  return (
    <ActivityContext.Provider value={{ currentActivityId, setActivityId: setCurrentActivityId, isLoading }}>
      {children}
    </ActivityContext.Provider>
  );
};

export const useActivityContext = () => {
  const context = useContext(ActivityContext);
  if (!context) {
    throw new Error('useActivityContext must be used within an ActivityProvider');
  }
  return context;
};
