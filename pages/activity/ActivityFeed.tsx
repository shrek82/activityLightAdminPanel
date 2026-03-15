
import React, { useState } from 'react';
import { 
  Footprints, 
  MapPin, 
  Medal, 
  Gift, 
  Zap, 
  Users2, 
  Clock, 
  Search, 
  Filter, 
  Activity,
  MoreHorizontal
} from 'lucide-react';
import { useEvents } from '../../hooks/useMockData';
import { ActivityEventType } from '../../types';

export const ActivityFeed: React.FC = () => {
  const { data: events, isLoading } = useEvents();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<ActivityEventType | 'ALL'>('ALL');

  const filteredEvents = events.filter(ev => {
    const matchesSearch = ev.userName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          ev.value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || ev.type === filterType;
    return matchesSearch && matchesType;
  });

  const getEventConfig = (type: ActivityEventType) => {
    switch (type) {
      case 'STEP_UPDATE': 
        return { 
          icon: Footprints, 
          color: 'text-indigo-600', 
          bgAccent: 'bg-indigo-50', 
          label: '步数更新'
        };
      case 'CHECK_IN': 
        return { 
          icon: MapPin, 
          color: 'text-rose-600', 
          bgAccent: 'bg-rose-50', 
          label: '打卡签到'
        };
      case 'BADGE_AWARD': 
        return { 
          icon: Medal, 
          color: 'text-amber-600', 
          bgAccent: 'bg-amber-50', 
          label: '解锁成就'
        };
      case 'TREASURE_WON': 
        return { 
          icon: Gift, 
          color: 'text-violet-600', 
          bgAccent: 'bg-violet-50', 
          label: '宝箱奖励'
        };
      case 'ITEM_USAGE': 
        return { 
          icon: Zap, 
          color: 'text-emerald-600', 
          bgAccent: 'bg-emerald-50', 
          label: '道具使用'
        };
      case 'TEAM_UPDATE': 
        return { 
          icon: Users2, 
          color: 'text-blue-600', 
          bgAccent: 'bg-blue-50', 
          label: '战队动态'
        };
    }
  };

  if (isLoading) {
    return <div className="p-20 text-center font-bold text-slate-400">加载活动日志...</div>;
  }

  return (
    <div className="space-y-6 w-full pb-10">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-black uppercase tracking-[0.2em] border border-slate-200">
              Live Feed
            </span>
          </div>
          <h3 className="text-3xl font-black text-slate-800 tracking-tight flex items-center gap-3">
            实时活动日志
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 rounded-full border border-emerald-100 animate-pulse">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
              <span className="text-[10px] text-emerald-600 font-black uppercase tracking-widest text-nowrap">Live</span>
            </div>
          </h3>
          <p className="text-slate-400 text-sm font-bold mt-1">监控用户行为、步数上传及系统事件</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative group min-w-[240px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-indigo-500 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="搜索日志内容..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white border border-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all font-bold text-slate-700 shadow-sm"
            />
          </div>
          
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
             <div className="px-3 py-1.5 bg-slate-50 rounded-xl">
                <Filter size={16} className="text-slate-400"/>
             </div>
             <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="pr-8 py-1.5 bg-transparent border-none text-xs font-black text-slate-600 outline-none cursor-pointer"
            >
              <option value="ALL">全部类型</option>
              <option value="STEP_UPDATE">步数更新</option>
              <option value="CHECK_IN">打卡签到</option>
              <option value="BADGE_AWARD">解锁成就</option>
              <option value="TREASURE_WON">宝箱奖励</option>
              <option value="ITEM_USAGE">道具使用</option>
              <option value="TEAM_UPDATE">战队动态</option>
            </select>
          </div>
        </div>
      </div>

      {/* List Container */}
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        {filteredEvents.length > 0 ? (
          <div className="divide-y divide-slate-50">
            {filteredEvents.map((ev) => {
              const config = getEventConfig(ev.type);
              const Icon = config.icon;
              
              return (
                <div key={ev.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-slate-50/50 transition-colors group gap-4 sm:gap-0">
                  {/* Left: User & Main Info */}
                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      <img 
                        src={ev.userAvatar} 
                        className="w-12 h-12 rounded-full bg-slate-100 object-cover border-2 border-white shadow-sm" 
                        alt="" 
                      />
                      <div className={`absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center border-2 border-white ${config.bgAccent} ${config.color}`}>
                        <Icon size={10} strokeWidth={3} />
                      </div>
                    </div>

                    {/* Content */}
                    <div>
                      <div className="flex items-center flex-wrap gap-x-2">
                        <span className="text-sm font-black text-slate-800">{ev.userName}</span>
                        <span className="text-sm text-slate-500 font-medium">{ev.description}</span>
                        {/* Mobile Value Display (hidden on sm) */}
                        <span className={`sm:hidden text-sm font-black ${config.color}`}>
                           {ev.value}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                          <Clock size={10} /> {ev.time}
                        </span>
                        <span className={`text-[9px] px-2 py-0.5 rounded-md font-black uppercase tracking-wider ${config.bgAccent} ${config.color}`}>
                          {config.label}
                        </span>
                        {ev.teamName && (
                           <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                              • <Users2 size={10} /> {ev.teamName}
                           </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Value & Actions */}
                  <div className="hidden sm:flex items-center gap-6 pl-4">
                     {ev.value && (
                        <div className={`text-lg font-black tabular-nums ${config.color} bg-white px-3 py-1 rounded-xl shadow-sm border border-slate-50`}>
                           {ev.value}
                        </div>
                     )}
                     <button className="text-slate-300 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100">
                        <MoreHorizontal size={20} />
                     </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
             <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 text-slate-300">
                <Activity size={24} />
             </div>
             <h3 className="text-lg font-black text-slate-800">暂无日志数据</h3>
             <p className="text-slate-400 font-bold text-xs mt-1">当前筛选条件下未找到任何活动记录</p>
             <button 
               onClick={() => {setSearchTerm(''); setFilterType('ALL');}}
               className="mt-4 text-indigo-600 text-xs font-black uppercase tracking-widest hover:underline"
             >
               重置筛选条件
             </button>
          </div>
        )}
      </div>
    </div>
  );
};
