'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, LayoutDashboard, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

import { cn } from '@/common/utils';
import Image from 'next/image';
import { useLogout } from '@/services/auth/hooks/use-logout';
import { Button } from '../shadcn';
import { getAuthToken } from '@/common/cookies/cookie-utils';

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const { logout } = useLogout();

  const navigation = [
    { name: 'Panel de Control', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Créditos', href: '/credits', icon: FileText },
  ];

  const checkAuthStatus = () => {
    if (typeof window === 'undefined') {
      setIsAuthed(false);
      return;
    }
    try {
      const token = getAuthToken();
      const localStorageToken = localStorage.getItem('token');
      setIsAuthed(!!(token || localStorageToken));
    } catch {
      setIsAuthed(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    checkAuthStatus();

    const handleAuthChange = () => {
      checkAuthStatus();
    };
    window.addEventListener('auth-change', handleAuthChange);

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'token') {
        checkAuthStatus();
      }
    };
    window.addEventListener('storage', handleStorageChange);

    const handleCustomStorageChange = () => {
      checkAuthStatus();
    };
    window.addEventListener('local-storage-change', handleCustomStorageChange);

    const pollInterval = setInterval(() => {
      checkAuthStatus();
    }, 1000);

    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-change', handleCustomStorageChange);
      clearInterval(pollInterval);
    };
  }, []);

  if (pathname && pathname.startsWith('/login')) {
    return null;
  }

  const currentPathname = mounted ? pathname : '';

  return (
    <header className="sticky top-0 z-50 border-b border-primary-700 bg-primary-700 bg-gradient-to-r from-primary-800 via-primary-700 to-primary-600 backdrop-blur supports-[backdrop-filter]:bg-primary-700/80 transition-all">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/dashboard" className="flex items-center gap-2 min-w-0">
              <div className="min-w-0">
                <Image
                  src="https://bravocredito.com/wp-content/uploads/2020/04/Logotype3.1.png"
                  alt="Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                  style={{ filter: 'drop-shadow(0px 2px 4px var(--color-primary-dark, #074173))' }}
                />
              </div>
            </Link>
          </div>

          <nav className="hidden md:flex items-center">
            <div className="flex items-center gap-1 rounded-xl bg-primary-700/40 p-1 shadow">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive =
                  mounted &&
                  (currentPathname === item.href ||
                    (item.href !== '/' && currentPathname.startsWith(item.href)));

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-white text-primary-700 shadow ring-2 ring-primary-400'
                        : 'text-primary-50 hover:bg-primary-400/25 hover:text-white/90'
                    )}
                    style={
                      isActive
                        ? { border: '1px solid var(--color-primary-300, #39A7FF)' }
                        : undefined
                    }
                  >
                    <Icon
                      className={cn('h-4 w-4', isActive ? 'text-primary-600' : 'text-primary-200')}
                      suppressHydrationWarning
                    />
                    <span className="hidden lg:inline">{item.name}</span>
                    <span className="lg:hidden">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            {!isAuthed ? (
              <Button
                href="/login"
                variant="ghost"
                className="hidden md:inline-flex text-primary-50 hover:bg-primary-700 hover:text-white transition-colors"
              >
                <LogIn className="h-4 w-4 mr-2 text-primary-200" suppressHydrationWarning />
                Iniciar Sesión
              </Button>
            ) : (
              <Button
                variant="ghost"
                className="hidden md:inline-flex text-primary-50 hover:bg-primary-700 hover:text-white transition-colors"
                onClick={logout}
              >
                <LogOut className="h-4 w-4 mr-2 text-primary-200" suppressHydrationWarning />
                Cerrar Sesión
              </Button>
            )}
            <Button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              variant="ghost"
              size="sm"
              className="md:hidden p-2 text-primary-50 hover:bg-primary-700"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 text-primary-200" suppressHydrationWarning />
              ) : (
                <Menu className="h-5 w-5 text-primary-200" suppressHydrationWarning />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-primary-500 bg-primary-700/95 shadow-inner">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
              <div className="space-y-1">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    mounted &&
                    (currentPathname === item.href ||
                      (item.href !== '/' && currentPathname.startsWith(item.href)));
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-primary-400/80 text-primary-900 ring-2 ring-primary-300'
                          : 'text-primary-50 hover:bg-primary-700/75 hover:text-white'
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                      style={
                        isActive
                          ? { border: '1px solid var(--color-primary-300, #39A7FF)' }
                          : undefined
                      }
                    >
                      <Icon
                        className={cn(
                          'h-5 w-5',
                          isActive ? 'text-primary-900' : 'text-primary-200'
                        )}
                        suppressHydrationWarning
                      />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
                {!isAuthed ? (
                  <Link
                    href="/login"
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-primary-50 hover:bg-primary-700/80 hover:text-white transition"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LogIn className="h-5 w-5 text-primary-200" suppressHydrationWarning />
                    <span>Iniciar Sesión</span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="w-full flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-primary-50 hover:bg-primary-700/80 hover:text-white transition"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                  >
                    <LogOut className="h-5 w-5 text-primary-200" suppressHydrationWarning />
                    <span>Cerrar Sesión</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
