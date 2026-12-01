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
  MousePointerClick,
  Eye,
  TrendingUp,
  Share2,
  CheckCircle2,
  Filter,
  Sparkles,
  ExternalLink,
  RefreshCw,
} from 'lucide-react';

// ============================================================================
// TIPOS E DADOS DE ANALYTICS DE CLIQUES
// ============================================================================
type Platform = 'WhatsApp' | 'Telegram' | 'Discord' | 'Facebook';
type TimeRange = '7d' | '30d' | '90d';
type ClickSource = 'Card (Feed)' | 'Modal Detalhes' | 'Recomendados';

interface GroupClickMetric {
  id: string;
  name: string;
  category: string;
  platform: Platform;
  emoji: string;
  inviteUrl: string;
  views: number;
  clicks: number;
  shares: number;
  topSource: ClickSource;
  lastClickAt: string;
  trendPercent: number;
}

const CLICK_SERIES: Record<
  TimeRange,
  {
    labels: string[];
    clicks: number[];
    views: number[];
    sources: { label: ClickSource; share: number; count: number; color: string }[];
  }
> = {
  '7d': {
    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    clicks: [3120, 4280, 3950, 5410, 6890, 6240, 7580],
    views: [12400, 15800, 14900, 19200, 23400, 21100, 24930],
    sources: [
      { label: 'Card (Feed)', share: 62, count: 23350, color: 'bg-[#2563EB]' },
      { label: 'Modal Detalhes', share: 24, count: 9040, color: 'bg-sky-400' },
      { label: 'Recomendados', share: 14, count: 5270, color: 'bg-emerald-500' },
    ],
  },
  '30d': {
    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
    clicks: [17900, 22400, 26800, 32190],
    views: [68400, 82100, 94500, 121730],
    sources: [
      { label: 'Card (Feed)', share: 60, count: 59574, color: 'bg-[#2563EB]' },
      { label: 'Modal Detalhes', share: 25, count: 24822, color: 'bg-sky-400' },
      { label: 'Recomendados', share: 15, count: 14894, color: 'bg-emerald-500' },
    ],
  },
  '90d': {
    labels: ['Setembro', 'Outubro', 'Novembro'],
    clicks: [54200, 78900, 99290],
    views: [215000, 298400, 366730],
    sources: [
      { label: 'Card (Feed)', share: 58, count: 134786, color: 'bg-[#2563EB]' },
      { label: 'Modal Detalhes', share: 26, count: 60421, color: 'bg-sky-400' },
      { label: 'Recomendados', share: 16, count: 37183, color: 'bg-emerald-500' },
    ],
  },
};

const INITIAL_GROUP_METRICS: GroupClickMetric[] = [
  {
    id: 'ac-1',
    name: 'Vagas Remotas Tech & Design',
    category: 'Tecnologia & Dev',
    platform: 'WhatsApp',
    emoji: '🌍',
    inviteUrl: 'https://chat.whatsapp.com/VagasRemotasTech2026',
    views: 41200,
    clicks: 14900,
    shares: 3210,
    topSource: 'Card (Feed)',
    lastClickAt: 'Há 2 min',
    trendPercent: 24.6,
  },
  {
    id: 'ac-2',
    name: 'Bug de Preços & Cupons Tech',
    category: 'Vendas & Ofertas',
    platform: 'Telegram',
    emoji: '🏷️',
    inviteUrl: 'https://t.me/cupons_tech_oficiais',
    views: 32900,
    clicks: 11480,
    shares: 2390,
    topSource: 'Card (Feed)',
    lastClickAt: 'Há 6 min',
    trendPercent: 19.2,
  },
  {
    id: 'ac-3',
    name: 'Resenha Futebol & Esportes 24h',
    category: 'Esportes',
    platform: 'WhatsApp',
    emoji: '⚽',
    inviteUrl: 'https://chat.whatsapp.com/ResenhaEsportes24h',
    views: 29400,
    clicks: 8790,
    shares: 1650,
    topSource: 'Modal Detalhes',
    lastClickAt: 'Há 11 min',
    trendPercent: 14.8,
  },
  {
    id: 'ac-4',
    name: 'Devs FullStack & IA Lusofonia',
    category: 'Tecnologia & Dev',
    platform: 'WhatsApp',
    emoji: '💻',
    inviteUrl: 'https://chat.whatsapp.com/DevsFullStackLusofonia',
    views: 18420,
    clicks: 4910,
    shares: 842,
    topSource: 'Recomendados',
    lastClickAt: 'Há 15 min',
    trendPercent: 11.4,
  },
  {
    id: 'ac-5',
    name: 'Arena FPS & Squad Ranked',
    category: 'Games',
    platform: 'Discord',
    emoji: '🎮',
    inviteUrl: 'https://discord.gg/arena-fps-squad',
    views: 15800,
    clicks: 4230,
    shares: 615,
    topSource: 'Modal Detalhes',
    lastClickAt: 'Há 28 min',
    trendPercent: -4.3,
  },
  {
    id: 'ac-6',
    name: 'Networking & Startups SaaS',
    category: 'Negócios',
    platform: 'Telegram',
    emoji: '🚀',
    inviteUrl: 'https://t.me/networking_startups_br',
    views: 14250,
    clicks: 3120,
    shares: 510,
    topSource: 'Card (Feed)',
    lastClickAt: 'Há 41 min',
    trendPercent: 8.7,
  },
];

// ============================================================================
// FUNÇÕES AUXILIARES
// ============================================================================
function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace('.', ',')}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace('.', ',')}k`;
  return String(value);
}

// ============================================================================
// COMPONENTE PRINCIPAL: ANALYTICS & CLIQUES
// ============================================================================
export default function App() {
  // Layout & Tema
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('analytics');

  // Filtros e Gráfico
  const [timeRange, setTimeRange] = useState<TimeRange>('7d');
  const [platformFilter, setPlatformFilter] = useState<'Todas' | Platform>('Todas');
  const [sourceFilter, setSourceFilter] = useState<'Todas' | ClickSource>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notifyToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleSimulateClick = (group: GroupClickMetric) => {
    notifyToast(`Clique registrado em "${group.name}" (${group.platform})!`);
  };

  const handleRefreshMetrics = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      notifyToast('Métricas de cliques atualizadas em tempo real.');
    }, 550);
  };

  // Grupos filtrados
  const filteredMetrics = useMemo(() => {
    return INITIAL_GROUP_METRICS.filter((g) => {
      const matchPlatform = platformFilter === 'Todas' || g.platform === platformFilter;
      const matchSource = sourceFilter === 'Todas' || g.topSource === sourceFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q);
      return matchPlatform && matchSource && matchSearch;
    });
  }, [platformFilter, sourceFilter, searchQuery]);

  // Totais gerais
  const totals = useMemo(() => {
    const totalClicks = filteredMetrics.reduce((acc, g) => acc + g.clicks, 0);
    const totalViews = filteredMetrics.reduce((acc, g) => acc + g.views, 0);
    const totalShares = filteredMetrics.reduce((acc, g) => acc + g.shares, 0);
    const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';
    return { totalClicks, totalViews, totalShares, ctr };
  }, [filteredMetrics]);

  // Série do gráfico
  const series = CLICK_SERIES[timeRange];
  const maxClicks = Math.max(...series.clicks);

  const getPlatformBadge = (platform: Platform) => {
    const map: Record<Platform, string> = {
      WhatsApp: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      Telegram: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
      Discord: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
      Facebook: 'bg-blue-600/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
    };
    return map[platform];
  };

  const sidebarItems = [
    { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: INITIAL_GROUP_METRICS.length },
    { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: 'Live' },
    { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: 2 },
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
                      if (item.id !== 'analytics') {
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
                            : item.id === 'analytics'
                            ? 'bg-emerald-500/15 text-emerald-500'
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
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Rastreamento Ativo</span>
                </div>
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  Contabilizamos cliques únicos no botão "Juntar-se" e a taxa de conversão (CTR).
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
            CONTEÚDO PRINCIPAL (HEADER DO DASHBOARD + ANALYTICS DE CLIQUES)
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
                  placeholder="Buscar grupo nos analytics de cliques..."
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
                onClick={() => notifyToast('2 novos alertas de desempenho disponíveis.')}
                aria-label="Notificações"
                className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  2
                </span>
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
              CORPO DA PÁGINA: ANALYTICS & CLIQUES
          =================================================================== */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
            
            {/* Título e Ações */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Analytics & Cliques
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Analise cliques em "Juntar-se", taxa de conversão (CTR) e origem do tráfego por grupo.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-1">
                  {(['7d', '30d', '90d'] as TimeRange[]).map((range) => (
                    <button
                      key={range}
                      type="button"
                      onClick={() => setTimeRange(range)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        timeRange === range
                          ? 'bg-[#2563EB] text-white shadow-sm'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {range === '7d' ? '7 dias' : range === '30d' ? '30 dias' : '90 dias'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleRefreshMetrics}
                  className="p-2.5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#2563EB] transition-colors cursor-pointer"
                  title="Atualizar métricas"
                >
                  <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-[#2563EB]' : ''}`} />
                </button>
              </div>
            </div>

            {/* Cards de Resumo de Cliques */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Cliques em Convites
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-[#2563EB] flex items-center justify-center">
                    <MousePointerClick className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {formatCompact(totals.totalClicks)}
                </p>
                <p className="text-xs text-emerald-500 font-semibold mt-1.5 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +18,4% no período
                </p>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Taxa de Clique (CTR)
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {totals.ctr}%
                </p>
                <p className="text-xs text-slate-400 mt-1.5">
                  Cliques divididos por visualizações
                </p>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Visualizações Totais
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {formatCompact(totals.totalViews)}
                </p>
                <p className="text-xs text-slate-400 mt-1.5">Impressões nos cards e detalhes</p>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Partilhas de Link
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                    <Share2 className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {formatCompact(totals.totalShares)}
                </p>
                <p className="text-xs text-slate-400 mt-1.5">Compartilhamentos orgânicos</p>
              </div>
            </div>

            {/* Gráfico de Cliques + Origem dos Cliques */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
              
              {/* Gráfico Interativo de Barras / Evolução de Cliques */}
              <div className="xl:col-span-8 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      Evolução de Cliques no Botão "Juntar-se"
                    </h2>
                    <p className="text-xs text-slate-400">
                      Passe o mouse ou toque em um período para inspecionar cliques e views
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] dark:text-blue-400">
                    <span className="w-2.5 h-2.5 rounded-sm bg-[#2563EB]" /> Cliques
                  </span>
                </div>

                <div className="relative pt-6">
                  {hoveredIdx !== null && (
                    <div className="mb-3 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-xs flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold">{series.labels[hoveredIdx]}</span>
                      <span>
                        Cliques: <strong>{series.clicks[hoveredIdx].toLocaleString('pt-BR')}</strong>
                      </span>
                      <span className="text-blue-300">
                        Views: <strong>{series.views[hoveredIdx].toLocaleString('pt-BR')}</strong>
                      </span>
                    </div>
                  )}

                  <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 px-1 border-b border-slate-100 dark:border-slate-800 pb-2">
                    {series.clicks.map((val, idx) => {
                      const heightPct = Math.max(12, Math.round((val / maxClicks) * 100));
                      const isHovered = hoveredIdx === idx;
                      return (
                        <div
                          key={series.labels[idx]}
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          onClick={() => setHoveredIdx(idx)}
                          className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer"
                        >
                          <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                            {formatCompact(val)}
                          </span>
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full max-w-[44px] rounded-t-xl transition-all duration-300 ${
                              isHovered
                                ? 'bg-blue-500 shadow-lg shadow-blue-600/30'
                                : 'bg-[#2563EB]/85 group-hover:bg-[#2563EB]'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2 px-1 pt-2.5">
                    {series.labels.map((label, idx) => (
                      <span
                        key={label}
                        className={`flex-1 text-center text-[11px] font-semibold truncate ${
                          hoveredIdx === idx
                            ? 'text-[#2563EB] dark:text-blue-400 font-bold'
                            : 'text-slate-400'
                        }`}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Origem dos Cliques */}
              <div className="xl:col-span-4 bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Origem dos Cliques
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5 mb-5">
                    De onde vêm os cliques nos links de convite
                  </p>

                  <div className="space-y-4">
                    {series.sources.map((src) => (
                      <div key={src.label} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-slate-700 dark:text-slate-200">
                            {src.label}
                          </span>
                          <span className="font-semibold text-slate-500 dark:text-slate-400">
                            {formatCompact(src.count)} ({src.share}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-[#0A1128] overflow-hidden">
                          <div
                            style={{ width: `${src.share}%` }}
                            className={`h-full rounded-full ${src.color} transition-all duration-500`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 flex items-center justify-between">
                  <span>Canal mais forte</span>
                  <span className="font-bold text-[#2563EB] dark:text-blue-400">
                    {series.sources[0].label}
                  </span>
                </div>
              </div>
            </div>

            {/* Tabela de Cliques por Grupo com Filtros */}
            <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Desempenho de Cliques por Grupo ({filteredMetrics.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Compare cliques, CTR, tendência e última interação
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <select
                    value={platformFilter}
                    onChange={(e) => setPlatformFilter(e.target.value as 'Todas' | Platform)}
                    aria-label="Filtrar por plataforma"
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  >
                    <option value="Todas">Todas Plataformas</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Telegram">Telegram</option>
                    <option value="Discord">Discord</option>
                    <option value="Facebook">Facebook</option>
                  </select>

                  <select
                    value={sourceFilter}
                    onChange={(e) => setSourceFilter(e.target.value as 'Todas' | ClickSource)}
                    aria-label="Filtrar por origem"
                    className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  >
                    <option value="Todas">Todas Origens</option>
                    <option value="Card (Feed)">Card (Feed)</option>
                    <option value="Modal Detalhes">Modal Detalhes</option>
                    <option value="Recomendados">Recomendados</option>
                  </select>
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <table className="w-full min-w-[760px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/70 dark:bg-[#0A1128]/50">
                      <th className="py-3.5 px-5">Grupo</th>
                      <th className="py-3.5 px-4">Plataforma</th>
                      <th className="py-3.5 px-4">Origem Líder</th>
                      <th className="py-3.5 px-4 text-right">Cliques</th>
                      <th className="py-3.5 px-4 text-right">CTR</th>
                      <th className="py-3.5 px-4 text-right">Tendência</th>
                      <th className="py-3.5 px-5 text-right">Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredMetrics.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-10 text-center text-slate-400 text-xs sm:text-sm">
                          Nenhum grupo encontrado para os filtros selecionados.
                        </td>
                      </tr>
                    ) : (
                      filteredMetrics.map((group) => {
                        const ctr =
                          group.views > 0 ? ((group.clicks / group.views) * 100).toFixed(1) : '0.0';
                        const isPositive = group.trendPercent >= 0;

                        return (
                          <tr
                            key={group.id}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30 transition-colors"
                          >
                            <td className="py-3.5 px-5">
                              <div className="flex items-center gap-3">
                                <span className="text-xl">{group.emoji}</span>
                                <div>
                                  <p className="font-bold text-slate-900 dark:text-white">
                                    {group.name}
                                  </p>
                                  <p className="text-xs text-slate-400">
                                    {group.category} • Último clique: {group.lastClickAt}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getPlatformBadge(
                                  group.platform
                                )}`}
                              >
                                {group.platform}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap text-xs font-semibold text-slate-600 dark:text-slate-300">
                              {group.topSource}
                            </td>

                            <td className="py-3.5 px-4 text-right font-extrabold text-[#2563EB] dark:text-blue-400 whitespace-nowrap">
                              {formatCompact(group.clicks)}
                            </td>

                            <td className="py-3.5 px-4 text-right font-bold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                              {ctr}%
                            </td>

                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${
                                  isPositive
                                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                    : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                }`}
                              >
                                {isPositive ? '+' : ''}
                                {group.trendPercent}%
                              </span>
                            </td>

                            <td className="py-3.5 px-5 text-right whitespace-nowrap">
                              <a
                                href={group.inviteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleSimulateClick(group)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#0A1128] hover:bg-[#2563EB] hover:text-white text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
                              >
                                <span>Testar</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </section>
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
            { id: 'analytics', label: 'Cliques', icon: BarChart3 },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-xl text-[11px] font-semibold transition-colors ${
                  isActive ? 'text-[#2563EB]' : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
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