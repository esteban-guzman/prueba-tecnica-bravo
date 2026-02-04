import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class RiskFactorsDto {
  @ApiProperty({ example: 75 })
  debtToIncome: number;

  @ApiProperty({ example: 82 })
  creditHistory: number;

  @ApiProperty({ example: 90 })
  employment: number;
}

export class CreditResponseDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  id: string;

  @ApiProperty({ example: 'ES' })
  country: string;

  @ApiProperty({ example: 'Juan García López' })
  fullName: string;

  @ApiProperty({ example: 'juan.garcia@email.com' })
  email: string;

  @ApiProperty({ example: '+34612345678' })
  phone: string;

  @ApiProperty({ example: 'DNI' })
  documentType: string;

  @ApiProperty({ example: '12345678Z' })
  documentNumber: string;

  @ApiProperty({ example: 10000 })
  requestedAmount: number;

  @ApiProperty({ example: 'EUR' })
  currency: string;

  @ApiProperty({ example: 3000 })
  monthlyIncome: number;

  @ApiProperty({ example: 'EMPLOYED' })
  employmentType: string;

  @ApiProperty({ example: 24 })
  employmentMonths: number;

  @ApiProperty({ example: 'PENDING' })
  status: string;

  @ApiPropertyOptional({ example: 720 })
  riskScore?: number;

  @ApiPropertyOptional({ example: 'MEDIUM' })
  riskLevel?: string;

  @ApiPropertyOptional({ type: RiskFactorsDto })
  riskFactors?: RiskFactorsDto;

  @ApiPropertyOptional({ example: 'High debt-to-income ratio' })
  rejectionReason?: string;

  @ApiPropertyOptional({ example: 'America/Mexico_City' })
  timezone?: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  createdAt: string;

  @ApiProperty({ example: '2024-01-15T10:30:00.000Z' })
  updatedAt: string;

  @ApiPropertyOptional({ example: '2024-01-15T11:00:00.000Z' })
  processedAt?: string;
}

export class PaginatedCreditsResponseDto {
  @ApiProperty({ type: [CreditResponseDto] })
  data: CreditResponseDto[];

  @ApiProperty({ example: 100 })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 50 })
  limit: number;

  @ApiProperty({ example: 2 })
  totalPages: number;
}

export class CreditStatsDto {
  @ApiProperty({ example: 10 })
  PENDING: number;

  @ApiProperty({ example: 5 })
  RISK_EVALUATION: number;

  @ApiProperty({ example: 2 })
  ADDITIONAL_REVIEW: number;

  @ApiProperty({ example: 50 })
  APPROVED: number;

  @ApiProperty({ example: 20 })
  REJECTED: number;

  @ApiProperty({ example: 3 })
  CANCELLED: number;

  @ApiProperty({ example: 45 })
  DISBURSED: number;
}
