import { CacheService } from '../services/cache.service';
import { ApplicationResponseDto, PaginatedApplicationsResponseDto, ApplicationStatsDto } from '../../applications/application/dto/application-response.dto';
import { FilterApplicationsDto } from '../../applications/application/dto/filter-applications.dto';
export declare class ApplicationCacheStrategy {
    private readonly cacheService;
    private readonly CACHE_PREFIX;
    private readonly APP_TTL;
    private readonly LIST_TTL;
    private readonly STATS_TTL;
    constructor(cacheService: CacheService);
    private getApplicationKey;
    private getApplicationListKey;
    private getStatsKey;
    cacheApplication(application: ApplicationResponseDto): Promise<void>;
    getApplication(id: string): Promise<ApplicationResponseDto | null>;
    invalidateApplication(id: string): Promise<void>;
    cacheApplicationList(filters: FilterApplicationsDto, data: PaginatedApplicationsResponseDto): Promise<void>;
    getApplicationList(filters: FilterApplicationsDto): Promise<PaginatedApplicationsResponseDto | null>;
    invalidateApplicationLists(country: string): Promise<void>;
    cacheStats(country: string | undefined, stats: ApplicationStatsDto): Promise<void>;
    getStats(country?: string): Promise<ApplicationStatsDto | null>;
    invalidateStats(country?: string): Promise<void>;
    cacheApplications(applications: ApplicationResponseDto[]): Promise<void>;
    getApplications(ids: string[]): Promise<Map<string, ApplicationResponseDto>>;
    invalidateAll(): Promise<void>;
}
