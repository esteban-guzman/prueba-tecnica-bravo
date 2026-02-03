import { Application } from '../entities/application.entity';
export interface FilterApplicationsParams {
    country?: string;
    status?: string;
    fromDate?: Date;
    toDate?: Date;
    page?: number;
    limit?: number;
}
export interface PaginatedResult<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
export interface IApplicationRepository {
    save(application: Application): Promise<void>;
    findById(id: string): Promise<Application | null>;
    findByDocumentNumber(documentNumber: string, country: string): Promise<Application | null>;
    findAll(filters: FilterApplicationsParams): Promise<PaginatedResult<Application>>;
    delete(id: string): Promise<void>;
    countByStatus(country?: string): Promise<Record<string, number>>;
}
export declare const APPLICATION_REPOSITORY: unique symbol;
