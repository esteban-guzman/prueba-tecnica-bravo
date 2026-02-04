import { CreditStatus } from '@/types';
import { clsx } from 'clsx';
import { Clock, Check, X, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: CreditStatus | string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const STATUS_CONFIG: Record<
  string,
  { label: string; className: string; Icon?: React.ElementType }
> = {
  PENDING: {
    label: 'Pendiente',
    className: 'bg-amber-100 text-amber-800 border-amber-200',
    Icon: Clock,
  },
  RISK_EVALUATION: {
    label: 'En Evaluación',
    className: 'bg-blue-100 text-blue-800 border-blue-200',
    Icon: AlertCircle,
  },
  ADDITIONAL_REVIEW: {
    label: 'Revisión',
    className: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    Icon: AlertCircle,
  },
  APPROVED: {
    label: 'Aprobado',
    className: 'bg-green-100 text-green-800 border-green-200',
    Icon: Check,
  },
  REJECTED: {
    label: 'Rechazado',
    className: 'bg-red-100 text-red-800 border-red-200',
    Icon: X,
  },
  CANCELLED: {
    label: 'Cancelado',
    className: 'bg-gray-100 text-gray-600 border-gray-200',
  },
  DISBURSED: {
    label: 'Desembolsado',
    className: 'bg-purple-100 text-purple-800 border-purple-200',
  },
};

export const StatusBadge = ({ status, size = 'md', className }: StatusBadgeProps) => {
  const config = STATUS_CONFIG[status] || {
    label: String(status || 'Desconocido'),
    className: 'bg-gray-100 text-gray-700 border-gray-200',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-sm px-3 py-1.5 gap-1.5',
    lg: 'text-base px-4 py-2 gap-2',
  };

  const Icon = config.Icon;

  return (
    <span
      role="status"
      aria-live="polite"
      title={config.label}
      className={clsx(
        'inline-flex items-center rounded-full font-medium border',
        sizes[size],
        config.className,
        className
      )}
    >
      {Icon && <Icon className="w-4 h-4" aria-hidden="true" />}
      <span>{config.label}</span>
    </span>
  );
};
