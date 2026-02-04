'use client';

import { Home, Search } from 'lucide-react';
import { Button } from '@/components/shadcn';
import { Card } from '@/components/shadcn';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <Card className="p-8 text-center">
          <div className="mb-6">
            <div className="text-6xl font-bold text-gray-300 mb-2">404</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Página no encontrada</h1>
            <p className="text-gray-600">
              Lo sentimos, la página que estás buscando no existe o ha sido movida.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="/dashboard" variant="primary" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Ir al Dashboard
            </Button>
            <Button href="/credits" variant="default" className="flex items-center gap-2">
              <Search className="h-4 w-4" />
              Ver Créditos
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
