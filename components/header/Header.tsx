import { Bell, ChevronDown, ChevronRight, Layers, Moon, Plus, PlusCircle, Search, Sun, User } from 'lucide-react'
import { motion } from "motion/react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full glass-nav bg-white/85 dark:bg-[#0A1128]/85 border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 sm:h-20">
                <a href="#" className="flex items-center gap-2.5 group focus:outline-none">
                    <div className="w-10 h-10 rounded-xl bg-linear-to-br from-[#2563EB] to-[#0A1128] flex items-center justify-center text-white shadow-lg shadow-[#2563EB]/25 group-hover:scale-105 transition-transform">
                        <Layers />
                    </div>
                    <div className="flex flex-col">
                        <span className="font-display font-extrabold text-xl tracking-tight text-[#0A1128] dark:text-white">
                            Socia<span className="text-[#2563EB] dark:text-[#3B82F6]">Group</span>
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-widest text-slate-400 hidden sm:block">Comunidades & Redes</span>
                    </div>
                </a>
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-300">
                    <a href="#explorar" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors">Explorar Grupos</a>
                    <a href="#categorias" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors">Categorias</a>
                    <a href="#notificacoes" className="hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors flex items-center gap-1.5">
                        Alertas
                        <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse"></span>
                    </a>
                </nav>

                <div className="flex items-center gap-2 sm:gap-3">
                    <button className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-95 text-white text-sm font-semibold shadow-md shadow-[#2563EB]/20 transition-all cursor-pointer">
                        <PlusCircle size={15}/>
                        <span className="hidden sm:inline">Divulgar Grupo</span>
                        <span className="sm:hidden">Divulgar</span>
                    </button>
                    
                    <button id="themeToggle" aria-label="Alternar tema" className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all active:scale-95 cursor-pointer">
                        <div className="w-5 h-5 flex items-center justify-center">
                            <Bell />
                        </div>
                    </button>
                    <button id="themeToggle" aria-label="Alternar tema" className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#1E293B] dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-all active:scale-95 cursor-pointer">
                        <div data-lucide="moon" className="w-5 h-5 flex items-center justify-center dark:hidden">
                            <Moon />
                        </div>
                        <div data-lucide="sun" className="w-5 h-5 items-center justify-center hidden dark:flex text-amber-400">
                            <Sun/>
                        </div>
                    </button>
                    <div className="relative" id="profileDropdownContainer">
                        <button  className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-[#1E293B] transition-all cursor-pointer">
                            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
                              alt="Avatar Mariana Silva" className="w-8 h-8 rounded-lg object-cover"
                              width={50}
                              height={50}
                            />
                            <span className="hidden lg:block text-sm font-semibold text-slate-700 dark:text-slate-200">Mariana</span>
                            <i className="w-4 h-4 text-slate-400">
                                <ChevronDown size={15} />
                            </i>
                        </button>

                        <div id="profileDropdown" className="hidden absolute right-0 mt-2.5 w-64 rounded-2xl bg-white dark:bg-[#0A1128] border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50 animate-scale-in">
                            <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                                <p className="text-sm font-bold text-[#0A1128] dark:text-white">Mariana Silva</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">@mariana.dev • Membro Pro</p>
                            </div>
                            <div className="py-1.5">
                                <button  className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-[#EFF6FF] dark:hover:bg-[#1E293B] hover:text-[#2563EB] flex items-center gap-2.5 transition-colors">
                                    <i data-lucide="user" className="w-4 h-4"></i>
                                    Meu Perfil Pessoal
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-[#EFF6FF] dark:hover:bg-[#1E293B] hover:text-[#2563EB] flex items-center justify-between transition-colors">
                                    <span className="flex items-center gap-2.5">
                                        <i data-lucide="bookmark" className="w-4 h-4"></i>
                                        Grupos Salvos
                                    </span>
                                    <span id="savedCountBadge" className="px-2 py-0.5 text-xs font-bold rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/30 text-[#1D4ED8] dark:text-[#DBEAFE]">2</span>
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-[#EFF6FF] dark:hover:bg-[#1E293B] hover:text-[#2563EB] flex items-center gap-2.5 transition-colors">
                                    <i data-lucide="plus-square" className="w-4 h-4"></i>
                                    Publicar Novo Grupo
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </header>
  )
}
