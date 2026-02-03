import { DocumentNumber } from '../value-objects/document-number.vo';
import { Money, Currency } from '../value-objects/money.vo';
import { ApplicationStatus, ApplicationStatusValue } from '../value-objects/application-status.vo';
import { ApplicationCreatedEvent } from '../events/application-created.event';
import { ApplicationApprovedEvent } from '../events/application-approved.event';
import { StatusChangedEvent } from '../events/status-changed.event';

export interface ApplicationProps {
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
  status: ApplicationStatus;
  riskScore: number | null;
  riskLevel: string | null;
  riskFactors: Record<string, number> | null;
  bankData: Record<string, any> | null;
  rejectionReason: string | null;
  createdAt: Date;
  updatedAt: Date;
  processedAt: Date | null;
}

export class Application {
  private domainEvents: any[] = [];

  private constructor(private props: ApplicationProps) {}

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
  }): Application {
    const id = crypto.randomUUID();
    const now = new Date();

    const application = new Application({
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
      status: ApplicationStatus.pending(),
      riskScore: null,
      riskLevel: null,
      riskFactors: null,
      bankData: null,
      rejectionReason: null,
      createdAt: now,
      updatedAt: now,
      processedAt: null,
    });

    application.addDomainEvent(
      new ApplicationCreatedEvent(
        id,
        params.country,
        params.requestedAmount.getValue(),
        params.requestedAmount.getCurrency(),
        params.documentNumber.getValue(),
      ),
    );

    return application;
  }

  static reconstitute(props: ApplicationProps): Application {
    return new Application(props);
  }


  startRiskEvaluation(): void {
    if (!this.props.status.isPending()) {
      throw new Error('Can only start risk evaluation from PENDING status');
    }

    const previousStatus = this.props.status;
    this.props.status = ApplicationStatus.riskEvaluation();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(
        this.props.id,
        previousStatus.getValue(),
        this.props.status.getValue(),
      ),
    );
  }

  setRiskEvaluation(
    score: number,
    level: string,
    factors: Record<string, number>,
  ): void {
    if (!this.props.status.isInRiskEvaluation()) {
      throw new Error('Can only set risk evaluation when in RISK_EVALUATION status');
    }

    this.props.riskScore = score;
    this.props.riskLevel = level;
    this.props.riskFactors = factors;
    this.props.updatedAt = new Date();

    const previousStatus = this.props.status;
    
    if (level === 'HIGH') {
      this.props.status = ApplicationStatus.additionalReview();
    }

    if (!this.props.status.equals(previousStatus)) {
      this.addDomainEvent(
        new StatusChangedEvent(
          this.props.id,
          previousStatus.getValue(),
          this.props.status.getValue(),
        ),
      );
    }
  }

  approve(): void {
    if (!this.canBeApproved()) {
      throw new Error(
        `Application cannot be approved in current state: ${this.props.status.getValue()}`,
      );
    }

    const previousStatus = this.props.status;
    this.props.status = ApplicationStatus.approved();
    this.props.processedAt = new Date();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(
        this.props.id,
        previousStatus.getValue(),
        this.props.status.getValue(),
      ),
    );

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
      throw new Error(
        `Application cannot be rejected in current state: ${this.props.status.getValue()}`,
      );
    }

    const previousStatus = this.props.status;
    this.props.status = ApplicationStatus.rejected();
    this.props.rejectionReason = reason;
    this.props.processedAt = new Date();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(
        this.props.id,
        previousStatus.getValue(),
        this.props.status.getValue(),
        reason,
      ),
    );
  }

  cancel(reason?: string): void {
    if (this.props.status.isTerminal()) {
      throw new Error('Cannot cancel a terminal application');
    }

    const previousStatus = this.props.status;
    this.props.status = ApplicationStatus.cancelled();
    this.props.rejectionReason = reason || 'Cancelled by user';
    this.props.processedAt = new Date();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(
        this.props.id,
        previousStatus.getValue(),
        this.props.status.getValue(),
        reason,
      ),
    );
  }

  markDisbursed(): void {
    if (!this.props.status.isApproved()) {
      throw new Error('Can only disburse approved applications');
    }

    const previousStatus = this.props.status;
    this.props.status = ApplicationStatus.disbursed();
    this.props.updatedAt = new Date();

    this.addDomainEvent(
      new StatusChangedEvent(
        this.props.id,
        previousStatus.getValue(),
        this.props.status.getValue(),
      ),
    );
  }

  setBankData(data: Record<string, any>): void {
    this.props.bankData = data;
    this.props.updatedAt = new Date();
  }


  private canBeApproved(): boolean {
    return (
      (this.props.status.isInRiskEvaluation() ||
        this.props.status.isInAdditionalReview()) &&
      this.props.riskScore !== null &&
      this.props.riskLevel !== 'HIGH'
    );
  }

  private canBeRejected(): boolean {
    return (
      !this.props.status.isApproved() &&
      !this.props.status.isRejected() &&
      !this.props.status.isDisbursed()
    );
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

  get status(): ApplicationStatus {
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

  get bankData(): Record<string, any> | null {
    return this.props.bankData;
  }

  get rejectionReason(): string | null {
    return this.props.rejectionReason;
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


  getDomainEvents(): any[] {
    return [...this.domainEvents];
  }

  clearDomainEvents(): void {
    this.domainEvents = [];
  }

  private addDomainEvent(event: any): void {
    this.domainEvents.push(event);
  }
}
