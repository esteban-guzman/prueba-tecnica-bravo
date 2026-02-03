export class ApplicationCreatedEvent {
  readonly eventName = 'ApplicationCreated';
  readonly occurredAt: Date;

  constructor(
    public readonly applicationId: string,
    public readonly country: string,
    public readonly requestedAmount: number,
    public readonly currency: string,
    public readonly documentNumber: string,
  ) {
    this.occurredAt = new Date();
  }
}
