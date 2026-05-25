import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { CartDrawer } from '@/components/layout/CartDrawer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GarmiBazaar – Multi-Vendor Marketplace',
  description: "Shop directly from India's best small businesses and artisans.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-50 min-h-screen`}>
        <Navbar />
        <CartDrawer />
        <main>{children}</main>
        <footer className="mt-16 bg-slate-900 text-slate-400 py-10 px-6 text-center text-sm">
          <p className="text-white font-semibold text-base mb-1">GarmiBazaar</p>
          <p>Empowering small businesses across India. © 2026 GarmiBazaar Pvt. Ltd.</p>
        </footer>
      </body>
    </html>
  );
}
