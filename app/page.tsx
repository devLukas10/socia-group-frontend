import Footer from '@/components/Footer/Footer';
import { GroupCard } from '@/components/Cards/GroupCard';
import Header from '@/components/header/Header';
import Hero from '@/components/core/home/Hero';
import NotifyMe from '@/components/core/home/NotifyMe';
import { ScrollToTopButton } from '@/components/Button/ScrollToTopButton';

const groupsData: any[] = [
  {
    id: 1,
    name: 'Devs FullStack & IA Brasil',
    platform: 'WhatsApp',
    category: 'Tecnologia & Dev',
    emoji: '💻',
    colorBg: 'from-emerald-500 to-teal-700',
    description:
      'Comunidade ativa para desenvolvedores React, Node, Python e Inteligência Artificial. Vagas diárias e code review.',
    views: 18420,
    author: 'Mariana Silva',
    link: 'https://chat.whatsapp.com/devs-fullstack-br',
    saved: true,
    createdAt: 9,
    comments: [
      {
        user: 'Carlos Eduardo',
        text: 'Melhor grupo de dev que já participei, zero spam e muita ajuda!',
        time: 'Há 2 horas',
      },
      {
        user: 'Ana Paula',
        text: 'Consegui minha vaga Júnior através de um link postado aqui.',
        time: 'Ontem',
      },
    ],
  },
  {
    id: 2,
    name: 'Networking & Startups SaaS',
    platform: 'Telegram',
    category: 'Negócios & Empreendedorismo',
    emoji: '🚀',
    colorBg: 'from-sky-500 to-blue-700',
    description:
      'Canal exclusivo para fundadores, gestores de tráfego e empreendedores digitais trocarem experiências e parcerias.',
    views: 14250,
    author: 'Lucas Mendes',
    link: 'https://t.me/networking_startups_br',
    saved: false,
    createdAt: 8,
    comments: [
      {
        user: 'Fernanda Lima',
        text: 'Conteúdo de altíssimo nível sobre validação de MVP.',
        time: 'Há 5 horas',
      },
    ],
  },
  {
    id: 3,
    name: 'Bug de Preços & Cupons Tech',
    platform: 'Telegram',
    category: 'Vendas & Ofertas',
    emoji: '🏷️',
    colorBg: 'from-amber-500 to-orange-600',
    description:
      'Alertas instantâneos de promoções em hardware, smartphones, notebooks e eletrodomésticos com cupons reais.',
    views: 32900,
    author: 'Camila Rocha',
    link: 'https://t.me/ofertas_tech_oficial',
    saved: true,
    createdAt: 7,
    comments: [
      {
        user: 'Rodrigo Alves',
        text: 'Peguei um monitor 144Hz pela metade do preço ontem!',
        time: 'Há 1 hora',
      },
      {
        user: 'Juliana Martins',
        text: 'Notificações super rápidas, recomendo demais.',
        time: 'Há 3 dias',
      },
    ],
  },
  {
    id: 4,
    name: 'Resenha Futebol Clube 24/7',
    platform: 'WhatsApp',
    category: 'Futebol & Esportes',
    emoji: '⚽',
    colorBg: 'from-green-600 to-emerald-800',
    description:
      'Acompanhe escalações, gols em tempo real, mercado da bola e debates sobre o Brasileirão e Champions League.',
    views: 21500,
    author: 'Rafael Costa',
    link: 'https://chat.whatsapp.com/resenha-futebol-24h',
    saved: false,
    createdAt: 6,
    comments: [
      {
        user: 'Marcos Vinícius',
        text: 'Moderação excelente, resenha respeitosa em dia de clássico.',
        time: 'Há 4 horas',
      },
    ],
  },
  {
    id: 5,
    name: 'Arena FPS & Squad Ranked',
    platform: 'Discord',
    category: 'Games',
    emoji: '🎮',
    colorBg: 'from-indigo-500 to-purple-700',
    description:
      'Servidor organizado com salas de voz de baixa latência para Valorant, CS2, Warzone e torneios semanais.',
    views: 15800,
    author: 'Pedro Henrique',
    link: 'https://discord.gg/arena-fps-brasil',
    saved: false,
    createdAt: 5,
    comments: [
      {
        user: 'Gabriel Souza',
        text: 'Sempre tem gente online de madrugada pra fechar time.',
        time: 'Ontem',
      },
    ],
  },
  {
    id: 6,
    name: 'Inglês na Prática & Conversação',
    platform: 'WhatsApp',
    category: 'Educação',
    emoji: '📚',
    colorBg: 'from-blue-600 to-navy-900',
    description:
      'Pratique inglês diariamente por áudios e textos com estudantes e professores nativos. Todos os níveis são bem-vindos!',
    views: 11340,
    author: 'Beatriz Almeida',
    link: 'https://chat.whatsapp.com/ingles-pratica-diaria',
    saved: false,
    createdAt: 4,
    comments: [
      {
        user: 'Tiago Nogueira',
        text: 'Perdi o medo de falar inglês graças aos desafios semanais!',
        time: 'Há 2 dias',
      },
    ],
  },
  {
    id: 7,
    name: 'Empreendedores & E-commerce BR',
    platform: 'Facebook',
    category: 'Negócios & Empreendedorismo',
    emoji: '💼',
    colorBg: 'from-blue-700 to-indigo-900',
    description:
      'Comunidade no Facebook com mais de 45 mil lojistas discutindo Shopee, Mercado Livre, logística e tráfego pago.',
    views: 19600,
    author: 'Lucas Mendes',
    link: 'https://facebook.com/groups/ecommerce-brasil-pro',
    saved: false,
    createdAt: 3,
    comments: [],
  },
  {
    id: 8,
    name: 'UI/UX Design & Figma Brasil',
    platform: 'Discord',
    category: 'Tecnologia & Dev',
    emoji: '🎨',
    colorBg: 'from-pink-500 to-rose-700',
    description:
      'Compartilhe portfólios, design systems, feedbacks de interfaces e participe de desafios criativos quinzenais.',
    views: 9420,
    author: 'Mariana Silva',
    link: 'https://discord.gg/uiux-figma-br',
    saved: false,
    createdAt: 2,
    comments: [
      {
        user: 'Larissa Dias',
        text: 'A galera dá feedbacks muito construtivos nos portfólios.',
        time: 'Há 6 horas',
      },
    ],
  },
  {
    id: 9,
    name: 'Materiais & Concursos Públicos',
    platform: 'Telegram',
    category: 'Educação',
    emoji: '🎯',
    colorBg: 'from-cyan-600 to-blue-800',
    description:
      'Resumos em PDF, editais verticalizados, simulados comentados e dicas de produtividade para concurseiros.',
    views: 27100,
    author: 'Beatriz Almeida',
    link: 'https://t.me/concursos_materiais_pro',
    saved: false,
    createdAt: 1,
    comments: [
      {
        user: 'Renato Freitas',
        text: 'Os resumos de Direito Constitucional salvaram minha prova!',
        time: 'Há 1 dia',
      },
    ],
  },
];

export default function page() {
  return (
    <div>
      <Header />
      <Hero />
      <main id="explorar" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div
          id="categorias"
          className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 sm:p-6 shadow-sm mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 shrink-0">
                Plataforma:
              </span>
              <button
                data-platform="Todos"
                className="platform-btn active px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-brand-600 text-white shadow-sm transition-all shrink-0 cursor-pointer"
              >
                Todos
              </button>
              <button
                data-platform="WhatsApp"
                className="platform-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
              >
                WhatsApp
              </button>
              <button
                data-platform="Telegram"
                className="platform-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
              >
                Telegram
              </button>
              <button
                data-platform="Discord"
                className="platform-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
              >
                Discord
              </button>
              <button
                data-platform="Facebook"
                className="platform-btn px-3.5 py-2 rounded-xl text-xs sm:text-sm bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
              >
                Facebook
              </button>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span
                id="resultsCounter"
                className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400"
              >
                Exibindo 9 grupos
              </span>
              <div className="flex items-center gap-2">
                <i data-lucide="arrow-up-down" className="w-4 h-4 text-slate-400"></i>
                <select
                  id="sortSelect"
                  className="bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-200 text-xs sm:text-sm rounded-xl px-3 py-2 border border-transparent focus:border-brand-600 focus:outline-none cursor-pointer"
                >
                  <option value="recent">Mais recentes</option>
                  <option value="views">Mais visualizados</option>
                  <option value="comments">Mais comentados</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-1 shrink-0">
              Categoria:
            </span>
            <button
              data-category="Todos"
              className="category-btn active px-3 py-1.5 rounded-lg text-xs bg-navy-900 dark:bg-brand-600 text-white transition-all shrink-0 cursor-pointer"
            >
              Todas Categorias
            </button>
            <button
              data-category="Tecnologia & Dev"
              className="category-btn px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
            >
              💻 Tecnologia & Dev
            </button>
            <button
              data-category="Negócios & Empreendedorismo"
              className="category-btn px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
            >
              🚀 Negócios & Empreendedorismo
            </button>
            <button
              data-category="Futebol & Esportes"
              className="category-btn px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
            >
              ⚽ Futebol & Esportes
            </button>
            <button
              data-category="Games"
              className="category-btn px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
            >
              🎮 Games
            </button>
            <button
              data-category="Educação"
              className="category-btn px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
            >
              📚 Educação
            </button>
            <button
              data-category="Vendas & Ofertas"
              className="category-btn px-3 py-1.5 rounded-lg text-xs bg-slate-100 dark:bg-navy-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all shrink-0 cursor-pointer"
            >
              🏷️ Vendas & Ofertas
            </button>
          </div>
        </div>

        <div id="groupsGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/** Cards injetados dinamicamente via JavaScript */}
          {groupsData.map((group, key) => (
            <GroupCard group={group} index={key} key={key} />
          ))}
        </div>

        <div
          id="emptyState"
          className="hidden text-center py-16 px-4 bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-slate-800"
        >
          <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-navy-800 text-brand-600 flex items-center justify-center mx-auto mb-4">
            <i data-lucide="search-x" className="w-8 h-8"></i>
          </div>
          <h3 className="font-display font-bold text-xl text-navy-900 dark:text-white mb-2">
            Nenhum grupo encontrado
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
            Não encontramos comunidades com os filtros selecionados. Tente limpar a busca ou
            explorar outras categorias.
          </p>
          <button className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm transition-all cursor-pointer">
            Limpar todos os filtros
          </button>
        </div>
      </main>

      <NotifyMe />
      <Footer />

      <ScrollToTopButton />
    </div>
  );
}
