
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, User, Footprints, Target, Calendar, MapPin, Users2, History, TrendingUp, ChevronRight } from 'lucide-react';
import { useParticipant, useActivity, useCheckInRecords } from '../../hooks/useMockData';

export const ParticipantView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data: participant, isLoading: isParticipantLoading } = useParticipant(id || '');
  const { data: activity, isLoading: isActivityLoading } = useActivity(participant?.activityId || '');
  // 获取该用户的打卡记录
  const { data: checkInRecords, isLoading: isRecordsLoading } = useCheckInRecords(participant?.userId);

  if (isParticipantLoading) return <div className="p-20 text-center font-bold text-slate-400">Loading Participant...</div>;

  if (!participant) {
    return (
      <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
        <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <User size={32} className="text-slate-300" />
        </div>
        <h2 className="text-2xl font-black text-slate-800">用户数据不存在</h2>
        <button 
          onClick={() => navigate('/participant')} 
          className="mt-6 px-8 py-3 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
        >
          返回列表
        </button>
      </div>
    );
  }
  
  if (isActivityLoading) return <div className="p-20 text-center font-bold text-slate-400">Loading Activity Context...</div>;
  if (!activity) return <div className="p-20 text-center">关联活动信息丢失</div>;

  const progressPercent = Math.min(100, (participant.totalSteps / activity.stepTarget) * 100);
  
  // 按照时间倒序排列记录，取前 10 条预览
  const recentRecords = checkInRecords ? [...checkInRecords].sort((a, b) => new Date(b.checkInTime).getTime() - new Date(a.checkInTime).getTime()).slice(0, 10) : [];

  return (
    <div className="w-full space-y-6">
      {/* 顶部导航 */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/participant')}
          className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 bg-white hover:border-slate-800 transition-all shadow-sm"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight">参与进度档案</h3>
          <p className="text-xs font-bold text-slate-400 mt-0.5 uppercase tracking-widest">User Participation Profile</p>
        </div>
      </div>

      {/* 紧凑型个人信息卡片 */}
      <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm flex flex-col md:flex-row items-center gap-8">
        {/* 左侧：头像与基本信息 */}
        <div className="flex items-center gap-6 w-full md:w-auto border-b md:border-b-0 md:border-r border-slate-50 pb-6 md:pb-0 md:pr-8">
          <div className="relative shrink-0">
            <img 
              src={participant.avatar} 
              alt={participant.nickname} 
              className="w-20 h-20 rounded-2xl bg-slate-50 border-4 border-slate-50 shadow-inner"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-indigo-500 border-2 border-white rounded-lg flex items-center justify-center text-white">
              <User size={12} />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800 tracking-tight">{participant.nickname}</h2>
            <div className="flex items-center gap-2 mt-1">
               <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded uppercase tracking-wider">UID: {participant.userId}</span>
               <Link to={`/activity/view/${activity.id}`} className="text-xs font-bold text-indigo-600 hover:underline flex items-center">
                  {activity.name} <ChevronRight size={10} />
               </Link>
            </div>
          </div>
        </div>

        {/* 右侧：关键数据指标 */}
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-3 gap-6">
           {/* 进度 */}
           <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                 <Target size={12} /> 当前进度
              </p>
              <div className="flex items-end gap-2">
                 <span className="text-3xl font-black text-indigo-600 tabular-nums leading-none">{progressPercent.toFixed(1)}<span className="text-sm">%</span></span>
                 <div className="flex-1 h-2 bg-slate-100 rounded-full mb-1.5 overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{width: `${progressPercent}%`}}></div>
                 </div>
              </div>
           </div>

           {/* 步数 */}
           <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                 <Footprints size={12} /> 累计步数
              </p>
              <p className="text-3xl font-black text-slate-800 tabular-nums leading-none">
                 {participant.totalSteps.toLocaleString()}
              </p>
           </div>

           {/* 活跃天数 */}
           <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                 <Calendar size={12} /> 活跃天数
              </p>
              <p className="text-3xl font-black text-emerald-600 tabular-nums leading-none">
                 {participant.activeDays} <span className="text-sm text-emerald-400 font-bold uppercase">Days</span>
              </p>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 左侧：打卡记录 (占 2/3) */}
        <div className="lg:col-span-2 bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h4 className="text-lg font-black text-slate-800 tracking-tight flex items-center gap-2">
              <History className="text-rose-500" size={18} />
              最近打卡记录
            </h4>
            <Link 
              to={`/participant/history/${participant.userId}`}
              className="text-xs font-black text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-1"
            >
              查看全部 <ChevronRight size={12} />
            </Link>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                  <th className="px-6 py-4">时间</th>
                  <th className="px-6 py-4">站点 / 位置</th>
                  <th className="px-6 py-4">类型</th>
                  <th className="px-6 py-4 text-right">步数</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {recentRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50/40 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 font-bold text-slate-600 text-xs tabular-nums">
                        <Calendar size={12} className="text-slate-300" />
                        {record.checkInTime}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 font-bold text-slate-800 text-sm">
                        <MapPin size={14} className="text-slate-300" />
                        {record.location || '未知位置'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {record.type === 'team' ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[9px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-600 border border-indigo-100">
                          <Users2 size={10} /> 团队协作
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-[9px] font-black uppercase tracking-wider bg-amber-50 text-amber-600 border border-amber-100">
                          <User size={10} /> 个人打卡
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-black text-slate-700 tabular-nums">
                        +{record.steps.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                ))}
                
                {recentRecords.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-300 font-bold text-sm">
                      暂无打卡记录
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* 右侧：步数明细 (占 1/3) */}
        <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm space-y-6 h-full">
          <div className="flex items-center justify-between">
             <h4 className="text-lg font-black text-slate-800 flex items-center gap-2">
                <TrendingUp size={18} className="text-emerald-500" />
                步数明细
             </h4>
          </div>
          
          <div className="space-y-6">
            {/* 个人 vs 团队 比例 */}
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
               <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">构成分析</span>
               </div>
               <div className="flex gap-1 h-3 rounded-full overflow-hidden mb-3">
                  <div className="bg-amber-400 h-full" style={{ flex: participant.individualCheckInSteps }}></div>
                  <div className="bg-indigo-500 h-full" style={{ flex: participant.teamCheckInSteps }}></div>
               </div>
               <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                     <span className="flex items-center gap-2 font-bold text-slate-600">
                        <div className="w-2 h-2 rounded-full bg-amber-400"></div> 个人贡献
                     </span>
                     <span className="font-black tabular-nums">{participant.individualCheckInSteps.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                     <span className="flex items-center gap-2 font-bold text-slate-600">
                        <div className="w-2 h-2 rounded-full bg-indigo-500"></div> 团队协作
                     </span>
                     <span className="font-black tabular-nums">{participant.teamCheckInSteps.toLocaleString()}</span>
                  </div>
               </div>
            </div>

            {/* 统计数据块 */}
            <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50 flex flex-col justify-center items-center text-center">
                  <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">总打卡次数</p>
                  <p className="text-2xl font-black text-indigo-600 tabular-nums">{participant.checkInCount}</p>
               </div>
               <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/50 flex flex-col justify-center items-center text-center">
                  <p className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-1">日均步数</p>
                  <p className="text-2xl font-black text-emerald-600 tabular-nums">
                     {participant.activeDays > 0 ? Math.round(participant.totalSteps / participant.activeDays).toLocaleString() : 0}
                  </p>
               </div>
            </div>

            <div className="pt-4 border-t border-slate-50">
               <div className="flex gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                     <Target size={14} />
                  </div>
                  <div>
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">剩余目标</p>
                     <p className="text-xs font-bold text-slate-700">
                        距离达成 <span className="text-indigo-600">{activity.stepTarget.toLocaleString()}</span> 步目标还需 <span className="text-rose-500 font-black tabular-nums">{Math.max(0, activity.stepTarget - participant.totalSteps).toLocaleString()}</span> 步
                     </p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
