import { Repository } from 'typeorm';
import { ApplicationTypeOrmEntity } from '../entities/application.typeorm-entity';
import { IApplicationRepository, FilterApplicationsParams, PaginatedResult } from '../../../../domain/repositories/application.repository.interface';
import { Application } from '../../../../domain/entities/application.entity';
export declare class ApplicationTypeOrmRepository implements IApplicationRepository {
    private readonly repository;
    constructor(repository: Repository<ApplicationTypeOrmEntity>);
    save(application: Application): Promise<void>;
    findById(id: string): Promise<Application | null>;
    findByDocumentNumber(documentNumber: string, country: string): Promise<Application | null>;
    findAll(filters: FilterApplicationsParams): Promise<PaginatedResult<Application>>;
    delete(id: string): Promise<void>;
    countByStatus(country?: string): Promise<Record<string, number>>;
}
