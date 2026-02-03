'use client';

import { RiskLevel } from '@/types';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { clsx } from 'clsx';

interface RecommendationCardProps {
  level: RiskLevel;
  rejectionReason?: string;
}

const RECOMMENDATIONS: Record<RiskLevel, {
  icon: typeof CheckCircle;
  title: string;
  description: string;
  className: string;
}> = {
  LOW: {
    icon: CheckCircle,
    title: 'Auto-Approve Recommended',
    description: 'This application has a low risk profile and can be automatically approved based on the risk assessment.',
    className: 'bg-green-50 border-green-200',
  },
  MEDIUM: {
    icon: AlertTriangle,
    title: 'Manual Review Recommended',
    description: 'This application requires manual review by an analyst before making a decision.',
    className: 'bg-yellow-50 border-yellow-200',
  },
  HIGH: {
    icon: XCircle,
    title: 'Additional Verification Required',
    description: 'This application has been flagged for additional verification due to high risk indicators.',
    className: 'bg-red-50 border-red-200',
  },
};

export function RecommendationCard({
  level,
  rejectionReason,
}: RecommendationCardProps) {
  const config = RECOMMENDATIONS[level];
  const Icon = config.icon;

  return (
    <div className={clsx('card p-6 border-2', config.className)}>
      <div className="flex items-start gap-3">
        <Icon
          className={clsx(
            'h-6 w-6 flex-shrink-0',
            level === 'LOW' && 'text-green-600',
            level === 'MEDIUM' && 'text-yellow-600',
            level === 'HIGH' && 'text-red-600',
          )}
        />
        <div>
          <h3 className="font-semibold">{config.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{config.description}</p>
          
          {rejectionReason && (
            <div className="mt-3 p-3 bg-white rounded border">
              <p className="text-sm font-medium text-gray-700">Reason:</p>
              <p className="text-sm text-gray-600">{rejectionReason}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
