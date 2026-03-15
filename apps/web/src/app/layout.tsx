import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CodePRO RP System',
  description: 'Pokročilý Discord Roleplay systém pre slovenské servery',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sk">
      <body className="min-h-screen bg-slate-900 text-white">
        {children}
      </body>
    </html>
  );
}
