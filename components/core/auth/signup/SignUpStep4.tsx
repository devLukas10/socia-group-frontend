import { EyeOff, Eye, KeyRound, CheckCircle2, Loader2, ArrowRight, Lock } from 'lucide-react';
import React, { useState } from 'react';

export function SignUpStep4() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const passwordChecks = {
    minLength: password.length >= 8,
    hasUpperOrNumber: /[A-Z0-9]/.test(password),
    matches: password.length > 0 && password === confirmPassword,
  };

  const passwordStrengthScore = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!passwordChecks.minLength) {
      setErrorMsg('A senha deve conter no mínimo 8 caracteres.');
      return;
    }

    if (!passwordChecks.matches) {
      setErrorMsg('As senhas digitadas não coincidem.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-blue-400">
          Passo 4 de 5
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Defina sua senha
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Proteja sua conta SociaGroup para gerenciar seus grupos e notificações com segurança.
        </p>
      </div>

      <form onSubmit={handlePasswordSubmit} className="space-y-4">
        {/* Nova Senha */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Criar senha
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#2563EB]"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Medidor de Força da Senha */}
          <div className="mt-2.5 space-y-1.5">
            <div className="grid grid-cols-4 gap-1.5">
              {[1, 2, 3, 4].map((level) => (
                <div
                  key={level}
                  className={`h-1.5 rounded-full transition-colors ${
                    passwordStrengthScore >= level
                      ? passwordStrengthScore <= 1
                        ? 'bg-rose-500'
                        : passwordStrengthScore <= 2
                          ? 'bg-amber-500'
                          : 'bg-emerald-500'
                      : 'bg-slate-200 dark:bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Confirmar Senha */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Confirmar senha
          </label>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a senha"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#2563EB]"
            />
          </div>
        </div>

        {/* Checklist de Requisitos */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0A1128] border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
          <div
            className={`flex items-center gap-2 font-semibold ${
              passwordChecks.minLength ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Pelo menos 8 caracteres</span>
          </div>
          <div
            className={`flex items-center gap-2 font-semibold ${
              passwordChecks.hasUpperOrNumber
                ? 'text-emerald-600 dark:text-emerald-400'
                : 'text-slate-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Uma letra maiúscula ou número</span>
          </div>
          <div
            className={`flex items-center gap-2 font-semibold ${
              passwordChecks.matches ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>As duas senhas coincidem</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Finalizando cadastro...</span>
            </>
          ) : (
            <>
              <span>Concluir Cadastro</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
