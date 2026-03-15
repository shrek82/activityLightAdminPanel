
import React from 'react';
import { Users, MapPin, TrendingUp, BarChart3, Flag, Clock, PieChart as PieIcon } from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  Cell, 
  LineChart, 
  Line, 
  PieChart, 
  Pie
} from 'recharts';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useDashboardOverview } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: React.ElementType; color: string; bgColor: string }> = ({ title, value, trend, icon: Icon, color, bgColor }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 flex items-center justify-between group hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="space-y-1">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-1">{title}</p>
      <h3 className="text-3xl font-black text-slate-800 tabular-nums">{value}</h3>
      <div className="flex items-center gap-1.5 pt-1">
        <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-black bg-emerald-50 px-2 py-0.5 rounded-full">
          <TrendingUp size={10} />
          {trend}
        </div>
        <span className="text-slate-300 text-[10px] font-bold uppercase">较上周</span>
      </div>
    </div>
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${bgColor} ${color} shadow-lg shadow-opacity-10 group-hover:scale-110 transition-transform`}>
      <Icon size={28} />
    </div>
  </div>
);

export const Dashboard: React.FC = () => {
  const { currentActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: overview, isLoading } = useDashboardOverview(currentActivityId);

  if (isLoading || !overview) {
    return (
      <div className="space-y-6 pb-10">
         <PageHeader
            badgeLabel="Overview Dashboard"
            badgeColor="indigo"
            title="数据加载中..."
            action={<ActivitySelector themeColor="indigo" />}
         />
         <div className="grid grid-cols-4 gap-6">
            {[1,2,3,4].map(i => <div key={i} className="h-40 bg-slate-100 rounded-3xl animate-pulse"></div>)}
         </div>
      </div>
    );
  }

  const { dailyParticipation, stepDistribution, hourlyActivity, challengeProgress, stats } = overview;

  return (
    <div className="space-y-6 pb-10">
      <PageHeader
        badgeLabel="Overview Dashboard"
        badgeColor="indigo"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的概览看板</span>
          </>
        }
        action={<ActivitySelector themeColor="indigo" />}
      />

      {/* 顶部统计 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="参与玩家数" value={stats.users.value} trend={stats.users.trend} icon={Users} color="text-indigo-600" bgColor="bg-indigo-50" />
        <StatCard title="参加战队数" value={stats.teams.value} trend={stats.teams.trend} icon={Flag} color="text-emerald-600" bgColor="bg-emerald-50" />
        <StatCard title="总打卡次数" value={stats.checkIns.value} trend={stats.checkIns.trend} icon={MapPin} color="text-rose-600" bgColor="bg-rose-50" />
        <StatCard title="日均步数" value={stats.avgSteps.value} trend={stats.avgSteps.trend} icon={TrendingUp} color="text-amber-600" bgColor="bg-amber-50" />
      </div>

      {/* 第一排图表 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
                <Users className="text-indigo-500" size={18} />
                每日参与玩家数 (最近30天)
              </h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Player Participation Trend</p>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dailyParticipation} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} interval={4} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="mb-6">
            <h4 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <BarChart3 className="text-rose-500" size={18} />
              日均步数分布
            </h4>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Steps Distribution</p>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stepDistribution} layout="vertical" margin={{ left: -10, right: 20 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="range" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 11, fontWeight: 800}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={16}>
                  {stepDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 第二排图表 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
           <h4 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
             <Clock className="text-amber-500" size={18} />
             全天活跃时段
           </h4>
           <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hourlyActivity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                <Line type="step" dataKey="active" stroke="#fbbf24" strokeWidth={3} dot={{ r: 4, fill: '#fbbf24' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
           <h4 className="text-lg font-black text-slate-800 mb-6 flex items-center gap-2">
             <PieIcon className="text-emerald-500" size={18} />
             参与者挑战进度
           </h4>
           <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={challengeProgress} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={8} dataKey="value">
                  {challengeProgress.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
