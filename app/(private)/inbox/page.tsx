"use client"

import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  Home,
  Users,
  BarChart3,
  Bell,
  Settings,
  Search,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Layers,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Check,
  CheckCheck,
  Trash2,
  ArrowUpRight,
  Clock,
  Filter,
} from 'lucide-react';

// ============================================================================
// TIPOS E DADOS INICIAIS DE NOTIFICAÇÕES
// ============================================================================
type NotificationCategory = 'Link Quebrado' | 'Desempenho' | 'Comunidade' | 'Sistema';
type ReadFilter = 'Todas' | 'Não lidas' | 'Lidas';

interface AppNotification {
  id: string;
  title: string;
  description: string;
  category: NotificationCategory;
  timeAgo: string;
  unread: boolean;
  groupName?: string;
  platform?: 'WhatsApp' | 'Telegram' | 'Discord' | 'Facebook';
  actionLabel?: string;
}

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'nt-1',
    title: 'Convite expirado no Telegram',
    description:
      'O link de "Networking & Startups SaaS" parou de responder e o grupo foi ocultado do feed principal até ser atualizado.',
    category: 'Link Quebrado',
    timeAgo: 'Há 5 min',
    unread: true,
    groupName: 'Networking & Startups SaaS',
    platform: 'Telegram',
    actionLabel: 'Corrigir link',
  },
  {
    id: 'nt-2',
    title: 'Pico de cliques no botão "Juntar-se"',
    description:
      '"Vagas Remotas Tech & Design" registrou 14.900 cliques (+24,6%) e lidera a taxa de conversão nesta semana.',
    category: 'Desempenho',
    timeAgo: 'Há 22 min',
    unread: true,
    groupName: 'Vagas Remotas Tech & Design',
    platform: 'WhatsApp',
    actionLabel: 'Ver analytics',
  },
  {
    id: 'nt-3',
    title: 'Convite Discord atingiu limite de usos',
    description:
      'Atualize o convite de "Arena FPS & Squad Ranked" para que novos jogadores continuem entrando pelo SociaGroup.',
    category: 'Link Quebrado',
    timeAgo: 'Há 1 hora',
    unread: true,
    groupName: 'Arena FPS & Squad Ranked',
    platform: 'Discord',
    actionLabel: 'Atualizar convite',
  },
  {
    id: 'nt-4',
    title: 'Novas avaliações recebidas',
    description:
      '3 membros deixaram comentários positivos em "Bug de Preços & Cupons Tech" nas últimas 24 horas.',
    category: 'Comunidade',
    timeAgo: 'Há 3 horas',
    unread: false,
    groupName: 'Bug de Preços & Cupons Tech',
    platform: 'Telegram',
    actionLabel: 'Ver grupo',
  },
  {
    id: 'nt-5',
    title: 'Verificação automática concluída',
    description:
      'O monitor de saúde do SociaGroup checou todos os seus convites ativos sem incidentes adicionais.',
    category: 'Sistema',
    timeAgo: 'Ontem, 18:10',
    unread: false,
    actionLabel: 'Detalhes',
  },
];

// ============================================================================
// COMPONENTE PRINCIPAL: PÁGINA DE NOTIFICAÇÕES
// ============================================================================
export default function App() {
  // Layout & Tema
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('notificacoes');

  // Notificações & Filtros
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [categoryFilter, setCategoryFilter] = useState<'Todas' | NotificationCategory>('Todas');
  const [readFilter, setReadFilter] = useState<ReadFilter>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notifyToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const brokenAlertsCount = useMemo(
    () => notifications.filter((n) => n.category === 'Link Quebrado').length,
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchCategory = categoryFilter === 'Todas' || item.category === categoryFilter;
      const matchRead =
        readFilter === 'Todas' ||
        (readFilter === 'Não lidas' && item.unread) ||
        (readFilter === 'Lidas' && !item.unread);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.groupName && item.groupName.toLowerCase().includes(q));
      return matchCategory && matchRead && matchSearch;
    });
  }, [notifications, categoryFilter, readFilter, searchQuery]);

  // Ações sobre notificações
  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    notifyToast('Todas as notificações foram marcadas como lidas.');
  };

  const handleClearRead = () => {
    const remaining = notifications.filter((n) => n.unread);
    setNotifications(remaining);
    notifyToast('Notificações lidas removidas.');
  };

  const handleDeleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    notifyToast('Notificação removida.');
  };

  const handleActionClick = (item: AppNotification) => {
    if (item.unread) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
      );
    }
    notifyToast(
      item.groupName
        ? `Ação "${item.actionLabel || 'Abrir'}" para "${item.groupName}".`
        : `Ação "${item.actionLabel || 'Abrir'}" executada.`
    );
  };

  const getCategoryBadge = (category: NotificationCategory) => {
    switch (category) {
      case 'Link Quebrado':
        return {
          badge: 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
          iconWrap: 'bg-rose-500/15 text-rose-500',
          Icon: AlertTriangle,
        };
      case 'Desempenho':
        return {
          badge: 'bg-blue-500/15 text-[#2563EB] dark:text-blue-400 border-blue-500/30',
          iconWrap: 'bg-blue-500/15 text-[#2563EB] dark:text-blue-400',
          Icon: BarChart3,
        };
      case 'Comunidade':
        return {
          badge: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
          iconWrap: 'bg-emerald-500/15 text-emerald-500',
          Icon: Users,
        };
      case 'Sistema':
        return {
          badge: 'bg-slate-500/15 text-slate-600 dark:text-slate-300 border-slate-500/30',
          iconWrap: 'bg-slate-500/15 text-slate-500 dark:text-slate-300',
          Icon: Sparkles,
        };
    }
  };

  const sidebarItems = [
    { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: 6 },
    { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: 'Live' },
    { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: unreadCount || null },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: null },
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0A1128] text-slate-900 dark:text-slate-100 flex transition-colors duration-300 font-sans pb-20 lg:pb-0">
        
        {/* =====================================================================
            SIDEBAR DO DASHBOARD (DESKTOP FIXA / RETRÁTIL)
        ===================================================================== */}
        <aside
          className={`hidden lg:flex flex-col justify-between sticky top-0 h-screen bg-white dark:bg-[#0F172A] border-r border-slate-200/80 dark:border-slate-800/80 transition-all duration-300 z-30 shrink-0 ${
            sidebarCollapsed ? 'w-20' : 'w-64'
          }`}
        >
          <div>
            <div className="h-20 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0A1128] flex items-center justify-center text-white shadow-lg shadow-blue-600/25 shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                {!sidebarCollapsed && (
                  <div className="truncate">
                    <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                      Socia<span className="text-[#2563EB]">Group</span>
                    </span>
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
                      Creator Studio
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                aria-label="Alternar largura da sidebar"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            </div>

            <nav className="p-3 space-y-1.5 mt-2">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.id);
                      if (item.id !== 'notificacoes') {
                        notifyToast(`Abrindo ${item.label}...`);
                      }
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/25'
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
            {!sidebarCollapsed && (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] text-white">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-300 mb-1">
                  <Bell className="w-3.5 h-3.5" />
                  <span>Central de Alertas</span>
                </div>
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  Receba avisos instantâneos sobre links quebrados, picos de cliques e avaliações.
                </p>
              </div>
            )}
          </div>
        </aside>

        {/* =====================================================================
            SIDEBAR MOBILE DRAWER
        ===================================================================== */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            />
            <div className="relative w-72 max-w-[82vw] bg-white dark:bg-[#0F172A] h-full p-5 flex flex-col justify-between z-10 border-r border-slate-200 dark:border-slate-800">
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0A1128] flex items-center justify-center text-white">
                      <Layers className="w-5 h-5" />
                    </div>
                    <span className="font-extrabold text-lg text-slate-900 dark:text-white">
                      Socia<span className="text-[#2563EB]">Group</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-5 space-y-1.5">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeNav === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveNav(item.id);
                          setMobileDrawerOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-[#2563EB] text-white shadow-md'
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
                  alt="Mariana Silva"
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">Mariana Silva</p>
                  <p className="text-xs text-slate-400">@mariana.dev</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            CONTEÚDO PRINCIPAL (HEADER DO DASHBOARD + NOTIFICAÇÕES)
        ===================================================================== */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* HEADER DO DASHBOARD */}
          <header className="sticky top-0 z-20 h-16 sm:h-20 bg-white/85 dark:bg-[#0A1128]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Abrir menu"
                className="lg:hidden p-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] text-slate-700 dark:text-slate-200"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveNav('inicio');
                  notifyToast('Abrindo página inicial (Feed)...');
                }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100/80 dark:bg-[#0F172A] hover:text-[#2563EB] border border-slate-200/70 dark:border-slate-800 transition-colors shrink-0 cursor-pointer"
              >
                <Home className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>Início</span>
              </button>

              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar notificações ou grupos..."
                  className="w-full pl-10 pr-8 py-2 sm:py-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] border border-transparent focus:border-[#2563EB] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpar busca"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Alternar tema"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  notifyToast(
                    unreadCount > 0
                      ? `Você tem ${unreadCount} notificação(ões) não lida(s).`
                      : 'Nenhuma notificação pendente.'
                  )
                }
                aria-label="Notificações"
                className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => notifyToast('Perfil: Mariana Silva (@mariana.dev)')}
                className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl bg-slate-100 dark:bg-[#0F172A] border border-slate-200/60 dark:border-slate-800 hover:border-[#2563EB] transition-colors cursor-pointer"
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
                  <p className="text-[10px] text-emerald-500 font-semibold mt-0.5">● Ativa</p>
                </div>
              </button>
            </div>
          </header>

          {/* ===================================================================
              CORPO DA PÁGINA DE NOTIFICAÇÕES
          =================================================================== */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
            
            {/* Cabeçalho e Ações em Massa */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    Notificações
                  </h1>
                  {unreadCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#2563EB]/15 text-[#2563EB] dark:text-blue-400">
                      {unreadCount} nova(s)
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Acompanhe avisos de links quebrados, métricas de cliques e interações nos seus grupos.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleMarkAllAsRead}
                  disabled={unreadCount === 0}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-[#2563EB] disabled:opacity-45 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCheck className="w-4 h-4 text-[#2563EB]" />
                  <span>Marcar todas como lidas</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearRead}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-rose-500 hover:border-rose-500/40 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Limpar lidas</span>
                </button>
              </div>
            </div>

            {/* Resumo Rápido */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Não Lidas</p>
                  <p className="text-2xl font-extrabold text-[#2563EB] dark:text-blue-400 mt-0.5">
                    {unreadCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#2563EB] flex items-center justify-center">
                  <Bell className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Alertas de Link Quebrado</p>
                  <p className="text-2xl font-extrabold text-rose-500 mt-0.5">
                    {brokenAlertsCount}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Total no Histórico</p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                    {notifications.length}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Filtros por Categoria e Status de Leitura */}
            <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                {(
                  ['Todas', 'Link Quebrado', 'Desempenho', 'Comunidade', 'Sistema'] as const
                ).map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                        active
                          ? 'bg-[#2563EB] text-white shadow-sm'
                          : 'bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={readFilter}
                  onChange={(e) => setReadFilter(e.target.value as ReadFilter)}
                  aria-label="Filtrar por leitura"
                  className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#2563EB] cursor-pointer"
                >
                  <option value="Todas">Todas (Lidas e não lidas)</option>
                  <option value="Não lidas">Apenas não lidas</option>
                  <option value="Lidas">Apenas lidas</option>
                </select>
              </div>
            </div>

            {/* Lista de Notificações */}
            <div className="space-y-3">
              {filteredNotifications.length === 0 ? (
                <div className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-2">
                  <Bell className="w-8 h-8 text-slate-400 mx-auto mb-1" />
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    Nenhuma notificação encontrada
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    Altere os filtros acima para visualizar outras notificações.
                  </p>
                </div>
              ) : (
                filteredNotifications.map((item) => {
                  const catStyle = getCategoryBadge(item.category);
                  const CatIcon = catStyle.Icon;

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl border p-4 sm:p-5 transition-all ${
                        item.unread
                          ? 'bg-blue-50/60 dark:bg-blue-950/25 border-[#2563EB]/40 dark:border-blue-500/40 shadow-sm'
                          : 'bg-white dark:bg-[#0F172A] border-slate-200/80 dark:border-slate-800'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${catStyle.iconWrap}`}
                          >
                            <CatIcon className="w-5 h-5" />
                          </div>

                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                                {item.title}
                              </h2>
                              {item.unread && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#2563EB] text-white">
                                  NOVA
                                </span>
                              )}
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${catStyle.badge}`}
                              >
                                {item.category}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                              {item.description}
                            </p>

                            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-slate-400">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {item.timeAgo}
                              </span>
                              {item.groupName && (
                                <span className="font-semibold text-slate-500 dark:text-slate-300">
                                  • {item.groupName} {item.platform ? `(${item.platform})` : ''}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Ações do Item */}
                        <div className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/60 dark:border-slate-800/70">
                          {item.actionLabel && (
                            <button
                              type="button"
                              onClick={() => handleActionClick(item)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                                item.category === 'Link Quebrado'
                                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                                  : 'bg-[#2563EB] hover:bg-blue-700 text-white'
                              }`}
                            >
                              <span>{item.actionLabel}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleToggleRead(item.id)}
                            title={item.unread ? 'Marcar como lida' : 'Marcar como não lida'}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:text-[#2563EB] transition-colors cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteNotification(item.id)}
                            title="Excluir notificação"
                            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:text-rose-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </main>
        </div>

        {/* =====================================================================
            BARRA INFERIOR MOBILE DO DASHBOARD
        ===================================================================== */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 flex items-center justify-around">
          {[
            { id: 'inicio', label: 'Início', icon: Home },
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'grupos', label: 'Grupos', icon: Users },
            { id: 'notificacoes', label: 'Alertas', icon: Bell, badge: unreadCount },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`relative flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-[#2563EB]' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="absolute top-0.5 right-2 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* =====================================================================
            TOAST FLUTUANTE
        ===================================================================== */}
        {toastMsg && (
          <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-2xl border border-slate-700 dark:border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
}