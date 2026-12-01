import { RefreshCw, Loader2, ArrowRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

const COUNTRIES = [
  { code: 'AO', name: 'Angola', dial: '+244', flag: '🇦🇴' },
  { code: 'BR', name: 'Brasil', dial: '+55', flag: '🇧🇷' },
  { code: 'PT', name: 'Portugal', dial: '+351', flag: '🇵🇹' },
  { code: 'MZ', name: 'Moçambique', dial: '+258', flag: '🇲🇿' },
  { code: 'CV', name: 'Cabo Verde', dial: '+238', flag: '🇨🇻' },
  { code: 'US', name: 'Estados Unidos', dial: '+1', flag: '🇺🇸' },
];
type ChannelType = 'email' | 'whatsapp';

export function ResetPasswordStep2() {
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [channel, setChannel] = useState<ChannelType>('email');
  
  const [email, setEmail] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('AO');
  const [whatsappNumber, setWhatsappNumber] = useState<string>('');

  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const [resendTimer, setResendTimer] = useState<number>(30);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const selectedCountry = COUNTRIES.find((c) => c.code === countryCode) || COUNTRIES[0];

  useEffect(() => {
    const interval = setInterval(() => {
      setResendTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [resendTimer]);

  const formattedDestination =
    channel === 'email'
      ? email.trim()
      : `${selectedCountry.flag} ${selectedCountry.dial} ${whatsappNumber.trim()}`;

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const updated = [...otp];
    updated[index] = digit;
    setOtp(updated);
    setErrorMsg('');

    if (digit && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const filled = ['', '', '', '', '', ''].map((_, i) => pasted[i] || '');
    setOtp(filled);
    const nextIdx = Math.min(pasted.length, 5);
    otpRefs.current[nextIdx]?.focus();
  };

  const handleVerifyCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const code = otp.join('');
    if (code.length < 6) {
      setErrorMsg('Digite o código completo de 6 dígitos para continuar.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-blue-400">
          Passo 2 de 4
        </span>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Verificar código
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Enviamos um código de 6 dígitos via{' '}
          <strong>{channel === 'email' ? 'E-mail' : 'WhatsApp'}</strong> para{' '}
          <strong className="text-slate-800 dark:text-white">{formattedDestination}</strong>.
        </p>
      </div>

      <form onSubmit={handleVerifyCodeSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2.5">
            Código de verificação
          </label>
          <div className="grid grid-cols-6 gap-2 sm:gap-2.5" onPaste={handleOtpPaste}>
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  otpRefs.current[idx] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                className="w-full h-12 sm:h-14 text-center text-lg sm:text-xl font-extrabold rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:border-brand-600 focus:ring-2 focus:ring-blue-500/20 transition-all"
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs">
          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
            }}
            className="font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white underline cursor-pointer"
          >
            Alterar {channel === 'email' ? 'e-mail' : 'WhatsApp'}
          </button>

          {resendTimer > 0 ? (
            <span className="text-slate-400 font-medium">
              Reenviar em <strong>{resendTimer}s</strong>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setResendTimer(30)}
              className="inline-flex items-center gap-1 font-bold text-brand-600 dark:text-blue-400 hover:underline cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Reenviar código
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 px-5 rounded-xl bg-brand-600 hover:bg-blue-700 text-white text-sm font-bold shadow-lg shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verificando código...</span>
            </>
          ) : (
            <>
              <span>Verificar e Continuar</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
