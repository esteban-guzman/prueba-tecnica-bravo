import { EventEmitter2 } from '@nestjs/event-emitter';
import { IApplicationRepository } from '../../domain/repositories/application.repository.interface';
import { CreateApplicationDto } from '../dto/create-application.dto';
import { UpdateStatusDto } from '../dto/update-status.dto';
import { FilterApplicationsDto } from '../dto/filter-applications.dto';
import { ApplicationResponseDto, PaginatedApplicationsResponseDto, ApplicationStatsDto } from '../dto/application-response.dto';
import { ApplicationCacheStrategy } from '../../../cache/strategies/application-cache.strategy';
export declare class ApplicationsService {
    private readonly repository;
    private readonly cacheStrategy;
    private readonly eventEmitter;
    private readonly logger;
    constructor(repository: IApplicationRepository, cacheStrategy: ApplicationCacheStrategy, eventEmitter: EventEmitter2);
    create(dto: CreateApplicationDto): Promise<ApplicationResponseDto>;
    findById(id: string): Promise<ApplicationResponseDto>;
    findAll(filters: FilterApplicationsDto): Promise<PaginatedApplicationsResponseDto>;
    updateStatus(id: string, dto: UpdateStatusDto): Promise<ApplicationResponseDto>;
    getStats(country?: string): Promise<ApplicationStatsDto>;
    startRiskEvaluation(id: string): Promise<void>;
    setRiskEvaluation(id: string, score: number, level: string, factors: Record<string, number>): Promise<void>;
    private publishDomainEvents;
}
