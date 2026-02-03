'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';
import { Plus, Filter, RefreshCw } from 'lucide-react';
import { applicationsApi } from '@/lib/api';
import { Application, ApplicationStatus, PaginatedResponse } from '@/types';
import { ApplicationsTable } from '@/components/applications/applications-table';
import { StatusBadge } from '@/components/applications/status-badge';

const STATUSES: { value: ApplicationStatus | ''; label: string }[] = [
  { value: '', label: 'All Statuses' },
  { value: 'PENDING', label: 'Pending' },
  { value: 'RISK_EVALUATION', label: 'Risk Evaluation' },
  { value: 'ADDITIONAL_REVIEW', label: 'Additional Review' },
  { value: 'APPROVED', label: 'Approved' },
  { value: 'REJECTED', label: 'Rejected' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'DISBURSED', label: 'Disbursed' },
];

const COUNTRIES = [
  { value: '', label: 'All Countries' },
  { value: 'ES', label: 'Spain' },
  { value: 'MX', label: 'Mexico' },
  { value: 'PT', label: 'Portugal' },
];

export default function ApplicationsPage() {
  const [filters, setFilters] = useState({
    country: '',
    status: '',
    page: 1,
    limit: 10,
  });

  const { data, isLoading, refetch, isRefetching } = useQuery({
    queryKey: ['applications', filters],
    queryFn: () =>
      applicationsApi.getAll({
        country: filters.country || undefined,
        status: filters.status || undefined,
        page: filters.page,
        limit: filters.limit,
      }),
  });

  const applications = data?.data?.data || [];
  const total = data?.data?.total || 0;
  const totalPages = data?.data?.totalPages || 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Applications</h1>
          <p className="text-gray-600">
            Manage credit applications across all countries
          </p>
        </div>
        <Link href="/applications/new" className="btn-primary">
          <Plus className="h-4 w-4 mr-2" />
          New Application
        </Link>
      </div>

      {/* Filters */}
      <div className="card p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <Filter className="h-5 w-5 text-gray-400" />
          
          <select
            value={filters.country}
            onChange={(e) =>
              setFilters({ ...filters, country: e.target.value, page: 1 })
            }
            className="input w-40"
          >
            {COUNTRIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            value={filters.status}
            onChange={(e) =>
              setFilters({ ...filters, status: e.target.value, page: 1 })
            }
            className="input w-48"
          >
            {STATUSES.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>

          <button
            onClick={() => refetch()}
            disabled={isRefetching}
            className="btn-secondary"
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isRefetching ? 'animate-spin' : ''}`}
            />
            Refresh
          </button>

          <span className="text-sm text-gray-500 ml-auto">
            {total} application{total !== 1 ? 's' : ''} found
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="card">
        <ApplicationsTable
          applications={applications}
          isLoading={isLoading}
        />

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="border-t px-4 py-3 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Page {filters.page} of {totalPages}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setFilters({ ...filters, page: filters.page - 1 })
                }
                disabled={filters.page === 1}
                className="btn-secondary text-sm"
              >
                Previous
              </button>
              <button
                onClick={() =>
                  setFilters({ ...filters, page: filters.page + 1 })
                }
                disabled={filters.page === totalPages}
                className="btn-secondary text-sm"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
