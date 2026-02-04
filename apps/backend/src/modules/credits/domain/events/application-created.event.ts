export class ApplicationCreatedEvent {
  readonly eventName = 'CreditCreated';
  readonly occurredAt: Date;

  constructor(
    public readonly creditId: string,
    public readonly country: string,
    public readonly requestedAmount: number,
    public readonly currency: string,
    public readonly documentNumber: string,
  ) {
    this.occurredAt = new Date();
  }
}
