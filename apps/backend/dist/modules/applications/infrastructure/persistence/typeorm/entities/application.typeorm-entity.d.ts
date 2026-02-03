import { StatusHistoryTypeOrmEntity } from './status-history.typeorm-entity';
export declare class ApplicationTypeOrmEntity {
    id: string;
    country: string;
    fullName: string;
    email: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    requestedAmount: string;
    monthlyIncome: string;
    currency: string;
    employmentType: string;
    employmentMonths: number;
    status: string;
    riskScore: number | null;
    riskLevel: string | null;
    riskFactors: Record<string, number> | null;
    bankData: Record<string, any> | null;
    rejectionReason: string | null;
    createdAt: Date;
    updatedAt: Date;
    processedAt: Date | null;
    statusHistory: StatusHistoryTypeOrmEntity[];
}
