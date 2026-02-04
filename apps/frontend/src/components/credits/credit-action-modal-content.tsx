'use client';

import React from 'react';
import { CreditAction } from '@/components/credits/hooks/use-credit-action-modal';
import { RejectionReasonForm } from './rejection-reason-form';
import { ApprovalConfirmation } from './approval-confirmation';

export interface CreditActionModalContentProps {
  action: CreditAction | null;
  reason: string;
  onReasonChange: (reason: string) => void;
  isReasonValid: boolean;
  reasonError?: string;
  reasonLength: number;
  remainingChars: number;
  canApprove: boolean;
  approveDisabledReason?: string | null;
  isPending: boolean;
}

export const CreditActionModalContent: React.FC<CreditActionModalContentProps> = ({
  action,
  reason,
  onReasonChange,
  isReasonValid,
  reasonLength,
  remainingChars,
  canApprove,
  approveDisabledReason,
  isPending,
}) => {
  if (action === 'REJECTED') {
    return (
      <RejectionReasonForm
        reason={reason}
        onReasonChange={onReasonChange}
        isValid={isReasonValid}
        reasonLength={reasonLength}
        remainingChars={remainingChars}
        disabled={isPending}
      />
    );
  }

  return <ApprovalConfirmation canApprove={canApprove} disabledReason={approveDisabledReason} />;
};
