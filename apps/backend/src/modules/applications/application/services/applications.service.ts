import { Injectable, Inject, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import {
  IApplicationRepository,
  APPLICATION_REPOSITORY,
  FilterApplicationsParams,
} from '../../domain/repositories/application.repository.interface';
import { Application } from '../../domain/entities/application.entity';
import { DocumentNumber } from '../../domain/value-objects/document-number.vo';
import { Money } from '../../domain/value-objects/money.vo';
import { CreateApplicationDto } from '../dto/create-application.dto';
import { UpdateStatusDto } from '../dto/update-status.dto';
import { FilterApplicationsDto } from '../dto/filter-applications.dto';
import { ApplicationMapper } from '../mappers/application.mapper';
import {
  ApplicationResponseDto,
  PaginatedApplicationsResponseDto,
  ApplicationStatsDto,
} from '../dto/application-response.dto';
import { ApplicationCacheStrategy } from '../../../cache/strategies/application-cache.strategy';

@Injectable()
export class ApplicationsService {
  private readonly logger = new Logger(ApplicationsService.name);

  constructor(
    @Inject(APPLICATION_REPOSITORY)
    private readonly repository: IApplicationRepository,
    private readonly cacheStrategy: ApplicationCacheStrategy,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async create(dto: CreateApplicationDto): Promise<ApplicationResponseDto> {
    this.logger.log(`Creating application for country: ${dto.country}`);

    const existing = await this.repository.findByDocumentNumber(
      dto.documentNumber,
      dto.country,
    );
    if (existing) {
      throw new BadRequestException(
        'An application with this document number already exists',
      );
    }

    const documentNumber = DocumentNumber.fromCountry(
      dto.documentNumber,
      dto.country,
    );
    const requestedAmount = Money.fromCountry(dto.requestedAmount, dto.country);
    const monthlyIncome = Money.incomeFromCountry(dto.monthlyIncome, dto.country);

    const application = Application.create({
      country: dto.country,
      fullName: dto.fullName,
      email: dto.email,
      phone: dto.phone,
      documentNumber,
      requestedAmount,
      monthlyIncome,
      employmentType: dto.employmentType,
      employmentMonths: dto.employmentMonths,
    });

    await this.repository.save(application);

    const response = ApplicationMapper.toResponse(application);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(application);

    await this.cacheStrategy.invalidateApplicationLists(application.country);

    this.logger.log(`Application created: ${application.id}`);
    return response;
  }

  async findById(id: string): Promise<ApplicationResponseDto> {
    const cached = await this.cacheStrategy.getApplication(id);
    if (cached) {
      this.logger.debug(`Cache hit for application: ${id}`);
      return cached;
    }

    const application = await this.repository.findById(id);
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    const response = ApplicationMapper.toResponse(application);
    await this.cacheStrategy.cacheApplication(response);

    return response;
  }

  async findAll(
    filters: FilterApplicationsDto,
  ): Promise<PaginatedApplicationsResponseDto> {
    const cached = await this.cacheStrategy.getApplicationList(filters);
    if (cached) {
      this.logger.debug(`Cache hit for application list`);
      return cached;
    }

    const params: FilterApplicationsParams = {
      country: filters.country,
      status: filters.status,
      fromDate: filters.fromDate ? new Date(filters.fromDate) : undefined,
      toDate: filters.toDate ? new Date(filters.toDate) : undefined,
      page: filters.page,
      limit: filters.limit,
    };

    const result = await this.repository.findAll(params);

    const response: PaginatedApplicationsResponseDto = {
      data: ApplicationMapper.toResponseList(result.data),
      total: result.total,
      page: result.page,
      limit: result.limit,
      totalPages: result.totalPages,
    };

    await this.cacheStrategy.cacheApplicationList(filters, response);

    return response;
  }

  async updateStatus(
    id: string,
    dto: UpdateStatusDto,
  ): Promise<ApplicationResponseDto> {
    const application = await this.repository.findById(id);
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    switch (dto.status) {
      case 'APPROVED':
        application.approve();
        break;
      case 'REJECTED':
        if (!dto.reason) {
          throw new BadRequestException('Reason is required for rejection');
        }
        application.reject(dto.reason);
        break;
      case 'CANCELLED':
        application.cancel(dto.reason);
        break;
      default:
        throw new BadRequestException(`Invalid status: ${dto.status}`);
    }

    await this.repository.save(application);

    const response = ApplicationMapper.toResponse(application);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(application);

    await this.cacheStrategy.invalidateApplicationLists(application.country);

    this.logger.log(`Application ${id} status updated to ${dto.status}`);
    return response;
  }

  async getStats(country?: string): Promise<ApplicationStatsDto> {
    const cached = await this.cacheStrategy.getStats(country);
    if (cached) {
      return cached;
    }

    const stats = await this.repository.countByStatus(country);

    const response: ApplicationStatsDto = {
      PENDING: stats.PENDING || 0,
      RISK_EVALUATION: stats.RISK_EVALUATION || 0,
      ADDITIONAL_REVIEW: stats.ADDITIONAL_REVIEW || 0,
      APPROVED: stats.APPROVED || 0,
      REJECTED: stats.REJECTED || 0,
      CANCELLED: stats.CANCELLED || 0,
      DISBURSED: stats.DISBURSED || 0,
    };

    await this.cacheStrategy.cacheStats(country, response);

    return response;
  }

  async startRiskEvaluation(id: string): Promise<void> {
    const application = await this.repository.findById(id);
    if (!application) {
      this.logger.error(`Application ${id} not found for risk evaluation`);
      return;
    }

    application.startRiskEvaluation();
    await this.repository.save(application);

    const response = ApplicationMapper.toResponse(application);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(application);
  }

  async setRiskEvaluation(
    id: string,
    score: number,
    level: string,
    factors: Record<string, number>,
  ): Promise<void> {
    const application = await this.repository.findById(id);
    if (!application) {
      this.logger.error(`Application ${id} not found for risk evaluation result`);
      return;
    }

    application.setRiskEvaluation(score, level, factors);
    await this.repository.save(application);

    const response = ApplicationMapper.toResponse(application);
    await this.cacheStrategy.cacheApplication(response);

    await this.publishDomainEvents(application);

    await this.cacheStrategy.invalidateApplicationLists(application.country);
  }

  private async publishDomainEvents(application: Application): Promise<void> {
    const events = application.getDomainEvents();
    for (const event of events) {
      this.logger.debug(`Publishing event: ${event.eventName}`);
      this.eventEmitter.emit(event.eventName, event);
    }
    application.clearDomainEvents();
  }
}
