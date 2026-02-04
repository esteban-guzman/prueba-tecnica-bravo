import { Credit } from '@modules/credits/domain/entities/credit.entity';
import { DocumentNumber } from '@modules/credits/domain/value-objects/document-number.vo';
import { Money } from '@modules/credits/domain/value-objects/money.vo';
import { CreditStatus } from '@/modules/credits/domain/value-objects/credit-status.vo';
import { CreditTypeOrmEntity } from '@modules/credits/infrastructure/persistence/typeorm/entities/credit.typeorm-entity';
import { CreditResponseDto } from '@modules/credits/application/dto/credit-response.dto';

export class CreditMapper {
  static toDomain(entity: CreditTypeOrmEntity): Credit {
    const documentNumber = DocumentNumber.reconstitute(entity.documentNumber, entity.documentType, entity.country);

    const currency = entity.country === 'MX' ? 'MXN' : 'EUR';
    const requestedAmount = Money.reconstitute(parseFloat(entity.requestedAmount), currency);
    const monthlyIncome = Money.reconstitute(parseFloat(entity.monthlyIncome), currency);

    const status = CreditStatus.fromString(entity.status);

    return Credit.reconstitute({
      id: entity.id,
      country: entity.country,
      fullName: entity.fullName,
      email: entity.email,
      phone: entity.phone,
      documentNumber,
      requestedAmount,
      monthlyIncome,
      employmentType: entity.employmentType,
      employmentMonths: entity.employmentMonths,
      status,
      riskScore: entity.riskScore,
      riskLevel: entity.riskLevel,
      riskFactors: entity.riskFactors,
      bankData: entity.bankData,
      rejectionReason: entity.rejectionReason,
      timezone: entity.timezone ?? 'UTC',
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      processedAt: entity.processedAt,
    });
  }

  static toTypeOrm(domain: Credit): Partial<CreditTypeOrmEntity> {
    return {
      id: domain.id,
      country: domain.country,
      fullName: domain.fullName,
      email: domain.email,
      phone: domain.phone,
      documentType: domain.documentNumber.getType(),
      documentNumber: domain.documentNumber.getValue(),
      requestedAmount: domain.requestedAmount.getValue().toString(),
      monthlyIncome: domain.monthlyIncome.getValue().toString(),
      currency: domain.requestedAmount.getCurrency(),
      employmentType: domain.employmentType,
      employmentMonths: domain.employmentMonths,
      status: domain.status.getValue(),
      riskScore: domain.riskScore,
      riskLevel: domain.riskLevel,
      riskFactors: domain.riskFactors,
      bankData: domain.bankData,
      rejectionReason: domain.rejectionReason,
      timezone: domain.timezone ?? null,
      processedAt: domain.processedAt,
    };
  }

  static toResponse(domain: Credit): CreditResponseDto {
    return {
      id: domain.id,
      country: domain.country,
      fullName: domain.fullName,
      email: domain.email,
      phone: domain.phone,
      documentType: domain.documentNumber.getType(),
      documentNumber: domain.documentNumber.getValue(),
      requestedAmount: domain.requestedAmount.getValue(),
      currency: domain.requestedAmount.getCurrency(),
      monthlyIncome: domain.monthlyIncome.getValue(),
      employmentType: domain.employmentType,
      employmentMonths: domain.employmentMonths,
      status: domain.status.getValue(),
      riskScore: domain.riskScore ?? undefined,
      riskLevel: domain.riskLevel ?? undefined,
      riskFactors: domain.riskFactors
        ? {
            debtToIncome: domain.riskFactors['debtToIncome'] ?? domain.riskFactors['debt_to_income'] ?? 0,
            creditHistory: domain.riskFactors['creditHistory'] ?? domain.riskFactors['credit_history'] ?? 0,
            employment: domain.riskFactors['employment'] ?? 0,
          }
        : undefined,
      rejectionReason: domain.rejectionReason ?? undefined,
      timezone: domain.timezone ?? undefined,
      createdAt: domain.createdAt.toISOString(),
      updatedAt: domain.updatedAt.toISOString(),
      processedAt: domain.processedAt?.toISOString(),
    };
  }

  static toResponseList(domains: Credit[]): CreditResponseDto[] {
    return domains.map((domain) => this.toResponse(domain));
  }
}
