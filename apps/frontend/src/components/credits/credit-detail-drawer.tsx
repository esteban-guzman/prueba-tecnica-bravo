'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Modal } from '@/components/shadcn/modal';
import { Alert } from '@/components/shadcn/alert';
import { useCredit } from '@/services/credit/hooks/use-credit';
import { useUpdateStatus } from '@/services/credit/hooks/use-update-status';
import { useQueryClient } from '@tanstack/react-query';
import { StatusBadge } from './status-badge';
import { InfoItem } from './info-item';
import { CountryFlag } from './country-flag';
import { formatCurrency, formatDate, cn } from '@/common/utils';
import { CreditStatus, RiskLevel } from '@/types/credito.types';

interface CreditDetailDrawerProps {
  id?: string;
  onClose?: () => void;
}

const ACTIONABLE_STATUSES: CreditStatus[] = ['RISK_EVALUATION', 'ADDITIONAL_REVIEW', 'PENDING'];
const APPROVAL_STATUSES: CreditStatus[] = ['RISK_EVALUATION', 'ADDITIONAL_REVIEW'];
const MIN_REJECTION_REASON_LENGTH = 10;
const MAX_REJECTION_REASON_LENGTH = 500;

const canShowActions = (status: CreditStatus | undefined): boolean => {
  return status ? ACTIONABLE_STATUSES.includes(status) : false;
};

const canApproveOrReject = (status: CreditStatus | undefined): boolean => {
  return status ? APPROVAL_STATUSES.includes(status) : false;
};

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

export const CreditDetailDrawer = ({ id, onClose }: CreditDetailDrawerProps) => {
  const queryClient = useQueryClient();
  const { data: credit, isLoading, isError } = useCredit(id);
  const updateStatus = useUpdateStatus();
  const [modalOpen, setModalOpen] = useState(false);
  const [action, setAction] = useState<'APPROVED' | 'REJECTED' | null>(null);
  const [reason, setReason] = useState('');

  useEffect(() => {
    if (id) {
      queryClient.prefetchQuery({ queryKey: ['Credits'] });
    }
  }, [id, queryClient]);

  const openConfirmModal = (status: 'APPROVED' | 'REJECTED') => {
    setAction(status);
    setReason('');
    setModalOpen(true);
  };

  const handleStatusUpdate = () => {
    if (!id || !action || !credit) return;

    // Validación adicional para aprobación
    if (action === 'APPROVED' && !canApprove(credit.status, credit.riskScore, credit.riskLevel)) {
      const reason = getApproveDisabledReason(credit.status, credit.riskScore, credit.riskLevel);
      if (reason) {
        return;
      }
    }

    // Validación de razón de rechazo
    if (action === 'REJECTED') {
      const trimmedReason = reason.trim();
      if (!trimmedReason || trimmedReason.length < MIN_REJECTION_REASON_LENGTH) {
        return;
      }
    }

    updateStatus.mutate(
      {
        id,
        status: action,
        reason: action === 'REJECTED' ? reason.trim() : undefined,
      },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: ['Credits'] });
          queryClient.invalidateQueries({ queryKey: ['Credit', id] });
          setModalOpen(false);
          setReason('');
          setAction(null);
        },
      }
    );
  };

  if (!id) return null;

  const renderDrawerContent = () => {
    if (isLoading) {
      return <div className="text-center py-8 text-gray-500">Cargando detalles...</div>;
    }

    if (isError) {
      return (
        <div className="text-center py-8 text-red-500">
          Error al cargar los detalles del crédito
        </div>
      );
    }

    if (!credit) {
      return <div className="text-center py-8 text-gray-500">No se encontró el crédito</div>;
    }

    return (
      <>
        {/* Información básica */}
        <Card className="p-4">
          <h3 className="font-medium mb-3">Información del Solicitante</h3>
          <div className="space-y-2">
            <InfoItem label="Nombre completo" value={credit.fullName} />
            <InfoItem label="Email" value={credit.email} />
            <InfoItem label="Teléfono" value={credit.phone || '—'} />
            <InfoItem label="País" value={<CountryFlag country={credit.country} showName />} />
          </div>
        </Card>

        {/* Información financiera */}
        <Card className="p-4">
          <h3 className="font-medium mb-3">Información Financiera</h3>
          <div className="space-y-2">
            <InfoItem
              label="Monto solicitado"
              value={formatCurrency(credit.requestedAmount, credit.currency)}
              highlight
            />
            <InfoItem
              label="Ingreso mensual"
              value={formatCurrency(credit.monthlyIncome, credit.currency)}
            />
            <InfoItem label="Moneda" value={credit.currency} />
          </div>
        </Card>

        {/* Fechas */}
        <Card className="p-4">
          <h3 className="font-medium mb-3">Fechas</h3>
          <div className="space-y-2">
            <InfoItem label="Creado" value={formatDate(credit.createdAt)} />
            <InfoItem label="Actualizado" value={formatDate(credit.updatedAt)} />
          </div>
        </Card>

        {/* Acciones */}
        {canShowActions(credit.status) && (
          <Card className="p-4">
            <h3 className="font-medium mb-3">Acciones</h3>
            <div className="flex flex-col gap-2">
              {canApproveOrReject(credit.status) && (
                <>
                  {!canApprove(credit.status, credit.riskScore, credit.riskLevel) &&
                    getApproveDisabledReason(credit.status, credit.riskScore, credit.riskLevel) && (
                      <Alert variant="warning" className="mb-2">
                        <p className="text-sm">
                          {getApproveDisabledReason(
                            credit.status,
                            credit.riskScore,
                            credit.riskLevel
                          )}
                        </p>
                      </Alert>
                    )}
                  <Button
                    onClick={() => openConfirmModal('APPROVED')}
                    disabled={
                      updateStatus.isPending ||
                      !canApprove(credit.status, credit.riskScore, credit.riskLevel)
                    }
                    variant="primary"
                    className="w-full"
                    title={
                      !canApprove(credit.status, credit.riskScore, credit.riskLevel)
                        ? getApproveDisabledReason(
                            credit.status,
                            credit.riskScore,
                            credit.riskLevel
                          ) || undefined
                        : undefined
                    }
                  >
                    Aprobar
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => openConfirmModal('REJECTED')}
                    disabled={updateStatus.isPending}
                    className="w-full"
                  >
                    Rechazar
                  </Button>
                </>
              )}
            </div>
          </Card>
        )}
      </>
    );
  };

  return (
    <div className="fixed inset-0 z-40">
      <div
        className={cn('absolute inset-0 bg-black/30')}
        onClick={() => !modalOpen && onClose?.()}
        aria-label="Cerrar panel"
      />
      <aside
        className={cn(
          'absolute right-0 top-0 h-full w-full sm:w-[520px] bg-white shadow-xl overflow-auto'
        )}
      >
        <div className="p-4 flex items-start justify-between border-b">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-semibold">
              {isLoading ? 'Cargando...' : credit?.fullName || 'Crédito'}
            </h2>
            <p className="text-sm text-gray-500 truncate">{credit?.email}</p>
            {credit?.status && (
              <div className="mt-2">
                <StatusBadge status={credit.status} size="sm" />
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 ml-4">
            <Button variant="ghost" onClick={() => onClose?.()} size="sm">
              Cerrar
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">{renderDrawerContent()}</div>
      </aside>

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
              onClick={handleStatusUpdate}
              disabled={
                updateStatus.isPending ||
                (action === 'APPROVED' &&
                  credit &&
                  !canApprove(credit.status, credit.riskScore, credit.riskLevel)) ||
                (action === 'REJECTED' &&
                  (!reason.trim() || reason.trim().length < MIN_REJECTION_REASON_LENGTH))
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
            {credit &&
            !canApprove(credit.status, credit.riskScore, credit.riskLevel) &&
            getApproveDisabledReason(credit.status, credit.riskScore, credit.riskLevel) ? (
              <Alert variant="error">
                <p className="font-medium mb-2">No se puede aprobar este crédito:</p>
                <p>{getApproveDisabledReason(credit.status, credit.riskScore, credit.riskLevel)}</p>
              </Alert>
            ) : (
              <p>¿Estás seguro de que quieres aprobar este crédito?</p>
            )}
          </>
        )}
      </Modal>
    </div>
  );
};
