'use client';

import CreditForm from '@/components/credits/credit-form';
import useNewCredit from '@/services/credit/hooks/use-new-credit';

export default function NewCreditPage() {
  const creditFormProps = useNewCredit();

  return (
    <div className="w-full">
      <div className="transition-opacity duration-500 opacity-100">
        <CreditForm {...creditFormProps} />
      </div>
    </div>
  );
}
