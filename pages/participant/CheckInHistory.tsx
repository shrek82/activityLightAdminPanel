
import React, { useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, History, TrendingUp, Filter, User as UserIcon, Users2 } from 'lucide-react';
import { LineChart, Line, Tooltip, ResponsiveContainer } from 'recharts';
import { useCheckInRecords, useParticipants } from '../../hooks/useMockData';
import { CheckInType } from '../../types';

export const CheckInHistory: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const filterType = queryParams.get('type') as CheckInType | null;

  const { data: participants } = useParticipants(); // fetch all to find one by userId (or implement useParticipantByUserId if needed)
  const participant = participants.find(p => p.userId === userId);

  const { data: allRecords } = useCheckInRecords(userId);

  const records = useMemo(() => {
    let filtered = allRecords;
    if (filterType) {
      filtered = filtered.filter(r => r.type === filterType);
    }
    return filtered.sort((a, b) => new Date(b.checkInTime).getTime() - new Date(a.checkInTime).getTime());
  }, [allRecords, filterType]);

  const chartData = useMemo(() => {
    return [...records].reverse().map(r => ({
      date: r.checkInTime.split(' ')[0].substring(5),
      steps: r.steps
    }));
  }, [records]);

  if (!participant) return <div className="p-20 text-center">用户未找到</div>;

  const getTitle = () => {
    if (filterType === 'individual') return '个人打卡明细';
    if (filterType === 'team') return '团队打卡明细';
    return '累计打卡历史';
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 bg-white shadow-sm">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">{getTitle()}</h3>
          <p className="text-slate-400 text-sm font-bold">用户: {participant.nickname}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center">
            <img src={participant.avatar} className="w-20 h-20 rounded-2xl mb-4" alt="" />
            <div className="text-center">
              <p className="font-black text-slate-800">{participant.nickname}</p>
              <div className="flex items-center justify-center gap-3 mt-4">
                <div className="bg-slate-50 px-4 py-2 rounded-xl">
                  <p className="text-[10px] font-black text-slate-400 uppercase">当前列表</p>
                  <p className="text-lg font-black text-slate-800 tabular-nums">{records.length}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <h5 className="text-xs font-black text-slate-800 flex items-center gap-2 mb-6 uppercase tracking-widest">
              <TrendingUp size={14} className="text-indigo-500" /> 步数走势 (当前列表)
            </h5>
            <div className="h-32 w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={chartData}>
                    <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 10px rgba(0,0,0,0.1)'}} />
                    <Line type="monotone" dataKey="steps" stroke="#6366f1" strokeWidth={3} dot={false} />
                 </LineChart>
               </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <History size={18} className="text-indigo-500" />
              <h4 className="font-black text-slate-800">打卡记录明细</h4>
            </div>
            {filterType && (
              <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 ${
                filterType === 'individual' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'
              }`}>
                <Filter size={10} />
                {filterType === 'individual' ? '个人模式' : '团队模式'}
              </div>
            )}
          </div>
          
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">时间</th>
                <th className="px-8 py-4">类型</th>
                <th className="px-8 py-4">步数</th>
                <th className="px-8 py-4">位置</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="px-8 py-5 text-sm font-bold text-slate-600">{rec.checkInTime}</td>
                  <td className="px-8 py-5">
                    {rec.type === 'individual' ? (
                      <div className="flex items-center gap-1 text-[10px] font-black text-amber-500 uppercase">
                        <UserIcon size={12} /> 个人
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-[10px] font-black text-indigo-500 uppercase">
                        <Users2 size={12} /> 团队
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-5 font-black text-slate-800 tabular-nums">{rec.steps.toLocaleString()}</td>
                  <td className="px-8 py-5 text-slate-400 text-xs font-bold">{rec.location || '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {records.length === 0 && (
            <div className="p-20 text-center text-slate-300 font-bold italic">该类别下暂无打卡记录</div>
          )}
        </div>
      </div>
    </div>
  );
};
