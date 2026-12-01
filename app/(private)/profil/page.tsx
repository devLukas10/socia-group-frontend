"use client"
import React, { useState, useRef } from 'react';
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
  CheckCircle2,
  Edit3,
  Save,
  Camera,
  MapPin,
  Globe,
  Link2,
  Eye,
  MousePointerClick,
  Share2,
  BadgeCheck,
  Tag,
  ExternalLink,
} from 'lucide-react';

// ============================================================================
// TIPOS E DADOS INICIAIS DO PERFIL
// ============================================================================
interface PublishedGroupSummary {
  id: string;
  name: string;
  platform: 'WhatsApp' | 'Telegram' | 'Discord' | 'Facebook';
  category: string;
  emoji: string;
  views: number;
  clicks: number;
  inviteUrl: string;
}

const INITIAL_PUBLISHED_GROUPS: PublishedGroupSummary[] = [
  {
    id: 'pg-1',
    name: 'Devs FullStack & IA Lusofonia',
    platform: 'WhatsApp',
    category: 'Tecnologia & Dev',
    emoji: '💻',
    views: 18420,
    clicks: 4910,
    inviteUrl: 'https://chat.whatsapp.com/DevsFullStackLusofonia',
  },
  {
    id: 'pg-2',
    name: 'UI/UX Design & Figma Comunidade',
    platform: 'Discord',
    category: 'Tecnologia & Dev',
    emoji: '🎨',
    views: 9420,
    clicks: 2150,
    inviteUrl: 'https://discord.gg/uiux-figma-comunidade',
  },
  {
    id: 'pg-3',
    name: 'Vagas Remotas Tech & Design',
    platform: 'WhatsApp',
    category: 'Tecnologia & Dev',
    emoji: '🌍',
    views: 41200,
    clicks: 14900,
    inviteUrl: 'https://chat.whatsapp.com/VagasRemotasTech2026',
  },
];

const AVAILABLE_INTERESTS = [
  '💻 Tecnologia & Dev',
  '🚀 Negócios',
  '🏷️ Ofertas',
  '🎮 Games',
  '⚽ Esportes',
  '📚 Educação',
];

function formatCompact(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace('.', ',')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace('.', ',')}k`;
  return String(num);
}

// ============================================================================
// COMPONENTE PRINCIPAL: PÁGINA DE PERFIL EDITÁVEL
// ============================================================================
export default function App() {
  // Layout & Tema
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('perfil');

  // Modo de Edição vs Visualização
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Dados do Perfil (Estado salvo)
  const [profile, setProfile] = useState({
    name: 'Mariana Silva',
    handle: '@mariana.dev',
    role: 'Engenheira de Software & Curadora de Comunidades',
    location: 'Luanda, Angola',
    website: 'https://marianasilva.dev',
    bio: 'Administradora de comunidades técnicas e criadora de conteúdo sobre desenvolvimento web, arquitetura e produtividade. Ajudo criadores a conectarem pessoas reais.',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80',
    interests: ['💻 Tecnologia & Dev', '🚀 Negócios', '📚 Educação'],
  });

  // Rascunho para edição segura (permite cancelar sem perder dados originais)
  const [draft, setDraft] = useState(profile);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notifyToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleStartEdit = () => {
    setDraft({
      ...profile,
      interests: [...profile.interests],
    });
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setDraft({
      ...profile,
      interests: [...profile.interests],
    });
    setIsEditing(false);
    notifyToast('Edição cancelada.');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setProfile({
        ...draft,
        name: draft.name.trim() || profile.name,
        handle: draft.handle.trim().startsWith('@')
          ? draft.handle.trim()
          : `@${draft.handle.trim()}`,
        role: draft.role.trim(),
        location: draft.location.trim(),
        website: draft.website.trim(),
        bio: draft.bio.trim(),
      });
      setIsEditing(false);
      notifyToast('Perfil atualizado com sucesso!');
    } catch {
      notifyToast('Não foi possível salvar o perfil.');
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      notifyToast('Selecione uma imagem válida (PNG, JPG ou WEBP).');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      notifyToast('A imagem deve ter no máximo 3MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, avatar: reader.result as string }));
        notifyToast('Foto de perfil carregada!');
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleDraftInterest = (item: string) => {
    setDraft((prev) => ({
      ...prev,
      interests: prev.interests.includes(item)
        ? prev.interests.filter((i) => i !== item)
        : [...prev.interests, item],
    }));
  };

  const totalViews = INITIAL_PUBLISHED_GROUPS.reduce((acc, g) => acc + g.views, 0);
  const totalClicks = INITIAL_PUBLISHED_GROUPS.reduce((acc, g) => acc + g.clicks, 0);
  const ctr = totalViews > 0 ? ((totalClicks / totalViews) * 100).toFixed(1) : '0.0';

  const sidebarItems = [
    { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: INITIAL_PUBLISHED_GROUPS.length },
    { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: 'Live' },
    { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: 2 },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: null },
  ];

  const activeData = isEditing ? draft : profile;

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0A1128] text-slate-900 dark:text-slate-100 flex transition-colors duration-300 font-sans pb-20 lg:pb-0">
        
        {/* =====================================================================
            SIDEBAR DO DASHBOARD (DESKTOP)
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
                      notifyToast(`Abrindo ${item.label}...`);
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
                  <BadgeCheck className="w-4 h-4" />
                  <span>Curador Verificado</span>
                </div>
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  Seu perfil público exibe seus grupos ativos e métricas de confiança.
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
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{profile.name}</p>
                  <p className="text-xs text-slate-400">{profile.handle}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            CONTEÚDO PRINCIPAL (HEADER + PÁGINA DE PERFIL EDITÁVEL)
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
                  placeholder="Buscar grupos do perfil..."
                  onChange={(e) => {
                    if (e.target.value.trim()) {
                      notifyToast(`Buscando "${e.target.value.trim()}"...`);
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] border border-transparent focus:border-[#2563EB] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-all"
                />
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
                onClick={() => notifyToast('Você tem 2 notificações não lidas.')}
                aria-label="Notificações"
                className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-[#0F172A] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800 transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  2
                </span>
              </button>

              <div className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl bg-slate-100 dark:bg-[#0F172A] border border-slate-200/60 dark:border-slate-800">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover"
                />
                <div className="hidden md:block text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-none">
                    {profile.name}
                  </p>
                  <p className="text-[10px] text-emerald-500 font-semibold mt-0.5">● Ativa</p>
                </div>
              </div>
            </div>
          </header>

          {/* ===================================================================
              CORPO DA PÁGINA DE PERFIL
          =================================================================== */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
            
            {/* Card Principal de Perfil + Botão Editar / Salvar */}
            <section className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
              {/* Banner Superior */}
              <div className="h-28 sm:h-36 bg-gradient-to-r from-[#0A1128] via-[#1E3A8A] to-[#2563EB]" />

              <div className="px-5 sm:px-8 pb-6 sm:pb-8">
                {/* Avatar e Ações de Edição */}
                <div className="-mt-14 sm:-mt-16 mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0">
                    <img
                      src={activeData.avatar}
                      alt={activeData.name}
                      className="w-full h-full rounded-2xl object-cover ring-4 ring-white dark:ring-[#0F172A] shadow-lg"
                    />
                    {isEditing && (
                      <>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          title="Alterar foto de perfil"
                          className="absolute bottom-2 right-2 p-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white shadow-md transition-colors cursor-pointer"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarChange}
                          className="hidden"
                        />
                      </>
                    )}
                  </div>

                  {/* Botões Editar / Cancelar / Salvar */}
                  {!isEditing ? (
                    <button
                      type="button"
                      onClick={handleStartEdit}
                      className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-600/20 inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Editar Perfil</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <button
                        type="button"
                        onClick={handleCancelEdit}
                        className="px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        form="profileEditForm"
                        className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-600/25 inline-flex items-center gap-2 transition-all cursor-pointer"
                      >
                        <Save className="w-4 h-4" />
                        <span>Salvar Perfil</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Modo Visualização vs Modo Formulário Editável */}
                {!isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                          {profile.name}
                        </h1>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/10 text-[#2563EB] dark:text-blue-400">
                          <BadgeCheck className="w-3.5 h-3.5" /> Verificado
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                        {profile.handle} • {profile.role}
                      </p>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                      {profile.bio}
                    </p>

                    {/* Localização & Website */}
                    <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {profile.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                          {profile.location}
                        </span>
                      )}
                      {profile.website && (
                        <a
                          href={profile.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#2563EB] dark:text-blue-400 hover:underline"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          {profile.website.replace(/^https?:\/\//, '')}
                        </a>
                      )}
                    </div>

                    {/* Interesses */}
                    {profile.interests.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {profile.interests.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <form id="profileEditForm" onSubmit={handleSaveProfile} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Nome completo
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.name}
                          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Usuário (@)
                        </label>
                        <input
                          type="text"
                          required
                          value={draft.handle}
                          onChange={(e) => setDraft({ ...draft, handle: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-1">
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Cargo / Função
                        </label>
                        <input
                          type="text"
                          value={draft.role}
                          onChange={(e) => setDraft({ ...draft, role: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Localização
                        </label>
                        <input
                          type="text"
                          value={draft.location}
                          onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                          Link / Portfólio
                        </label>
                        <div className="relative">
                          <Link2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="url"
                            value={draft.website}
                            onChange={(e) => setDraft({ ...draft, website: e.target.value })}
                            className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                        Biografia
                      </label>
                      <textarea
                        rows={3}
                        maxLength={280}
                        value={draft.bio}
                        onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                        <Tag className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Áreas de interesse</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {AVAILABLE_INTERESTS.map((item) => {
                          const selected = draft.interests.includes(item);
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => toggleDraftInterest(item)}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                selected
                                  ? 'bg-[#2563EB]/15 border-[#2563EB] text-[#2563EB] dark:text-blue-300'
                                  : 'bg-slate-50 dark:bg-[#0A1128] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </section>

            {/* Métricas do Criador */}
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Visualizações nos Grupos</p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {formatCompact(totalViews)}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-[#2563EB] flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Cliques em "Juntar-se"</p>
                  <p className="text-2xl font-extrabold text-[#2563EB] dark:text-blue-400 mt-1">
                    {formatCompact(totalClicks)}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                  <MousePointerClick className="w-5 h-5" />
                </div>
              </div>

              <div className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">Taxa de Conversão (CTR)</p>
                  <p className="text-2xl font-extrabold text-emerald-500 mt-1">{ctr}%</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </div>
              </div>
            </section>

            {/* Comunidades Publicadas pelo Perfil */}
            <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Comunidades Publicadas ({INITIAL_PUBLISHED_GROUPS.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Grupos visíveis associados ao seu perfil no SociaGroup
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {INITIAL_PUBLISHED_GROUPS.map((grp) => (
                  <div
                    key={grp.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl shrink-0">{grp.emoji}</span>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                          {grp.name}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {grp.platform} • {grp.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 font-semibold">
                        {formatCompact(grp.clicks)} cliques
                      </span>
                      <a
                        href={grp.inviteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#2563EB] dark:text-blue-400 hover:underline"
                      >
                        <span>Abrir</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>

        {/* =====================================================================
            BARRA INFERIOR MOBILE
        ===================================================================== */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 flex items-center justify-around">
          {[
            { id: 'inicio', label: 'Início', icon: Home },
            { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
            { id: 'grupos', label: 'Grupos', icon: Users },
            { id: 'configuracoes', label: 'Config', icon: Settings },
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