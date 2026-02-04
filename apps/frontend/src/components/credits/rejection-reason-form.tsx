'use client';

import React, { useRef, useEffect } from 'react';
import { Alert } from '@/components/shadcn/alert';
import { REJECTION_REASON, CREDIT_ACTION_MESSAGES } from '@/common/constants/credit.constants';

export interface RejectionReasonFormProps {
  reason: string;
  onReasonChange: (reason: string) => void;
  isValid: boolean;
  error?: string;
  reasonLength: number;
  remainingChars: number;
  disabled?: boolean;
}

export const RejectionReasonForm = ({
  reason,
  onReasonChange,
  isValid,
  reasonLength,
  remainingChars,
  disabled = false,
}: RejectionReasonFormProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length <= REJECTION_REASON.MAX_LENGTH) {
      onReasonChange(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
    }
  };

  const isTooShort = reasonLength > 0 && reasonLength < REJECTION_REASON.MIN_LENGTH;

  return (
    <div className="space-y-3">
      <Alert variant="warning">
        <p className="text-sm">{CREDIT_ACTION_MESSAGES.REJECTION_REASON_REQUIRED}</p>
      </Alert>

      <div>
        <label htmlFor="rejection-reason" className="sr-only">
          Razón del rechazo
        </label>
        <textarea
          ref={textareaRef}
          id="rejection-reason"
          value={reason}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          className="w-full mt-3 rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          rows={4}
          placeholder="Razón del rechazo..."
          aria-label="Razón del rechazo"
          aria-describedby="rejection-reason-help rejection-reason-counter"
          aria-invalid={!isValid && reasonLength > 0}
          aria-required="true"
        />

        <div
          id="rejection-reason-help"
          className="mt-2 flex justify-between text-xs"
          aria-live="polite"
        >
          <span className={isTooShort ? 'text-yellow-600' : 'text-gray-500'}>
            {isTooShort
              ? `Mínimo ${REJECTION_REASON.MIN_LENGTH} caracteres (faltan ${remainingChars})`
              : CREDIT_ACTION_MESSAGES.REJECTION_REASON_VALID}
          </span>
          <span
            id="rejection-reason-counter"
            className="text-gray-500"
            aria-label={`${reason.length} de ${REJECTION_REASON.MAX_LENGTH} caracteres`}
          >
            {reason.length}/{REJECTION_REASON.MAX_LENGTH}
          </span>
        </div>

        {isTooShort && (
          <div role="alert" className="mt-2">
            <Alert variant="warning">
              <p className="text-sm">{CREDIT_ACTION_MESSAGES.REJECTION_REASON_TOO_SHORT}</p>
            </Alert>
          </div>
        )}
      </div>
    </div>
  );
};
