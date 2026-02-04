'use client';

import Link from 'next/link';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowRight, TrendingUp, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { PageHeader } from '@/components/shadcn/page-header';
import { LoadingSpinner } from '@/components/shadcn/loading-spinner';
import { EmptyState } from '@/components/shadcn/empty-state';
import { KpiCard } from '@/components/credits/kpi-card';
import { creditApi } from '@/services/credit/api/credit.api';
import { StatusBadge } from '@/components/credits/status-badge';
import { useCredits } from '@/services/credit/hooks/use-credits';
import { useWebSocket } from '@/services/websocket/hooks/use-websocket';
import { formatCurrency, formatDate } from '@/common/utils';
import useDataNormalization from '@/common/hooks/useDataNormalization';
import { ICreditsGetStatusResponse } from '@/services/credit/interface/credit.interfaces';

const QueueRow = ({ label, value }: { label: string; value: string }) => {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="text-sm text-gray-600">{label}</div>
      <div className="text-sm font-semibold text-gray-900">{value}</div>
    </div>
  );
};

export default function HomePage() {
  const queryClient = useQueryClient();

  const statsQuery = useQuery({
    queryKey: ['Credits-stats'],
    queryFn: () => creditApi.getStatus(),
    staleTime: 30_000,
  });

  const recentQuery = useCredits({ page: 1, limit: 8 });
  const { normalizeResponse, extractCreditsArray } = useDataNormalization();

  useWebSocket({
    onCreditCreated: () => {
      queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
      queryClient.invalidateQueries({ queryKey: ['Credits'] });
    },
    onStatusChanged: () => {
      queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
      queryClient.invalidateQueries({ queryKey: ['Credits'] });
    },
  });

  const stats = normalizeResponse<ICreditsGetStatusResponse>(statsQuery.data);

  const recent = extractCreditsArray(recentQuery.data);

  const total = stats
    ? Object.values(stats).reduce((acc, n) => acc + (Number.isFinite(Number(n)) ? Number(n) : 0), 0)
    : 0;

  const pending = stats?.PENDING ?? 0;
  const review = (stats?.RISK_EVALUATION ?? 0) + (stats?.ADDITIONAL_REVIEW ?? 0);
  const approved = stats?.APPROVED ?? 0;
  const rejected = stats?.REJECTED ?? 0;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        description="Visión general de la operación y accesos rápidos."
        actions={
          <>
            <Link href="/credits/new">
              <Button variant="primary">
                Nuevo Crédito
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/credits">
              <Button variant="ghost">Ver Créditos</Button>
            </Link>
          </>
        }
      />

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          title="Total"
          value={statsQuery.isLoading ? '—' : String(total)}
          subtitle="Todos los créditos"
          icon={<TrendingUp className="h-5 w-5 text-primary-600" />}
        />
        <KpiCard
          title="Pending"
          value={statsQuery.isLoading ? '—' : String(pending)}
          subtitle="Waiting intake"
          icon={<Clock className="h-5 w-5 text-amber-600" />}
        />
        <KpiCard
          title="Approved"
          value={statsQuery.isLoading ? '—' : String(approved)}
          subtitle="Ready / accepted"
          icon={<CheckCircle2 className="h-5 w-5 text-green-600" />}
        />
        <KpiCard
          title="Rejected"
          value={statsQuery.isLoading ? '—' : String(rejected)}
          subtitle="Declined"
          icon={<XCircle className="h-5 w-5 text-red-600" />}
        />
      </section>

      <section className="grid lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Créditos recientes</h2>
              <p className="text-sm text-gray-600">Últimos registros creados/actualizados.</p>
            </div>
            <Link href="/credits">
              <Button variant="ghost" size="sm">
                Ver lista
              </Button>
            </Link>
          </div>

          {recentQuery.isLoading ? (
            <LoadingSpinner message="Cargando créditos..." />
          ) : recent.length === 0 ? (
            <EmptyState
              title="No hay créditos aún"
              action={{
                label: 'Crear Nuevo Crédito',
                href: '/credits/new',
                variant: 'primary',
              }}
            />
          ) : (
            <div className="divide-y">
              {recent.slice(0, 8).map((credit) => (
                <Link
                  key={credit.id}
                  href={`/credits/${credit.id}`}
                  className="block py-3 hover:bg-gray-50 rounded-lg px-2 -mx-2 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="font-medium text-gray-900 truncate">{credit.fullName}</div>
                      <div className="text-sm text-gray-600">
                        {credit.country} · {formatCurrency(credit.requestedAmount, credit.currency)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        {formatDate(credit.createdAt)}
                      </div>
                    </div>
                    <div className="shrink-0 pt-0.5">
                      <StatusBadge status={credit.status} size="sm" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Work queue</h2>
          <div className="space-y-3">
            <QueueRow label="In review" value={statsQuery.isLoading ? '—' : String(review)} />
            <QueueRow label="Pending" value={statsQuery.isLoading ? '—' : String(pending)} />
            <QueueRow label="Approved" value={statsQuery.isLoading ? '—' : String(approved)} />
            <QueueRow label="Rejected" value={statsQuery.isLoading ? '—' : String(rejected)} />
          </div>
          {statsQuery.isError && (
            <div className="mt-4 text-sm text-red-600">No se pudieron cargar los stats.</div>
          )}
          <div className="mt-6 flex gap-2">
            <Link href="/credits?status=RISK_EVALUATION" className="flex-1">
              <Button variant="primary" className="w-full">
                Review
              </Button>
            </Link>
            <Link href="/credits?status=PENDING" className="flex-1">
              <Button variant="ghost" className="w-full">
                Pending
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
