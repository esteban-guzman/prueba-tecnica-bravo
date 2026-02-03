export interface StatusHistoryProps {
  id: string;
  applicationId: string;
  previousStatus: string;
  newStatus: string;
  reason: string | null;
  changedBy: string | null;
  changedAt: Date;
}

export class StatusHistory {
  private constructor(private readonly props: StatusHistoryProps) {}

  static create(params: {
    applicationId: string;
    previousStatus: string;
    newStatus: string;
    reason?: string;
    changedBy?: string;
  }): StatusHistory {
    return new StatusHistory({
      id: crypto.randomUUID(),
      applicationId: params.applicationId,
      previousStatus: params.previousStatus,
      newStatus: params.newStatus,
      reason: params.reason || null,
      changedBy: params.changedBy || null,
      changedAt: new Date(),
    });
  }

  static reconstitute(props: StatusHistoryProps): StatusHistory {
    return new StatusHistory(props);
  }

  get id(): string {
    return this.props.id;
  }

  get applicationId(): string {
    return this.props.applicationId;
  }

  get previousStatus(): string {
    return this.props.previousStatus;
  }

  get newStatus(): string {
    return this.props.newStatus;
  }

  get reason(): string | null {
    return this.props.reason;
  }

  get changedBy(): string | null {
    return this.props.changedBy;
  }

  get changedAt(): Date {
    return this.props.changedAt;
  }
}
