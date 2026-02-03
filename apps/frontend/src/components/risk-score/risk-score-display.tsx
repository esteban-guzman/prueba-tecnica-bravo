'use client';

import { RiskLevel } from '@/types';
import { clsx } from 'clsx';

interface RiskScoreDisplayProps {
  score: number;
  level: RiskLevel;
}

export function RiskScoreDisplay({ score, level }: RiskScoreDisplayProps) {
  const getColor = () => {
    switch (level) {
      case 'LOW':
        return { bg: 'bg-green-500', text: 'text-green-600', ring: 'ring-green-200' };
      case 'MEDIUM':
        return { bg: 'bg-yellow-500', text: 'text-yellow-600', ring: 'ring-yellow-200' };
      case 'HIGH':
        return { bg: 'bg-red-500', text: 'text-red-600', ring: 'ring-red-200' };
    }
  };

  const colors = getColor();
  const percentage = ((score - 300) / 550) * 100; // 300-850 scale

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4">Risk Score</h3>
      
      {/* Score Circle */}
      <div className="flex justify-center mb-4">
        <div
          className={clsx(
            'w-32 h-32 rounded-full flex items-center justify-center ring-8',
            colors.ring,
          )}
        >
          <div className="text-center">
            <div className={clsx('text-3xl font-bold', colors.text)}>{score}</div>
            <div className="text-sm text-gray-500">out of 850</div>
          </div>
        </div>
      </div>

      {/* Score Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>300</span>
          <span>850</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={clsx('h-full transition-all duration-500', colors.bg)}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Level */}
      <div className="text-center">
        <span
          className={clsx(
            'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
            level === 'LOW' && 'bg-green-100 text-green-700',
            level === 'MEDIUM' && 'bg-yellow-100 text-yellow-700',
            level === 'HIGH' && 'bg-red-100 text-red-700',
          )}
        >
          {level} Risk
        </span>
      </div>
    </div>
  );
}
