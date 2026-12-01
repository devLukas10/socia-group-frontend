import { Globe, Layers } from "lucide-react";





export default function Footer() {
    return (
        <footer className="bg-white dark:bg-navy-950 border-t border-slate-200 dark:border-slate-800/80 pt-14 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-100 dark:border-slate-800/80">
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-linear-to-br from-brand-600 to-navy-900 flex items-center justify-center text-white">
                                <Layers />
                            </div>
                            <span className="font-display font-extrabold text-xl text-navy-900 dark:text-white">
                                Socia<span className="text-brand-600">Group</span>
                            </span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                            A maior plataforma de descoberta e divulgação de grupos verificados para WhatsApp, Telegram, Discord e Facebook.
                        </p>
                        <div className="flex items-center gap-3 pt-1">
                            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-brand-600 hover:text-white text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors">
                                <i data-lucide="instagram" className="w-4 h-4"></i>
                            </a>
                            <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-brand-600 hover:text-white text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors">
                                <i data-lucide="twitter" className="w-4 h-4"></i>
                            </a>
                            <a href="#" aria-label="Github" className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-navy-800 hover:bg-brand-600 hover:text-white text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors">
                                <Globe />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-navy-900 dark:text-white mb-4">Plataformas</h4>
                        <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
                            <li><button className="hover:text-brand-600 transition-colors">Grupos de WhatsApp</button></li>
                            <li><button className="hover:text-brand-600 transition-colors">Canais do Telegram</button></li>
                            <li><button className="hover:text-brand-600 transition-colors">Servidores Discord</button></li>
                            <li><button className="hover:text-brand-600 transition-colors">Comunidades Facebook</button></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-navy-900 dark:text-white mb-4">Categorias</h4>
                        <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
                            <li><button className="hover:text-brand-600 transition-colors">Tecnologia & Programação</button></li>
                            <li><button className="hover:text-brand-600 transition-colors">Negócios & Networking</button></li>
                            <li><button className="hover:text-brand-600 transition-colors">Promoções & Cupons</button></li>
                            <li><button className="hover:text-brand-600 transition-colors">Futebol & Esportes</button></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-sm uppercase tracking-wider text-navy-900 dark:text-white mb-4">Comunidade</h4>
                        <ul className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
                            <li><button className="hover:text-brand-600 transition-colors">Divulgar meu Grupo</button></li>
                            <li><a href="#notificacoes" className="hover:text-brand-600 transition-colors">Alertas de Novos Grupos</a></li>
                            <li><a href="#" className="hover:text-brand-600 transition-colors">Diretrizes de Segurança</a></li>
                            <li><a href="#" className="hover:text-brand-600 transition-colors">Termos & Privacidade</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <p>© 2026 SociaGroup. Todos os direitos reservados.</p>
                    <p>Feito para conectar pessoas e comunidades reais.</p>
                </div>
            </div>
        </footer>
    );
}