"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationTypeOrmRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const application_typeorm_entity_1 = require("../entities/application.typeorm-entity");
const application_mapper_1 = require("../../../../application/mappers/application.mapper");
let ApplicationTypeOrmRepository = class ApplicationTypeOrmRepository {
    constructor(repository) {
        this.repository = repository;
    }
    async save(application) {
        const entity = application_mapper_1.ApplicationMapper.toTypeOrm(application);
        await this.repository.save(entity);
    }
    async findById(id) {
        const entity = await this.repository.findOne({
            where: { id },
            relations: ['statusHistory'],
        });
        if (!entity)
            return null;
        return application_mapper_1.ApplicationMapper.toDomain(entity);
    }
    async findByDocumentNumber(documentNumber, country) {
        const entity = await this.repository.findOne({
            where: { documentNumber, country },
        });
        if (!entity)
            return null;
        return application_mapper_1.ApplicationMapper.toDomain(entity);
    }
    async findAll(filters) {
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
        const data = entities.map((entity) => application_mapper_1.ApplicationMapper.toDomain(entity));
        return {
            data,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
    async delete(id) {
        await this.repository.delete(id);
    }
    async countByStatus(country) {
        const query = this.repository
            .createQueryBuilder('app')
            .select('app.status', 'status')
            .addSelect('COUNT(*)', 'count')
            .groupBy('app.status');
        if (country) {
            query.where('app.country = :country', { country });
        }
        const results = await query.getRawMany();
        return results.reduce((acc, row) => {
            acc[row.status] = parseInt(row.count, 10);
            return acc;
        }, {});
    }
};
exports.ApplicationTypeOrmRepository = ApplicationTypeOrmRepository;
exports.ApplicationTypeOrmRepository = ApplicationTypeOrmRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(application_typeorm_entity_1.ApplicationTypeOrmEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ApplicationTypeOrmRepository);
//# sourceMappingURL=application.typeorm-repository.js.map