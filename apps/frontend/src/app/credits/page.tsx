'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { Plus, Filter, RefreshCw } from 'lucide-react';
import { Select } from '@/components/shadcn/select';
import { PageHeader } from '@/components/shadcn/page-header';
import { Button } from '@/components/shadcn/button';
import { Card } from '@/components/shadcn/card';
import { useCredits } from '@/services/credit/hooks/use-credits';
import { useWebSocket } from '@/services/websocket/hooks/use-websocket';
import { CreditsTable } from '@/components/credits/credits-table';
import { CreditDetailDrawer } from '@/components/credits/credit-detail-drawer';
import { CREDIT_STATUSES, COUNTRIES } from '@/common/constants/credit.constants';
import useDataNormalization from '@/common/hooks/useDataNormalization';

export default function CreditsPage() {
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState(() => ({
    country: searchParams.get('country') || '',
    status: searchParams.get('status') || '',
    page: Number(searchParams.get('page') || 1),
    limit: 10,
  }));

  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      country: searchParams.get('country') || '',
      status: searchParams.get('status') || '',
      page: Number(searchParams.get('page') || 1),
    }));
  }, [searchParams]);

  const { data, isLoading, refetch, isRefetching } = useCredits(filters);
  const { extractCreditsArray } = useDataNormalization();

  const { subscribeToCountry } = useWebSocket({
    onCreditCreated: () => {
      queryClient.invalidateQueries({ queryKey: ['Credits'] });
      queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
    },
    onStatusChanged: (event) => {
      queryClient.invalidateQueries({ queryKey: ['Credits'] });
      queryClient.invalidateQueries({ queryKey: ['Credits-stats'] });
      queryClient.invalidateQueries({ queryKey: ['Credit', event.creditId] });
    },
  });

  useEffect(() => {
    if (filters.country) {
      subscribeToCountry(filters.country);
    }
  }, [filters.country, subscribeToCountry]);

  const credits = extractCreditsArray(data);
  const total = data?.total || 0;
  const totalPages = data?.totalPages || 1;
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const countryOptions = [
    { value: '', label: 'All Countries' },
    ...COUNTRIES.map((c) => ({ value: c.value, label: c.label })),
  ];

  const statusOptions = CREDIT_STATUSES;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Créditos"
        description="Gestiona los créditos de todos los países"
        actions={
          <Link href="/credits/new">
            <Button variant="primary">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Crédito
            </Button>
          </Link>
        }
      />

      <Card className="p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Filter className="h-5 w-5 text-gray-400" />

          <Select
            value={filters.country}
            onChange={(e) => setFilters({ ...filters, country: e.target.value, page: 1 })}
            className="w-40"
          >
            {countryOptions.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </Select>

          <Select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
            className="w-48"
          >
            {statusOptions.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>

          <Button onClick={() => refetch()} variant="ghost" disabled={isRefetching}>
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`} />
            Refresh
          </Button>

          <span className="text-sm text-gray-500 ml-auto">
            {total} crédito{total !== 1 ? 's' : ''} encontrado{total !== 1 ? 's' : ''}
          </span>
        </div>
      </Card>

      <Card>
        <CreditsTable credits={credits} isLoading={isLoading} onOpen={(id) => setSelectedId(id)} />
        {totalPages > 1 && (
          <div className="border-t px-4 py-3 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Page {filters.page} of {totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                disabled={filters.page === 1}
                variant="ghost"
                className="text-sm"
              >
                Previous
              </Button>
              <Button
                onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                disabled={filters.page === totalPages}
                variant="ghost"
                className="text-sm"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
      <CreditDetailDrawer id={selectedId || undefined} onClose={() => setSelectedId(null)} />
    </div>
  );
}
