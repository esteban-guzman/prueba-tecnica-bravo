'use client';

import Link from 'next/link';
import { Eye } from 'lucide-react';
import { Application } from '@/types';
import { StatusBadge } from './status-badge';
import { formatDate, formatCurrency } from '@/lib/utils';

interface ApplicationsTableProps {
  applications: Application[];
  isLoading: boolean;
}

export function ApplicationsTable({
  applications,
  isLoading,
}: ApplicationsTableProps) {
  if (isLoading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
        <p className="mt-4 text-gray-500">Loading applications...</p>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500">No applications found</p>
        <Link href="/applications/new" className="btn-primary mt-4 inline-flex">
          Create New Application
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Applicant
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Country
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Amount
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Risk Score
            </th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Created
            </th>
            <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {applications.map((application) => (
            <tr key={application.id} className="hover:bg-gray-50">
              <td className="px-4 py-4 whitespace-nowrap">
                <div>
                  <div className="font-medium text-gray-900">
                    {application.fullName}
                  </div>
                  <div className="text-sm text-gray-500">{application.email}</div>
                </div>
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                <CountryFlag country={application.country} />
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                <span className="font-medium">
                  {formatCurrency(application.requestedAmount, application.currency)}
                </span>
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                <StatusBadge status={application.status} />
              </td>
              <td className="px-4 py-4 whitespace-nowrap">
                {application.riskScore ? (
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{application.riskScore}</span>
                    <RiskLevelIndicator level={application.riskLevel} />
                  </div>
                ) : (
                  <span className="text-gray-400">-</span>
                )}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                {formatDate(application.createdAt)}
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-right">
                <Link
                  href={`/applications/${application.id}`}
                  className="inline-flex items-center text-primary-600 hover:text-primary-700"
                >
                  <Eye className="h-4 w-4 mr-1" />
                  View
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CountryFlag({ country }: { country: string }) {
  const flags: Record<string, string> = {
    ES: '🇪🇸',
    MX: '🇲🇽',
    PT: '🇵🇹',
  };
  const names: Record<string, string> = {
    ES: 'Spain',
    MX: 'Mexico',
    PT: 'Portugal',
  };

  return (
    <span title={names[country]}>
      {flags[country]} {country}
    </span>
  );
}

function RiskLevelIndicator({ level }: { level?: string }) {
  if (!level) return null;

  const colors: Record<string, string> = {
    LOW: 'bg-green-500',
    MEDIUM: 'bg-yellow-500',
    HIGH: 'bg-red-500',
  };

  return (
    <span
      className={`w-2 h-2 rounded-full ${colors[level] || 'bg-gray-500'}`}
      title={`${level} Risk`}
    />
  );
}
