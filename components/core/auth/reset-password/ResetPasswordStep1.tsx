import { channel } from 'diagnostics_channel';
import { Mail, MessageCircle, Loader2, ArrowRight } from 'lucide-react';
import React, { useState } from 'react';

const COUNTRIES = [
  { code: 'AO', name: 'Angola', dial: '+244', flag: '🇦🇴' },
  { code: 'BR', name: 'Brasil', dial: '+55', flag: '🇧🇷' },
  { code: 'PT', name: 'Portugal', dial: '+351', flag: '🇵🇹' },
  { code: 'MZ', name: 'Moçambique', dial: '+258', flag: '🇲🇿' },
  { code: 'CV', name: 'Cabo Verde', dial: '+238', flag: '🇨🇻' },
  { code: 'US', name: 'Estados Unidos', dial: '+1', flag: '🇺🇸' },
];
type ChannelType = 'email' | 'whatsapp';

export function ResetPasswordStep1() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [channel, setChannel] = useState<ChannelType>('email');
  const [email, setEmail] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('AO');
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');
  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];


  const handleSendCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (channel === 'email') {
      const cleanEmail = email.trim();
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setErrorMsg('Por favor, insira um endereço de e-mail válido.');
        return;
      }
    } else {
      const digitsOnly = whatsappNumber.replace(/\D/g, '');
      if (digitsOnly.length < 7) {
        setErrorMsg('Por favor, insira um número de WhatsApp válido.');
        return;
      }
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      //setOtp(['', '', '', '', '', '']);
      //setResendTimer(30);
      //setStep(2);
    }, 650);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-blue-400">
          Passo 1 de 4
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Esqueceu sua senha?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Escolha como deseja receber o código de verificação para redefinir o acesso à sua conta.
        </p>
      </div>

      {/* Seletor de Canal: E-mail ou WhatsApp */}
      <div className="grid grid-cols-2 gap-2.5 p-1 rounded-2xl bg-slate-100 dark:bg-navy-950 border border-slate-200/80 dark:border-slate-800">
        <button
          type="button"
          onClick={() => {
            setChannel('email');
            setErrorMsg('');
          }}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            channel === 'email'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>E-mail</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setChannel('whatsapp');
            setErrorMsg('');
          }}
          className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            channel === 'whatsapp'
              ? 'bg-brand-600 text-white shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </button>
      </div>

      <form onSubmit={handleSendCodeSubmit} className="space-y-4">
        {channel === 'email' ? (
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              E-mail cadastrado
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
        ) : (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                País / DDI
              </label>
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="w-full px-3.5 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-brand-600 cursor-pointer"
              >
                {COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.name} ({c.dial})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Número do WhatsApp
              </label>
              <div className="flex gap-2">
                <div className="px-3.5 py-3 rounded-xl bg-slate-100 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 flex items-center shrink-0">
                  {selectedCountry.dial}
                </div>
                <input
                  type="tel"
                  required
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="923 456 789"
                  className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-600"
                />
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-60 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Enviando código...</span>
            </>
          ) : (
            <>
              <span>Enviar via {channel === 'email' ? 'E-mail' : 'WhatsApp'}</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      <p className="text-center text-xs text-slate-500 dark:text-slate-400">
        Lembrou a senha?{' '}
        <a href="#login" className="font-bold text-brand-600 dark:text-blue-400 hover:underline">
          Voltar ao login
        </a>
      </p>
    </div>
  );
}
