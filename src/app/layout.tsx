import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/ui/Toast';
import AuthHydration from '@/components/auth/AuthHydration';

/* ── Fonts ── */
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

/* ── Metadata ── */
export const metadata: Metadata = {
  title: {
    default: 'Mengal Sales — Fast Delivery Across Pakistan',
    template: '%s | Mengal Sales',
  },
  description:
    'Shop genuine products with Cash on Delivery available nationwide. Fast shipping to all major Pakistani cities.',
  keywords: [
    'online shopping pakistan',
    'COD',
    'cash on delivery',
    'mengal sales',
    'fast delivery pakistan',
  ],
  openGraph: {
    title: 'Mengal Sales',
    description:
      'Shop genuine products with Cash on Delivery available nationwide. Fast shipping to all major Pakistani cities.',
    type: 'website',
  },
};

/* ── Root Layout ── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <AuthHydration />
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
