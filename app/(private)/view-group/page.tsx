"use client"

import React, { useState, useMemo } from 'react';
import {
  Layers,
  ArrowLeft,
  ExternalLink,
  Share2,
  Bookmark,
  CheckCircle2,
  Eye,
  MousePointerClick,
  Users,
  MessageSquare,
  Send,
  Heart,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  Clock,
  Copy,
  Check,
  Flag,
} from 'lucide-react';

// ============================================================================
// TIPOS E DADOS DO GRUPO POSTADO, COMENTÁRIOS E RECOMENDAÇÕES
// ============================================================================
type Platform = 'WhatsApp' | 'Telegram' | 'Discord' | 'Facebook';

interface GroupPostDetail {
  id: string;
  name: string;
  emoji: string;
  platform: Platform;
  category: string;
  membersLabel: string;
  views: number;
  clicks: number;
  shares: number;
  verified: boolean;
  postedAt: string;
  inviteUrl: string;
  summary: string;
  description: string[];
  rules: string[];
  tags: string[];
  creator: {
    name: string;
    handle: string;
    avatar: string;
    groupsCount: number;
  };
}

interface CommentItem {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  text: string;
  createdAt: string;
  likes: number;
  likedByMe: boolean;
  badge?: string;
}

interface RecommendedGroup {
  id: string;
  name: string;
  emoji: string;
  platform: Platform;
  category: string;
  membersLabel: string;
  clicks: number;
  reason: string;
  inviteUrl: string;
}

const POSTED_GROUP: GroupPostDetail = {
  id: 'grp-detail-1',
  name: 'Devs FullStack & IA Lusofonia',
  emoji: '💻',
  platform: 'WhatsApp',
  category: 'Tecnologia & Dev',
  membersLabel: '840+ membros',
  views: 18420,
  clicks: 4910,
  shares: 842,
  verified: true,
  postedAt: 'Postado há 2 dias',
  inviteUrl: 'https://chat.whatsapp.com/DevsFullStackLusofonia',
  summary:
    'Comunidade ativa para programadores, designers de produto e entusiastas de Inteligência Artificial trocarem soluções, vagas remotas e projetos reais.',
  description: [
    'Aqui reunimos desenvolvedores front-end, back-end, mobile e engenharia de dados de Angola, Brasil, Portugal e demais países lusófonos para debates diretos ao ponto.',
    'Todas as semanas compartilhamos reviews de código, dicas de arquitetura cloud, experiências com LLMs e oportunidades remotas verificadas pela comunidade.',
  ],
  rules: [
    'Mantenha o respeito e evite discussões tóxicas ou ataques pessoais.',
    'Proibido spam, links maliciosos ou esquemas financeiros não solicitados.',
    'Use tópicos claros ao pedir ajuda técnica e inclua contexto ou erro.',
    'Vagas de emprego devem conter faixa salarial ou modelo de trabalho.',
  ],
  tags: ['React & TypeScript', 'Node.js', 'Inteligência Artificial', 'Vagas Remotas', 'Open Source'],
  creator: {
    name: 'Mariana Silva',
    handle: '@mariana.dev',
    avatar:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80',
    groupsCount: 6,
  },
};

const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'cmt-1',
    author: 'Lucas Mendes',
    handle: '@lucasmendes.dev',
    avatar:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    text: 'Entrei ontem pelo convite daqui e o nível das conversas sobre arquitetura React e APIs é excelente. Pessoal ajuda mesmo.',
    createdAt: 'Há 4 horas',
    likes: 19,
    likedByMe: true,
    badge: 'Membro ativo',
  },
  {
    id: 'cmt-2',
    author: 'Beatriz Rocha',
    handle: '@biarocha.ux',
    avatar:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    text: 'Ótima curadoria! Já consegui dois feedbacks super úteis no meu portfólio e vi vagas remotas bem transparentes.',
    createdAt: 'Há 1 dia',
    likes: 12,
    likedByMe: false,
  },
  {
    id: 'cmt-3',
    author: 'Tiago Ferreira',
    handle: '@tiagoferreira_pt',
    avatar:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
    text: 'Link funcionando perfeitamente. Recomendo para quem quer acompanhar novidades de IA aplicada no dia a dia.',
    createdAt: 'Há 2 dias',
    likes: 7,
    likedByMe: false,
  },
];

const MAY_ALSO_LIKE_GROUPS: RecommendedGroup[] = [
  {
    id: 'rec-1',
    name: 'Vagas Remotas Tech & Design',
    emoji: '🌍',
    platform: 'WhatsApp',
    category: 'Tecnologia & Dev',
    membersLabel: '1.010+ membros',
    clicks: 14900,
    reason: 'Mesma categoria e alto engajamento tech',
    inviteUrl: 'https://chat.whatsapp.com/VagasRemotasTech2026',
  },
  {
    id: 'rec-2',
    name: 'Comunidade Python & Data Science',
    emoji: '🐍',
    platform: 'Discord',
    category: 'Tecnologia & Dev',
    membersLabel: '2.450 membros',
    clicks: 4620,
    reason: 'Ideal para quem acompanha IA e dados',
    inviteUrl: 'https://discord.gg/python-datascience-pt',
  },
  {
    id: 'rec-3',
    name: 'Networking & Startups SaaS',
    emoji: '🚀',
    platform: 'Telegram',
    category: 'Negócios',
    membersLabel: '3.180 membros',
    clicks: 6340,
    reason: 'Popular entre criadores e builders',
    inviteUrl: 'https://t.me/networking_startups_br',
  },
  {
    id: 'rec-4',
    name: 'UI/UX Design & Figma Comunidade',
    emoji: '🎨',
    platform: 'Discord',
    category: 'Tecnologia & Dev',
    membersLabel: '1.620 membros',
    clicks: 2150,
    reason: 'Parceria frequente com devs full-stack',
    inviteUrl: 'https://discord.gg/uiux-figma-comunidade',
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

function getPlatformBadge(platform: Platform): string {
  const map: Record<Platform, string> = {
    WhatsApp: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    Telegram: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
    Discord: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    Facebook: 'bg-blue-600/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
  };
  return map[platform];
}

// ============================================================================
// COMPONENTE PRINCIPAL: VISUALIZAÇÃO DO GRUPO + COMENTÁRIOS + TALVEZ GOSTE MAIS
// ============================================================================
export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Estado interativo do grupo postado
  const [clicksCount, setClicksCount] = useState<number>(POSTED_GROUP.clicks);
  const [sharesCount, setSharesCount] = useState<number>(POSTED_GROUP.shares);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  // Estado da seção de comentários
  const [comments, setComments] = useState<CommentItem[]>(INITIAL_COMMENTS);
  const [commentText, setCommentText] = useState<string>('');
  const [commentSort, setCommentSort] = useState<'recent' | 'top'>('recent');

  // Toast de feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const notifyToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleJoinGroup = () => {
    setClicksCount((prev) => prev + 1);
    notifyToast(`Abrindo convite de "${POSTED_GROUP.name}" no ${POSTED_GROUP.platform}...`);
  };

  const handleShareGroup = () => {
    setSharesCount((prev) => prev + 1);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(POSTED_GROUP.inviteUrl).catch(() => {});
    }
    setCopiedLink(true);
    notifyToast('Link do grupo copiado para compartilhar!');
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const handleToggleSave = () => {
    const next = !isSaved;
    setIsSaved(next);
    notifyToast(next ? 'Grupo salvo nos seus favoritos.' : 'Grupo removido dos salvos.');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = commentText.trim();
    if (!clean) return;

    const newItem: CommentItem = {
      id: `cmt-${Date.now()}`,
      author: 'Você (Visitante)',
      handle: '@membro.sg',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      text: clean,
      createdAt: 'Agora mesmo',
      likes: 0,
      likedByMe: false,
    };

    setComments((prev) => [newItem, ...prev]);
    setCommentText('');
    notifyToast('Comentário publicado na discussão do grupo!');
  };

  const handleToggleCommentLike = (id: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextLiked = !c.likedByMe;
        return {
          ...c,
          likedByMe: nextLiked,
          likes: nextLiked ? c.likes + 1 : Math.max(0, c.likes - 1),
        };
      })
    );
  };

  const sortedComments = useMemo(() => {
    if (commentSort === 'top') {
      return [...comments].sort((a, b) => b.likes - a.likes);
    }
    return comments;
  }, [comments, commentSort]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0A1128] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
        
        {/* =====================================================================
            TOPO PÚBLICO (FORA DO DASHBOARD)
        ===================================================================== */}
        <header className="sticky top-0 z-30 h-16 sm:h-20 bg-white/85 dark:bg-[#0A1128]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80">
          <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => notifyToast('Voltando para o feed de grupos...')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#0F172A] hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-[#2563EB]" />
                <span>Voltar ao Feed</span>
              </button>

              <a href="#topo-grupo" className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0A1128] flex items-center justify-center text-white shadow-md">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white hidden sm:inline">
                  Socia<span className="text-[#2563EB]">Group</span>
                </span>
              </a>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSave}
                className={`px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-blue-500/15 border-[#2563EB] text-[#2563EB] dark:text-blue-400'
                    : 'bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#2563EB]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                <span className="hidden sm:inline">{isSaved ? 'Salvo' : 'Salvar'}</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Alternar tema"
                className="p-2.5 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#2563EB] transition-colors cursor-pointer"
              >
                {darkMode ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* =====================================================================
            CONTEÚDO PRINCIPAL: GRUPO POSTADO + COMENTÁRIOS + TALVEZ GOSTE MAIS
        ===================================================================== */}
        <main id="topo-grupo" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
          
          {/* 1. CARTÃO PRINCIPAL DO GRUPO POSTADO */}
          <article className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6">
            {/* Cabeçalho do Grupo */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-slate-100 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 flex items-center justify-center text-4xl shrink-0">
                  {POSTED_GROUP.emoji}
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${getPlatformBadge(
                        POSTED_GROUP.platform
                      )}`}
                    >
                      {POSTED_GROUP.platform}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-[#0A1128] text-slate-600 dark:text-slate-300">
                      {POSTED_GROUP.category}
                    </span>
                    {POSTED_GROUP.verified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="w-3.5 h-3.5" /> Link Verificado
                      </span>
                    )}
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {POSTED_GROUP.name}
                  </h1>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                      {POSTED_GROUP.membersLabel}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {POSTED_GROUP.postedAt}
                    </span>
                  </div>
                </div>
              </div>

              {/* Botões Principais: Juntar-se & Compartilhar */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
                <a
                  href={POSTED_GROUP.inviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleJoinGroup}
                  className="flex-1 sm:flex-initial px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>Entrar no Grupo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleShareGroup}
                  className="px-3.5 py-3 rounded-xl bg-slate-100 dark:bg-[#0A1128] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>Partilhar</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Métricas Rápidas do Grupo */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800">
              <div className="text-center sm:text-left">
                <p className="text-[11px] font-semibold text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                  <Eye className="w-3.5 h-3.5" /> Visualizações
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {formatCompact(POSTED_GROUP.views)}
                </p>
              </div>

              <div className="text-center sm:text-left border-x border-slate-200/70 dark:border-slate-800 px-2 sm:px-4">
                <p className="text-[11px] font-semibold text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                  <MousePointerClick className="w-3.5 h-3.5 text-[#2563EB]" /> Cliques no Convite
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-[#2563EB] dark:text-blue-400 mt-0.5">
                  {formatCompact(clicksCount)}
                </p>
              </div>

              <div className="text-center sm:text-left">
                <p className="text-[11px] font-semibold text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                  <Copy className="w-3.5 h-3.5" /> Partilhas
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {formatCompact(sharesCount)}
                </p>
              </div>
            </div>

            {/* Descrição Completa & Regras */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-1">
              <div className="lg:col-span-7 space-y-3.5">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Sobre esta comunidade
                </h2>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 leading-relaxed">
                  {POSTED_GROUP.summary}
                </p>
                {POSTED_GROUP.description.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {POSTED_GROUP.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-[#0A1128] text-xs font-semibold text-slate-600 dark:text-slate-300"
                    >
                      #{tag.replace(/\s+/g, '')}
                    </span>
                  ))}
                </div>
              </div>

              {/* Regras + Criador */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Regras do grupo
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                    {POSTED_GROUP.rules.map((rule, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span className="w-5 h-5 rounded-full bg-[#2563EB]/15 text-[#2563EB] dark:text-blue-400 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Criador */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={POSTED_GROUP.creator.avatar}
                      alt={POSTED_GROUP.creator.name}
                      className="w-11 h-11 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                        {POSTED_GROUP.creator.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {POSTED_GROUP.creator.handle} • {POSTED_GROUP.creator.groupsCount} grupos
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => notifyToast('Denúncia ou reporte enviado para revisão.')}
                    title="Reportar grupo"
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                  >
                    <Flag className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>

          {/* 2. SESSÃO DE COMENTÁRIOS */}
          <section
            aria-label="Comentários da comunidade"
            className="bg-white dark:bg-[#0F172A] rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    Comentários ({comments.length})
                  </h2>
                  <p className="text-xs text-slate-400">
                    Veja o que outras pessoas acharam do grupo ou deixe seu comentário
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#0A1128] p-1 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setCommentSort('recent')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    commentSort === 'recent'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Recentes
                </button>
                <button
                  type="button"
                  onClick={() => setCommentSort('top')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    commentSort === 'top'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Mais curtidos
                </button>
              </div>
            </div>

            {/* Formulário Novo Comentário */}
            <form onSubmit={handleAddComment} className="space-y-3">
              <textarea
                rows={3}
                required
                maxLength={400}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Escreva um comentário sobre este grupo, dicas ou sua experiência..."
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#2563EB] transition-colors"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400">
                  {commentText.length}/400 caracteres
                </span>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-600/20 inline-flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Publicar comentário</span>
                </button>
              </div>
            </form>

            {/* Lista de Comentários */}
            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {sortedComments.map((item) => (
                <div key={item.id} className="py-4 first:pt-1 last:pb-0 flex items-start gap-3.5">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-10 h-10 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {item.author}
                        </span>
                        <span className="text-xs text-slate-400">{item.handle}</span>
                        {item.badge && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-[#2563EB] dark:text-blue-400">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-slate-400">{item.createdAt}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.text}
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => handleToggleCommentLike(item.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          item.likedByMe
                            ? 'bg-rose-500/15 text-rose-500'
                            : 'bg-slate-100 dark:bg-[#0A1128] text-slate-500 dark:text-slate-400 hover:text-rose-500'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${item.likedByMe ? 'fill-current' : ''}`} />
                        <span>{item.likes}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3. NO FINAL: TALVEZ GOSTE MAIS */}
          <section aria-label="Talvez goste mais" className="space-y-5 pt-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-blue-400 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Recomendações para você</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Talvez goste mais
                </h2>
              </div>

              <button
                type="button"
                onClick={() => notifyToast('Explorando mais grupos recomendados...')}
                className="text-xs font-bold text-[#2563EB] dark:text-blue-400 hover:underline cursor-pointer"
              >
                Ver todos
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {MAY_ALSO_LIKE_GROUPS.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white dark:bg-[#0F172A] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 shadow-sm hover:border-[#2563EB]/60 transition-all"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-[#0A1128] flex items-center justify-center text-2xl shrink-0">
                          {rec.emoji}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                            {rec.name}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {rec.category} • {rec.membersLabel}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border shrink-0 ${getPlatformBadge(
                          rec.platform
                        )}`}
                      >
                        {rec.platform}
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      ✨ {rec.reason}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {formatCompact(rec.clicks)} cliques
                    </span>
                    <a
                      href={rec.inviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => notifyToast(`Abrindo "${rec.name}"...`)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                    >
                      <span>Ver / Entrar</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* =====================================================================
            TOAST FLUTUANTE
        ===================================================================== */}
        {toastMsg && (
          <div className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs sm:text-sm font-semibold shadow-2xl border border-slate-700 dark:border-slate-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
}