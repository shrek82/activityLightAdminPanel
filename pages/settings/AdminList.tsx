
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, User, Shield, Clock, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import { useAdmins } from '../../hooks/useMockData';
import { PageHeader } from '../../components/common/PageHeader';
import { AdminStatus, AdminRole } from '../../types';

export const AdminList: React.FC = () => {
  const { data: admins, isLoading } = useAdmins();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAdmins = admins.filter(admin => 
    admin.nickname.toLowerCase().includes(searchTerm.toLowerCase()) ||
    admin.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleLabel = (role: AdminRole) => {
    switch (role) {
      case 'SUPER_ADMIN': return { label: '超级管理员', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' };
      case 'EDITOR': return { label: '策划编辑', color: 'bg-violet-50 text-violet-600 border-violet-100' };
      case 'VIEWER': return { label: '数据观察员', color: 'bg-slate-50 text-slate-500 border-slate-200' };
      default: return { label: '普通账号', color: 'bg-slate-50 text-slate-400 border-slate-100' };
    }
  };

  if (isLoading) return <div className="p-20 text-center font-bold text-slate-400">正在加载管理员列表...</div>;

  return (
    <div className="space-y-6">
      <PageHeader
        badgeLabel="System Management"
        badgeColor="slate"
        title="系统管理员"
        subtitle="管理后台访问权限、分配功能角色及账号状态控制"
        action={
          <Link 
            to="/settings/create" 
            className="bg-slate-800 text-white px-6 py-4 rounded-2xl flex items-center gap-2 hover:bg-slate-900 hover:scale-[1.02] transition-all shadow-xl shadow-slate-200 font-black text-sm"
          >
            <Plus size={20} /> 添加管理员
          </Link>
        }
      />

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 bg-white flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder="搜索管理员昵称或账号..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-slate-500/10 transition-all font-bold text-slate-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-5">管理员信息</th>
                <th className="px-8 py-5">角色权限</th>
                <th className="px-8 py-5 text-center">状态</th>
                <th className="px-8 py-5">最后登录</th>
                <th className="px-8 py-5 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredAdmins.map((admin) => {
                const roleConfig = getRoleLabel(admin.role);
                return (
                  <tr key={admin.id} className="hover:bg-slate-50/60 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <img src={admin.avatar} className="w-12 h-12 rounded-2xl shadow-sm border border-white" alt="" />
                        <div>
                          <p className="font-black text-slate-800 text-base leading-tight group-hover:text-indigo-600 transition-colors">
                            {admin.nickname}
                          </p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">
                            Username: {admin.username}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border ${roleConfig.color}`}>
                        {roleConfig.label}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      {admin.status === AdminStatus.ACTIVE ? (
                        <div className="inline-flex items-center gap-1.5 text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100 text-[10px] font-black uppercase">
                          <CheckCircle size={14} /> 正常
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5 text-rose-500 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-100 text-[10px] font-black uppercase">
                          <XCircle size={14} /> 禁用
                        </div>
                      )}
                    </td>
                    <td className="px-8 py-6 text-slate-500 font-bold text-sm">
                      <div className="flex items-center gap-2">
                        <Clock size={14} className="text-slate-300" />
                        {admin.lastLogin}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          to={`/settings/edit/${admin.id}`} 
                          className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                        >
                          <Edit size={18} />
                        </Link>
                        <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredAdmins.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-400 font-bold italic">
                    未找到匹配的管理员账号
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
