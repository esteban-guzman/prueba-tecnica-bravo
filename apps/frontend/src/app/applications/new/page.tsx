'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { applicationsApi } from '@/lib/api';

const applicationSchema = z.object({
  country: z.enum(['ES', 'MX', 'PT'], {
    required_error: 'Please select a country',
  }),
  fullName: z.string().min(3, 'Name must be at least 3 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(9, 'Please enter a valid phone number'),
  documentNumber: z.string().min(8, 'Please enter a valid document number'),
  requestedAmount: z.number().positive('Amount must be greater than 0'),
  monthlyIncome: z.number().positive('Income must be greater than 0'),
  employmentType: z.enum(['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'RETIRED', 'UNEMPLOYED']),
  employmentMonths: z.number().min(0, 'Must be 0 or greater'),
});

type ApplicationForm = z.infer<typeof applicationSchema>;

const COUNTRIES = [
  { value: 'ES', label: 'Spain', flag: '🇪🇸', currency: 'EUR' },
  { value: 'MX', label: 'Mexico', flag: '🇲🇽', currency: 'MXN' },
  { value: 'PT', label: 'Portugal', flag: '🇵🇹', currency: 'EUR' },
];

const EMPLOYMENT_TYPES = [
  { value: 'EMPLOYED', label: 'Employed' },
  { value: 'SELF_EMPLOYED', label: 'Self-Employed' },
  { value: 'CONTRACTOR', label: 'Contractor' },
  { value: 'RETIRED', label: 'Retired' },
  { value: 'UNEMPLOYED', label: 'Unemployed' },
];

export default function NewApplicationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ApplicationForm>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      country: 'ES',
      employmentType: 'EMPLOYED',
      employmentMonths: 12,
    },
  });

  const selectedCountry = watch('country');
  const currency = COUNTRIES.find((c) => c.value === selectedCountry)?.currency || 'EUR';

  const mutation = useMutation({
    mutationFn: applicationsApi.create,
    onSuccess: (data) => {
      router.push(`/applications/${data.data.id}`);
    },
  });

  const onSubmit = (data: ApplicationForm) => {
    mutation.mutate(data);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/applications" className="btn-secondary p-2">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">New Application</h1>
          <p className="text-gray-600">Submit a credit application</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                s <= step
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`w-16 h-1 ${
                  s < step ? 'bg-primary-600' : 'bg-gray-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="card p-6">
        {mutation.isError && (
          <div className="mb-4 p-4 bg-red-50 text-red-600 rounded-lg">
            Error submitting application. Please try again.
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-4">Personal Information</h2>

            <div>
              <label className="label">Country</label>
              <select {...register('country')} className="input">
                {COUNTRIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.flag} {c.label}
                  </option>
                ))}
              </select>
              {errors.country && (
                <p className="text-red-500 text-sm mt-1">{errors.country.message}</p>
              )}
            </div>

            <div>
              <label className="label">Full Name</label>
              <input
                {...register('fullName')}
                className="input"
                placeholder="Juan García López"
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="label">Email</label>
              <input
                {...register('email')}
                type="email"
                className="input"
                placeholder="juan@email.com"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="label">Phone</label>
              <input
                {...register('phone')}
                className="input"
                placeholder="+34612345678"
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label className="label">Document Number</label>
              <input
                {...register('documentNumber')}
                className="input"
                placeholder="12345678Z"
              />
              {errors.documentNumber && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.documentNumber.message}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-4">Employment Information</h2>

            <div>
              <label className="label">Employment Type</label>
              <select {...register('employmentType')} className="input">
                {EMPLOYMENT_TYPES.map((e) => (
                  <option key={e.value} value={e.value}>
                    {e.label}
                  </option>
                ))}
              </select>
              {errors.employmentType && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.employmentType.message}
                </p>
              )}
            </div>

            <div>
              <label className="label">Months at Current Employment</label>
              <input
                {...register('employmentMonths', { valueAsNumber: true })}
                type="number"
                className="input"
                min="0"
              />
              {errors.employmentMonths && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.employmentMonths.message}
                </p>
              )}
            </div>

            <div>
              <label className="label">Monthly Income ({currency})</label>
              <input
                {...register('monthlyIncome', { valueAsNumber: true })}
                type="number"
                className="input"
                min="0"
                step="100"
              />
              {errors.monthlyIncome && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.monthlyIncome.message}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold mb-4">Loan Details</h2>

            <div>
              <label className="label">Requested Amount ({currency})</label>
              <input
                {...register('requestedAmount', { valueAsNumber: true })}
                type="number"
                className="input"
                min="0"
                step="100"
              />
              {errors.requestedAmount && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.requestedAmount.message}
                </p>
              )}
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-medium mb-2">Summary</h3>
              <p className="text-sm text-gray-600">
                Please review your application before submitting. Once submitted,
                your application will be evaluated automatically.
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6 pt-6 border-t">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="btn-secondary"
            >
              Previous
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep(step + 1)}
              className="btn-primary"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              disabled={mutation.isPending}
              className="btn-primary"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
