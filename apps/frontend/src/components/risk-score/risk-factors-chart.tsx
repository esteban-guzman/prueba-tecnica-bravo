'use client';

import { RiskFactors } from '@/types';

interface RiskFactorsChartProps {
  factors: RiskFactors;
}

const FACTOR_LABELS: Record<keyof RiskFactors, string> = {
  debtToIncome: 'Debt-to-Income',
  creditHistory: 'Credit History',
  employment: 'Employment Stability',
  requestedAmount: 'Requested Amount',
  documentVerification: 'Document Verification',
};

export function RiskFactorsChart({ factors }: RiskFactorsChartProps) {
  const factorEntries = Object.entries(factors) as [keyof RiskFactors, number][];

  return (
    <div className="space-y-4">
      {factorEntries.map(([key, value]) => (
        <FactorBar
          key={key}
          label={FACTOR_LABELS[key]}
          value={value}
        />
      ))}
    </div>
  );
}

function FactorBar({ label, value }: { label: string; value: number }) {
  const getColor = () => {
    if (value >= 70) return 'bg-green-500';
    if (value >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600">{label}</span>
        <span className="font-medium">{value}/100</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${getColor()}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
