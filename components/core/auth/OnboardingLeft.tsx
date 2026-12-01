import {
  Users,
  ShieldCheck,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Layers,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';

type OnboardingSlide = {
  id: number;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  image: string;
  statLabel: string;
  statValue: string;
  icon: React.ComponentType<{ className?: string }>;
};

const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: 0,
    badge: 'Passo 1 • Conexão Real',
    title: 'Descubra comunidades ativas no',
    highlight: 'WhatsApp, Telegram, Discord e Facebook',
    description:
      'Explore milhares de grupos organizados por interesses reais, com avaliações verificadas de membros e curadoria diária.',
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    statLabel: 'Comunidades verificadas',
    statValue: '+4.850 grupos',
    icon: Users,
  },
  {
    id: 1,
    badge: 'Passo 2 • Segurança & Qualidade',
    title: 'Links sempre ativos com',
    highlight: 'validação automática inteligente',
    description:
      'Chega de clicar em convites expirados. Monitoramos os links continuamente e notificamos os criadores caso algum convite precise ser atualizado.',
    image:
      'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85',
    statLabel: 'Taxa de convites ativos',
    statValue: '99.4% online',
    icon: ShieldCheck,
  },
  {
    id: 2,
    badge: 'Passo 3 • Crescimento & Dados',
    title: 'Divulgue seu grupo e acompanhe',
    highlight: 'cliques, visualizações e alertas',
    description:
      'Publique sua comunidade gratuitamente, analise o desempenho no Dashboard e dispare alertas instantâneos para novos interessados.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    statLabel: 'Cliques mensais em convites',
    statValue: '+180k acessos',
    icon: BarChart3,
  },
];

export function OnboardingLeft({
  setDarkMode,
  darkMode,
}: {
  setDarkMode?: (arg: boolean) => void;
  darkMode?: boolean;
}) {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [autoplayPaused, setAutoplayPaused] = useState<boolean>(false);

  const slide = ONBOARDING_SLIDES[currentSlide];
  const SlideIcon = slide.icon;

  useEffect(() => {
    if (autoplayPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ONBOARDING_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [autoplayPaused]);

  return (
    <div
      onMouseEnter={() => setAutoplayPaused(true)}
      onMouseLeave={() => setAutoplayPaused(false)}
      className="hidden lg:flex lg:w-[52%] xl:w-[55%] relative overflow-hidden bg-[#050914] text-white flex-col justify-between min-h-screen"
    >
      {ONBOARDING_SLIDES.map((item, idx) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === currentSlide
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-105 pointer-events-none'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img src={item.image} className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-linear-to-t from-[#050914] via-navy-950/85 to-navy-950/55" />
          <div className="absolute inset-0 bg-linear-to-r from-navy-950/90 via-transparent to-brand-700/30" />
        </div>
      ))}

      <div className="relative z-10 p-6 sm:p-10 lg:px-10 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-linear-to-br from-brand-500 to-navy-950 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 ring-1 ring-white/25">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-white">
              Socia<span className="text-blue-300">Group</span>
            </span>
            <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-blue-200/80 font-semibold">
              Plataforma de Comunidades
            </p>
          </div>
        </a>

        <button
          type="button"
          onClick={() => setDarkMode?.(!darkMode)}
          aria-label="Alternar tema"
          className="lg:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white transition-colors cursor-pointer"
        >
          {darkMode ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      <div className="relative z-10 p-6 sm:p-10 lg:px-10 xl:p-16 space-y-6 mt-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs font-bold backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-blue-300" />
          <span>{slide.badge}</span>
        </div>

        <div className="max-w-xl space-y-3">
          <h1 className="text-2xl sm:text-4xl xl:text-[42px] font-extrabold tracking-tight leading-[1.15] text-white">
            {slide.title}{' '}
            <span className="bg-linear-to-r from-blue-300 to-sky-200 bg-clip-text text-transparent">
              {slide.highlight}
            </span>
          </h1>
          <p className="text-xs sm:text-base text-blue-100/85 leading-relaxed">
            {slide.description}
          </p>
        </div>

        <div className="max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 flex items-center justify-between gap-4 shadow-xl">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0 shadow-md">
              <SlideIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-blue-200/80 font-medium">{slide.statLabel}</p>
              <p className="text-base sm:text-lg font-extrabold text-white">{slide.statValue}</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
            ● Ao vivo
          </span>
        </div>

        <div className="pt-2 flex items-center justify-between max-w-xl">
          <div className="flex items-center gap-2">
            {ONBOARDING_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Ir para passo ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlide ? 'w-9 bg-brand-500' : 'w-2 bg-white/35 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setCurrentSlide(
                  (prev) => (prev - 1 + ONBOARDING_SLIDES.length) % ONBOARDING_SLIDES.length,
                )
              }
              aria-label="Slide anterior"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % ONBOARDING_SLIDES.length)}
              aria-label="Próximo slide"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
