import { useState } from 'react';
import {
  Layers,
  Mail,
  MessageCircle,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  BarChart3,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Check,
  RefreshCw,
} from 'lucide-react';
import { ResetPasswordStep1 } from './ResetPasswordStep1';
import { ResetPasswordStep2 } from './ResetPasswordStep2';
import { ResetPasswordStep3 } from './ResetPasswordStep3';

const STEP_LABELS = [
  { num: 1, title: 'Destino' },
  { num: 2, title: 'Verificar' },
  { num: 3, title: 'Nova Senha' },
  { num: 4, title: 'Sucesso' },
];

export default function ResetPasswordPage() {
  const [step, setStep] = useState<number>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleRestartFlow = () => {
    setErrorMsg('');
  };

  return (
    <div className="max-w-lg w-full mx-auto my-auto py-5 space-y-5">
      <div className="px-2">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-5 right-5 top-4 h-0.5 bg-slate-200 dark:bg-slate-800 z-0" />
          <div
            className="absolute left-5 top-4 h-0.5 bg-brand-600 transition-all duration-300 z-0"
            style={{ width: `calc(${((step - 1) / (STEP_LABELS.length - 1)) * 100}% - 20px)` }}
          />

          {STEP_LABELS.map((item) => {
            const isCompleted = step > item.num;
            const isCurrent = step === item.num;

            return (
              <div key={item.num} className="relative z-10 flex flex-col items-center gap-1.5">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold transition-all ${
                    isCompleted
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : isCurrent
                        ? 'bg-brand-600 text-white ring-4 ring-blue-500/20 shadow-md'
                        : 'bg-white dark:bg-navy-900 border border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : item.num}
                </div>
                <span
                  className={`text-[11px] font-bold ${
                    isCurrent
                      ? 'text-brand-600 dark:text-blue-400'
                      : isCompleted
                        ? 'text-slate-700 dark:text-slate-300'
                        : 'text-slate-400'
                  }`}
                >
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl bg-white dark:bg-navy-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-xl shadow-slate-900/5 dark:shadow-black/30">
        {errorMsg && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs font-semibold text-rose-600 dark:text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {step === 1 && <ResetPasswordStep1 />}

        {step === 2 && <ResetPasswordStep2 />}

        {step === 3 && <ResetPasswordStep3 />}

        {step === 4 && (
          <div className="text-center space-y-6 py-2">
            <div className="w-20 h-20 rounded-3xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
              <CheckCircle2 className="w-11 h-11" />
            </div>

            <div className="space-y-1.5">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-brand-600 dark:text-blue-400">
                Passo 4 de 4 • Senha Atualizada
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Senha redefinida com sucesso!
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Sua conta verificada via{' '}
                <strong className="text-slate-800 dark:text-white">WhatsApp</strong> --- já pode ser
                acessada com a nova senha.
              </p>
            </div>

            <div className="pt-1 space-y-2.5">
              <button
                type="button"
                onClick={handleRestartFlow}
                className="w-full py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Ir para o Login</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
