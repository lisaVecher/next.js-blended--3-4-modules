import type { Metadata } from 'next';

import 'modern-normalize/modern-normalize.css';
import './globals.css';

import Header from '@/components/Header/Header';

export const metadata: Metadata = {
  title: 'Currency Exchange',
  description: 'Currency exchange application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
