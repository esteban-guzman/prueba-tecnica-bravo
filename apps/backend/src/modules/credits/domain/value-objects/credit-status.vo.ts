import { CreditStatusValue } from '../enum';
import { InvalidCreditStatusException, InvalidStatusTransitionException } from '@common/exceptions/domain';

const VALID_TRANSITIONS: Record<CreditStatusValue, CreditStatusValue[]> = {
  [CreditStatusValue.PENDING]: [CreditStatusValue.RISK_EVALUATION, CreditStatusValue.CANCELLED],
  [CreditStatusValue.RISK_EVALUATION]: [
    CreditStatusValue.ADDITIONAL_REVIEW,
    CreditStatusValue.APPROVED,
    CreditStatusValue.REJECTED,
  ],
  [CreditStatusValue.ADDITIONAL_REVIEW]: [CreditStatusValue.APPROVED, CreditStatusValue.REJECTED],
  [CreditStatusValue.APPROVED]: [CreditStatusValue.DISBURSED, CreditStatusValue.CANCELLED],
  [CreditStatusValue.REJECTED]: [],
  [CreditStatusValue.CANCELLED]: [],
  [CreditStatusValue.DISBURSED]: [],
};

export class CreditStatus {
  private constructor(private readonly value: CreditStatusValue) {}

  static pending(): CreditStatus {
    return new CreditStatus(CreditStatusValue.PENDING);
  }

  static riskEvaluation(): CreditStatus {
    return new CreditStatus(CreditStatusValue.RISK_EVALUATION);
  }

  static additionalReview(): CreditStatus {
    return new CreditStatus(CreditStatusValue.ADDITIONAL_REVIEW);
  }

  static approved(): CreditStatus {
    return new CreditStatus(CreditStatusValue.APPROVED);
  }

  static rejected(): CreditStatus {
    return new CreditStatus(CreditStatusValue.REJECTED);
  }

  static cancelled(): CreditStatus {
    return new CreditStatus(CreditStatusValue.CANCELLED);
  }

  static disbursed(): CreditStatus {
    return new CreditStatus(CreditStatusValue.DISBURSED);
  }

  static fromString(value: string): CreditStatus {
    const statusValue = CreditStatusValue[value as keyof typeof CreditStatusValue];
    if (!statusValue) {
      throw new InvalidCreditStatusException(`Invalid Credit status: ${value}`);
    }
    return new CreditStatus(statusValue);
  }

  getValue(): CreditStatusValue {
    return this.value;
  }

  isPending(): boolean {
    return this.value === CreditStatusValue.PENDING;
  }

  isInRiskEvaluation(): boolean {
    return this.value === CreditStatusValue.RISK_EVALUATION;
  }

  isInAdditionalReview(): boolean {
    return this.value === CreditStatusValue.ADDITIONAL_REVIEW;
  }

  isApproved(): boolean {
    return this.value === CreditStatusValue.APPROVED;
  }

  isRejected(): boolean {
    return this.value === CreditStatusValue.REJECTED;
  }

  isCancelled(): boolean {
    return this.value === CreditStatusValue.CANCELLED;
  }

  isDisbursed(): boolean {
    return this.value === CreditStatusValue.DISBURSED;
  }

  isTerminal(): boolean {
    return (
      this.value === CreditStatusValue.REJECTED ||
      this.value === CreditStatusValue.CANCELLED ||
      this.value === CreditStatusValue.DISBURSED
    );
  }

  canTransitionTo(target: CreditStatus): boolean {
    const validTargets = VALID_TRANSITIONS[this.value];
    return validTargets.includes(target.value);
  }

  transitionTo(target: CreditStatus): CreditStatus {
    if (!this.canTransitionTo(target)) {
      throw new InvalidStatusTransitionException(`Invalid status transition: ${this.value} -> ${target.value}`);
    }
    return target;
  }

  equals(other: CreditStatus): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
