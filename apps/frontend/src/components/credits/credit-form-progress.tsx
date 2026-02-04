'use client';

import React from 'react';

interface CreditFormProgressProps {
  currentStep: number;
  stepLabels: string[];
}

export const CreditFormProgress: React.FC<CreditFormProgressProps> = ({
  currentStep,
  stepLabels,
}) => {
  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-4">
        {[1, 2, 3].map((step) => (
          <div key={step} className="flex flex-col items-center flex-1 relative z-10">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                step < currentStep
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30 scale-110'
                  : step === currentStep
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/50 ring-4 ring-primary-200 scale-110'
                    : 'bg-gray-200 text-gray-500'
              }`}
            >
              {step < currentStep ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              ) : (
                step
              )}
            </div>
            <span
              className={`mt-2 text-xs font-medium text-center max-w-[100px] ${
                step <= currentStep ? 'text-gray-900' : 'text-gray-500'
              }`}
            >
              {stepLabels[step - 1]}
            </span>
          </div>
        ))}
      </div>
      <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200 -z-0">
        <div
          className="h-full bg-primary-600 transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / 2) * 100}%` }}
        />
      </div>
    </div>
  );
};
