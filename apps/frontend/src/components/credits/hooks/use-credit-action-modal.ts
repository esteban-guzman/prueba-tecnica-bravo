'use client';

import { useState, useCallback, useMemo } from 'react';
import { CreditStatus, RiskLevel } from '@/types/credito.types';
import { useUpdateStatus } from '@/services/credit/hooks/use-update-status';
import { canApproveCredit, validateRejectionReason } from '@/common/utils/credit-validation';
import { REJECTION_REASON } from '@/common/constants/credit.constants';

export type CreditAction = 'APPROVED' | 'REJECTED';

export interface UseCreditActionModalProps {
  creditId: string;
  status: CreditStatus;
  riskScore?: number | null;
  riskLevel?: RiskLevel | null;
  onStatusChange?: () => void;
}

export interface UseCreditActionModalReturn {
  isOpen: boolean;
  action: CreditAction | null;
  reason: string;
  setReason: (reason: string) => void;
  isReasonValid: boolean;
  reasonError: string | undefined;
  reasonLength: number;
  remainingChars: number;
  canApprove: boolean;
  isPending: boolean;
  open: (action: CreditAction) => void;
  close: () => void;
  handleConfirm: () => void;
  reset: () => void;
}

export const useCreditActionModal = ({
  creditId,
  status,
  riskScore,
  riskLevel,
  onStatusChange,
}: UseCreditActionModalProps): UseCreditActionModalReturn => {
  const updateStatus = useUpdateStatus();

  const [isOpen, setIsOpen] = useState(false);
  const [action, setAction] = useState<CreditAction | null>(null);
  const [reason, setReason] = useState('');

  const reasonValidation = useMemo(() => {
    if (action !== 'REJECTED') {
      return { isValid: true, error: undefined };
    }
    return validateRejectionReason(reason);
  }, [action, reason]);

  const canApprove = useMemo(() => {
    return canApproveCredit(status, riskScore, riskLevel);
  }, [status, riskScore, riskLevel]);

  const reasonLength = useMemo(() => reason.trim().length, [reason]);
  const remainingChars = useMemo(() => {
    return Math.max(0, REJECTION_REASON.MIN_LENGTH - reasonLength);
  }, [reasonLength]);

  const open = useCallback((newAction: CreditAction) => {
    setAction(newAction);
    setReason('');
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setReason('');
    setAction(null);
  }, []);

  const reset = useCallback(() => {
    setIsOpen(false);
    setReason('');
    setAction(null);
  }, []);

  const handleConfirm = useCallback(() => {
    if (!creditId || !action) return;

    if (action === 'APPROVED' && !canApprove) {
      return;
    }

    if (action === 'REJECTED') {
      const validation = validateRejectionReason(reason);
      if (!validation.isValid) {
        return;
      }
    }

    updateStatus.mutate(
      {
        id: creditId,
        status: action,
        reason: action === 'REJECTED' ? reason.trim() : undefined,
      },
      {
        onSuccess: () => {
          reset();
          onStatusChange?.();
        },
      }
    );
  }, [creditId, action, reason, canApprove, updateStatus, reset, onStatusChange]);

  return {
    isOpen,
    action,
    reason,
    setReason,
    isReasonValid: reasonValidation.isValid,
    reasonError: reasonValidation.error,
    reasonLength,
    remainingChars,
    canApprove,
    isPending: updateStatus.isPending,
    open,
    close,
    handleConfirm,
    reset,
  };
};
