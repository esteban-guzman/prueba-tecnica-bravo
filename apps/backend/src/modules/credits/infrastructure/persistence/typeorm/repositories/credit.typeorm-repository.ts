import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreditTypeOrmEntity } from '../entities/credit.typeorm-entity';
import {
  ICreditRepository,
  FilterCreditsParams,
  PaginatedResult,
} from '@modules/credits/domain/repositories/credit.repository.interface';
import { Credit } from '@modules/credits/domain/entities/credit.entity';
import { CreditMapper } from '@modules/credits/application/mappers/credit.mapper';

@Injectable()
export class CreditTypeOrmRepository implements ICreditRepository {
  constructor(
    @InjectRepository(CreditTypeOrmEntity)
    private readonly repository: Repository<CreditTypeOrmEntity>,
  ) {}

  async save(credit: Credit): Promise<void> {
    const entity = CreditMapper.toTypeOrm(credit);
    await this.repository.save(entity as CreditTypeOrmEntity);
  }

  async findById(id: string): Promise<Credit | null> {
    const entity = await this.repository.findOne({
      where: { id },
      relations: ['statusHistory'],
    });

    if (!entity) return null;

    return CreditMapper.toDomain(entity);
  }

  async findByDocumentNumber(documentNumber: string, country: string): Promise<Credit | null> {
    const entity = await this.repository.findOne({
      where: { documentNumber, country },
    });

    if (!entity) return null;

    return CreditMapper.toDomain(entity);
  }

  async findByEmail(email: string): Promise<Credit | null> {
    const entity = await this.repository.findOne({
      where: { email },
    });

    if (!entity) return null;

    return CreditMapper.toDomain(entity);
  }

  async findByPhone(phone: string): Promise<Credit | null> {
    const entity = await this.repository.findOne({
      where: { phone },
    });

    if (!entity) return null;

    return CreditMapper.toDomain(entity);
  }

  async findAll(filters: FilterCreditsParams): Promise<PaginatedResult<Credit>> {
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

    const data = entities.map((entity) => CreditMapper.toDomain(entity));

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
