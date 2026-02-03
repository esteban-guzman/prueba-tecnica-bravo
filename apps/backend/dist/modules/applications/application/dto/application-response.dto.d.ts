export declare class RiskFactorsDto {
    debtToIncome: number;
    creditHistory: number;
    employment: number;
}
export declare class ApplicationResponseDto {
    id: string;
    country: string;
    fullName: string;
    email: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    requestedAmount: number;
    currency: string;
    monthlyIncome: number;
    employmentType: string;
    employmentMonths: number;
    status: string;
    riskScore?: number;
    riskLevel?: string;
    riskFactors?: RiskFactorsDto;
    rejectionReason?: string;
    createdAt: string;
    updatedAt: string;
    processedAt?: string;
}
export declare class PaginatedApplicationsResponseDto {
    data: ApplicationResponseDto[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export declare class ApplicationStatsDto {
    PENDING: number;
    RISK_EVALUATION: number;
    ADDITIONAL_REVIEW: number;
    APPROVED: number;
    REJECTED: number;
    CANCELLED: number;
    DISBURSED: number;
}
