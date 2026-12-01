import {
  Layers,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Plus,
  BarChart3,
  Bell,
  Home,
  LayoutDashboard,
  Settings,
  Users,
  X,
} from 'lucide-react';
import React, { useState } from 'react';

const navItems = [
  { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: null },
  { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: null },
  { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: null },
  { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: null },
];

export function SideBar() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('dashboard');

  return (
    <>
      <aside
        className={`hidden lg:flex flex-col justify-between sticky top-0 h-screen bg-white dark:bg-navy-900 border-r border-slate-200/80 dark:border-slate-800/80 transition-all duration-300 z-30 shrink-0 ${
          sidebarCollapsed ? 'w-26' : 'w-64'
        }`}
      >
        <div>
          {/* Topo Logo */}
          <div className="h-20 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-brand-600 to-navy-950 flex items-center justify-center text-white shadow-lg shadow-blue-600/25 shrink-0">
                <Layers className="w-5 h-5" />
              </div>
              {!sidebarCollapsed && (
                <div className="truncate">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                    Socia<span className="text-brand-600">Group</span>
                  </span>
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                    Creator Studio
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              title={sidebarCollapsed ? 'Expandir menu' : 'Recolher menu'}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {sidebarCollapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Navegação */}
          <nav className="p-3 space-y-1.5 mt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md shadow-blue-600/25'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon className="w-5 h-5 shrink-0" />
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </div>
                  {!sidebarCollapsed && item.badge !== null && (
                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.id === 'notificacoes'
                            ? 'bg-rose-500/15 text-rose-500'
                            : 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-100 dark:border-slate-800/80">
          {!sidebarCollapsed ? (
            <div className="p-4 rounded-2xl bg-linear-to-br from-navy-900 to-[#1E3A8A] text-white relative overflow-hidden">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-300 mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Monitoramento Ativo
              </div>
              <p className="text-xs text-blue-100/80 leading-relaxed mb-3">
                Links quebrados são ocultados automaticamente para proteger sua reputação.
              </p>
              <button
                //onClick={() => showToast('Abrindo formulário de novo grupo...')}
                className="w-full py-2 px-3 rounded-xl bg-white text-navy-950 text-xs font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Novo Grupo
              </button>
            </div>
          ) : (
            <button
              //onClick={() => showToast('Abrindo formulário de novo grupo...')}
              title="Novo Grupo"
              className="w-full py-3 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-md cursor-pointer"
            >
              <Plus className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>

      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />
          <div className="relative w-72 max-w-[82vw] bg-white dark:bg-navy-900 h-full p-5 flex flex-col justify-between z-10 border-r border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-linear-to-br from-brand-600 to-navy-950 flex items-center justify-center text-white">
                    <Layers className="w-5 h-5" />
                  </div>
                  <span className="font-extrabold text-lg text-slate-900 dark:text-white">
                    Socia<span className="text-brand-600">Group</span>
                  </span>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-5 space-y-1.5">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveNav(item.id);
                        setMobileDrawerOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'bg-brand-600 text-white shadow-md'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        {item.label}
                      </span>
                      {item.badge !== null && (
                        <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-blue-500/20 text-blue-500 dark:text-blue-300">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Perfil"
                className="w-10 h-10 rounded-xl object-cover"
              />
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Mariana Silva</p>
                <p className="text-xs text-slate-400">Curadora Verificada</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
