'use client';

import React, { useEffect, useMemo } from 'react';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { Modal } from '@/components/shadcn/modal';
import { Alert } from '@/components/shadcn/alert';
import { useCredit } from '@/services/credit/hooks/use-credit';
import { useQueryClient } from '@tanstack/react-query';
import { StatusBadge } from './status-badge';
import { InfoItem } from './info-item';
import { CountryFlag } from './country-flag';
import { useCreditActionModal } from './hooks/use-credit-action-modal';
import { CreditActionModalContent } from './credit-action-modal-content';
import { formatCurrency, formatDate, cn } from '@/common/utils';
import { CreditStatus } from '@/types/credito.types';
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

interface CreditDetailDrawerProps {
  id?: string;
  onClose?: () => void;
}

const ACTIONABLE_STATUSES: CreditStatus[] = ['RISK_EVALUATION', 'ADDITIONAL_REVIEW', 'PENDING'];

const canShowActions = (status: CreditStatus | undefined): boolean => {
  return status ? ACTIONABLE_STATUSES.includes(status) : false;
};

const canApproveOrReject = (status: CreditStatus | undefined): boolean => {
  return status ? isActionableStatus(status) : false;
};

export const CreditDetailDrawer = ({ id, onClose }: CreditDetailDrawerProps) => {
  const queryClient = useQueryClient();
  const { data: credit, isLoading, isError } = useCredit(id);

  const modal = useCreditActionModal({
    creditId: id || '',
    status: credit?.status || 'PENDING',
    riskScore: credit?.riskScore,
    riskLevel: credit?.riskLevel,
    onStatusChange: () => {
      queryClient.invalidateQueries({ queryKey: ['Credits'] });
      queryClient.invalidateQueries({ queryKey: ['Credit', id] });
    },
  });

  useEffect(() => {
    if (id) {
      queryClient.prefetchQuery({ queryKey: ['Credits'] });
    }
  }, [id, queryClient]);

  const validation = useMemo(() => {
    if (!credit) return null;
    return {
      canApprove: canApproveCredit(credit.status, credit.riskScore, credit.riskLevel),
      approveDisabledReason: getApproveDisabledReason(
        credit.status,
        credit.riskScore,
        credit.riskLevel
      ),
    };
  }, [credit]);

  const openConfirmModal = (status: 'APPROVED' | 'REJECTED') => {
    modal.open(status);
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
        <Card className="p-4">
          <h3 className="font-medium mb-3">Información del Solicitante</h3>
          <div className="space-y-2">
            <InfoItem label="Nombre completo" value={credit.fullName} />
            <InfoItem label="Email" value={credit.email} />
            <InfoItem label="Teléfono" value={credit.phone || '—'} />
            <InfoItem label="País" value={<CountryFlag country={credit.country} showName />} />
          </div>
        </Card>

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

        <Card className="p-4">
          <h3 className="font-medium mb-3">Fechas</h3>
          <div className="space-y-2">
            <InfoItem label="Creado" value={formatDate(credit.createdAt)} />
            <InfoItem label="Actualizado" value={formatDate(credit.updatedAt)} />
          </div>
        </Card>

        {canShowActions(credit.status) && (
          <Card className="p-4">
            <h3 className="font-medium mb-3">Acciones</h3>
            <div className="flex flex-col gap-2">
              {canApproveOrReject(credit.status) && (
                <>
                  {validation && !validation.canApprove && validation.approveDisabledReason && (
                    <div role="alert" className="mb-2">
                      <Alert variant="warning">
                        <p className="text-sm">{validation.approveDisabledReason}</p>
                      </Alert>
                    </div>
                  )}
                  <Button
                    onClick={() => openConfirmModal('APPROVED')}
                    disabled={modal.isPending || (validation && !validation.canApprove) || false}
                    variant="primary"
                    className="w-full"
                    title={
                      validation && !validation.canApprove
                        ? validation.approveDisabledReason || undefined
                        : undefined
                    }
                    aria-label="Aprobar crédito"
                  >
                    Aprobar
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => openConfirmModal('REJECTED')}
                    disabled={modal.isPending}
                    className="w-full"
                    aria-label="Rechazar crédito"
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
        onClick={() => !modal.isOpen && onClose?.()}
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
        open={modal.isOpen}
        onClose={modal.close}
        title={getModalTitle(modal.action)}
        footer={
          <>
            <Button variant="ghost" onClick={modal.close} disabled={modal.isPending}>
              Cancelar
            </Button>
            <Button
              variant={getButtonVariant(modal.action)}
              onClick={modal.handleConfirm}
              disabled={isConfirmDisabled({
                isPending: modal.isPending,
                action: modal.action,
                canApprove: modal.canApprove,
                isReasonValid: modal.isReasonValid,
              })}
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
          approveDisabledReason={validation?.approveDisabledReason}
          isPending={modal.isPending}
        />
      </Modal>
    </div>
  );
};
