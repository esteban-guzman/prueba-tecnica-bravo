'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, User, FileText, DollarSign } from 'lucide-react';
import { applicationsApi } from '@/lib/api';
import { StatusBadge } from '@/components/applications/status-badge';
import { RiskScoreDisplay } from '@/components/risk-score/risk-score-display';
import { RiskFactorsChart } from '@/components/risk-score/risk-factors-chart';
import { RecommendationCard } from '@/components/risk-score/recommendation-card';
import { formatDate, formatCurrency } from '@/lib/utils';

export default function ApplicationDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const { data, isLoading, error } = useQuery({
    queryKey: ['application', id],
    queryFn: () => applicationsApi.getById(id),
    enabled: !!id,
  });

  const application = data?.data;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600">Error loading application</p>
        <Link href="/applications" className="btn-secondary mt-4">
          Back to Applications
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/applications" className="btn-secondary p-2">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">
              Application Details
            </h1>
            <StatusBadge status={application.status} />
          </div>
          <p className="text-gray-500 text-sm">ID: {application.id}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Applicant Info */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary-600" />
              Applicant Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoItem label="Full Name" value={application.fullName} />
              <InfoItem label="Email" value={application.email} />
              <InfoItem label="Phone" value={application.phone} />
              <InfoItem label="Country" value={getCountryName(application.country)} />
              <InfoItem
                label="Document"
                value={`${application.documentType}: ${application.documentNumber}`}
              />
              <InfoItem
                label="Employment"
                value={`${application.employmentType} (${application.employmentMonths} months)`}
              />
            </div>
          </div>

          {/* Financial Info */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary-600" />
              Financial Information
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <InfoItem
                label="Requested Amount"
                value={formatCurrency(application.requestedAmount, application.currency)}
                highlight
              />
              <InfoItem
                label="Monthly Income"
                value={formatCurrency(application.monthlyIncome, application.currency)}
              />
              <InfoItem
                label="Debt-to-Income Ratio"
                value={`${((application.requestedAmount / 12 / application.monthlyIncome) * 100).toFixed(1)}%`}
              />
              <InfoItem label="Currency" value={application.currency} />
            </div>
          </div>

          {/* Risk Factors */}
          {application.riskFactors && (
            <div className="card p-6">
              <h2 className="text-lg font-semibold mb-4">Risk Factor Breakdown</h2>
              <RiskFactorsChart factors={application.riskFactors} />
            </div>
          )}

          {/* Timeline */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary-600" />
              Timeline
            </h2>
            <div className="space-y-3">
              <TimelineItem
                label="Created"
                date={application.createdAt}
              />
              <TimelineItem
                label="Last Updated"
                date={application.updatedAt}
              />
              {application.processedAt && (
                <TimelineItem
                  label="Processed"
                  date={application.processedAt}
                />
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Risk Score */}
          {application.riskScore && (
            <RiskScoreDisplay
              score={application.riskScore}
              level={application.riskLevel || 'MEDIUM'}
            />
          )}

          {/* Recommendation */}
          {application.riskLevel && (
            <RecommendationCard
              level={application.riskLevel}
              rejectionReason={application.rejectionReason}
            />
          )}

          {/* Actions */}
          <div className="card p-6">
            <h2 className="text-lg font-semibold mb-4">Actions</h2>
            <div className="space-y-2">
              {application.status === 'RISK_EVALUATION' && (
                <>
                  <button className="btn-primary w-full">Approve</button>
                  <button className="btn-danger w-full">Reject</button>
                </>
              )}
              {application.status === 'ADDITIONAL_REVIEW' && (
                <>
                  <button className="btn-primary w-full">Approve</button>
                  <button className="btn-danger w-full">Reject</button>
                </>
              )}
              {application.status === 'PENDING' && (
                <button className="btn-secondary w-full">Cancel</button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoItem({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className={`font-medium ${highlight ? 'text-lg text-primary-600' : ''}`}>
        {value}
      </dd>
    </div>
  );
}

function TimelineItem({ label, date }: { label: string; date: string }) {
  return (
    <div className="flex justify-between items-center text-sm">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium">{formatDate(date)}</span>
    </div>
  );
}

function getCountryName(code: string): string {
  const countries: Record<string, string> = {
    ES: 'Spain',
    MX: 'Mexico',
    PT: 'Portugal',
  };
  return countries[code] || code;
}
