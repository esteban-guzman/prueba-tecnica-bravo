'use client';

import React, { useMemo, useCallback } from 'react';
import { CreditStatus, RiskLevel } from '@/types/credito.types';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Modal } from '@/components/shadcn/modal';
import { Alert } from '@/components/shadcn/alert';
import { useCreditActionModal } from './hooks/use-credit-action-modal';
import { CreditActionModalContent } from './credit-action-modal-content';
import {
  isActionableStatus,
  canApproveCredit,
  getApproveDisabledReason,
} from '@/common/utils/credit-validation';
import {
  getModalTitle,
  getButtonVariant,
  getAriaLabel,
} from '@/common/utils/credit-action-helpers';
import { isConfirmDisabled } from '@/common/utils/validation-helpers';

export interface CreditActionsProps {
  creditId: string;
  status: CreditStatus;
  riskScore?: number;
  riskLevel?: RiskLevel;
  onStatusChange?: () => void;
}

export const CreditActions = ({
  creditId,
  status,
  riskScore,
  riskLevel,
  onStatusChange,
}: CreditActionsProps) => {
  const modal = useCreditActionModal({
    creditId,
    status,
    riskScore,
    riskLevel,
    onStatusChange,
  });

  const validation = useMemo(
    () => ({
      canApproveOrReject: isActionableStatus(status),
      approveDisabled: !canApproveCredit(status, riskScore, riskLevel),
      approveDisabledReason: getApproveDisabledReason(status, riskScore, riskLevel),
    }),
    [status, riskScore, riskLevel]
  );

  const confirmDisabled = useMemo(
    () =>
      isConfirmDisabled({
        isPending: modal.isPending,
        action: modal.action,
        canApprove: modal.canApprove,
        isReasonValid: modal.isReasonValid,
      }),
    [modal.isPending, modal.action, modal.canApprove, modal.isReasonValid]
  );

  const handleApprove = useCallback(() => {
    modal.open('APPROVED');
  }, [modal]);

  const handleReject = useCallback(() => {
    modal.open('REJECTED');
  }, [modal]);

  const handleModalClose = useCallback(() => {
    modal.close();
  }, [modal]);

  const handleModalConfirm = useCallback(() => {
    modal.handleConfirm();
  }, [modal]);

  if (!validation.canApproveOrReject && status !== 'PENDING') {
    return null;
  }

  return (
    <>
      <Card className="p-6" role="region" aria-label="Acciones de crédito">
        <h2 className="text-lg font-semibold mb-4">Acciones</h2>
        <div className="space-y-2">
          {validation.canApproveOrReject && (
            <>
              {validation.approveDisabled && validation.approveDisabledReason && (
                <div role="alert" className="mb-2">
                  <Alert variant="warning">
                    <p className="text-sm">{validation.approveDisabledReason}</p>
                  </Alert>
                </div>
              )}
              <Button
                variant="primary"
                className="w-full"
                onClick={handleApprove}
                disabled={modal.isPending || validation.approveDisabled}
                title={
                  validation.approveDisabled
                    ? validation.approveDisabledReason || undefined
                    : undefined
                }
                aria-label="Aprobar crédito"
                aria-describedby={
                  validation.approveDisabled ? 'approve-disabled-reason' : undefined
                }
              >
                Aprobar
              </Button>
              <Button
                variant="danger"
                className="w-full"
                onClick={handleReject}
                disabled={modal.isPending}
                aria-label="Rechazar crédito"
              >
                Rechazar
              </Button>
            </>
          )}
          {status === 'PENDING' && (
            <Button
              variant="ghost"
              className="w-full"
              disabled
              aria-label="Cancelar crédito (deshabilitado)"
            >
              Cancelar
            </Button>
          )}
        </div>
      </Card>

      <Modal
        open={modal.isOpen}
        onClose={handleModalClose}
        title={getModalTitle(modal.action)}
        footer={
          <>
            <Button
              variant="ghost"
              onClick={handleModalClose}
              disabled={modal.isPending}
              aria-label="Cancelar acción"
            >
              Cancelar
            </Button>
            <Button
              variant={getButtonVariant(modal.action)}
              onClick={handleModalConfirm}
              disabled={confirmDisabled}
              aria-label={getAriaLabel(modal.action)}
            >
              {modal.isPending ? 'Procesando...' : 'Confirmar'}
            </Button>
          </>
        }
      >
        <CreditActionModalContent
          action={modal.action}
          reason={modal.reason}
          onReasonChange={modal.setReason}
          isReasonValid={modal.isReasonValid}
          reasonError={modal.reasonError}
          reasonLength={modal.reasonLength}
          remainingChars={modal.remainingChars}
          canApprove={modal.canApprove}
          approveDisabledReason={validation.approveDisabledReason}
          isPending={modal.isPending}
        />
      </Modal>
    </>
  );
};
