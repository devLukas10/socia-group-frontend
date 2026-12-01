import React, { useState, useMemo, useEffect } from 'react';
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
  AlertTriangle,
  CheckCircle2,
  Clock,
  Eye,
  MousePointerClick,
  Share2,
  TrendingUp,
  ExternalLink,
  RefreshCw,
  Edit3,
  ShieldAlert,
  Globe,
  Plus,
  Filter,
  ArrowUpRight,
  Sparkles,
  Layers,
  Power,
  Check,
  Copy,
} from 'lucide-react';

// ============================================================================
// TIPOS E DADOS MOCKADOS
// ============================================================================

type Platform = 'WhatsApp' | 'Telegram' | 'Discord' | 'Facebook';
type GroupStatus = 'Ativo' | 'Link Quebrado' | 'Em Revisão' | 'Oculto';
type TimeRange = '7d' | '30d' | '90d';

interface GroupItem {
  id: string;
  name: string;
  category: string;
  platform: Platform;
  status: GroupStatus;
  emoji: string;
  inviteUrl: string;
  views: number;
  clicks: number;
  shares: number;
  lastChecked: string;
  brokenReason?: string;
}

interface InternalNotification {
  id: string;
  title: string;
  description: string;
  type: 'warning' | 'info' | 'success';
  time: string;
  unread: boolean;
  groupId?: string;
}

const INITIAL_GROUPS: GroupItem[] = [
  {
    id: 'grp-1',
    name: 'Devs FullStack & IA Brasil',
    category: 'Tecnologia & Dev',
    platform: 'WhatsApp',
    status: 'Ativo',
    emoji: '💻',
    inviteUrl: 'https://chat.whatsapp.com/DevsFullStackIA2026',
    views: 18420,
    clicks: 4910,
    shares: 842,
    lastChecked: 'Há 12 min',
  },
  {
    id: 'grp-2',
    name: 'Networking & Startups SaaS',
    category: 'Negócios',
    platform: 'Telegram',
    status: 'Link Quebrado',
    emoji: '🚀',
    inviteUrl: 'https://t.me/+ExpiredLink9982',
    views: 14250,
    clicks: 3120,
    shares: 510,
    lastChecked: 'Há 4 min',
    brokenReason: 'Convite revogado ou expirado (HTTP 410) — ocultado do feed principal.',
  },
  {
    id: 'grp-3',
    name: 'Bug de Preços & Cupons Tech',
    category: 'Vendas & Ofertas',
    platform: 'Telegram',
    status: 'Ativo',
    emoji: '🏷️',
    inviteUrl: 'https://t.me/ofertas_tech_oficial',
    views: 32900,
    clicks: 11480,
    shares: 2390,
    lastChecked: 'Há 28 min',
  },
  {
    id: 'grp-4',
    name: 'Arena FPS & Squad Ranked',
    category: 'Games',
    platform: 'Discord',
    status: 'Link Quebrado',
    emoji: '🎮',
    inviteUrl: 'https://discord.gg/arena-fps-inv',
    views: 15800,
    clicks: 4230,
    shares: 615,
    lastChecked: 'Há 19 min',
    brokenReason: 'Limite máximo de usos do convite atingido — aguardando novo link.',
  },
  {
    id: 'grp-5',
    name: 'UI/UX Design & Figma Comunidade',
    category: 'Tecnologia & Dev',
    platform: 'Discord',
    status: 'Em Revisão',
    emoji: '🎨',
    inviteUrl: 'https://discord.gg/uiux-figma-br',
    views: 9420,
    clicks: 2150,
    shares: 340,
    lastChecked: 'Agora mesmo',
  },
  {
    id: 'grp-6',
    name: 'Empreendedores & E-commerce',
    category: 'Negócios',
    platform: 'Facebook',
    status: 'Ativo',
    emoji: '💼',
    inviteUrl: 'https://facebook.com/groups/ecommerce-pro',
    views: 19600,
    clicks: 3890,
    shares: 720,
    lastChecked: 'Há 1 hora',
  },
  {
    id: 'grp-7',
    name: 'Inglês na Prática Diária',
    category: 'Educação',
    platform: 'WhatsApp',
    status: 'Oculto',
    emoji: '📚',
    inviteUrl: 'https://chat.whatsapp.com/InglesPratica',
    views: 11340,
    clicks: 2410,
    shares: 412,
    lastChecked: 'Ontem',
  },
  {
    id: 'grp-8',
    name: 'Investidores & Cripto Angola/BR',
    category: 'Negócios',
    platform: 'Telegram',
    status: 'Ativo',
    emoji: '📈',
    inviteUrl: 'https://t.me/investidores_cripto_lusofonia',
    views: 24800,
    clicks: 6340,
    shares: 1120,
    lastChecked: 'Há 35 min',
  },
  {
    id: 'grp-9',
    name: 'Resenha Futebol & Girabola 24h',
    category: 'Esportes',
    platform: 'WhatsApp',
    status: 'Ativo',
    emoji: '⚽',
    inviteUrl: 'https://chat.whatsapp.com/ResenhaFutebolGirabola',
    views: 29400,
    clicks: 8790,
    shares: 1650,
    lastChecked: 'Há 9 min',
  },
  {
    id: 'grp-10',
    name: 'Vagas Remotas Tech & Design',
    category: 'Tecnologia & Dev',
    platform: 'WhatsApp',
    status: 'Ativo',
    emoji: '🌍',
    inviteUrl: 'https://chat.whatsapp.com/VagasRemotasTech2026',
    views: 41200,
    clicks: 14900,
    shares: 3210,
    lastChecked: 'Há 18 min',
  },
  {
    id: 'grp-11',
    name: 'Marketing Digital & Tráfego Pago',
    category: 'Negócios',
    platform: 'Facebook',
    status: 'Em Revisão',
    emoji: '📣',
    inviteUrl: 'https://facebook.com/groups/trafego-pago-pro-br',
    views: 13750,
    clicks: 2980,
    shares: 490,
    lastChecked: 'Há 2 min',
  },
  {
    id: 'grp-12',
    name: 'Comunidade Python & Data Science',
    category: 'Tecnologia & Dev',
    platform: 'Discord',
    status: 'Ativo',
    emoji: '🐍',
    inviteUrl: 'https://discord.gg/python-datascience-pt',
    views: 17900,
    clicks: 4620,
    shares: 780,
    lastChecked: 'Há 42 min',
  },
  {
    id: 'grp-13',
    name: 'Achadinhos Shopee & AliExpress',
    category: 'Vendas & Ofertas',
    platform: 'WhatsApp',
    status: 'Link Quebrado',
    emoji: '🛍️',
    inviteUrl: 'https://chat.whatsapp.com/AchadinhosLotado99',
    views: 36100,
    clicks: 12400,
    shares: 2890,
    lastChecked: 'Há 6 min',
    brokenReason: 'Grupo atingiu 1.024 participantes — link de convite redefinido pelo WhatsApp.',
  },
  {
    id: 'grp-14',
    name: 'Concursos Públicos & Resumos PDF',
    category: 'Educação',
    platform: 'Telegram',
    status: 'Ativo',
    emoji: '🎯',
    inviteUrl: 'https://t.me/concursos_resumos_oficiais',
    views: 22150,
    clicks: 6810,
    shares: 1390,
    lastChecked: 'Há 50 min',
  },
];

const CHART_SERIES: Record<
  TimeRange,
  { labels: string[]; views: number[]; clicks: number[]; shares: number[] }
> = {
  '7d': {
    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    views: [12400, 15800, 14900, 19200, 23400, 21100, 24930],
    clicks: [3100, 4250, 3980, 5400, 6820, 6190, 7450],
    shares: [540, 710, 680, 920, 1180, 1050, 1340],
  },
  '30d': {
    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
    views: [68400, 82100, 94500, 121730],
    clicks: [17900, 22400, 26800, 32190],
    shares: [3100, 3850, 4620, 5829],
  },
  '90d': {
    labels: ['Setembro', 'Outubro', 'Novembro'],
    views: [215000, 298400, 366730],
    clicks: [54200, 78900, 99290],
    shares: [9400, 13800, 17399],
  },
};

const COUNTRY_STATS = [
  { country: 'Brasil', code: 'BR', flag: '🇧🇷', percent: 46, visits: '55.9k' },
  { country: 'Angola', code: 'AO', flag: '🇦🇴', percent: 27, visits: '32.8k' },
  { country: 'Portugal', code: 'PT', flag: '🇵🇹', percent: 16, visits: '19.4k' },
  { country: 'Moçambique', code: 'MZ', flag: '🇲🇿', percent: 11, visits: '13.6k' },
];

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

// ============================================================================
// FUNÇÕES AUXILIARES
// ============================================================================

function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace('.0', '')}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace('.0', '')}k`;
  return value.toString();
}

function validatePlatformInviteUrl(
  platform: Platform,
  url: string,
): { valid: boolean; message?: string } {
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:') {
      return { valid: false, message: 'O link deve começar com https://' };
    }
    const host = parsed.hostname.toLowerCase();
    const rules: Record<Platform, string[]> = {
      WhatsApp: ['chat.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com'],
      Telegram: ['t.me', 'telegram.me', 'telegram.dog'],
      Discord: ['discord.gg', 'discord.com', 'www.discord.com'],
      Facebook: ['facebook.com', 'www.facebook.com', 'm.facebook.com', 'fb.com'],
    };

    const matchesDomain = rules[platform].some((d) => host === d || host.endsWith(`.${d}`));
    if (!matchesDomain) {
      return {
        valid: false,
        message: `Para ${platform}, use um domínio oficial (${rules[platform][0]}).`,
      };
    }
    return { valid: true };
  } catch {
    return { valid: false, message: 'Insira uma URL válida (ex: https://...)' };
  }
}

// ============================================================================
// COMPONENTE PRINCIPAL: DASHBOARD PAGE
// ============================================================================

export default function App() {
  // Tema e Layout
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('dashboard');

  // Dados e Estados
  const [groups, setGroups] = useState<GroupItem[]>(INITIAL_GROUPS);
  const [notifications, setNotifications] = useState<InternalNotification[]>(INITIAL_NOTIFICATIONS);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState<boolean>(false);
  const [dismissedBanner, setDismissedBanner] = useState<boolean>(false);

  // Filtros da Tabela e Busca Global
  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'Todos' | GroupStatus>('Todos');
  const [platformFilter, setPlatformFilter] = useState<'Todas' | Platform>('Todas');

  // Paginação & Skeleton Loading da Tabela
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [isTableLoading, setIsTableLoading] = useState<boolean>(true);

  // Simula carregamento inicial da tabela com Skeleton
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsTableLoading(false);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  // Dispara Skeleton suave ao filtrar ou mudar página
  const triggerTableSkeleton = () => {
    setIsTableLoading(true);
    setTimeout(() => {
      setIsTableLoading(false);
    }, 320);
  };

  // Gráfico
  const [timeRange, setTimeRange] = useState<TimeRange>('7d');
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Modal de Atualização de Link
  const [editingGroup, setEditingGroup] = useState<GroupItem | null>(null);
  const [newInviteUrl, setNewInviteUrl] = useState<string>('');
  const [urlError, setUrlError] = useState<string>('');
  const [isValidatingLink, setIsValidatingLink] = useState<boolean>(false);
  const [checkingGroupId, setCheckingGroupId] = useState<string | null>(null);

  // Toast de Feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // KPIs Calculados Dinamicamente
  const kpis = useMemo(() => {
    const totalViews = groups.reduce((acc, g) => acc + g.views, 0);
    const totalClicks = groups.reduce((acc, g) => acc + g.clicks, 0);
    const totalShares = groups.reduce((acc, g) => acc + g.shares, 0);
    const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';
    const activeCount = groups.filter((g) => g.status === 'Ativo').length;
    const brokenCount = groups.filter((g) => g.status === 'Link Quebrado').length;

    return { totalViews, totalClicks, totalShares, ctr, activeCount, brokenCount };
  }, [groups]);

  // Grupos que precisam de atenção urgente
  const attentionGroups = useMemo(
    () => groups.filter((g) => g.status === 'Link Quebrado' || g.status === 'Em Revisão'),
    [groups],
  );

  // Grupos filtrados na tabela
  const filteredGroups = useMemo(() => {
    return groups.filter((g) => {
      const matchesStatus = statusFilter === 'Todos' || g.status === statusFilter;
      const matchesPlatform = platformFilter === 'Todas' || g.platform === platformFilter;
      const q = globalSearch.toLowerCase().trim();
      const matchesSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q) ||
        g.inviteUrl.toLowerCase().includes(q);
      return matchesStatus && matchesPlatform && matchesSearch;
    });
  }, [groups, statusFilter, platformFilter, globalSearch]);

  // Cálculos de Paginação
  const totalPages = Math.max(1, Math.ceil(filteredGroups.length / itemsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedGroups = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * itemsPerPage;
    return filteredGroups.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredGroups, safeCurrentPage, itemsPerPage]);

  const pageNumbers = useMemo(() => {
    const pages: (number | 'ellipsis')[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (safeCurrentPage <= 3) {
      pages.push(1, 2, 3, 4, 'ellipsis', totalPages);
    } else if (safeCurrentPage >= totalPages - 2) {
      pages.push(1, 'ellipsis', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
    } else {
      pages.push(
        1,
        'ellipsis',
        safeCurrentPage - 1,
        safeCurrentPage,
        safeCurrentPage + 1,
        'ellipsis',
        totalPages,
      );
    }
    return pages;
  }, [totalPages, safeCurrentPage]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === safeCurrentPage) return;
    setCurrentPage(page);
    triggerTableSkeleton();
  };

  const handleStatusFilterChange = (status: 'Todos' | GroupStatus) => {
    setStatusFilter(status);
    setCurrentPage(1);
    triggerTableSkeleton();
  };

  const handlePlatformFilterChange = (platform: 'Todas' | Platform) => {
    setPlatformFilter(platform);
    setCurrentPage(1);
    triggerTableSkeleton();
  };

  const handleItemsPerPageChange = (count: number) => {
    setItemsPerPage(count);
    setCurrentPage(1);
    triggerTableSkeleton();
  };

  const unreadCount = useMemo(() => notifications.filter((n) => n.unread).length, [notifications]);

  // Handlers de Ação nos Grupos
  const openFixLinkModal = (group: GroupItem) => {
    setEditingGroup(group);
    setNewInviteUrl(group.inviteUrl);
    setUrlError('');
    setDismissedBanner(false);
  };

  const handleSaveNewLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingGroup) return;

    const validation = validatePlatformInviteUrl(editingGroup.platform, newInviteUrl);
    if (!validation.valid) {
      setUrlError(validation.message || 'Link inválido.');
      return;
    }

    setIsValidatingLink(true);
    setUrlError('');

    // Simula verificação de saúde do novo link antes de republicar no feed
    setTimeout(() => {
      setGroups((prev) =>
        prev.map((item) =>
          item.id === editingGroup.id
            ? {
                ...item,
                inviteUrl: newInviteUrl.trim(),
                status: 'Ativo',
                lastChecked: 'Agora mesmo',
                brokenReason: undefined,
              }
            : item,
        ),
      );
      setNotifications((prev) =>
        prev.map((n) => (n.groupId === editingGroup.id ? { ...n, unread: false } : n)),
      );
      setIsValidatingLink(false);
      showToast(`Link validado! "${editingGroup.name}" voltou ao feed principal.`);
      setEditingGroup(null);
    }, 650);
  };

  const handleRecheckLink = (group: GroupItem) => {
    setCheckingGroupId(group.id);
    setTimeout(() => {
      setGroups((prev) =>
        prev.map((item) =>
          item.id === group.id
            ? {
                ...item,
                lastChecked: 'Agora mesmo',
                status: item.status === 'Em Revisão' ? 'Ativo' : item.status,
              }
            : item,
        ),
      );
      setCheckingGroupId(null);
      showToast(`Verificação concluída para "${group.name}".`);
    }, 600);
  };

  const handleToggleVisibility = (group: GroupItem) => {
    const nextStatus: GroupStatus = group.status === 'Ativo' ? 'Oculto' : 'Ativo';
    setGroups((prev) =>
      prev.map((item) => (item.id === group.id ? { ...item, status: nextStatus } : item)),
    );
    showToast(
      nextStatus === 'Ativo'
        ? `"${group.name}" publicado no feed principal.`
        : `"${group.name}" ocultado do feed.`,
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  // Estilos visuais de badges
  const getPlatformStyle = (platform: Platform) => {
    switch (platform) {
      case 'WhatsApp':
        return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'Telegram':
        return 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30';
      case 'Discord':
        return 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30';
      case 'Facebook':
        return 'bg-blue-600/15 text-blue-600 dark:text-blue-400 border-blue-500/30';
    }
  };

  const getStatusStyle = (status: GroupStatus) => {
    switch (status) {
      case 'Ativo':
        return {
          badge: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
          dot: 'bg-emerald-500',
        };
      case 'Link Quebrado':
        return {
          badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
          dot: 'bg-rose-500 animate-pulse',
        };
      case 'Em Revisão':
        return {
          badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
          dot: 'bg-amber-500',
        };
      case 'Oculto':
        return {
          badge: 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30',
          dot: 'bg-slate-400',
        };
    }
  };

  const navItems = [
    { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: groups.length },
    { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: null },
    { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: unreadCount || null },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: null },
  ];

  // Dados do gráfico atual
  const activeSeries = CHART_SERIES[timeRange];
  const maxChartVal = Math.max(...activeSeries.views);

  return (
    <>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8 overflow-x-hidden">
        {/* Cabeçalho da Página */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Visão Geral & Performance
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Acompanhe visualizações, cliques no convite, partilhas e a saúde dos links publicados.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                setDismissedBanner(false);
                showToast('Verificação automática concluída em todos os grupos.');
              }}
              className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 text-[#2563EB]" />
              <span>Checar Links</span>
            </button>

            <button
              onClick={() => showToast('Modal de publicação de novo grupo aberto!')}
              className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Publicar Grupo</span>
            </button>
          </div>
        </div>

        {/* =================================================================
                4. TABELA DE GRUPOS POSTADOS COM FILTRAGEM, SKELETON & PAGINAÇÃO
            ================================================================= */}
        <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
          {/* Topo da Tabela + Filtros */}
          <div className="p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Grupos Publicados ({filteredGroups.length})
                </h3>
                <p className="text-xs text-slate-400 truncate">
                  Gerencie o estado dos convites, visualize métricas individuais e corrija links
                  expirados
                </p>
              </div>

              {/* Filtro de Plataforma */}
              <div className="flex items-center gap-2 shrink-0">
                <Filter className="w-4 h-4 text-slate-400 shrink-0" />
                <select
                  value={platformFilter}
                  onChange={(e) => handlePlatformFilterChange(e.target.value as 'Todas' | Platform)}
                  className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#2563EB] cursor-pointer"
                >
                  <option value="Todas">Todas Plataformas</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Telegram">Telegram</option>
                  <option value="Discord">Discord</option>
                  <option value="Facebook">Facebook</option>
                </select>
              </div>
            </div>

            {/* Pills de Estado */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {(['Todos', 'Ativo', 'Link Quebrado', 'Em Revisão', 'Oculto'] as const).map((st) => {
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    onClick={() => handleStatusFilterChange(st)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tabela Responsiva com Proteção contra Quebra de Layout */}
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[780px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/70 dark:bg-[#0A1128]/50">
                  <th className="py-3.5 px-5">Grupo</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Plataforma</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">Estado</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Views</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Cliques</th>
                  <th className="py-3.5 px-4 text-right whitespace-nowrap">Partilhas</th>
                  <th className="py-3.5 px-5 text-right whitespace-nowrap">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 text-sm">
                {isTableLoading ? (
                  // SKELETON LOADERS DA TABELA
                  Array.from({ length: itemsPerPage }).map((_, idx) => (
                    <tr key={`skeleton-${idx}`} className="animate-pulse">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <div className="w-10 h-10 rounded-xl bg-slate-200 dark:bg-slate-800 shrink-0" />
                          <div className="space-y-2 flex-1 max-w-[180px]">
                            <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded-md w-4/5" />
                            <div className="h-2.5 bg-slate-100 dark:bg-slate-800/70 rounded-md w-3/5" />
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded-full" />
                      </td>
                      <td className="py-4 px-4">
                        <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="h-3.5 w-12 bg-slate-200 dark:bg-slate-800 rounded-md ml-auto" />
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="space-y-1.5">
                          <div className="h-3.5 w-12 bg-slate-200 dark:bg-slate-800 rounded-md ml-auto" />
                          <div className="h-2.5 w-10 bg-slate-100 dark:bg-slate-800/70 rounded-md ml-auto" />
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="h-3.5 w-10 bg-slate-200 dark:bg-slate-800 rounded-md ml-auto" />
                      </td>
                      <td className="py-4 px-5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <div className="h-7 w-16 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                          <div className="h-7 w-7 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                          <div className="h-7 w-7 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : paginatedGroups.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-sm text-slate-400">
                      Nenhum grupo encontrado com os filtros aplicados.
                    </td>
                  </tr>
                ) : (
                  paginatedGroups.map((group) => {
                    const statusStyle = getStatusStyle(group.status);
                    const ctr =
                      group.views > 0 ? ((group.clicks / group.views) * 100).toFixed(1) : '0.0';

                    return (
                      <tr
                        key={group.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/30 transition-all duration-200"
                      >
                        {/* Nome + Categoria + URL Truncada */}
                        <td className="py-4 px-5 max-w-[260px]">
                          <div className="flex items-center gap-3 min-w-[210px]">
                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#0A1128] flex items-center justify-center text-xl shrink-0 border border-slate-200/60 dark:border-slate-800">
                              {group.emoji}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="font-bold text-slate-900 dark:text-white truncate">
                                {group.name}
                              </p>
                              <p className="text-xs text-slate-400 truncate">
                                {group.category} • {group.inviteUrl.replace('https://', '')}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Plataforma */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${getPlatformStyle(
                              group.platform,
                            )}`}
                          >
                            {group.platform}
                          </span>
                        </td>

                        {/* Estado */}
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border whitespace-nowrap ${statusStyle.badge}`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${statusStyle.dot}`}
                            />
                            {group.status}
                          </span>
                        </td>

                        {/* Visualizações */}
                        <td className="py-4 px-4 text-right font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap">
                          {formatCompact(group.views)}
                        </td>

                        {/* Cliques + CTR */}
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <p className="font-bold text-slate-900 dark:text-white">
                            {formatCompact(group.clicks)}
                          </p>
                          <p className="text-[11px] text-emerald-500 font-semibold">{ctr}% CTR</p>
                        </td>

                        {/* Partilhas */}
                        <td className="py-4 px-4 text-right font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {formatCompact(group.shares)}
                        </td>

                        {/* Ações */}
                        <td className="py-4 px-5 text-right whitespace-nowrap">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => openFixLinkModal(group)}
                              title="Editar / Atualizar link de convite"
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                                group.status === 'Link Quebrado'
                                  ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
                                  : 'bg-slate-100 dark:bg-[#0A1128] hover:bg-[#2563EB] hover:text-white text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              <Edit3 className="w-3.5 h-3.5 shrink-0" />
                              <span>{group.status === 'Link Quebrado' ? 'Corrigir' : 'Link'}</span>
                            </button>

                            <button
                              onClick={() => handleRecheckLink(group)}
                              title="Verificar saúde do link agora"
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#0A1128] hover:text-[#2563EB] text-slate-500 dark:text-slate-400 transition-colors shrink-0 cursor-pointer"
                            >
                              <RefreshCw
                                className={`w-3.5 h-3.5 ${
                                  checkingGroupId === group.id ? 'animate-spin text-[#2563EB]' : ''
                                }`}
                              />
                            </button>

                            <button
                              onClick={() => handleToggleVisibility(group)}
                              title={
                                group.status === 'Ativo'
                                  ? 'Ocultar do feed principal'
                                  : 'Publicar no feed principal'
                              }
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#0A1128] hover:text-emerald-500 text-slate-500 dark:text-slate-400 transition-colors shrink-0 cursor-pointer"
                            >
                              <Power className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* =================================================================
                  RODAPÉ DA TABELA: CONTADOR, ITENS POR PÁGINA & PAGINAÇÃO
              ================================================================= */}
          <div className="px-4 sm:px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0A1128]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Esquerda: Contador + Seletor de Itens por Página */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span>
                Mostrando{' '}
                <strong className="text-slate-800 dark:text-slate-200">
                  {filteredGroups.length === 0 ? 0 : (safeCurrentPage - 1) * itemsPerPage + 1}
                </strong>
                –
                <strong className="text-slate-800 dark:text-slate-200">
                  {Math.min(safeCurrentPage * itemsPerPage, filteredGroups.length)}
                </strong>{' '}
                de{' '}
                <strong className="text-slate-800 dark:text-slate-200">
                  {filteredGroups.length}
                </strong>{' '}
                grupos
              </span>

              <div className="flex items-center gap-1.5">
                <span>Por página:</span>
                <select
                  value={itemsPerPage}
                  onChange={(e) => handleItemsPerPageChange(Number(e.target.value))}
                  aria-label="Itens por página"
                  className="px-2 py-1 rounded-lg bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#2563EB] cursor-pointer"
                >
                  <option value={5}>5</option>
                  <option value={8}>8</option>
                  <option value={12}>12</option>
                </select>
              </div>
            </div>

            {/* Direita: Botões de Paginação */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <button
                onClick={() => handlePageChange(safeCurrentPage - 1)}
                disabled={safeCurrentPage === 1 || isTableLoading}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-[#2563EB] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Anterior</span>
              </button>

              {pageNumbers.map((page, index) =>
                page === 'ellipsis' ? (
                  <span
                    key={`ellipsis-${index}`}
                    className="px-2 py-1 text-xs font-bold text-slate-400 select-none"
                  >
                    ...
                  </span>
                ) : (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    disabled={isTableLoading}
                    className={`w-8 h-8 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      safeCurrentPage === page
                        ? 'bg-[#2563EB] text-white shadow-sm shadow-blue-600/25'
                        : 'bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#2563EB]'
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              <button
                onClick={() => handlePageChange(safeCurrentPage + 1)}
                disabled={safeCurrentPage === totalPages || isTableLoading}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-[#2563EB] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">Próximo</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>
      </main>

      <nav className="hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 flex items-center justify-around">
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

      {/* MODAL: ATUALIZAR & VALIDAR LINK DO GRUPO */}
      {editingGroup && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{editingGroup.emoji}</span>
                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    Atualizar Link de Convite
                  </h3>
                  <p className="text-xs text-slate-400">{editingGroup.name}</p>
                </div>
              </div>
              <button
                onClick={() => setEditingGroup(null)}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {editingGroup.brokenReason && (
              <div className="mt-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{editingGroup.brokenReason}</span>
              </div>
            )}

            <form onSubmit={handleSaveNewLink} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                  Novo Link Oficial ({editingGroup.platform})
                </label>
                <input
                  type="url"
                  required
                  value={newInviteUrl}
                  onChange={(e) => {
                    setNewInviteUrl(e.target.value);
                    setUrlError('');
                  }}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                />
                {urlError && (
                  <p className="text-xs font-semibold text-rose-500 mt-1.5">{urlError}</p>
                )}
              </div>

              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#2563EB] shrink-0" />
                <span>
                  Validaremos o domínio e o status do convite antes de reexibir o grupo no feed
                  principal.
                </span>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingGroup(null)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isValidatingLink}
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold shadow-lg shadow-blue-600/25 flex items-center gap-2 cursor-pointer"
                >
                  {isValidatingLink ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      Validando Link...
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Validar e Republicar
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* TOAST FEEDBACK FLUTUANTE  */}
      {toastMsg && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-2xl border border-slate-700 dark:border-slate-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}
    </>
  );
}
