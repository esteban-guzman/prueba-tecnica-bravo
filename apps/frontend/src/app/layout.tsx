import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import '@/common/style/globals.css';
import { Providers } from '../providers/providers';
import { Navbar } from '@/components/navbar/navbar';
import { TimezoneClock } from '@/components/breadcrumb/timezone-clock';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Bravo Credit',
  description: 'Multinational credit ',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="bg-gray-50 border-b border-gray-200">
              <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-2">
                <TimezoneClock />
              </div>
            </div>
            <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
            <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
              Prueba tecnica Bravo Credit &copy; 2026
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
