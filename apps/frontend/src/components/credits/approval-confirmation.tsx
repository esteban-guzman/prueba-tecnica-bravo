'use client';

import React from 'react';
import { Alert } from '@/components/shadcn/alert';
import { CREDIT_ACTION_MESSAGES } from '@/common/constants/credit.constants';

export interface ApprovalConfirmationProps {
  canApprove: boolean;
  disabledReason?: string | null;
}

export const ApprovalConfirmation = ({ canApprove, disabledReason }: ApprovalConfirmationProps) => {
  if (!canApprove && disabledReason) {
    return (
      <div role="alert">
        <Alert variant="error">
          <p className="font-medium mb-2">{CREDIT_ACTION_MESSAGES.CANNOT_APPROVE_TITLE}</p>
          <p>{disabledReason}</p>
        </Alert>
      </div>
    );
  }

  return (
    <p className="text-gray-700" role="status">
      {CREDIT_ACTION_MESSAGES.CONFIRM_APPROVAL}
    </p>
  );
};
