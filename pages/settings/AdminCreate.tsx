
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, User, Shield, Lock, Image as ImageIcon, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../../hooks/useMockData';
import { AdminStatus, AdminRole } from '../../types';

export const AdminCreate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const { data: adminData, isLoading } = useAdmin(id || '');

  const [formData, setFormData] = useState({
    username: '',
    nickname: '',
    password: '',
    avatar: '',
    role: 'EDITOR' as AdminRole,
    status: AdminStatus.ACTIVE
  });

  useEffect(() => {
    if (isEdit && adminData) {
      setFormData({
        username: adminData.username,
        nickname: adminData.nickname,
        password: '', // 密码通常不回显
        avatar: adminData.avatar,
        role: adminData.role,
        status: adminData.status
      });
    }
  }, [adminData, isEdit]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'status' ? parseInt(value) : value
    }));
  };

  if (isEdit && isLoading) return <div className="p-20 text-center font-bold text-slate-400">加载中...</div>;

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="w-12 h-12 rounded-2xl border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-800 bg-white shadow-sm transition-all"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h3 className="text-3xl font-black text-slate-800 tracking-tight">
            {isEdit ? '编辑管理员' : '新增管理员'}
          </h3>
          <p className="text-slate-400 text-sm font-medium">配置管理员权限、基础信息及账号安全策略</p>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] p-10 lg:p-14 border border-slate-100 shadow-xl shadow-slate-200/20 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-slate-50 rounded-full blur-3xl opacity-50"></div>
        
        <form className="space-y-12 relative z-10" onSubmit={(e) => { e.preventDefault(); navigate('/settings'); }}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* 左侧主要信息 */}
            <div className="lg:col-span-7 space-y-10">
              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
                    <User size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">基础信息 (Identity)</h4>
                </div>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-3 ml-1">登录账号 (Username)</label>
                      <input 
                        type="text" 
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        disabled={isEdit}
                        placeholder="请输入登录名..."
                        className={`w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-800 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold ${isEdit ? 'opacity-60 cursor-not-allowed' : ''}`}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-black text-slate-700 mb-3 ml-1">显示昵称 (Nickname)</label>
                      <input 
                        type="text" 
                        name="nickname"
                        value={formData.nickname}
                        onChange={handleInputChange}
                        placeholder="请输入管理员昵称..."
                        className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-800 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1">
                      {isEdit ? '重置密码 (Password - 可选)' : '登录密码 (Password)'}
                    </label>
                    <div className="relative">
                       <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                       <input 
                        type="password" 
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder={isEdit ? "留空则不修改密码" : "请输入初始登录密码..."}
                        className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent focus:border-slate-800 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-bold"
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Shield size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">权限控制 (Permission)</h4>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1">分配角色 (Role)</label>
                    <select 
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black appearance-none"
                    >
                      <option value="SUPER_ADMIN">SUPER_ADMIN: 超级管理员</option>
                      <option value="EDITOR">EDITOR: 策划编辑</option>
                      <option value="VIEWER">VIEWER: 数据观察员</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-black text-slate-700 mb-3 ml-1">账号状态 (Status)</label>
                    <select 
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-slate-50 border-2 border-transparent focus:border-indigo-500 focus:bg-white rounded-2xl outline-none transition-all text-slate-800 font-black appearance-none"
                    >
                      <option value={1}>1: 正常 (ACTIVE)</option>
                      <option value={0}>0: 禁用 (INACTIVE)</option>
                    </select>
                  </div>
                </div>
              </section>
            </div>

            {/* 右侧形象配置 */}
            <div className="lg:col-span-5 space-y-10">
              <section className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100 space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                    <ImageIcon size={18} />
                  </div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">头像配置 (Visual)</h4>
                </div>

                <div className="flex flex-col items-center gap-8">
                  <div className="w-32 h-32 rounded-3xl bg-white border-4 border-white shadow-2xl flex items-center justify-center overflow-hidden relative group">
                    {formData.avatar ? (
                      <img src={formData.avatar} className="w-full h-full object-cover" alt="Preview" />
                    ) : (
                      <div className="text-slate-200 flex flex-col items-center gap-2 italic">
                        <User size={48} />
                        <span className="text-[10px] font-black uppercase">Avatar</span>
                      </div>
                    )}
                  </div>
                  <div className="w-full space-y-4">
                    <label className="block text-sm font-black text-slate-700 mb-2">图片 URL</label>
                    <input 
                      type="text" 
                      name="avatar"
                      value={formData.avatar}
                      onChange={handleInputChange}
                      placeholder="https://api.dicebear.com/..."
                      className="w-full px-5 py-3 bg-white border-2 border-transparent focus:border-slate-800 rounded-xl outline-none transition-all text-xs font-bold"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 flex gap-4">
                   <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                      <CheckCircle2 size={20} />
                   </div>
                   <p className="text-[11px] text-slate-500 font-bold leading-relaxed">
                     管理员账号是系统最核心的资产，请确保其角色的分配与实际职责相匹配。建议为每个成员分配独立账号。
                   </p>
                </div>
              </section>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-100 flex items-center justify-end gap-6">
            <button 
              type="button"
              onClick={() => navigate(-1)}
              className="px-10 py-5 rounded-2xl text-slate-400 font-black hover:text-slate-800 transition-all uppercase tracking-widest text-sm"
            >
              取消
            </button>
            <button 
              type="submit"
              className="px-16 py-5 rounded-3xl bg-slate-800 text-white font-black text-xl hover:bg-slate-900 hover:scale-[1.03] active:scale-[0.97] transition-all shadow-xl shadow-slate-200 flex items-center gap-3"
            >
              <Save size={24} />
              {isEdit ? '更新账号信息' : '创建管理账号'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
