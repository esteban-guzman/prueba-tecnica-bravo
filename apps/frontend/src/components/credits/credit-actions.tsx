'use client';

import React, { useState } from 'react';
import { CreditStatus, RiskLevel } from '@/types/credito.types';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Modal } from '@/components/shadcn/modal';
import { Alert } from '@/components/shadcn/alert';
import { useUpdateStatus } from '@/services/credit/hooks/use-update-status';
import { useQueryClient } from '@tanstack/react-query';

export interface CreditActionsProps {
  creditId: string;
  status: CreditStatus;
  riskScore?: number;
  riskLevel?: RiskLevel;
  onStatusChange?: () => void;
}

const MIN_REJECTION_REASON_LENGTH = 10;
const MAX_REJECTION_REASON_LENGTH = 500;

const canApprove = (status: CreditStatus, riskScore?: number, riskLevel?: RiskLevel): boolean => {
  const validStatus = status === 'RISK_EVALUATION' || status === 'ADDITIONAL_REVIEW';
  const hasRiskScore = riskScore !== null && riskScore !== undefined;
  const isNotHighRisk = riskLevel !== 'HIGH';

  return validStatus && hasRiskScore && isNotHighRisk;
};

const getApproveDisabledReason = (
  status: CreditStatus,
  riskScore?: number,
  riskLevel?: RiskLevel
): string | null => {
  if (status !== 'RISK_EVALUATION' && status !== 'ADDITIONAL_REVIEW') {
    return 'El crédito no está en un estado válido para aprobación';
  }
  if (riskScore === null || riskScore === undefined) {
    return 'Falta evaluación de riesgo';
  }
  if (riskLevel === 'HIGH') {
    return 'No se puede aprobar: El crédito tiene riesgo alto (HIGH)';
  }
  return null;
};

export const CreditActions = ({
  creditId,
  status,
  riskScore,
  riskLevel,
  onStatusChange,
}: CreditActionsProps) => {
  const queryClient = useQueryClient();
  const updateStatus = useUpdateStatus();
  const [modalOpen, setModalOpen] = useState(false);
  const [action, setAction] = useState<'APPROVED' | 'REJECTED' | null>(null);
  const [reason, setReason] = useState('');

  const openConfirm = (act: 'APPROVED' | 'REJECTED') => {
    setAction(act);
    setReason('');
    setModalOpen(true);
  };

  const handleConfirm = () => {
    if (!creditId || !action) return;

    if (action === 'APPROVED' && !canApprove(status, riskScore, riskLevel)) {
      const reason = getApproveDisabledReason(status, riskScore, riskLevel);
      if (reason) {
        return;
      }
    }
    if (action === 'REJECTED') {
      const trimmedReason = reason.trim();
      if (!trimmedReason || trimmedReason.length < MIN_REJECTION_REASON_LENGTH) {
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
          queryClient.invalidateQueries({ queryKey: ['Credits'] });
          queryClient.invalidateQueries({ queryKey: ['Credit', creditId] });
          setModalOpen(false);
          setReason('');
          setAction(null);
          onStatusChange?.();
        },
      }
    );
  };

  const canApproveOrReject = status === 'RISK_EVALUATION' || status === 'ADDITIONAL_REVIEW';
  const approveDisabled = !canApprove(status, riskScore, riskLevel);
  const approveDisabledReason = getApproveDisabledReason(status, riskScore, riskLevel);
  const rejectionReasonValid =
    reason.trim().length >= MIN_REJECTION_REASON_LENGTH &&
    reason.trim().length <= MAX_REJECTION_REASON_LENGTH;

  if (!canApproveOrReject && status !== 'PENDING') {
    return null;
  }

  return (
    <>
      <Card className="p-6">
        <h2 className="text-lg font-semibold mb-4">Acciones</h2>
        <div className="space-y-2">
          {canApproveOrReject && (
            <>
              {approveDisabled && approveDisabledReason && (
                <Alert variant="warning" className="mb-2">
                  <p className="text-sm">{approveDisabledReason}</p>
                </Alert>
              )}
              <Button
                variant="primary"
                className="w-full"
                onClick={() => openConfirm('APPROVED')}
                disabled={updateStatus.isPending || approveDisabled}
                title={approveDisabled ? approveDisabledReason || undefined : undefined}
              >
                Aprobar
              </Button>
              <Button
                variant="danger"
                className="w-full"
                onClick={() => openConfirm('REJECTED')}
                disabled={updateStatus.isPending}
              >
                Rechazar
              </Button>
            </>
          )}
          {status === 'PENDING' && (
            <Button variant="ghost" className="w-full" disabled>
              Cancelar
            </Button>
          )}
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setReason('');
          setAction(null);
        }}
        title={action === 'APPROVED' ? 'Confirmar Aprobación' : 'Confirmar Rechazo'}
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => {
                setModalOpen(false);
                setReason('');
                setAction(null);
              }}
            >
              Cancelar
            </Button>
            <Button
              variant={action === 'APPROVED' ? 'primary' : 'danger'}
              onClick={handleConfirm}
              disabled={
                updateStatus.isPending ||
                (action === 'APPROVED' && approveDisabled) ||
                (action === 'REJECTED' && !rejectionReasonValid)
              }
            >
              {updateStatus.isPending ? 'Procesando...' : 'Confirmar'}
            </Button>
          </>
        }
      >
        {action === 'REJECTED' ? (
          <>
            <Alert variant="warning">
              Por favor proporciona una razón para el rechazo (mínimo {MIN_REJECTION_REASON_LENGTH}{' '}
              caracteres)
            </Alert>
            <textarea
              value={reason}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= MAX_REJECTION_REASON_LENGTH) {
                  setReason(value);
                }
              }}
              className="w-full mt-3 rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              rows={4}
              placeholder="Razón del rechazo..."
            />
            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>
                {reason.trim().length < MIN_REJECTION_REASON_LENGTH
                  ? `Mínimo ${MIN_REJECTION_REASON_LENGTH} caracteres (faltan ${MIN_REJECTION_REASON_LENGTH - reason.trim().length})`
                  : 'Longitud válida'}
              </span>
              <span>
                {reason.length}/{MAX_REJECTION_REASON_LENGTH}
              </span>
            </div>
            {reason.trim().length > 0 && reason.trim().length < MIN_REJECTION_REASON_LENGTH && (
              <Alert variant="warning" className="mt-2">
                <p className="text-sm">
                  La razón debe tener al menos {MIN_REJECTION_REASON_LENGTH} caracteres.
                </p>
              </Alert>
            )}
          </>
        ) : (
          <>
            {approveDisabled && approveDisabledReason ? (
              <Alert variant="error">
                <p className="font-medium mb-2">No se puede aprobar este crédito:</p>
                <p>{approveDisabledReason}</p>
              </Alert>
            ) : (
              <p>¿Estás seguro de que quieres aprobar este crédito?</p>
            )}
          </>
        )}
      </Modal>
    </>
  );
};
