import { IUserRepository } from '@/modules/auth/domain/interfaces/user-repository.interface';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { v4 as uuidv4 } from 'uuid';
import { UserTypeOrmEntity } from '../entities/user.typeorm-entity';
import { User } from '@/modules/auth/domain/entities/user';

@Injectable()
export class TypeOrmUserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserTypeOrmEntity)
    private readonly repo: Repository<UserTypeOrmEntity>,
  ) {}

  private toDomain(entity: UserTypeOrmEntity): User {
    return {
      id: entity.id,
      email: entity.email,
      password: entity.password,
      country: entity.country,
      roles: entity.roles ?? [],
      createdAt: entity.createdAt,
    };
  }

  private toEntity(user: Partial<User>): UserTypeOrmEntity {
    return this.repo.create({
      id: user.id ?? uuidv4(),
      email: user.email,
      password: user.password,
      country: user.country ?? null,
      roles: user.roles ?? ['ANALYST'],
    } as unknown as UserTypeOrmEntity);
  }

  async findByEmail(email: string): Promise<User | null> {
    const entity = await this.repo.findOneBy({ email });
    if (!entity) return null;
    return this.toDomain(entity);
  }

  async save(user: Partial<User>): Promise<User> {
    const entity = this.toEntity(user);
    const saved = await this.repo.save(entity);
    return this.toDomain(saved);
  }
}
