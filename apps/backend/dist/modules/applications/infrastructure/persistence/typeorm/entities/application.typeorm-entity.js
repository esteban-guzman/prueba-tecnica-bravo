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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationTypeOrmEntity = void 0;
const typeorm_1 = require("typeorm");
const status_history_typeorm_entity_1 = require("./status-history.typeorm-entity");
let ApplicationTypeOrmEntity = class ApplicationTypeOrmEntity {
};
exports.ApplicationTypeOrmEntity = ApplicationTypeOrmEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 2 }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "country", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'full_name', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "fullName", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "email", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "phone", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'document_type', type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "documentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'document_number', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "documentNumber", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'decimal',
        precision: 12,
        scale: 2,
        name: 'requested_amount',
    }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "requestedAmount", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'decimal',
        precision: 12,
        scale: 2,
        name: 'monthly_income',
    }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "monthlyIncome", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 3 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "currency", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'employment_type', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "employmentType", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'employment_months', type: 'int' }),
    __metadata("design:type", Number)
], ApplicationTypeOrmEntity.prototype, "employmentMonths", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 20, default: 'PENDING' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], ApplicationTypeOrmEntity.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'float',
        nullable: true,
        name: 'risk_score',
    }),
    __metadata("design:type", Object)
], ApplicationTypeOrmEntity.prototype, "riskScore", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        length: 10,
        nullable: true,
        name: 'risk_level',
    }),
    __metadata("design:type", Object)
], ApplicationTypeOrmEntity.prototype, "riskLevel", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'jsonb',
        nullable: true,
        name: 'risk_factors',
    }),
    __metadata("design:type", Object)
], ApplicationTypeOrmEntity.prototype, "riskFactors", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'jsonb',
        nullable: true,
        name: 'bank_data',
    }),
    __metadata("design:type", Object)
], ApplicationTypeOrmEntity.prototype, "bankData", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'varchar',
        length: 500,
        nullable: true,
        name: 'rejection_reason',
    }),
    __metadata("design:type", Object)
], ApplicationTypeOrmEntity.prototype, "rejectionReason", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], ApplicationTypeOrmEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ name: 'updated_at' }),
    __metadata("design:type", Date)
], ApplicationTypeOrmEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'timestamp',
        nullable: true,
        name: 'processed_at',
    }),
    __metadata("design:type", Object)
], ApplicationTypeOrmEntity.prototype, "processedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => status_history_typeorm_entity_1.StatusHistoryTypeOrmEntity, (history) => history.application, { cascade: true }),
    __metadata("design:type", Array)
], ApplicationTypeOrmEntity.prototype, "statusHistory", void 0);
exports.ApplicationTypeOrmEntity = ApplicationTypeOrmEntity = __decorate([
    (0, typeorm_1.Entity)('applications'),
    (0, typeorm_1.Index)(['country', 'status', 'createdAt']),
    (0, typeorm_1.Index)(['documentNumber', 'country'], { unique: true })
], ApplicationTypeOrmEntity);
//# sourceMappingURL=application.typeorm-entity.js.map