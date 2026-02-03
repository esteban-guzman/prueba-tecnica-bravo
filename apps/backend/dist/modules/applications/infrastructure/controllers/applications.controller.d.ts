import { ApplicationsService } from '../../application/services/applications.service';
import { CreateApplicationDto } from '../../application/dto/create-application.dto';
import { UpdateStatusDto } from '../../application/dto/update-status.dto';
import { FilterApplicationsDto } from '../../application/dto/filter-applications.dto';
import { ApplicationResponseDto, PaginatedApplicationsResponseDto, ApplicationStatsDto } from '../../application/dto/application-response.dto';
export declare class ApplicationsController {
    private readonly applicationsService;
    constructor(applicationsService: ApplicationsService);
    create(dto: CreateApplicationDto): Promise<ApplicationResponseDto>;
    findAll(filters: FilterApplicationsDto): Promise<PaginatedApplicationsResponseDto>;
    getStats(country?: string): Promise<ApplicationStatsDto>;
    findById(id: string): Promise<ApplicationResponseDto>;
    updateStatus(id: string, dto: UpdateStatusDto): Promise<ApplicationResponseDto>;
}
