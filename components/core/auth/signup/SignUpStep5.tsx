import { CheckCircle2, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';

const COUNTRIES = [
  { code: 'AO', name: 'Angola', dial: '+244', flag: '🇦🇴' },
  { code: 'BR', name: 'Brasil', dial: '+55', flag: '🇧🇷' },
  { code: 'PT', name: 'Portugal', dial: '+351', flag: '🇵🇹' },
  { code: 'MZ', name: 'Moçambique', dial: '+258', flag: '🇲🇿' },
  { code: 'CV', name: 'Cabo Verde', dial: '+238', flag: '🇨🇻' },
  { code: 'US', name: 'Estados Unidos', dial: '+1', flag: '🇺🇸' },
];

const LANGUAGES = [
  { code: 'pt-AO', label: 'Português (Angola)' },
  { code: 'pt-BR', label: 'Português (Brasil)' },
  { code: 'pt-PT', label: 'Português (Portugal)' },
  { code: 'en', label: 'English (US/UK)' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
];


export function SignUpStep5() {
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [email, setEmail] = useState<string>('');

  // Passo 2: Código de Verificação OTP (6 dígitos)
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [fullName, setFullName] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('AO');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [language, setLanguage] = useState<string>('pt-AO');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');

  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];
  const selectedLangObj = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  const resetSignUpFlow = () => {
    setEmail('');
    setOtp(['', '', '', '', '', '']);
    setFullName('');
    setPhoneNumber('');
    setAvatarPreview(null);
    setPassword('');
    setConfirmPassword('');
    setErrorMsg('');
  };

  return (
    <div className="text-center space-y-6 py-2">
      <div className="w-20 h-20 rounded-3xl bg-emerald-500/15 text-emerald-500 flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
        <CheckCircle2 className="w-11 h-11" />
      </div>

      <div className="space-y-1.5">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-brand-600 dark:text-blue-400">
          Passo 5 de 5 • Conta Ativada
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          Bem-vindo(a), {fullName.split(' ')[0]}! 🎉
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
          Sua conta na <strong>SociaGroup</strong> foi criada e configurada com sucesso.
        </p>
      </div>

      {/* Resumo do Perfil Criado */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800 text-left flex items-center gap-3.5">
        {avatarPreview ? (
          <img
            src={avatarPreview}
            alt={fullName}
            className="w-14 h-14 rounded-2xl object-cover shrink-0 ring-2 ring-brand-600"
          />
        ) : (
          <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-brand-600 to-navy-950 text-white flex items-center justify-center text-lg font-extrabold shrink-0">
            {fullName.trim()[0]?.toUpperCase() || 'S'}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-0.5 text-xs">
          <p className="text-sm font-extrabold text-slate-900 dark:text-white truncate">
            {fullName}
          </p>
          <p className="text-slate-500 dark:text-slate-400 truncate">{email}</p>
          <p className="text-slate-500 dark:text-slate-400">
            {selectedCountry.flag} {selectedCountry.name} ({selectedCountry.dial} {phoneNumber}) •{' '}
            {selectedLangObj.label}
          </p>
        </div>
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={resetSignUpFlow}
          className="w-full py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Acessar Dashboard & Explorar Grupos</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
