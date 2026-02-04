'use client';

import { useEffect } from 'react';
import { AlertCircle, Home, RefreshCw } from 'lucide-react';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <Card className="p-8 text-center">
          <div className="mb-6">
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-red-100 p-3">
                <AlertCircle className="h-8 w-8 text-red-600" />
              </div>
            </div>
            <div className="text-6xl font-bold text-gray-300 mb-2">500</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Error del servidor</h1>
            <p className="text-gray-600 mb-4">
              Algo salió mal en nuestro servidor. Por favor, intenta de nuevo más tarde.
            </p>
            {error.message && (
              <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-600 text-left">
                <p className="font-medium mb-1">Detalles del error:</p>
                <p className="font-mono text-xs break-all">{error.message}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={reset} variant="primary" className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" />
              Intentar de nuevo
            </Button>
            <Button href="/dashboard" variant="default" className="flex items-center gap-2">
              <Home className="h-4 w-4" />
              Ir al Dashboard
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
