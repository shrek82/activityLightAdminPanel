
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Search, Settings2, Plus, BarChart3, AlertCircle } from 'lucide-react';
import { useActivityContext } from '../../contexts/ActivityContext';
import { useActivity, useTreasureTasks } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { ActivitySelector } from '../../components/common/ActivitySelector';

export const TreasureTaskList: React.FC = () => {
  const { currentActivityId } = useActivityContext();
  const { data: currentActivity } = useActivity(currentActivityId);
  const { data: tasks } = useTreasureTasks(currentActivityId);
  const [searchTerm, setSearchTerm] = useState('');

  const displayTasks = tasks.filter(t => {
    return t.name.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="Treasure & Lottery"
        badgeColor="amber"
        title={
          <>
            {currentActivity?.name || '未选择活动'}
            <span className="text-slate-300 text-sm font-bold">的奖池配置</span>
          </>
        }
        subtitle="管理当前活动绑定的步数兑换任务与概率模型"
        action={
          <>
            <ActivitySelector themeColor="amber" />
            <Link 
              to={`/treasure/create?activityId=${currentActivityId}`} 
              className="bg-amber-500 text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-amber-600 hover:scale-[1.02] transition-all shadow-xl shadow-amber-100 font-black text-sm"
            >
              <Plus size={20} /> 创建抽奖
            </Link>
          </>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索任务名称..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/10 transition-all font-bold text-slate-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">任务名称 (Task Name)</th>
                <th className="px-8 py-5">运行状态</th>
                <th className="px-8 py-5 text-center">累计参与次数</th>
                <th className="px-8 py-5 text-right">配置操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {displayTasks.map((task) => (
                <tr key={task.id} className="hover:bg-slate-50/60 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0 shadow-sm shadow-amber-100">
                        <Gift size={24} />
                      </div>
                      <div>
                        <p className="font-black text-slate-800 text-base leading-tight group-hover:text-amber-600 transition-colors">
                          {task.name}
                        </p>
                        <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">
                          Task ID: {task.id}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                      正在服务 (ACTIVE)
                    </span>
                  </td>
                  <td className="px-8 py-6 text-center">
                    <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-600 px-3 py-1.5 rounded-xl border border-amber-100 text-sm font-black tabular-nums">
                      <BarChart3 size={14} />
                      {task.totalPoolCount.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <Link 
                      to={`/treasure/view/${task.id}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 text-white rounded-xl text-xs font-black hover:bg-amber-600 transition-all shadow-md shadow-amber-100 hover:scale-105 active:scale-95"
                    >
                      概率与奖项配置 <Settings2 size={16} />
                    </Link>
                  </td>
                </tr>
              ))}
              {displayTasks.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-200">
                        <Gift size={32} />
                      </div>
                      <p className="text-slate-400 font-bold">该活动尚未绑定任何抽奖任务</p>
                      <Link 
                        to={`/treasure/create?activityId=${currentActivityId}`}
                        className="text-amber-600 text-sm font-black flex items-center gap-1 hover:underline mt-2"
                      >
                        <Plus size={16}/> 立即初始化抽奖任务
                      </Link>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-100 p-6 rounded-[2.5rem] flex gap-5 items-center">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-500 shrink-0 shadow-sm border border-amber-100">
          <AlertCircle size={24} />
        </div>
        <div>
          <h5 className="font-black text-amber-800 text-sm">配置核心提示 (Model Info)</h5>
          <p className="text-amber-700/70 text-xs mt-1 leading-relaxed font-bold">
            每个活动（GoActivity）仅支持绑定一个抽奖任务。切换活动后可查看对应的奖池消耗情况。
          </p>
        </div>
      </div>
    </div>
  );
};
