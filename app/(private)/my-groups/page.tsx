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
  Plus,
  Layers,
  Eye,
  MousePointerClick,
  Share2,
  ExternalLink,
  RefreshCw,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  LayoutGrid,
  List,
  ShieldCheck,
  Power,
} from 'lucide-react';

// ============================================================================
// TIPOS E DADOS INICIAIS
// ============================================================================
type Platform = 'WhatsApp' | 'Telegram' | 'Discord' | 'Facebook';
type GroupStatus = 'Ativo' | 'Link Quebrado' | 'Em Revisão' | 'Oculto';
type Category =
  | 'Tecnologia & Dev'
  | 'Negócios'
  | 'Vendas & Ofertas'
  | 'Games'
  | 'Esportes'
  | 'Educação';

interface MyGroup {
  id: string;
  name: string;
  description: string;
  category: Category;
  platform: Platform;
  status: GroupStatus;
  emoji: string;
  inviteUrl: string;
  views: number;
  clicks: number;
  shares: number;
  updatedAt: string;
  brokenReason?: string;
}

const INITIAL_MY_GROUPS: MyGroup[] = [
  {
    id: 'mg-1',
    name: 'Devs FullStack & IA Lusofonia',
    description:
      'Troca de códigos, arquitetura cloud, vagas remotas e discussões práticas sobre React, Next.js, Node e IA.',
    category: 'Tecnologia & Dev',
    platform: 'WhatsApp',
    status: 'Ativo',
    emoji: '💻',
    inviteUrl: 'https://chat.whatsapp.com/DevsFullStackLusofonia',
    views: 18420,
    clicks: 4910,
    shares: 842,
    updatedAt: 'Hoje, 10:15',
  },
  {
    id: 'mg-2',
    name: 'Networking & Startups SaaS',
    description:
      'Comunidade para fundadores, product builders e empreendedores digitais partilharem métricas e feedbacks.',
    category: 'Negócios',
    platform: 'Telegram',
    status: 'Link Quebrado',
    emoji: '🚀',
    inviteUrl: 'https://t.me/+ConviteExpirado2026',
    views: 14250,
    clicks: 3120,
    shares: 510,
    updatedAt: 'Há 18 min',
    brokenReason: 'Link revogado ou expirado — ocultado automaticamente do feed principal.',
  },
  {
    id: 'mg-3',
    name: 'Bug de Preços & Cupons Tech',
    description:
      'Alertas rápidos de promoções em notebooks, smartphones, periféricos e cupons verificados.',
    category: 'Vendas & Ofertas',
    platform: 'Telegram',
    status: 'Ativo',
    emoji: '🏷️',
    inviteUrl: 'https://t.me/cupons_tech_oficiais',
    views: 32900,
    clicks: 11480,
    shares: 2390,
    updatedAt: 'Ontem, 19:40',
  },
  {
    id: 'mg-4',
    name: 'Arena FPS & Squad Ranked',
    description:
      'Salas de voz organizadas para partidas ranqueadas, treinos e campeonatos semanais da comunidade.',
    category: 'Games',
    platform: 'Discord',
    status: 'Link Quebrado',
    emoji: '🎮',
    inviteUrl: 'https://discord.gg/arena-fps-squad',
    views: 15800,
    clicks: 4230,
    shares: 615,
    updatedAt: 'Há 45 min',
    brokenReason: 'Convite pausado ou sem usos restantes — atualize o link para republicar.',
  },
  {
    id: 'mg-5',
    name: 'UI/UX Design & Figma Comunidade',
    description:
      'Revisão de portfólios, design systems, componentes no Figma e oportunidades para designers.',
    category: 'Tecnologia & Dev',
    platform: 'Discord',
    status: 'Em Revisão',
    emoji: '🎨',
    inviteUrl: 'https://discord.gg/uiux-figma-comunidade',
    views: 9420,
    clicks: 2150,
    shares: 340,
    updatedAt: 'Há 5 min',
  },
  {
    id: 'mg-6',
    name: 'Resenha Futebol & Esportes 24h',
    description:
      'Debates esportivos, resultados ao vivo, análises táticas e cobertura das principais ligas.',
    category: 'Esportes',
    platform: 'WhatsApp',
    status: 'Oculto',
    emoji: '⚽',
    inviteUrl: 'https://chat.whatsapp.com/ResenhaEsportes24h',
    views: 21500,
    clicks: 5890,
    shares: 1120,
    updatedAt: 'Há 2 dias',
  },
];

const EMOJI_OPTIONS = ['🚀', '💻', '🏷️', '🎮', '⚽', '📚', '💼', '🔥'];

// ============================================================================
// FUNÇÕES AUXILIARES DE FORMATAÇÃO E VALIDAÇÃO
// ============================================================================
function formatCompact(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace('.', ',')}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1).replace('.', ',')}k`;
  return String(value);
}

function validatePlatformUrl(platform: Platform, url: string): { ok: boolean; error?: string } {
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:') {
      return { ok: false, error: 'O link de convite deve usar https://.' };
    }
    const host = parsed.hostname.toLowerCase();
    const allowedDomains: Record<Platform, string[]> = {
      WhatsApp: ['chat.whatsapp.com', 'whatsapp.com', 'www.whatsapp.com'],
      Telegram: ['t.me', 'telegram.me', 'telegram.dog'],
      Discord: ['discord.gg', 'discord.com', 'www.discord.com'],
      Facebook: ['facebook.com', 'www.facebook.com', 'm.facebook.com', 'fb.com'],
    };

    const matches = allowedDomains[platform].some(
      (domain) => host === domain || host.endsWith(`.${domain}`)
    );

    if (!matches) {
      return {
        ok: false,
        error: `Para ${platform}, informe um domínio oficial (${allowedDomains[platform][0]}).`,
      };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: 'Insira uma URL válida (ex: https://chat.whatsapp.com/...).' };
  }
}

// ============================================================================
// COMPONENTE PRINCIPAL: MEUS GRUPOS (COM SIDEBAR & HEADER DO DASHBOARD)
// ============================================================================
export default function App() {
  // Layout & Tema
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('grupos');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Estado dos Grupos & Filtros
  const [groups, setGroups] = useState<MyGroup[]>(INITIAL_MY_GROUPS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'Todos' | GroupStatus>('Todos');
  const [platformFilter, setPlatformFilter] = useState<'Todas' | Platform>('Todas');

  // Notificações & Feedback
  const [notifOpen, setNotifOpen] = useState<boolean>(false);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal Criar / Editar Grupo
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [formName, setFormName] = useState<string>('');
  const [formDescription, setFormDescription] = useState<string>('');
  const [formPlatform, setFormPlatform] = useState<Platform>('WhatsApp');
  const [formCategory, setFormCategory] = useState<Category>('Tecnologia & Dev');
  const [formEmoji, setFormEmoji] = useState<string>('🚀');
  const [formInviteUrl, setFormInviteUrl] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);

  const notifyToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Resumo de contadores do criador
  const summary = useMemo(() => {
    const total = groups.length;
    const active = groups.filter((g) => g.status === 'Ativo').length;
    const broken = groups.filter((g) => g.status === 'Link Quebrado').length;
    const totalClicks = groups.reduce((acc, g) => acc + g.clicks, 0);
    return { total, active, broken, totalClicks };
  }, [groups]);

  // Grupos filtrados
  const filteredGroups = useMemo(() => {
    return groups.filter((g) => {
      const matchStatus = statusFilter === 'Todos' || g.status === statusFilter;
      const matchPlatform = platformFilter === 'Todas' || g.platform === platformFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        g.name.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.platform.toLowerCase().includes(q);
      return matchStatus && matchPlatform && matchSearch;
    });
  }, [groups, statusFilter, platformFilter, searchQuery]);

  // Abrir modal para criar novo grupo
  const handleOpenCreate = () => {
    setEditingGroupId(null);
    setFormName('');
    setFormDescription('');
    setFormPlatform('WhatsApp');
    setFormCategory('Tecnologia & Dev');
    setFormEmoji('🚀');
    setFormInviteUrl('');
    setFormError('');
    setModalOpen(true);
  };

  // Abrir modal para editar / corrigir link de grupo existente
  const handleOpenEdit = (group: MyGroup) => {
    setEditingGroupId(group.id);
    setFormName(group.name);
    setFormDescription(group.description);
    setFormPlatform(group.platform);
    setFormCategory(group.category);
    setFormEmoji(group.emoji);
    setFormInviteUrl(group.inviteUrl);
    setFormError('');
    setModalOpen(true);
  };

  // Salvar novo grupo ou atualização de link
  const handleSaveGroup = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const cleanName = formName.trim();
    const cleanDesc = formDescription.trim();
    const cleanUrl = formInviteUrl.trim();

    if (cleanName.length < 3) {
      setFormError('Informe um nome com pelo menos 3 caracteres.');
      return;
    }

    if (cleanDesc.length < 10) {
      setFormError('Descreva brevemente o grupo (mínimo de 10 caracteres).');
      return;
    }

    const validation = validatePlatformUrl(formPlatform, cleanUrl);
    if (!validation.ok) {
      setFormError(validation.error || 'Link de convite inválido.');
      return;
    }

    setIsSaving(true);

    setTimeout(() => {
      try {
        if (editingGroupId) {
          setGroups((prev) =>
            prev.map((item) =>
              item.id === editingGroupId
                ? {
                    ...item,
                    name: cleanName,
                    description: cleanDesc,
                    platform: formPlatform,
                    category: formCategory,
                    emoji: formEmoji,
                    inviteUrl: cleanUrl,
                    status: 'Ativo',
                    brokenReason: undefined,
                    updatedAt: 'Agora mesmo',
                  }
                : item
            )
          );
          notifyToast(`"${cleanName}" atualizado e ativo no feed.`);
        } else {
          const created: MyGroup = {
            id: `mg-${Date.now()}`,
            name: cleanName,
            description: cleanDesc,
            category: formCategory,
            platform: formPlatform,
            status: 'Ativo',
            emoji: formEmoji,
            inviteUrl: cleanUrl,
            views: 1,
            clicks: 0,
            shares: 0,
            updatedAt: 'Agora mesmo',
          };
          setGroups((prev) => [created, ...prev]);
          notifyToast(`Grupo "${cleanName}" publicado com sucesso!`);
        }
        setModalOpen(false);
      } catch {
        setFormError('Não foi possível salvar as alterações. Tente novamente.');
      } finally {
        setIsSaving(false);
      }
    }, 550);
  };

  // Revalidar saúde do link
  const handleCheckLink = (group: MyGroup) => {
    setCheckingId(group.id);
    setTimeout(() => {
      const check = validatePlatformUrl(group.platform, group.inviteUrl);
      setGroups((prev) =>
        prev.map((item) => {
          if (item.id !== group.id) return item;
          if (!check.ok || item.status === 'Link Quebrado') {
            return {
              ...item,
              status: 'Link Quebrado',
              updatedAt: 'Agora mesmo',
              brokenReason:
                check.error || 'Convite inválido ou expirado — clique em Editar Link para corrigir.',
            };
          }
          return {
            ...item,
            status: 'Ativo',
            brokenReason: undefined,
            updatedAt: 'Agora mesmo',
          };
        })
      );
      setCheckingId(null);
      notifyToast(`Link de "${group.name}" verificado.`);
    }, 550);
  };

  // Alternar visibilidade Ativo <-> Oculto
  const handleToggleStatus = (group: MyGroup) => {
    const nextStatus: GroupStatus = group.status === 'Ativo' ? 'Oculto' : 'Ativo';
    setGroups((prev) =>
      prev.map((item) =>
        item.id === group.id ? { ...item, status: nextStatus, updatedAt: 'Agora mesmo' } : item
      )
    );
    notifyToast(
      nextStatus === 'Ativo'
        ? `"${group.name}" está visível no feed.`
        : `"${group.name}" foi ocultado do feed.`
    );
  };

  // Excluir grupo
  const handleDeleteGroup = (group: MyGroup) => {
    setGroups((prev) => prev.filter((item) => item.id !== group.id));
    notifyToast(`Grupo "${group.name}" removido.`);
  };

  // Copiar convite
  const handleCopyInvite = (group: MyGroup) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(group.inviteUrl).catch(() => {});
    }
    setCopiedId(group.id);
    notifyToast('Link de convite copiado!');
    setTimeout(() => setCopiedId(null), 1800);
  };

  // Badges de Plataforma & Estado
  const getPlatformBadge = (platform: Platform) => {
    const map: Record<Platform, string> = {
      WhatsApp: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      Telegram: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
      Discord: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
      Facebook: 'bg-blue-600/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
    };
    return map[platform];
  };

  const getStatusBadge = (status: GroupStatus) => {
    const map: Record<GroupStatus, { style: string; dot: string }> = {
      Ativo: {
        style: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        dot: 'bg-emerald-500',
      },
      'Link Quebrado': {
        style: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
        dot: 'bg-rose-500 animate-pulse',
      },
      'Em Revisão': {
        style: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
        dot: 'bg-amber-500',
      },
      Oculto: {
        style: 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30',
        dot: 'bg-slate-400',
      },
    };
    return map[status];
  };

  const sidebarItems = [
    { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: groups.length },
    { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: null },
    { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: summary.broken || null },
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
            {/* Marca */}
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
                aria-label={sidebarCollapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="w-4 h-4" />
                ) : (
                  <ChevronLeft className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Links de Navegação */}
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
                      if (item.id !== 'grupos') {
                        notifyToast(`Navegando para ${item.label}...`);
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

          {/* Rodapé da Sidebar */}
          <div className="p-3 border-t border-slate-100 dark:border-slate-800/80">
            {!sidebarCollapsed ? (
              <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] text-white">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-300 mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Validação Ativa</span>
                </div>
                <p className="text-xs text-blue-100/80 leading-relaxed mb-3">
                  Links quebrados saem do feed principal até serem atualizados.
                </p>
                <button
                  type="button"
                  onClick={handleOpenCreate}
                  className="w-full py-2 px-3 rounded-xl bg-white text-[#0A1128] text-xs font-bold hover:bg-blue-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Novo Grupo</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenCreate}
                title="Novo Grupo"
                className="w-full py-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white flex items-center justify-center shadow-md cursor-pointer"
              >
                <Plus className="w-5 h-5" />
              </button>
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
            CONTEÚDO PRINCIPAL (HEADER DO DASHBOARD + MEUS GRUPOS)
        ===================================================================== */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* HEADER DO DASHBOARD (PESQUISA, INÍCIO, TEMA, NOTIFICAÇÕES, PERFIL) */}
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
                  placeholder="Pesquisar nos meus grupos..."
                  className="w-full pl-10 pr-8 py-2 sm:py-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] border border-transparent focus:border-[#2563EB] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpar pesquisa"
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

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen(!notifOpen)}
                  aria-label="Notificações"
                  className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  {summary.broken > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                      {summary.broken}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2.5 w-80 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 shadow-2xl z-40 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Alertas dos Grupos
                      </span>
                      <button
                        type="button"
                        onClick={() => setNotifOpen(false)}
                        className="text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      Você possui{' '}
                      <strong className="text-rose-500">{summary.broken} grupo(s)</strong> com link
                      quebrado fora do feed principal.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatusFilter('Link Quebrado');
                        setNotifOpen(false);
                      }}
                      className="w-full py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      Ver links quebrados
                    </button>
                  </div>
                )}
              </div>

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
              CORPO DA PÁGINA MEUS GRUPOS
          =================================================================== */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
            
            {/* Cabeçalho da Seção */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Meus Grupos
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Publique novos grupos, valide convites e acompanhe o engajamento das suas comunidades.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                {/* Alternador Grid / Tabela */}
                <div className="inline-flex rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Visualização em grade"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'grid'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    aria-label="Visualização em lista"
                    className={`p-2 rounded-lg transition-colors cursor-pointer ${
                      viewMode === 'table'
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleOpenCreate}
                  className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Novo Grupo</span>
                </button>
              </div>
            </div>

            {/* Mini Cards de Resumo */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-400">Total de Grupos</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {summary.total}
                </p>
              </div>
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-400">Ativos no Feed</p>
                <p className="text-2xl font-extrabold text-emerald-500 mt-1">{summary.active}</p>
              </div>
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-400">Links Quebrados</p>
                <p className="text-2xl font-extrabold text-rose-500 mt-1">{summary.broken}</p>
              </div>
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4">
                <p className="text-xs font-semibold text-slate-400">Cliques Totais</p>
                <p className="text-2xl font-extrabold text-[#2563EB] dark:text-blue-400 mt-1">
                  {formatCompact(summary.totalClicks)}
                </p>
              </div>
            </div>

            {/* Barra de Filtros por Estado e Plataforma */}
            <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                {(['Todos', 'Ativo', 'Link Quebrado', 'Em Revisão', 'Oculto'] as const).map(
                  (st) => {
                    const active = statusFilter === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                          active
                            ? 'bg-[#2563EB] text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  }
                )}
              </div>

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
            </div>

            {/* Conteúdo: Grade de Cards ou Tabela */}
            {filteredGroups.length === 0 ? (
              <div className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-3">
                <p className="text-base font-bold text-slate-900 dark:text-white">
                  Nenhum grupo encontrado
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Ajuste os filtros ou cadastre um novo grupo para começar a divulgar.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatusFilter('Todos');
                    setPlatformFilter('Todas');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-bold cursor-pointer"
                >
                  Limpar filtros
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredGroups.map((group) => {
                  const st = getStatusBadge(group.status);
                  const ctr =
                    group.views > 0 ? ((group.clicks / group.views) * 100).toFixed(1) : '0.0';

                  return (
                    <article
                      key={group.id}
                      className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between shadow-sm hover:border-[#2563EB]/60 transition-all"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-[#0A1128] flex items-center justify-center text-2xl shrink-0 border border-slate-200/60 dark:border-slate-800">
                              {group.emoji}
                            </div>
                            <div className="min-w-0">
                              <h2 className="font-bold text-base text-slate-900 dark:text-white truncate">
                                {group.name}
                              </h2>
                              <p className="text-xs text-slate-400 truncate">{group.category}</p>
                            </div>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${st.style}`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                            {group.status}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${getPlatformBadge(
                              group.platform
                            )}`}
                          >
                            {group.platform}
                          </span>
                          <span className="text-[11px] text-slate-400">
                            Atualizado: {group.updatedAt}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2 mb-3">
                          {group.description}
                        </p>

                        {group.brokenReason && (
                          <div className="mb-3 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-600 dark:text-rose-300 flex items-start gap-2">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{group.brokenReason}</span>
                          </div>
                        )}
                      </div>

                      <div>
                        {/* Métricas do Grupo */}
                        <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 dark:border-slate-800/80 text-center mb-3.5">
                          <div>
                            <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                              <Eye className="w-3 h-3" /> Views
                            </p>
                            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                              {formatCompact(group.views)}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                              <MousePointerClick className="w-3 h-3" /> Cliques
                            </p>
                            <p className="text-sm font-extrabold text-[#2563EB] dark:text-blue-400">
                              {formatCompact(group.clicks)}{' '}
                              <span className="text-[10px] text-emerald-500">({ctr}%)</span>
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
                              <Share2 className="w-3 h-3" /> Partilhas
                            </p>
                            <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                              {formatCompact(group.shares)}
                            </p>
                          </div>
                        </div>

                        {/* Ações */}
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(group)}
                            className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                              group.status === 'Link Quebrado'
                                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                                : 'bg-[#2563EB] hover:bg-blue-700 text-white'
                            }`}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>
                              {group.status === 'Link Quebrado' ? 'Corrigir Link' : 'Editar'}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCheckLink(group)}
                            title="Revalidar link"
                            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:text-[#2563EB] transition-colors cursor-pointer"
                          >
                            <RefreshCw
                              className={`w-4 h-4 ${
                                checkingId === group.id ? 'animate-spin text-[#2563EB]' : ''
                              }`}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleCopyInvite(group)}
                            title="Copiar link de convite"
                            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:text-[#2563EB] transition-colors cursor-pointer"
                          >
                            {copiedId === group.id ? (
                              <Check className="w-4 h-4 text-emerald-500" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleStatus(group)}
                            title={group.status === 'Ativo' ? 'Ocultar grupo' : 'Ativar grupo'}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:text-amber-500 transition-colors cursor-pointer"
                          >
                            <Power className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDeleteGroup(group)}
                            title="Excluir grupo"
                            className="p-2 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 hover:text-rose-500 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto">
                <table className="w-full min-w-[720px] text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/70 dark:bg-[#0A1128]/50">
                      <th className="py-3.5 px-5">Grupo</th>
                      <th className="py-3.5 px-4">Plataforma</th>
                      <th className="py-3.5 px-4">Estado</th>
                      <th className="py-3.5 px-4 text-right">Views</th>
                      <th className="py-3.5 px-4 text-right">Cliques</th>
                      <th className="py-3.5 px-5 text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {filteredGroups.map((group) => {
                      const st = getStatusBadge(group.status);
                      return (
                        <tr key={group.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">{group.emoji}</span>
                              <div>
                                <p className="font-bold text-slate-900 dark:text-white">{group.name}</p>
                                <p className="text-xs text-slate-400">{group.category}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getPlatformBadge(
                                group.platform
                              )}`}
                            >
                              {group.platform}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${st.style}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                              {group.status}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-right font-semibold">
                            {formatCompact(group.views)}
                          </td>
                          <td className="py-3.5 px-4 text-right font-bold text-[#2563EB] dark:text-blue-400">
                            {formatCompact(group.clicks)}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(group)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-bold hover:bg-blue-700 cursor-pointer"
                              >
                                Editar
                              </button>
                              <a
                                href={group.inviteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Abrir convite"
                                className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#0A1128] text-slate-500 hover:text-[#2563EB]"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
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
            { id: 'notificacoes', label: 'Alertas', icon: Bell, badge: summary.broken },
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
            MODAL: CRIAR / EDITAR GRUPO & VALIDAR LINK
        ===================================================================== */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                  {editingGroupId ? 'Editar Grupo & Link' : 'Publicar Novo Grupo'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-600 dark:text-rose-300 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleSaveGroup} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nome do Grupo
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Ex: Comunidade Next.js & Firebase"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Plataforma
                    </label>
                    <select
                      value={formPlatform}
                      onChange={(e) => setFormPlatform(e.target.value as Platform)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB] cursor-pointer"
                    >
                      <option value="WhatsApp">WhatsApp</option>
                      <option value="Telegram">Telegram</option>
                      <option value="Discord">Discord</option>
                      <option value="Facebook">Facebook</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Categoria
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as Category)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB] cursor-pointer"
                    >
                      <option value="Tecnologia & Dev">Tecnologia & Dev</option>
                      <option value="Negócios">Negócios</option>
                      <option value="Vendas & Ofertas">Vendas & Ofertas</option>
                      <option value="Games">Games</option>
                      <option value="Esportes">Esportes</option>
                      <option value="Educação">Educação</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Ícone do Grupo
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {EMOJI_OPTIONS.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setFormEmoji(em)}
                        className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-all cursor-pointer ${
                          formEmoji === em
                            ? 'bg-[#2563EB] text-white shadow-sm'
                            : 'bg-slate-100 dark:bg-[#0A1128] hover:bg-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Link de Convite Oficial
                  </label>
                  <input
                    type="url"
                    required
                    value={formInviteUrl}
                    onChange={(e) => setFormInviteUrl(e.target.value)}
                    placeholder="https://chat.whatsapp.com/..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Descrição
                  </label>
                  <textarea
                    rows={3}
                    required
                    maxLength={200}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Explique o tema e as regras da comunidade..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div className="flex items-center justify-end gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-bold shadow-lg shadow-blue-600/25 flex items-center gap-2 cursor-pointer"
                  >
                    {isSaving ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Validando...</span>
                      </>
                    ) : (
                      <span>{editingGroupId ? 'Salvar e Republicar' : 'Publicar Grupo'}</span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* =====================================================================
            TOAST FLUTUANTE
        ===================================================================== */}
        {toastMessage && (
          <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-2xl border border-slate-700 dark:border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}