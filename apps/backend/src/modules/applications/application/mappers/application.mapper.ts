import { Application } from '../../domain/entities/application.entity';
import { DocumentNumber } from '../../domain/value-objects/document-number.vo';
import { Money, Currency } from '../../domain/value-objects/money.vo';
import { ApplicationStatus } from '../../domain/value-objects/application-status.vo';
import { ApplicationTypeOrmEntity } from '../../infrastructure/persistence/typeorm/entities/application.typeorm-entity';
import { ApplicationResponseDto } from '../dto/application-response.dto';

export class ApplicationMapper {
  static toDomain(entity: ApplicationTypeOrmEntity): Application {
    const documentNumber = DocumentNumber.reconstitute(
      entity.documentNumber,
      entity.documentType,
      entity.country,
    );

    const currency = (entity.country === 'MX' ? 'MXN' : 'EUR') as Currency;
    const requestedAmount = Money.reconstitute(
      parseFloat(entity.requestedAmount),
      currency,
    );
    const monthlyIncome = Money.reconstitute(
      parseFloat(entity.monthlyIncome),
      currency,
    );

    const status = ApplicationStatus.fromString(entity.status);

    return Application.reconstitute({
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
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
      processedAt: entity.processedAt,
    });
  }

  static toTypeOrm(domain: Application): Partial<ApplicationTypeOrmEntity> {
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
      processedAt: domain.processedAt,
    };
  }

  static toResponse(domain: Application): ApplicationResponseDto {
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
      createdAt: domain.createdAt.toISOString(),
      updatedAt: domain.updatedAt.toISOString(),
      processedAt: domain.processedAt?.toISOString(),
    };
  }

  static toResponseList(domains: Application[]): ApplicationResponseDto[] {
    return domains.map((domain) => this.toResponse(domain));
  }
}
