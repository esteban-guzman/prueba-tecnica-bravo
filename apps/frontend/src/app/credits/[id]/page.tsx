'use client';

import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Clock, User, DollarSign } from 'lucide-react';
import { useCredit } from '@/services/credit/hooks/use-credit';
import { useWebSocket } from '@/services/websocket/hooks/use-websocket';
import { StatusBadge } from '@/components/credits/status-badge';
import { RiskScoreDisplay } from '@/components/risk-score/risk-score-display';
import { RiskFactorsChart } from '@/components/risk-score/risk-factors-chart';
import { RecommendationCard } from '@/components/risk-score/recommendation-card';
import { Card } from '@/components/shadcn/card';
import { PageHeader } from '@/components/shadcn/page-header';
import { LoadingSpinner } from '@/components/shadcn/loading-spinner';
import { EmptyState } from '@/components/shadcn/empty-state';
import { InfoItem } from '@/components/credits/info-item';
import { CountryFlag } from '@/components/credits/country-flag';
import { CreditActions } from '@/components/credits/credit-actions';
import { formatCurrency } from '@/common/utils';
import { Timeline } from '@/components/shadcn/timeline';
import useDataNormalization from '@/common/hooks/useDataNormalization';
import { getEmploymentTypeLabel } from '@/common/constants/credit.constants';

export default function ApplicationDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const queryClient = useQueryClient();

  const { data, isLoading, error } = useCredit(id);
  const { normalizeCreditResponse } = useDataNormalization();
  const credit = normalizeCreditResponse(data);

  const { subscribeToCredit } = useWebSocket({
    onStatusChanged: (event) => {
      if (event.creditId === id) {
        queryClient.invalidateQueries({ queryKey: ['Credit', id] });
        queryClient.invalidateQueries({ queryKey: ['Credits'] });
      }
    },
    onRiskEvaluated: (event) => {
      if (event.creditId === id) {
        queryClient.invalidateQueries({ queryKey: ['Credit', id] });
      }
    },
  });

  useEffect(() => {
    if (id) {
      subscribeToCredit(id);
    }
  }, [id, subscribeToCredit]);

  if (isLoading) {
    return <LoadingSpinner fullScreen message="Cargando crédito..." />;
  }

  if (error || !credit) {
    return (
      <EmptyState
        title="Error al cargar crédito"
        description="No se pudo cargar la información del crédito solicitado"
        action={{
          label: 'Volver a Créditos',
          href: '/credits',
          variant: 'ghost',
        }}
      />
    );
  }

  const debtToIncomeRatio =
    credit.monthlyIncome > 0
      ? ((credit.requestedAmount / 12 / credit.monthlyIncome) * 100).toFixed(1)
      : '0';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Detalles del Crédito"
        description={`ID: ${credit.id}`}
        backHref="/credits"
        actions={<StatusBadge status={credit.status} />}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary-600" />
              Información del Solicitante
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoItem label="Nombre Completo" value={credit.fullName} />
              <InfoItem label="Email" value={credit.email} />
              <InfoItem label="Teléfono" value={credit.phone} />
              <InfoItem label="País" value={<CountryFlag country={credit.country} showName />} />
              <InfoItem
                label="Documento"
                value={`${credit.documentType}: ${credit.documentNumber}`}
              />
              <InfoItem
                label="Empleo"
                value={`${getEmploymentTypeLabel(credit.employmentType)} (${credit.employmentMonths} meses)`}
              />
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary-600" />
              Información Financiera
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoItem
                label="Monto Solicitado"
                value={formatCurrency(credit.requestedAmount, credit.currency)}
                highlight
              />
              <InfoItem
                label="Ingreso Mensual"
                value={formatCurrency(credit.monthlyIncome, credit.currency)}
              />
              <InfoItem label="Ratio Deuda-Ingreso" value={`${debtToIncomeRatio}%`} />
              <InfoItem label="Moneda" value={credit.currency} />
            </div>
          </Card>

          {credit.riskFactors && (
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Desglose de Factores de Riesgo</h2>
              <RiskFactorsChart factors={credit.riskFactors} />
            </Card>
          )}

          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary-600" />
              Línea de Tiempo
            </h2>
            <Timeline
              items={[
                { label: 'Creado', date: credit.createdAt },
                { label: 'Última Actualización', date: credit.updatedAt },
                ...(credit.processedAt ? [{ label: 'Procesado', date: credit.processedAt }] : []),
              ]}
            />
          </Card>
        </div>

        <div className="space-y-6">
          {credit.riskScore && (
            <RiskScoreDisplay score={credit.riskScore} level={credit.riskLevel || 'MEDIUM'} />
          )}
          {credit.riskLevel && (
            <RecommendationCard level={credit.riskLevel} rejectionReason={credit.rejectionReason} />
          )}

          <CreditActions
            creditId={credit.id}
            status={credit.status}
            riskScore={credit.riskScore}
            riskLevel={credit.riskLevel}
          />
        </div>
      </div>
    </div>
  );
}
