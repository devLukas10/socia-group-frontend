import { Mail, MessageCircle } from 'lucide-react'
import React from 'react'

export default function NotifyMe() {
  return (
    <section id="notificacoes" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto relative overflow-hidden rounded-3xl bg-linear-to-br from-navy-950 via-navy-900 to-brand-700 text-white shadow-2xl shadow-navy-950/30 border border-brand-500/20 p-4 sm:p-8 lg:p-16">
            
            <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl"></div>
            <div className="pointer-events-none absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-blue-400/10 blur-3xl"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                <div className="lg:col-span-6 space-y-5">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-blue-200 text-xs">
                        <i data-lucide="bell-ring" className="w-4 h-4 text-brand-400"></i>
                        Alertas Inteligentes em Tempo Real
                    </div>
                    <h2 className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">
                        Seja o primeiro a entrar nos <span className="text-blue-300">novos grupos</span> da plataforma!
                    </h2>
                    <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed">
                        Grupos exclusivos costumam atingir o limite de membros rápido. Cadastre seu e-mail ou WhatsApp, escolha seus temas favoritos e receba um aviso assim que uma nova comunidade for publicada.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-blue-200">
                        <span className="flex items-center gap-1.5"><i data-lucide="check-circle-2" className="w-4 h-4 text-emerald-400"></i> Sem spam</span>
                        <span className="flex items-center gap-1.5"><i data-lucide="check-circle-2" className="w-4 h-4 text-emerald-400"></i> Links verificados</span>
                        <span className="flex items-center gap-1.5"><i data-lucide="check-circle-2" className="w-4 h-4 text-emerald-400"></i> Cancele quando quiser</span>
                    </div>
                </div>

                <div className="lg:col-span-6">
                    <form id="notifyForm" className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 space-y-5">
                        
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-blue-200 mb-2">Onde deseja receber os alertas?</label>
                            <div className="grid grid-cols-2 gap-2.5 p-1 rounded-xl bg-navy-950/60 border border-white/10">
                                <button type="button" id="channelEmailBtn" className="py-2 px-3 rounded-lg text-xs sm:text-sm bg-brand-600 text-white shadow transition-all flex items-center justify-center gap-2 cursor-pointer">
                                    <Mail /> E-mail
                                </button>
                                <button type="button" id="channelWhatsappBtn" className="py-2 px-3 rounded-lg text-xs sm:text-sm text-blue-200 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer">
                                    <MessageCircle /> WhatsApp
                                </button>
                            </div>
                        </div>

                        <div>
                            <label id="notifyInputLabel" htmlFor="notifyContactInput" className="block text-xs text-blue-100 mb-1.5">Seu melhor e-mail</label>
                            <div className="relative">
                                <input 
                                    type="email" 
                                    id="notifyContactInput" 
                                    required
                                    placeholder="voce@exemplo.com"
                                    className="w-full px-4 py-3 rounded-xl bg-navy-950/70 border border-white/20 text-white placeholder-blue-300/50 text-sm focus:outline-none focus:border-blue-400 transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs text-blue-100 mb-2">Categorias de interesse:</label>
                            <div className="flex flex-wrap gap-2" id="notifyCategories">
                                <label className="cursor-pointer">
                                    <input type="checkbox" value="Tecnologia & Dev" className="peer sr-only"/>
                                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs bg-white/10 text-blue-100 border border-white/15 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-400 transition-all">
                                        💻 Tecnologia
                                    </span>
                                </label>
                                <label className="cursor-pointer">
                                    <input type="checkbox" value="Negócios & Empreendedorismo" className="peer sr-only"/>
                                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs bg-white/10 text-blue-100 border border-white/15 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-400 transition-all">
                                        🚀 Negócios
                                    </span>
                                </label>
                                <label className="cursor-pointer">
                                    <input type="checkbox" value="Vendas & Ofertas" className="peer sr-only"/>
                                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs bg-white/10 text-blue-100 border border-white/15 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-400 transition-all">
                                        🏷️ Ofertas
                                    </span>
                                </label>
                                <label className="cursor-pointer">
                                    <input type="checkbox" value="Games" className="peer sr-only"/>
                                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs bg-white/10 text-blue-100 border border-white/15 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-400 transition-all">
                                        🎮 Games
                                    </span>
                                </label>
                                <label className="cursor-pointer">
                                    <input type="checkbox" value="Futebol & Esportes" className="peer sr-only"/>
                                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs bg-white/10 text-blue-100 border border-white/15 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-400 transition-all">
                                        ⚽ Esportes
                                    </span>
                                </label>
                                <label className="cursor-pointer">
                                    <input type="checkbox" value="Educação" className="peer sr-only"/>
                                    <span className="inline-block px-3 py-1.5 rounded-lg text-xs bg-white/10 text-blue-100 border border-white/15 peer-checked:bg-brand-500 peer-checked:text-white peer-checked:border-brand-400 transition-all">
                                        📚 Educação
                                    </span>
                                </label>
                            </div>
                        </div>

                        <button type="submit" className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-blue-50 text-navy-950 font-bold text-sm shadow-lg transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer">
                            <i data-lucide="bell" className="w-4 h-4 text-brand-600"></i>
                            Ativar Notificações de Novos Grupos
                        </button>

                        <div id="notifySuccessBanner" className="hidden p-4 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-100 text-xs sm:text-sm items-start gap-3 animate-scale-in">
                            <i data-lucide="check-circle" className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"></i>
                            <div>
                                <p className="font-bold text-white">Inscrição confirmada com sucesso!</p>
                                <p id="notifySuccessDetail" className="text-emerald-200 mt-0.5">Você receberá notificações assim que novos grupos forem publicados.</p>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </section>
  )
}
