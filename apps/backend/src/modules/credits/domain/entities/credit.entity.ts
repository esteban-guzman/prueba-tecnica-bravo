import { DocumentNumber } from '../value-objects/document-number.vo';
import { Money } from '../value-objects/money.vo';
import { CreditStatus } from '../value-objects/credit-status.vo';
import { ApplicationCreatedEvent } from '../events/application-created.event';
import { ApplicationApprovedEvent } from '../events/application-approved.event';
import { StatusChangedEvent } from '../events/status-changed.event';
import { InvalidStatusTransitionException, InvalidCreditStateException } from '@common/exceptions/domain';

export interface CreditProps {
  id: string;
  country: string;
  fullName: string;
  email: string;
  phone: string;
  documentNumber: DocumentNumber;
  requestedAmount: Money;
  monthlyIncome: Money;
  employmentType: string;
  employmentMonths: number;
  status: CreditStatus;
  riskScore: number | null;
  riskLevel: string | null;
  riskFactors: Record<string, number> | null;
  bankData: Record<string, unknown> | null;
  rejectionReason: string | null;
  timezone: string;
  createdAt: Date;
  updatedAt: Date;
  processedAt: Date | null;
}

export class Credit {
  private domainEvents: unknown[] = [];

  private constructor(private props: CreditProps) {}

  static create(params: {
    country: string;
    fullName: string;
    email: string;
    phone: string;
    documentNumber: DocumentNumber;
    requestedAmount: Money;
    monthlyIncome: Money;
    employmentType: string;
    employmentMonths: number;
    timezone: string;
  }): Credit {
    const id = crypto.randomUUID();
    const now = new Date();

    const credit = new Credit({
      id,
      country: params.country,
      fullName: params.fullName,
      email: params.email,
      phone: params.phone,
      documentNumber: params.documentNumber,
      requestedAmount: params.requestedAmount,
      monthlyIncome: params.monthlyIncome,
      employmentType: params.employmentType,
      employmentMonths: params.employmentMonths,
      status: CreditStatus.pending(),
      riskScore: null,
      riskLevel: null,
      riskFactors: null,
      bankData: null,
      rejectionReason: null,
      timezone: params.timezone,
      createdAt: now,
      updatedAt: now,
      processedAt: null,
    });

    credit.addDomainEvent(
      new ApplicationCreatedEvent(
        id,
        params.country,
        params.requestedAmount.getValue(),
        params.requestedAmount.getCurrency(),
        params.documentNumber.getValue(),
      ),
    );

    return credit;
  }

  static reconstitute(props: CreditProps): Credit {
    return new Credit(props);
  }

  startRiskEvaluation(): void {
    if (!this.props.status.isPending()) {
      throw new InvalidStatusTransitionException('Can only start risk evaluation from PENDING status');
    }

    const previousStatus = this.props.status;
    this.props.status = CreditStatus.riskEvaluation();
    this.props.updatedAt = new Date();

    this.addDomainEvent(new StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));
  }

  setRiskEvaluation(score: number, level: string, factors: Record<string, number>): void {
    if (!this.props.status.isInRiskEvaluation()) {
      throw new InvalidStatusTransitionException('Can only set risk evaluation when in RISK_EVALUATION status');
    }

    this.props.riskScore = score;
    this.props.riskLevel = level;
    this.props.riskFactors = factors;
    this.props.updatedAt = new Date();

    const previousStatus = this.props.status;

    if (level === 'HIGH') {
      this.props.status = CreditStatus.additionalReview();
    }

    if (!this.props.status.equals(previousStatus)) {
      this.addDomainEvent(
        new StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()),
      );
    }
  }

  approve(): void {
    if (!this.canBeApproved()) {
      throw new Error(`Credit cannot be approved in current state: ${this.props.status.getValue()}`);
    }

    const previousStatus = this.props.status;
    this.props.status = CreditStatus.approved();
    this.props.processedAt = new Date();
    this.props.updatedAt = new Date();

    this.addDomainEvent(new StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));

    this.addDomainEvent(
      new ApplicationApprovedEvent(
        this.props.id,
        this.props.country,
        this.props.requestedAmount.getValue(),
        this.props.riskScore!,
        this.props.riskLevel!,
      ),
    );
  }

  reject(reason: string): void {
    if (!this.canBeRejected()) {
      throw new InvalidCreditStateException(
        `Credit cannot be rejected in current state: ${this.props.status.getValue()}`,
      );
    }

    const previousStatus = this.props.status;
    this.props.status = CreditStatus.rejected();
    this.props.rejectionReason = reason;
    this.props.processedAt = new Date();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue(), reason),
    );
  }

  cancel(reason?: string): void {
    if (this.props.status.isTerminal()) {
      throw new Error('Cannot cancel a terminal credit');
    }

    const previousStatus = this.props.status;
    this.props.status = CreditStatus.cancelled();
    this.props.rejectionReason = reason || 'Cancelled by user';
    this.props.processedAt = new Date();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue(), reason),
    );
  }

  markDisbursed(): void {
    if (!this.props.status.isApproved()) {
      throw new InvalidCreditStateException('Can only disburse approved credits');
    }

    const previousStatus = this.props.status;
    this.props.status = CreditStatus.disbursed();
    this.props.updatedAt = new Date();

    this.addDomainEvent(new StatusChangedEvent(this.props.id, previousStatus.getValue(), this.props.status.getValue()));
  }

  setBankData(data: Record<string, unknown>): void {
    this.props.bankData = data;
    this.props.updatedAt = new Date();
  }

  private canBeApproved(): boolean {
    return (
      (this.props.status.isInRiskEvaluation() || this.props.status.isInAdditionalReview()) &&
      this.props.riskScore !== null &&
      this.props.riskLevel !== 'HIGH'
    );
  }

  private canBeRejected(): boolean {
    return !this.props.status.isApproved() && !this.props.status.isRejected() && !this.props.status.isDisbursed();
  }

  getDebtToIncomeRatio(): number {
    const monthly = this.props.requestedAmount.getValue() / 12; // Simplified
    return monthly / this.props.monthlyIncome.getValue();
  }

  get id(): string {
    return this.props.id;
  }

  get country(): string {
    return this.props.country;
  }

  get fullName(): string {
    return this.props.fullName;
  }

  get email(): string {
    return this.props.email;
  }

  get phone(): string {
    return this.props.phone;
  }

  get documentNumber(): DocumentNumber {
    return this.props.documentNumber;
  }

  get requestedAmount(): Money {
    return this.props.requestedAmount;
  }

  get monthlyIncome(): Money {
    return this.props.monthlyIncome;
  }

  get employmentType(): string {
    return this.props.employmentType;
  }

  get employmentMonths(): number {
    return this.props.employmentMonths;
  }

  get status(): CreditStatus {
    return this.props.status;
  }

  get riskScore(): number | null {
    return this.props.riskScore;
  }

  get riskLevel(): string | null {
    return this.props.riskLevel;
  }

  get riskFactors(): Record<string, number> | null {
    return this.props.riskFactors;
  }

  get bankData(): Record<string, unknown> | null {
    return this.props.bankData;
  }

  get rejectionReason(): string | null {
    return this.props.rejectionReason;
  }

  get timezone(): string {
    return this.props.timezone;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get updatedAt(): Date {
    return this.props.updatedAt;
  }

  get processedAt(): Date | null {
    return this.props.processedAt;
  }

  getDomainEvents(): unknown[] {
    return [...this.domainEvents];
  }

  clearDomainEvents(): void {
    this.domainEvents = [];
  }

  private addDomainEvent(event: unknown): void {
    this.domainEvents.push(event);
  }
}
