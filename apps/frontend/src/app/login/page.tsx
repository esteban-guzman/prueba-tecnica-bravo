'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { Input } from '@/components/shadcn/input';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import Image from 'next/image';
import { useLogin } from '@/services/auth/hooks/use-login';

export const dynamic = 'force-dynamic';

function LoginPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const mutation = useLogin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await mutation.mutateAsync({ email, password });

    const redirect = searchParams.get('redirect') || '/dashboard';
    router.replace(redirect);
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <Card className="p-8">
          <div className="text-center mb-8">
            <div className=" bg-[#201D49] rounded-lg flex items-center justify-center mx-auto mb-4 py-2">
              <Image
                src="https://bravocredito.com/wp-content/uploads/2020/04/Logotype3.1.png"
                alt="Logo"
                width={258}
                height={72}
                className="object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold">Bienvenido</h1>
            <p className="text-gray-600">Inicia sesión en tu cuenta</p>
          </div>

          {mutation.isError && (
            <div className="mb-4">
              <div className="bg-red-50 text-red-600 rounded-lg p-3 text-sm">
                Email o contraseña inválidos. Por favor intenta de nuevo.
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label" htmlFor="email">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
              />
            </div>

            <div>
              <label className="label" htmlFor="password">
                Contraseña
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                'Iniciar Sesión'
              )}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
            <p className="font-medium mb-2">Credenciales de Demo:</p>
            <p className="text-gray-600">
              Email: admin@example.com
              <br />
              Contraseña: admin123
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={<div className="min-h-[60vh] flex items-center justify-center">Cargando...</div>}
    >
      <LoginPageContent />
    </Suspense>
  );
}
