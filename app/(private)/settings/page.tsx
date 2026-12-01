"use client"
import React, { useState } from 'react';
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
  User,
  ShieldCheck,
  Save,
} from 'lucide-react';

// ============================================================================
// COMPONENTE PRINCIPAL: TELA DE CONFIGURAÇÕES SIMPLES
// ============================================================================
export default function App() {
  // Layout & Tema
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState<string>('configuracoes');

  // Dados simples de perfil e preferências
  const [name, setName] = useState<string>('Mariana Silva');
  const [handle, setHandle] = useState<string>('@mariana.dev');
  const [email, setEmail] = useState<string>('mariana.silva@exemplo.com');
  const [bio, setBio] = useState<string>(
    'Administradora de comunidades e criadora de conteúdo sobre tecnologia e negócios.'
  );

  // Preferências de alertas e links
  const [alertBrokenLinks, setAlertBrokenLinks] = useState<boolean>(true);
  const [alertClickSpikes, setAlertClickSpikes] = useState<boolean>(true);
  const [autoHideBrokenGroup, setAutoHideBrokenGroup] = useState<boolean>(true);
  const [publicProfile, setPublicProfile] = useState<boolean>(true);

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notifyToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    notifyToast('Configurações salvas com sucesso!');
  };

  const sidebarItems = [
    { id: 'inicio', label: 'Início (Feed)', icon: Home, badge: null },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { id: 'grupos', label: 'Meus Grupos', icon: Users, badge: 6 },
    { id: 'analytics', label: 'Analytics & Cliques', icon: BarChart3, badge: 'Live' },
    { id: 'notificacoes', label: 'Notificações', icon: Bell, badge: 2 },
    { id: 'configuracoes', label: 'Configurações', icon: Settings, badge: null },
  ];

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
                      if (item.id !== 'configuracoes') {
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
                  <Settings className="w-3.5 h-3.5" />
                  <span>Preferências da Conta</span>
                </div>
                <p className="text-xs text-blue-100/80 leading-relaxed">
                  Ajuste seu perfil, alertas de convites e aparência do painel.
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
                  alt={name}
                  className="w-10 h-10 rounded-xl object-cover"
                />
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{name}</p>
                  <p className="text-xs text-slate-400">{handle}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            CONTEÚDO PRINCIPAL (HEADER + FORMULÁRIO SIMPLES DE CONFIGURAÇÕES)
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
                  placeholder="Buscar configuração..."
                  onChange={(e) => {
                    if (e.target.value.trim()) {
                      notifyToast(`Filtrando por "${e.target.value.trim()}"`);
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
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt={name}
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover"
                />
                <div className="hidden md:block text-left">
                  <p className="text-xs font-bold text-slate-900 dark:text-white leading-none">
                    {name}
                  </p>
                  <p className="text-[10px] text-emerald-500 font-semibold mt-0.5">● Ativa</p>
                </div>
              </div>
            </div>
          </header>

          {/* ===================================================================
              CORPO SIMPLES DE CONFIGURAÇÕES
          =================================================================== */}
          <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Configurações
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Gerencie suas informações básicas, aparência e alertas de grupos.
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-6">
              {/* Card 1: Perfil Básico */}
              <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <User className="w-4 h-4 text-[#2563EB]" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Perfil Básico
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Nome de exibição
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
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
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    E-mail para avisos
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    Bio curta
                  </label>
                  <textarea
                    rows={2}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </section>

              {/* Card 2: Alertas e Privacidade */}
              <section className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <ShieldCheck className="w-4 h-4 text-[#2563EB]" />
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Alertas & Privacidade
                  </h2>
                </div>

                <label className="flex items-center justify-between gap-4 py-1 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Avisar quando um link de convite quebrar
                    </p>
                    <p className="text-xs text-slate-400">
                      Receba alerta imediato se um grupo ficar inacessível.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={alertBrokenLinks}
                    onChange={(e) => setAlertBrokenLinks(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#2563EB] cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between gap-4 py-1 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Notificar picos de cliques em "Juntar-se"
                    </p>
                    <p className="text-xs text-slate-400">
                      Saiba quando seus grupos tiverem alta procura.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={alertClickSpikes}
                    onChange={(e) => setAlertClickSpikes(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#2563EB] cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between gap-4 py-1 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Ocultar automaticamente grupos com link quebrado
                    </p>
                    <p className="text-xs text-slate-400">
                      Remove do feed público até você atualizar o convite.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={autoHideBrokenGroup}
                    onChange={(e) => setAutoHideBrokenGroup(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#2563EB] cursor-pointer"
                  />
                </label>

                <label className="flex items-center justify-between gap-4 py-1 cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Perfil público no SociaGroup
                    </p>
                    <p className="text-xs text-slate-400">
                      Permite que membros vejam os grupos publicados por você.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={publicProfile}
                    onChange={(e) => setPublicProfile(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#2563EB] cursor-pointer"
                  />
                </label>
              </section>

              {/* Botão Salvar */}
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Configurações</span>
                </button>
              </div>
            </form>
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