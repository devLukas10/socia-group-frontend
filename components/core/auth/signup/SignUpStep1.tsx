import { GoogleSVG } from '@/assets/svg/GoogleSVG';
import { Loader2, Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function SignUpStep1() {
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-blue-400">
          Passo 1 de 5
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Crie sua conta gratuita
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Comece com sua conta Google ou informe seu melhor e-mail para enviarmos o código de
          verificação.
        </p>
      </div>

      <button
        type="button"
        //onClick={handleGoogleSignUp}
        disabled={isGoogleLoading || isLoading}
        className="w-full py-3.5 px-4 rounded-xl bg-white dark:bg-navy-950 hover:bg-slate-50 dark:hover:bg-slate-800/90 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-[#2563EB] dark:hover:border-[#2563EB] text-sm font-bold shadow-sm transition-all flex items-center justify-center gap-3 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
      >
        {isGoogleLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin text-brand-600" />
            <span>Conectando com Google...</span>
          </>
        ) : (
          <>
            <GoogleSVG className="w-5 h-5 shrink-0" />
            <span>Continuar com Google</span>
          </>
        )}
      </button>

      {/* Divisor */}
      <div className="relative flex items-center justify-center">
        <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
        <span className="bg-white dark:bg-navy-900 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 shrink-0">
          ou cadastre-se com e-mail
        </span>
        <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
      </div>

      <form className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Endereço de E-mail
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@exemplo.com"
              className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-600 transition-colors"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading || isGoogleLoading}
          className="w-full py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Enviando código...</span>
            </>
          ) : (
            <>
              <span>Enviar Código de Verificação</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        Já possui uma conta?{' '}
        <a href="#login" className="font-bold text-brand-600 dark:text-blue-400 hover:underline">
          Fazer login
        </a>
      </p>
    </div>
  );
}
