'use client';

import CreditForm from '@/components/credits/credit-form';
import useNewCredit from '@/services/credit/hooks/use-new-credit';

export default function NewCreditPage() {
  const hook = useNewCredit();

  return <CreditForm {...hook} />;
}
