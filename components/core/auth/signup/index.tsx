'use client';

import { Check, AlertCircle } from "lucide-react";
import { useState } from "react";
import { SignUpStep1 } from "./SignUpStep1";
import { SignUpStep2 } from "./SignUpStep2";
import { SignUpStep3 } from "./SignUpStep3";
import { SignUpStep4 } from "./SignUpStep4";
import { SignUpStep5 } from "./SignUpStep5";



const STEP_LABELS = [
  { num: 1, title: 'Conta' },
  { num: 2, title: 'E-mail' },
  { num: 3, title: 'Perfil' },
  { num: 4, title: 'Senha' },
  { num: 5, title: 'Pronto' },
];

type SignUpStep = 1 | 2 | 3 | 4 | 5;

export default function SignupPage() {
  const [step, setStep] = useState<SignUpStep>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');


  return (
    <div className="max-w-lg w-full mx-auto my-auto py-5 space-y-5">
      <div className="px-1">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-4 right-4 top-4 h-0.5 bg-slate-200 dark:bg-slate-800 z-0" />
          <div
            className="absolute left-4 top-4 h-0.5 bg-brand-600 transition-all duration-300 z-0"
            style={{ width: `calc(${((step - 1) / (STEP_LABELS.length - 1)) * 100}% - 16px)` }}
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

        {step === 1 && (
          <SignUpStep1 />
        )}

        {step === 2 && (
          <SignUpStep2 />
        )}

        {step === 3 && (
          <SignUpStep3 />
        )}

        {step === 4 && (
          <SignUpStep4 />
        )}

        {step === 5 && (
          <SignUpStep5 />
        )}
      </div>
    </div>
  );
}
