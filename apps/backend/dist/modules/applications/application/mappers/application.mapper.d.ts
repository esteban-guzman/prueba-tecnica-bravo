import { Application } from '../../domain/entities/application.entity';
import { ApplicationTypeOrmEntity } from '../../infrastructure/persistence/typeorm/entities/application.typeorm-entity';
import { ApplicationResponseDto } from '../dto/application-response.dto';
export declare class ApplicationMapper {
    static toDomain(entity: ApplicationTypeOrmEntity): Application;
    static toTypeOrm(domain: Application): Partial<ApplicationTypeOrmEntity>;
    static toResponse(domain: Application): ApplicationResponseDto;
    static toResponseList(domains: Application[]): ApplicationResponseDto[];
}
