import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ApplicationTypeOrmEntity } from '../entities/application.typeorm-entity';
import {
  IApplicationRepository,
  FilterApplicationsParams,
  PaginatedResult,
} from '../../../../domain/repositories/application.repository.interface';
import { Application } from '../../../../domain/entities/application.entity';
import { ApplicationMapper } from '../../../../application/mappers/application.mapper';

@Injectable()
export class ApplicationTypeOrmRepository implements IApplicationRepository {
  constructor(
    @InjectRepository(ApplicationTypeOrmEntity)
    private readonly repository: Repository<ApplicationTypeOrmEntity>,
  ) {}

  async save(application: Application): Promise<void> {
    const entity = ApplicationMapper.toTypeOrm(application);
    await this.repository.save(entity as ApplicationTypeOrmEntity);
  }

  async findById(id: string): Promise<Application | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['statusHistory'],
    });

    if (!entity) return null;

    return ApplicationMapper.toDomain(entity);
  }

  async findByDocumentNumber(
    documentNumber: string,
    country: string,
  ): Promise<Application | null> {
    const entity = await this.repository.findOne({
      where: { documentNumber, country },
    });

    if (!entity) return null;

    return ApplicationMapper.toDomain(entity);
  }

  async findAll(
    filters: FilterApplicationsParams,
  ): Promise<PaginatedResult<Application>> {
    const { country, status, fromDate, toDate, page = 1, limit = 50 } = filters;

    const query = this.repository.createQueryBuilder('app');

    if (country) {
      query.andWhere('app.country = :country', { country });
    }

    if (status) {
      query.andWhere('app.status = :status', { status });
    }

    if (fromDate) {
      query.andWhere('app.createdAt >= :fromDate', { fromDate });
    }

    if (toDate) {
      query.andWhere('app.createdAt <= :toDate', { toDate });
    }

    const [entities, total] = await query
      .orderBy('app.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const data = entities.map((entity) => ApplicationMapper.toDomain(entity));

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  async countByStatus(country?: string): Promise<Record<string, number>> {
    const query = this.repository
      .createQueryBuilder('app')
      .select('app.status', 'status')
      .addSelect('COUNT(*)', 'count')
      .groupBy('app.status');

    if (country) {
      query.where('app.country = :country', { country });
    }

    const results = await query.getRawMany();

    return results.reduce(
      (acc, row) => {
        acc[row.status] = parseInt(row.count, 10);
        return acc;
      },
      {} as Record<string, number>,
    );
  }
}
