'use client';
import { OnboardingLeft } from '@/components/core/auth/OnboardingLeft';
import { Layers, Moon, Sun, ArrowLeft } from 'lucide-react';
import { ReactNode, useState } from 'react';

export default function layout({ children }: { children?: ReactNode }) {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="text-slate-900 dark:text-slate-100 flex flex-col lg:flex-row transition-colors duration-300 font-sans">
        <OnboardingLeft darkMode={darkMode} setDarkMode={setDarkMode} />
        <div className="flex-1 flex flex-col justify-between p-5 sm:p-8 lg:px-10">
          <div className="flex items-center justify-between">
            <a href="#inicio" className="flex lg:hidden items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-linear-to-br from-brand-500 to-navy-950 flex items-center justify-center text-white shadow-md">
                <Layers className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                Socia<span className="text-brand-600">Group</span>
              </span>
            </a>

            <button
              type="button"
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-navy-900 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar ao início
            </button>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Alternar tema"
              className="p-2.5 rounded-xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-brand-600 transition-colors shadow-sm cursor-pointer"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-navy-950" />
              )}
            </button>
          </div>
          {children}
          <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 max-w-md mx-auto">
            Ao continuar, você concorda com os Termos de Uso e a Política de Privacidade da
            SociaGroup.
          </p>
          <p className="text-center hidden text-[11px] text-slate-400 dark:text-slate-500 max-w-lg mx-auto">
            Segurança SociaGroup • Códigos de recuperação expiram automaticamente após alguns
            minutos.
          </p>
        </div>
      </div>
    </div>
  );
}
