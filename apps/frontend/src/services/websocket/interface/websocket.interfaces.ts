export interface IUseWebSocketOptions {
  onCreditCreated?: (data: ICreditCreatedEvent) => void;
  onStatusChanged?: (data: ICreditStatusChangedEvent) => void;
  onRiskEvaluated?: (data: ICreditRiskEvaluatedEvent) => void;
}

export interface IUseWebSocketReturn {
  isConnected: boolean;
  subscribeToCredit: (creditId: string) => void;
  subscribeToCountry: (country: string) => void;
  unsubscribe: (room: string) => void;
}

export interface ICreditCreatedEvent {
  creditId: string;
  country: string;
  requestedAmount: number;
  currency: string;
  timestamp: string;
}

export interface ICreditStatusChangedEvent {
  creditId: string;
  previousStatus: string;
  newStatus: string;
  reason?: string;
  timestamp: string;
}

export interface ICreditRiskEvaluatedEvent {
  creditId: string;
  score: number;
  level: string;
  factors: Record<string, number>;
  recommendation: string;
  timestamp: string;
}
