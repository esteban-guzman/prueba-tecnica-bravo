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
var ApplicationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationsService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const application_repository_interface_1 = require("../../domain/repositories/application.repository.interface");
const application_entity_1 = require("../../domain/entities/application.entity");
const document_number_vo_1 = require("../../domain/value-objects/document-number.vo");
const money_vo_1 = require("../../domain/value-objects/money.vo");
const application_mapper_1 = require("../mappers/application.mapper");
const application_cache_strategy_1 = require("../../../cache/strategies/application-cache.strategy");
let ApplicationsService = ApplicationsService_1 = class ApplicationsService {
    constructor(repository, cacheStrategy, eventEmitter) {
        this.repository = repository;
        this.cacheStrategy = cacheStrategy;
        this.eventEmitter = eventEmitter;
        this.logger = new common_1.Logger(ApplicationsService_1.name);
    }
    async create(dto) {
        this.logger.log(`Creating application for country: ${dto.country}`);
        const existing = await this.repository.findByDocumentNumber(dto.documentNumber, dto.country);
        if (existing) {
            throw new common_1.BadRequestException('An application with this document number already exists');
        }
        const documentNumber = document_number_vo_1.DocumentNumber.fromCountry(dto.documentNumber, dto.country);
        const requestedAmount = money_vo_1.Money.fromCountry(dto.requestedAmount, dto.country);
        const monthlyIncome = money_vo_1.Money.incomeFromCountry(dto.monthlyIncome, dto.country);
        const application = application_entity_1.Application.create({
            country: dto.country,
            fullName: dto.fullName,
            email: dto.email,
            phone: dto.phone,
            documentNumber,
            requestedAmount,
            monthlyIncome,
            employmentType: dto.employmentType,
            employmentMonths: dto.employmentMonths,
        });
        await this.repository.save(application);
        const response = application_mapper_1.ApplicationMapper.toResponse(application);
        await this.cacheStrategy.cacheApplication(response);
        await this.publishDomainEvents(application);
        await this.cacheStrategy.invalidateApplicationLists(application.country);
        this.logger.log(`Application created: ${application.id}`);
        return response;
    }
    async findById(id) {
        const cached = await this.cacheStrategy.getApplication(id);
        if (cached) {
            this.logger.debug(`Cache hit for application: ${id}`);
            return cached;
        }
        const application = await this.repository.findById(id);
        if (!application) {
            throw new common_1.NotFoundException(`Application with ID ${id} not found`);
        }
        const response = application_mapper_1.ApplicationMapper.toResponse(application);
        await this.cacheStrategy.cacheApplication(response);
        return response;
    }
    async findAll(filters) {
        const cached = await this.cacheStrategy.getApplicationList(filters);
        if (cached) {
            this.logger.debug(`Cache hit for application list`);
            return cached;
        }
        const params = {
            country: filters.country,
            status: filters.status,
            fromDate: filters.fromDate ? new Date(filters.fromDate) : undefined,
            toDate: filters.toDate ? new Date(filters.toDate) : undefined,
            page: filters.page,
            limit: filters.limit,
        };
        const result = await this.repository.findAll(params);
        const response = {
            data: application_mapper_1.ApplicationMapper.toResponseList(result.data),
            total: result.total,
            page: result.page,
            limit: result.limit,
            totalPages: result.totalPages,
        };
        await this.cacheStrategy.cacheApplicationList(filters, response);
        return response;
    }
    async updateStatus(id, dto) {
        const application = await this.repository.findById(id);
        if (!application) {
            throw new common_1.NotFoundException(`Application with ID ${id} not found`);
        }
        switch (dto.status) {
            case 'APPROVED':
                application.approve();
                break;
            case 'REJECTED':
                if (!dto.reason) {
                    throw new common_1.BadRequestException('Reason is required for rejection');
                }
                application.reject(dto.reason);
                break;
            case 'CANCELLED':
                application.cancel(dto.reason);
                break;
            default:
                throw new common_1.BadRequestException(`Invalid status: ${dto.status}`);
        }
        await this.repository.save(application);
        const response = application_mapper_1.ApplicationMapper.toResponse(application);
        await this.cacheStrategy.cacheApplication(response);
        await this.publishDomainEvents(application);
        await this.cacheStrategy.invalidateApplicationLists(application.country);
        this.logger.log(`Application ${id} status updated to ${dto.status}`);
        return response;
    }
    async getStats(country) {
        const cached = await this.cacheStrategy.getStats(country);
        if (cached) {
            return cached;
        }
        const stats = await this.repository.countByStatus(country);
        const response = {
            PENDING: stats.PENDING || 0,
            RISK_EVALUATION: stats.RISK_EVALUATION || 0,
            ADDITIONAL_REVIEW: stats.ADDITIONAL_REVIEW || 0,
            APPROVED: stats.APPROVED || 0,
            REJECTED: stats.REJECTED || 0,
            CANCELLED: stats.CANCELLED || 0,
            DISBURSED: stats.DISBURSED || 0,
        };
        await this.cacheStrategy.cacheStats(country, response);
        return response;
    }
    async startRiskEvaluation(id) {
        const application = await this.repository.findById(id);
        if (!application) {
            this.logger.error(`Application ${id} not found for risk evaluation`);
            return;
        }
        application.startRiskEvaluation();
        await this.repository.save(application);
        const response = application_mapper_1.ApplicationMapper.toResponse(application);
        await this.cacheStrategy.cacheApplication(response);
        await this.publishDomainEvents(application);
    }
    async setRiskEvaluation(id, score, level, factors) {
        const application = await this.repository.findById(id);
        if (!application) {
            this.logger.error(`Application ${id} not found for risk evaluation result`);
            return;
        }
        application.setRiskEvaluation(score, level, factors);
        await this.repository.save(application);
        const response = application_mapper_1.ApplicationMapper.toResponse(application);
        await this.cacheStrategy.cacheApplication(response);
        await this.publishDomainEvents(application);
        await this.cacheStrategy.invalidateApplicationLists(application.country);
    }
    async publishDomainEvents(application) {
        const events = application.getDomainEvents();
        for (const event of events) {
            this.logger.debug(`Publishing event: ${event.eventName}`);
            this.eventEmitter.emit(event.eventName, event);
        }
        application.clearDomainEvents();
    }
};
exports.ApplicationsService = ApplicationsService;
exports.ApplicationsService = ApplicationsService = ApplicationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(application_repository_interface_1.APPLICATION_REPOSITORY)),
    __metadata("design:paramtypes", [Object, application_cache_strategy_1.ApplicationCacheStrategy,
        event_emitter_1.EventEmitter2])
], ApplicationsService);
//# sourceMappingURL=applications.service.js.map