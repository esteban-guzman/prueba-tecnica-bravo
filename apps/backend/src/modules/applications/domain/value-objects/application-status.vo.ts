export enum ApplicationStatusValue {
  PENDING = 'PENDING',
  RISK_EVALUATION = 'RISK_EVALUATION',
  ADDITIONAL_REVIEW = 'ADDITIONAL_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  DISBURSED = 'DISBURSED',
}

const VALID_TRANSITIONS: Record<ApplicationStatusValue, ApplicationStatusValue[]> = {
  [ApplicationStatusValue.PENDING]: [
    ApplicationStatusValue.RISK_EVALUATION,
    ApplicationStatusValue.CANCELLED,
  ],
  [ApplicationStatusValue.RISK_EVALUATION]: [
    ApplicationStatusValue.ADDITIONAL_REVIEW,
    ApplicationStatusValue.APPROVED,
    ApplicationStatusValue.REJECTED,
  ],
  [ApplicationStatusValue.ADDITIONAL_REVIEW]: [
    ApplicationStatusValue.APPROVED,
    ApplicationStatusValue.REJECTED,
  ],
  [ApplicationStatusValue.APPROVED]: [
    ApplicationStatusValue.DISBURSED,
    ApplicationStatusValue.CANCELLED,
  ],
  [ApplicationStatusValue.REJECTED]: [],
  [ApplicationStatusValue.CANCELLED]: [],
  [ApplicationStatusValue.DISBURSED]: [],
};

export class ApplicationStatus {
  private constructor(private readonly value: ApplicationStatusValue) {}

  static pending(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.PENDING);
  }

  static riskEvaluation(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.RISK_EVALUATION);
  }

  static additionalReview(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.ADDITIONAL_REVIEW);
  }

  static approved(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.APPROVED);
  }

  static rejected(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.REJECTED);
  }

  static cancelled(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.CANCELLED);
  }

  static disbursed(): ApplicationStatus {
    return new ApplicationStatus(ApplicationStatusValue.DISBURSED);
  }

  static fromString(value: string): ApplicationStatus {
    const statusValue = ApplicationStatusValue[value as keyof typeof ApplicationStatusValue];
    if (!statusValue) {
      throw new Error(`Invalid application status: ${value}`);
    }
    return new ApplicationStatus(statusValue);
  }

  getValue(): ApplicationStatusValue {
    return this.value;
  }

  isPending(): boolean {
    return this.value === ApplicationStatusValue.PENDING;
  }

  isInRiskEvaluation(): boolean {
    return this.value === ApplicationStatusValue.RISK_EVALUATION;
  }

  isInAdditionalReview(): boolean {
    return this.value === ApplicationStatusValue.ADDITIONAL_REVIEW;
  }

  isApproved(): boolean {
    return this.value === ApplicationStatusValue.APPROVED;
  }

  isRejected(): boolean {
    return this.value === ApplicationStatusValue.REJECTED;
  }

  isCancelled(): boolean {
    return this.value === ApplicationStatusValue.CANCELLED;
  }

  isDisbursed(): boolean {
    return this.value === ApplicationStatusValue.DISBURSED;
  }

  isTerminal(): boolean {
    return (
      this.value === ApplicationStatusValue.REJECTED ||
      this.value === ApplicationStatusValue.CANCELLED ||
      this.value === ApplicationStatusValue.DISBURSED
    );
  }

  canTransitionTo(target: ApplicationStatus): boolean {
    const validTargets = VALID_TRANSITIONS[this.value];
    return validTargets.includes(target.value);
  }

  transitionTo(target: ApplicationStatus): ApplicationStatus {
    if (!this.canTransitionTo(target)) {
      throw new Error(
        `Invalid status transition: ${this.value} -> ${target.value}`,
      );
    }
    return target;
  }

  equals(other: ApplicationStatus): boolean {
    return this.value === other.value;
  }

  toString(): string {
    return this.value;
  }
}
