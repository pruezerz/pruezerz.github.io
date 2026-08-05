import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { IBM_Plex_Sans, Sora } from 'next/font/google';
import './globals.css';

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  weight: ['400', '500', '600', '700'],
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'Active Data / Trading Plan',
  description: 'Responsive trading plan dashboard for support, resistance, and actionable status.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${ibmPlexSans.variable} ${sora.variable} bg-bg text-text antialiased`}>
        {children}
      </body>
    </html>
  );
}
