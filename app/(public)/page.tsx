"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Sun,
  Moon,
  Plus,
  Users,
  Compass,
  SlidersHorizontal,
  Loader2,
  CheckCircle2,
  Bell,
} from "lucide-react";
import { INITIAL_GROUPS } from "@/data/mockGroups";
import {
  AuthorProfile,
  Category,
  Platform,
  SocialGroup,
} from "@/types/group";
import { GroupCard } from "@/components/Cards/GroupCard";
import { GroupCardSkeleton } from "@/components/Skeleton/GroupCardSkeleton";
import { GroupDetailModal } from "@/components/GroupDetailModal";
import { ProfileModal } from "@/components/ProfileModal";
import { CreateGroupModal } from "@/components/CreateGroupModal";
import { ScrollToTopButton } from "@/components/Button/ScrollToTopButton";
import { NotificationSection } from "@/components/NotificationSection";

const PAGE_SIZE = 6;

const PLATFORMS: { id: "all" | Platform; label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "whatsapp", label: "WhatsApp" },
  { id: "telegram", label: "Telegram" },
  { id: "discord", label: "Discord" },
  { id: "facebook", label: "Facebook" },
];

const CATEGORIES: ("Todas" | Category)[] = [
  "Todas",
  "Tecnologia & Dev",
  "Negócios & Marketing",
  "Design & UI/UX",
  "Games & eSports",
  "Finanças & Investimentos",
  "Estudos & Idiomas",
];

export default function HomePage() {
  // Tema Light / Dark
  const [darkMode, setDarkMode] = useState(false);

  // Estado dos grupos
  const [groups, setGroups] = useState<SocialGroup[]>(INITIAL_GROUPS);
  const [isInitialLoading, setIsInitialLoading] = useState(true);

  // Filtros
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<"all" | Platform>(
    "all"
  );
  const [selectedCategory, setSelectedCategory] = useState<"Todas" | Category>(
    "Todas"
  );
  const [sortBy, setSortBy] = useState<"popular" | "recent">("popular");

  // Paginação / Infinite Auto-Load
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isFetchingMore, setIsFetchingMore] = useState(false);
  const loadMoreTriggerRef = useRef<HTMLDivElement | null>(null);

  // Modais e Toast
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [activeAuthor, setActiveAuthor] = useState<AuthorProfile | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Inicializar tema e simular carregamento skeleton inicial
  useEffect(() => {
    const savedTheme = localStorage.getItem("sociagroup-theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const shouldBeDark = savedTheme ? savedTheme === "dark" : prefersDark;
    setDarkMode(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);

    const timer = setTimeout(() => {
      setIsInitialLoading(false);
    }, 850);

    return () => clearTimeout(timer);
  }, []);

  const toggleTheme = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("sociagroup-theme", next ? "dark" : "light");
      return next;
    });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
  };

  // Filtragem e ordenação
  const filteredGroups = useMemo(() => {
    return groups
      .filter((g) => {
        const matchesPlatform =
          selectedPlatform === "all" || g.platform === selectedPlatform;
        const matchesCategory =
          selectedCategory === "Todas" || g.category === selectedCategory;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          g.name.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.category.toLowerCase().includes(q);
        return matchesPlatform && matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "popular") return b.views - a.views;
        return 0;
      });
  }, [groups, selectedPlatform, selectedCategory, searchQuery, sortBy]);

  // Resetar paginação ao alterar filtros
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedPlatform, selectedCategory, searchQuery, sortBy]);

  const visibleGroups = useMemo(
    () => filteredGroups.slice(0, visibleCount),
    [filteredGroups, visibleCount]
  );

  const hasMore = visibleCount < filteredGroups.length;

  // Auto-load ao chegar no final do scroll (IntersectionObserver)
  useEffect(() => {
    if (isInitialLoading || !hasMore || isFetchingMore) return;

    const target = loadMoreTriggerRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsFetchingMore(true);
          setTimeout(() => {
            setVisibleCount((prev) => prev + PAGE_SIZE);
            setIsFetchingMore(false);
          }, 650);
        }
      },
      { rootMargin: "160px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isInitialLoading, hasMore, isFetchingMore]);

  // Grupo selecionado e recomendações "Talvez você goste"
  const activeGroup = useMemo(
    () => groups.find((g) => g.id === activeGroupId) || null,
    [groups, activeGroupId]
  );

  const relatedGroups = useMemo(() => {
    if (!activeGroup) return [];
    const sameCategory = groups.filter(
      (g) => g.id !== activeGroup.id && g.category === activeGroup.category
    );
    const others = groups.filter(
      (g) => g.id !== activeGroup.id && g.category !== activeGroup.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [groups, activeGroup]);

  const authorGroups = useMemo(() => {
    if (!activeAuthor) return [];
    return groups.filter((g) => g.author.id === activeAuthor.id);
  }, [groups, activeAuthor]);

  // Handlers de interação
  const handleSelectGroup = (group: SocialGroup) => {
    setGroups((prev) =>
      prev.map((item) =>
        item.id === group.id ? { ...item, views: item.views + 1 } : item
      )
    );
    setActiveGroupId(group.id);
  };

  const handleJoinGroup = (group: SocialGroup, e: React.MouseEvent) => {
    e.stopPropagation();
    handleSelectGroup(group);
    navigator.clipboard?.writeText(group.inviteUrl);
    showToast(`Link de "${group.name}" copiado e detalhes abertos!`);
  };

  const handleSelectAuthor = (author: AuthorProfile, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setActiveAuthor(author);
  };

  const handleAddComment = (
    groupId: string,
    authorName: string,
    text: string
  ) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              comments: [
                {
                  id: `c-${Date.now()}`,
                  author: authorName,
                  initials: authorName.slice(0, 2).toUpperCase(),
                  text,
                  createdAt: "Agora mesmo",
                  rating: 5,
                },
                ...g.comments,
              ],
            }
          : g
      )
    );
    showToast("Comentário adicionado com sucesso!");
  };

  const handleCreateGroup = (newGroup: SocialGroup) => {
    setGroups((prev) => [newGroup, ...prev]);
    showToast(`Grupo "${newGroup.name}" publicado na SociaGroup!`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Toast Flutuante */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 right-4 z-50 flex items-center gap-2 rounded-2xl bg-navy-900 text-white px-4 py-3 text-xs sm:text-sm font-semibold shadow-xl border border-blue-500/30"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-navy-950/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-navy-900 text-white shadow-md shadow-blue-600/20">
              <Users className="h-5 w-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-navy-900 dark:text-white">
              Socia<span className="text-blue-600">Group</span>
            </span>
          </a>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <a
              href="#notificacoes"
              className="hidden md:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-850 transition-colors"
            >
              <Bell className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              Receber Alertas
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Alternar tema"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-navy-850 text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition-colors"
            >
              {darkMode ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-navy-900" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCreateOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-600/20 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>Divulgar Grupo</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-blue-900 text-white py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.28),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mx-auto max-w-3xl space-y-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 border border-blue-400/30 px-4 py-1.5 text-xs font-semibold text-blue-200">
              <Compass className="h-3.5 w-3.5 text-blue-300" />
              WhatsApp • Telegram • Discord • Facebook
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Conecte-se às melhores{" "}
              <span className="bg-gradient-to-r from-blue-300 to-sky-200 bg-clip-text text-transparent">
                comunidades e grupos
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-blue-100/80 max-w-2xl mx-auto">
              Explore grupos verificados por categoria, veja avaliações reais da
              comunidade, conheça os administradores e divulgue o seu link gratuitamente.
            </p>

            {/* Barra de Pesquisa */}
            <div className="mx-auto max-w-2xl pt-2">
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nome do grupo, tema, tecnologia ou interesse..."
                  className="w-full rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md pl-12 pr-4 py-4 text-sm sm:text-base text-white placeholder:text-blue-200/60 shadow-xl focus:border-blue-400 focus:bg-navy-950/70 focus:outline-none transition-all"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content: Filtros + Grid de Grupos */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Barra de Filtros */}
        <div className="space-y-4 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Filtro por Plataforma */}
            <div className="flex flex-wrap items-center gap-2">
              {PLATFORMS.map((plat) => {
                const active = selectedPlatform === plat.id;
                return (
                  <button
                    key={plat.id}
                    type="button"
                    onClick={() => setSelectedPlatform(plat.id)}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                      active
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                        : "bg-white dark:bg-navy-850 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-blue-500/40"
                    }`}
                  >
                    {plat.label}
                  </button>
                );
              })}
            </div>

            {/* Ordenação */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              <SlidersHorizontal className="h-4 w-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "popular" | "recent")
                }
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-navy-850 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 focus:border-blue-500 focus:outline-none"
              >
                <option value="popular">Mais visualizados</option>
                <option value="recent">Mais recentes</option>
              </select>
            </div>
          </div>

          {/* Filtro por Categorias */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-navy-900 dark:bg-blue-500/20 text-white dark:text-blue-300 ring-1 ring-blue-500/40"
                      : "bg-slate-200/70 dark:bg-navy-850/70 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Contagem de resultados */}
        <div className="mb-5 flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <span>
            Exibindo <strong className="text-slate-900 dark:text-white">{visibleGroups.length}</strong> de{" "}
            <strong className="text-slate-900 dark:text-white">{filteredGroups.length}</strong> grupos encontrados
          </span>
        </div>

        {/* Grid de Cards ou Skeletons */}
        {isInitialLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: PAGE_SIZE }).map((_, idx) => (
              <GroupCardSkeleton key={idx} />
            ))}
          </div>
        ) : filteredGroups.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center space-y-3">
            <p className="text-base font-bold text-slate-800 dark:text-slate-200">
              Nenhum grupo encontrado com esses filtros.
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Tente limpar a busca ou escolher outra categoria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedPlatform("all");
                setSelectedCategory("Todas");
              }}
              className="mt-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {visibleGroups.map((group, idx) => (
                  <GroupCard
                    key={group.id}
                    group={group}
                    index={idx}
                    onSelectGroup={handleSelectGroup}
                    onSelectAuthor={handleSelectAuthor}
                    onJoinGroup={handleJoinGroup}
                  />
                ))}
              </AnimatePresence>

              {/* Skeletons extras durante auto-load */}
              {isFetchingMore &&
                Array.from({ length: 3 }).map((_, idx) => (
                  <GroupCardSkeleton key={`more-skel-${idx}`} />
                ))}
            </div>

            {/* Sentinela para Paginação / Auto-Load no Scroll */}
            <div
              ref={loadMoreTriggerRef}
              className="mt-10 flex flex-col items-center justify-center py-4"
            >
              {hasMore ? (
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                  <span>Role para carregar mais grupos automaticamente...</span>
                </div>
              ) : (
                <p className="text-xs font-medium text-slate-400 dark:text-slate-500">
                  Você chegou ao fim da lista de grupos disponíveis.
                </p>
              )}
            </div>
          </>
        )}
      </main>

      {/* Seção Final de Notificações */}
      <NotificationSection />

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-navy-950 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2 font-bold text-navy-900 dark:text-white">
            <Users className="h-4 w-4 text-blue-600" />
            <span>SociaGroup</span>
          </div>
          <p>© {new Date().getFullYear()} SociaGroup. Todos os direitos reservados.</p>
        </div>
      </footer>

      {/* Modal de Detalhes do Grupo + "Talvez você goste" */}
      <GroupDetailModal
        group={activeGroup}
        relatedGroups={relatedGroups}
        onClose={() => setActiveGroupId(null)}
        onSelectGroup={handleSelectGroup}
        onSelectAuthor={(author) => handleSelectAuthor(author)}
        onAddComment={handleAddComment}
      />

      {/* Modal de Perfil Pessoal */}
      <ProfileModal
        author={activeAuthor}
        authorGroups={authorGroups}
        onClose={() => setActiveAuthor(null)}
        onSelectGroup={handleSelectGroup}
      />

      {/* Modal de Publicar Novo Grupo */}
      <CreateGroupModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreateGroup={handleCreateGroup}
      />

      {/* Botão Flutuante UP para ScrollTop */}
      <ScrollToTopButton />
    </div>
  );
}
