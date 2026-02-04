'use client';

import { RiskLevel } from '@/types';
import { clsx } from 'clsx';
import { Card } from '@/components/shadcn/card';

interface RiskScoreDisplayProps {
  score?: number;
  level?: RiskLevel;
  size?: 'sm' | 'md' | 'lg';
}

export const RiskScoreDisplay = ({
  score = 0,
  level = 'LOW',
  size = 'md',
}: RiskScoreDisplayProps) => {
  const clamp = (v: number, a = 0, b = 100) => Math.max(a, Math.min(b, v));
  const percentage = clamp(((score - 300) / 550) * 100, 0, 100);

  const colors = {
    LOW: { stroke: '#10B981', text: 'text-green-600', bg: 'bg-green-500', ring: 'ring-green-200' },
    MEDIUM: {
      stroke: '#F59E0B',
      text: 'text-amber-600',
      bg: 'bg-yellow-500',
      ring: 'ring-yellow-200',
    },
    HIGH: { stroke: '#EF4444', text: 'text-red-600', bg: 'bg-red-500', ring: 'ring-red-200' },
  } as const;

  const sizeMap = {
    sm: { container: 'w-28 h-28', score: 'text-2xl', label: 'text-xs', svg: 80, stroke: 6 },
    md: { container: 'w-40 h-40', score: 'text-3xl', label: 'text-sm', svg: 100, stroke: 8 },
    lg: { container: 'w-56 h-56', score: 'text-4xl', label: 'text-base', svg: 140, stroke: 10 },
  };

  const s = sizeMap[size];
  const circumference = 2 * Math.PI * 40;
  const dash = (percentage / 100) * circumference;

  const color = colors[level ?? 'LOW'];

  return (
    <Card className="p-6" role="region" aria-label="Risk score">
      <h3 className="text-lg font-semibold mb-4">Risk Score</h3>

      <div className="flex justify-center mb-4">
        <div className={clsx('relative flex items-center justify-center', s.container)}>
          <svg
            className="w-full h-full transform -rotate-90"
            viewBox="0 0 100 100"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="50" cy="50" r="40" fill="none" stroke="#E5E7EB" strokeWidth={s.stroke} />
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke={color.stroke}
              strokeWidth={s.stroke}
              strokeDasharray={`${dash} ${circumference}`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dasharray 800ms ease-out' }}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <div className={clsx('font-bold', s.score, color.text)}>{score}</div>
            <div className="text-sm text-gray-500">out of 850</div>
          </div>
        </div>
      </div>

      <div className="mb-4" aria-hidden>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>300</span>
          <span>850</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={clsx('h-full transition-all duration-500', color.bg)}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      <div className="text-center">
        <span
          className={clsx(
            'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
            level === 'LOW' && 'bg-green-100 text-green-700',
            level === 'MEDIUM' && 'bg-yellow-100 text-yellow-700',
            level === 'HIGH' && 'bg-red-100 text-red-700'
          )}
        >
          <span className="sr-only">Risk level: </span>
          {level} Risk
        </span>
      </div>

      <div className="sr-only" aria-live="polite">
        Risk score {score} out of 850, {level} risk.
      </div>
    </Card>
  );
};
