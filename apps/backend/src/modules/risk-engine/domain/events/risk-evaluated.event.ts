export class RiskEvaluatedEvent {
  readonly eventName = 'RiskEvaluated';
  readonly occurredAt: Date;

  constructor(
    public readonly applicationId: string,
    public readonly score: number,
    public readonly level: string,
    public readonly factors: Record<string, number>,
    public readonly recommendation: string,
  ) {
    this.occurredAt = new Date();
  }
}
