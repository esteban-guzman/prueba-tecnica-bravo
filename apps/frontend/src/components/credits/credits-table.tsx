'use client';

import { Eye } from 'lucide-react';
import { Credit } from '@/types';
import { StatusBadge } from './status-badge';
import { CountryFlag } from './country-flag';
import { LoadingSpinner } from '@/components/shadcn/loading-spinner';
import { EmptyState } from '@/components/shadcn/empty-state';
import { formatDate, formatCurrency } from '@/common/utils';
import { Button } from '@/components/shadcn/button';
import { useTimezone } from '@/contexts/timezone.context';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@/components/shadcn/table';

interface CreditsTableProps {
  credits: Credit[];
  isLoading: boolean;
  onOpen?: (id: string) => void;
}

export const CreditsTable = ({ credits, isLoading, onOpen }: CreditsTableProps) => {
  if (isLoading) {
    return <LoadingSpinner message="Cargando..." />;
  }

  if (credits.length === 0) {
    return (
      <EmptyState
        title="No se encontraron créditos"
        description="No hay créditos que coincidan con los filtros seleccionados"
        action={{
          label: 'Crear Nuevo Crédito',
          href: '/credits/new',
          variant: 'primary',
        }}
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Solicitante</TableHead>
          <TableHead>País</TableHead>
          <TableHead>Monto</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead>Riesgo</TableHead>
          <TableHead>Creado</TableHead>
          <TableHead className="text-right">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {credits.map((credit) => (
          <CreditRow key={credit.id} credit={credit} onOpen={onOpen} />
        ))}
      </TableBody>
    </Table>
  );
};

const CreditRow = ({ credit, onOpen }: { credit: Credit; onOpen?: (id: string) => void }) => {
  const { timezone } = useTimezone();

  return (
    <TableRow key={credit.id}>
      <TableCell>
        <div>
          <div className="font-medium text-gray-900">{credit.fullName}</div>
          <div className="text-sm text-gray-500">{credit.email}</div>
        </div>
      </TableCell>
      <TableCell>
        <CountryFlag country={credit.country} />
      </TableCell>
      <TableCell>
        <span className="font-medium">
          {formatCurrency(credit.requestedAmount, credit.currency)}
        </span>
      </TableCell>
      <TableCell>
        <StatusBadge status={credit.status} />
      </TableCell>
      <TableCell>
        {credit.riskScore ? (
          <div className="flex items-center gap-2">
            <span className="font-medium">{credit.riskScore}</span>
            <RiskLevelIndicator level={credit.riskLevel} />
          </div>
        ) : (
          <span className="text-gray-400">-</span>
        )}
      </TableCell>
      <TableCell className="text-sm text-gray-500">
        {formatDate(credit.createdAt, { locale: 'es', timezone })}
      </TableCell>
      <TableCell className="text-right">
        <Button
          onClick={() => (onOpen ? onOpen(credit.id) : undefined)}
          variant="ghost"
          size="sm"
          className="inline-flex items-center"
        >
          <Eye className="h-4 w-4 mr-1" />
          Ver
        </Button>
      </TableCell>
    </TableRow>
  );
};

const RiskLevelIndicator = ({ level }: { level?: string }) => {
  if (!level) return null;

  const colors: Record<string, string> = {
    LOW: 'bg-green-500',
    MEDIUM: 'bg-yellow-500',
    HIGH: 'bg-red-500',
  };

  return (
    <span
      className={`w-2 h-2 rounded-full ${colors[level] || 'bg-gray-500'}`}
      title={`Riesgo ${level}`}
      aria-label={`Nivel de riesgo: ${level}`}
    />
  );
};
