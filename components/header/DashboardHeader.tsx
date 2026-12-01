import { darkMode } from '@/tailwind.config';
import { Menu, Home, Search, X, Sun, Moon, Bell, AlertTriangle, CheckCircle2, ChevronRight } from 'lucide-react';
import React, { useMemo, useState } from 'react';

interface InternalNotification {
  id: string;
  title: string;
  description: string;
  type: 'warning' | 'info' | 'success';
  time: string;
  unread: boolean;
  groupId?: string;
}
const INITIAL_NOTIFICATIONS: InternalNotification[] = [
  {
    id: 'n-1',
    title: 'Link expirado detectado (Telegram)',
    description:
      'O grupo "Networking & Startups SaaS" foi ocultado do feed principal automaticamente.',
    type: 'warning',
    time: 'Há 4 min',
    unread: true,
    groupId: 'grp-2',
  },
  {
    id: 'n-2',
    title: 'Convite Discord atingiu limite',
    description: 'Atualize o convite de "Arena FPS & Squad Ranked" para voltar a receber membros.',
    type: 'warning',
    time: 'Há 19 min',
    unread: true,
    groupId: 'grp-4',
  },
  {
    id: 'n-3',
    title: 'Novo pico de cliques!',
    description: '"Bug de Preços & Cupons Tech" ultrapassou 11.400 cliques no botão Juntar-se.',
    type: 'success',
    time: 'Há 2 horas',
    unread: false,
  },
];

export function DashboardHeader() {
  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [darkMode, setDarkMode] = useState<boolean>(true);

  const [notifications, setNotifications] = useState<InternalNotification[]>(INITIAL_NOTIFICATIONS);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState<boolean>(false);

  const unreadCount = useMemo(() => notifications.filter((n) => n.unread).length, [notifications]);

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <header className="sticky top-0 z-20 h-16 sm:h-20 bg-white/85 dark:bg-navy-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          //onClick={() => setMobileDrawerOpen(true)}
          aria-label="Abrir menu"
          className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden items-center mr-10 md:flex">
          <span className='text-sm text-slate-400'>Dashbaord</span>
          <ChevronRight size={15} color='gray' />
          <span className='text-sm font-semibold text-brand-600'>Default</span>
        </div>

        {/* Barra de Pesquisa Global */}
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            //value={globalSearch}
            onChange={(e) => {
              //setGlobalSearch(e.target.value);
              //setCurrentPage(1);
            }}
            placeholder="Pesquisar grupos, plataformas, status..."
            className="w-full pl-10 pr-8 py-2 sm:py-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 border border-transparent focus:border-brand-600 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all"
          />
          {globalSearch && (
            <button
              onClick={() => {
                setGlobalSearch('');
                setCurrentPage(1);
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Direita: Tema, Notificações, Perfil */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Toggle Light/Dark */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Alternar tema"
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Sino de Notificações */}
        <div className="relative">
          <button
            onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
            aria-label="Notificações"
            className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Dropdown de Notificações */}
          {notifDropdownOpen && (
            <div className="absolute right-0 mt-2.5 w-80 sm:w-96 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 shadow-2xl z-40 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Alertas Internos ({unreadCount})
                </span>
                <button
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-brand-600 hover:underline cursor-pointer"
                >
                  Marcar como lidas
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/80">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3.5 text-xs transition-colors ${
                      n.unread ? 'bg-blue-50/60 dark:bg-blue-950/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        {n.type === 'warning' ? (
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        )}
                        {n.title}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">{n.time}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                      {n.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Perfil */}
        <button
          //onClick={() => showToast('Perfil pessoal: Mariana Silva (@mariana.dev)')}
          className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl bg-slate-100 dark:bg-navy-900 border border-slate-200/60 dark:border-slate-800 hover:border-brand-600 transition-colors cursor-pointer"
        >
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            alt="Mariana Silva"
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover"
          />
          <div className="hidden md:block text-left">
            <p className="text-xs font-bold text-slate-900 dark:text-white leading-none">
              Mariana Silva
            </p>
            <p className="text-[10px] text-emerald-500 font-semibold mt-0.5">● Online</p>
          </div>
        </button>
      </div>
    </header>
  );
}
