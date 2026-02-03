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
exports.StatusHistoryTypeOrmEntity = void 0;
const typeorm_1 = require("typeorm");
const application_typeorm_entity_1 = require("./application.typeorm-entity");
let StatusHistoryTypeOrmEntity = class StatusHistoryTypeOrmEntity {
};
exports.StatusHistoryTypeOrmEntity = StatusHistoryTypeOrmEntity;
__decorate([
    (0, typeorm_1.PrimaryColumn)('uuid'),
    __metadata("design:type", String)
], StatusHistoryTypeOrmEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'application_id', type: 'uuid' }),
    (0, typeorm_1.Index)(),
    __metadata("design:type", String)
], StatusHistoryTypeOrmEntity.prototype, "applicationId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'previous_status', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], StatusHistoryTypeOrmEntity.prototype, "previousStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'new_status', type: 'varchar', length: 20 }),
    __metadata("design:type", String)
], StatusHistoryTypeOrmEntity.prototype, "newStatus", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 500, nullable: true }),
    __metadata("design:type", Object)
], StatusHistoryTypeOrmEntity.prototype, "reason", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'changed_by', type: 'varchar', length: 100, nullable: true }),
    __metadata("design:type", Object)
], StatusHistoryTypeOrmEntity.prototype, "changedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'changed_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], StatusHistoryTypeOrmEntity.prototype, "changedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => application_typeorm_entity_1.ApplicationTypeOrmEntity, (application) => application.statusHistory, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'application_id' }),
    __metadata("design:type", application_typeorm_entity_1.ApplicationTypeOrmEntity)
], StatusHistoryTypeOrmEntity.prototype, "application", void 0);
exports.StatusHistoryTypeOrmEntity = StatusHistoryTypeOrmEntity = __decorate([
    (0, typeorm_1.Entity)('status_history'),
    (0, typeorm_1.Index)(['applicationId', 'changedAt'])
], StatusHistoryTypeOrmEntity);
//# sourceMappingURL=status-history.typeorm-entity.js.map