export class ApplicationApprovedEvent {
  readonly eventName = 'ApplicationApproved';
  readonly occurredAt: Date;

  constructor(
    public readonly applicationId: string,
    public readonly country: string,
    public readonly approvedAmount: number,
    public readonly riskScore: number,
    public readonly riskLevel: string,
  ) {
    this.occurredAt = new Date();
  }
}
