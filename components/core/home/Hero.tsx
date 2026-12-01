import { Search } from 'lucide-react'
import React from 'react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-grid-pattern pt-12 pb-16 sm:pt-20 sm:pb-24 border-b border-slate-200/70 dark:border-slate-800/70">
  
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-150 h-75 bg-brand-600/15 dark:bg-brand-500/15 blur-[120px] rounded-full"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-navy-800/90 border border-brand-100 dark:border-slate-700 text-brand-700 dark:text-brand-500 text-xs sm:text-sm font-semibold mb-6 animate-fade-in-up">
                <span className="flex h-2 w-2 rounded-full bg-brand-600"></span>
                +4.800 comunidades verificadas e ativas hoje
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight text-navy-900 dark:text-white max-w-4xl mx-auto leading-[1.15] mb-6 animate-fade-in-up">
                Conecte-se às melhores <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-600 to-blue-400">comunidades e grupos</span> em um só lugar.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up">
                Encontre grupos ativos no WhatsApp, canais no Telegram, servidores no Discord e comunidades no Facebook — ou divulgue o seu grupo gratuitamente para milhares de pessoas.
            </p>

            <div className="max-w-2xl mx-auto mb-8 animate-fade-in-up">
                <div className="relative flex items-center bg-white dark:bg-navy-900 rounded-2xl shadow-xl shadow-navy-900/5 dark:shadow-black/30 border border-slate-200 dark:border-slate-700 p-2 focus-within:border-brand-600 dark:focus-within:border-[#3B82F6] transition-all">
                    <i className="text-slate-400 ml-3 mr-2 shrink-0">
                        <Search size={15} />
                    </i>
                    <input 
                        type="text" 
                        id="searchInput" 
                        placeholder="Buscar por nome, assunto, tecnologia, ofertas, futebol..." 
                        className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none py-2"
                    />
                    <button id="clearSearchBtn" className="hidden p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 mr-1">
                        <i data-lucide="x" className="w-4 h-4"></i>
                    </button>
                    <a href="#explorar" className="px-5 py-2.5 rounded-xl bg-navy-900 hover:bg-brand-600 dark:bg-brand-600 dark:hover:bg-brand-500 text-white text-sm font-semibold transition-colors shrink-0">
                        Explorar
                    </a>
                </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 animate-fade-in-up">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">Plataformas:</span>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs  text-slate-700 dark:text-slate-200 shadow-sm transition-all cursor-pointer">
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span> WhatsApp
                </button>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-sky-500 text-xs  text-slate-700 dark:text-slate-200 shadow-sm transition-all cursor-pointer">
                    <span className="w-2 h-2 rounded-full bg-sky-500"></span> Telegram
                </button>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 text-xs  text-slate-700 dark:text-slate-200 shadow-sm transition-all cursor-pointer">
                    <span className="w-2 h-2 rounded-full bg-indigo-500"></span> Discord
                </button>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 hover:border-blue-600 text-xs  text-slate-700 dark:text-slate-200 shadow-sm transition-all cursor-pointer">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span> Facebook
                </button>
            </div>
        </div>
    </section>
  )
}
