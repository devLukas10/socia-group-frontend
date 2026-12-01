import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SociaGroup — Descubra e Divulgue Grupos & Comunidades',
  description:
    'Plataforma moderna para descobrir, avaliar e divulgar grupos de WhatsApp, Telegram, Discord e Facebook.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 dark:bg-navy-950 dark:text-slate-100 antialiased selection:bg-brand-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
