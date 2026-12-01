import { User, Camera, Globe, Languages, Phone, Loader2, ArrowRight } from 'lucide-react';
import React, { useRef, useState } from 'react';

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

export function SignUpStep3() {
  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authProvider, setAuthProvider] = useState<'email' | 'google'>('email');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('AO');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [language, setLanguage] = useState<string>('pt-AO');
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleProfileSetupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Por favor, informe seu nome completo.');
      return;
    }

    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setErrorMsg('Informe um número de telefone válido.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      //setStep(4);
    }, 550);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setErrorMsg('A imagem deve ter no máximo 4MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarPreview(reader.result);
        setErrorMsg('');
      }
    };
    reader.readAsDataURL(file);
  };
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-blue-400">
            Passo 3 de 5
          </span>
          {authProvider === 'google' && (
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 text-[11px] font-bold">
              ✓ E-mail verificado via Google
            </span>
          )}
        </div>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Configure seu perfil
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Essas informações aparecerão nos grupos que você publicar ou comentar.
        </p>
      </div>

      <form onSubmit={handleProfileSetupSubmit} className="space-y-4">
        {/* Upload de Foto de Perfil */}
        <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800">
          <div className="relative shrink-0">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Avatar preview"
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-brand-600"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-brand-600 to-navy-950 text-white flex items-center justify-center text-xl font-extrabold">
                {fullName.trim() ? fullName.trim()[0].toUpperCase() : <User className="w-7 h-7" />}
              </div>
            )}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Escolher foto"
              className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-brand-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-800 dark:text-white">Foto de Perfil</p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              JPG, PNG ou WebP até 4MB.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-1.5 text-xs font-bold text-brand-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              {avatarPreview ? 'Alterar imagem' : 'Carregar foto'}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Nome Completo */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Nome completo *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ex: João Manuel Silva"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-600"
            />
          </div>
        </div>

        {/* País & Idioma */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              País *
            </label>
            <div className="relative">
              <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-600 cursor-pointer"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Idioma *
            </label>
            <div className="relative">
              <Languages className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full pl-10 pr-3 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-600 cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Número de Telefone / WhatsApp */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
            Número de Telefone / WhatsApp *
          </label>
          <div className="flex gap-2">
            <div className="px-3.5 py-3 rounded-xl bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 shrink-0">
              <span>{selectedCountry.flag}</span>
              <span>{selectedCountry.dial}</span>
            </div>
            <div className="relative flex-1">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="923 456 789"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-600"
              />
            </div>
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
              <span>Salvando perfil...</span>
            </>
          ) : (
            <>
              <span>Continuar para Senha</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
