export class StatusChangedEvent {
  readonly eventName = 'StatusChanged';
  readonly occurredAt: Date;

  constructor(
    public readonly applicationId: string,
    public readonly previousStatus: string,
    public readonly newStatus: string,
    public readonly reason?: string,
  ) {
    this.occurredAt = new Date();
  }
}
