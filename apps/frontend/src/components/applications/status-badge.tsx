import { ApplicationStatus } from '@/types';
import { clsx } from 'clsx';

interface StatusBadgeProps {
  status: ApplicationStatus;
}

const STATUS_CONFIG: Record<ApplicationStatus, { label: string; className: string }> = {
  PENDING: {
    label: 'Pending',
    className: 'bg-gray-100 text-gray-600',
  },
  RISK_EVALUATION: {
    label: 'Risk Evaluation',
    className: 'bg-blue-100 text-blue-600',
  },
  ADDITIONAL_REVIEW: {
    label: 'Additional Review',
    className: 'bg-yellow-100 text-yellow-600',
  },
  APPROVED: {
    label: 'Approved',
    className: 'bg-green-100 text-green-600',
  },
  REJECTED: {
    label: 'Rejected',
    className: 'bg-red-100 text-red-600',
  },
  CANCELLED: {
    label: 'Cancelled',
    className: 'bg-gray-100 text-gray-500',
  },
  DISBURSED: {
    label: 'Disbursed',
    className: 'bg-purple-100 text-purple-600',
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] || {
    label: status,
    className: 'bg-gray-100 text-gray-600',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
      )}
    >
      {config.label}
    </span>
  );
}
