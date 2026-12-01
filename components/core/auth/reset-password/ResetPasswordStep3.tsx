import { EyeOff, Eye, KeyRound, CheckCircle2, Loader2, Lock, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';

export function ResetPasswordStep3() {
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Estados gerais de UI
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const passwordChecks = {
    minLength: newPassword.length >= 8,
    hasUpperOrNumber: /[A-Z0-9]/.test(newPassword),
    matches: newPassword.length > 0 && newPassword === confirmPassword,
  };

  const passwordStrengthScore = [
    newPassword.length >= 8,
    /[A-Z]/.test(newPassword),
    /[0-9]/.test(newPassword),
    /[^A-Za-z0-9]/.test(newPassword),
  ].filter(Boolean).length;

  const handleResetPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!passwordChecks.minLength) {
      setErrorMsg('A nova senha deve ter no mínimo 8 caracteres.');
      return;
    }

    if (!passwordChecks.matches) {
      setErrorMsg('A confirmação de senha não corresponde à nova senha.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 750);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-blue-400">
          Passo 3 de 4
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Modificar senha
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Crie uma nova senha forte para proteger sua conta SociaGroup.
        </p>
      </div>

      <form onSubmit={handleResetPasswordSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Nova senha
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Mínimo 8 caracteres"
              className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-600"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Medidor de Força */}
          <div className="mt-2.5 grid grid-cols-4 gap-1.5">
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

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Confirmar nova senha
          </label>
          <div className="relative">
            <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Repita a nova senha"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-600"
            />
          </div>
        </div>

        {/* Requisitos */}
        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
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
          className="w-full py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Salvando nova senha...</span>
            </>
          ) : (
            <>
              <span>Salvar Nova Senha</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
