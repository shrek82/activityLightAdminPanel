
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/Layout';
import { Login } from './pages/login/Login';
import { Dashboard } from './pages/dashboard';
import { ActivityList } from './pages/activity/ActivityList';
import { ActivityCreate } from './pages/activity/ActivityCreate';
import { ActivityView } from './pages/activity/ActivityView';
import { ActivityFeed } from './pages/activity/ActivityFeed';
import { RouteList } from './pages/route/RouteList';
import { RouteCreate } from './pages/route/RouteCreate';
import { RouteView } from './pages/route/RouteView';
import { CheckpointList } from './pages/checkpoint/CheckpointList';
import { CheckpointCreate } from './pages/checkpoint/CheckpointCreate';
import { BadgeList } from './pages/badge/BadgeList';
import { BadgeCreate } from './pages/badge/BadgeCreate';
import { ParticipantList } from './pages/participant/ParticipantList';
import { ParticipantView } from './pages/participant/ParticipantView';
import { CheckInHistory } from './pages/participant/CheckInHistory';
import { TeamList } from './pages/team/TeamList';
import { ItemList } from './pages/items/ItemList';
import { ItemCreate } from './pages/items/ItemCreate';
import { TreasureTaskList } from './pages/treasure/TreasureTaskList';
import { TreasureTaskCreate } from './pages/treasure/TreasureTaskCreate';
import { TreasureTaskView } from './pages/treasure/TreasureTaskView';
import { AdminList } from './pages/settings/AdminList';
import { AdminCreate } from './pages/settings/AdminCreate';
import { ActivityProvider } from './contexts/ActivityContext';

// Initialize React Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // Data is considered fresh for 5 minutes
      gcTime: 1000 * 60 * 10,   // Unused data is garbage collected after 10 minutes
      refetchOnWindowFocus: false, // Prevent refetching when window gains focus (optional)
      retry: 1,
    },
  },
});

// A simple 404/Empty component
const NotFound = () => (
  <div className="flex flex-col items-center justify-center py-20">
    <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mb-6">
      <div className="text-6xl">🧗‍♂️</div>
    </div>
    <h2 className="text-2xl font-bold text-slate-800">页面开发中</h2>
    <p className="text-slate-400 mt-2 text-center max-w-sm">正在全力为您构建这个模块的详细视图，请稍后再来。</p>
  </div>
);

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode; isAuthenticated: boolean }> = ({ children, isAuthenticated }) => {
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};

const App: React.FC = () => {
  // Simple auth state management using localStorage
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('walk_challenge_auth') === 'true';
  });

  const handleLogin = () => {
    localStorage.setItem('walk_challenge_auth', 'true');
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('walk_challenge_auth');
    setIsAuthenticated(false);
  };

  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <ActivityProvider>
          <Routes>
            {/* Public Route: Login */}
            <Route 
              path="/login" 
              element={
                isAuthenticated ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />
              } 
            />

            {/* Protected Routes wrapped in Layout */}
            <Route
              path="/*"
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Layout onLogout={handleLogout}>
                    <Routes>
                      <Route path="/" element={<Dashboard />} />
                      
                      {/* Activity Module */}
                      <Route path="/activity" element={<ActivityList />} />
                      <Route path="/activity/create" element={<ActivityCreate />} />
                      <Route path="/activity/edit/:id" element={<ActivityCreate />} />
                      <Route path="/activity/view/:id" element={<ActivityView />} />
                      <Route path="/feed" element={<ActivityFeed />} />
                      
                      {/* Item/Treasure Module */}
                      <Route path="/items" element={<ItemList />} />
                      <Route path="/items/create" element={<ItemCreate />} />
                      <Route path="/items/edit/:id" element={<ItemCreate />} />

                      {/* Treasure Task Logic */}
                      <Route path="/treasure" element={<TreasureTaskList />} />
                      <Route path="/treasure/create" element={<TreasureTaskCreate />} />
                      <Route path="/treasure/view/:id" element={<TreasureTaskView />} />

                      {/* Route Module */}
                      <Route path="/route" element={<RouteList />} />
                      <Route path="/route/create" element={<RouteCreate />} />
                      <Route path="/route/edit/:id" element={<RouteCreate />} />
                      <Route path="/route/view/:id" element={<RouteView />} />
                      
                      {/* Checkpoint Module */}
                      <Route path="/checkpoint" element={<CheckpointList />} />
                      <Route path="/checkpoint/create" element={<CheckpointCreate />} />
                      <Route path="/checkpoint/view/:id" element={<NotFound />} />

                      {/* Badge Module */}
                      <Route path="/badge" element={<BadgeList />} />
                      <Route path="/badge/create" element={<BadgeCreate />} />
                      <Route path="/badge/edit/:id" element={<BadgeCreate />} />

                      {/* Participant Module */}
                      <Route path="/participant" element={<ParticipantList />} />
                      <Route path="/participant/view/:id" element={<ParticipantView />} />
                      <Route path="/participant/history/:userId" element={<CheckInHistory />} />

                      {/* Team Module */}
                      <Route path="/team" element={<TeamList />} />
                      
                      {/* System */}
                      <Route path="/settings" element={<AdminList />} />
                      <Route path="/settings/create" element={<AdminCreate />} />
                      <Route path="/settings/edit/:id" element={<AdminCreate />} />

                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </ActivityProvider>
      </HashRouter>
    </QueryClientProvider>
  );
};

export default App;
