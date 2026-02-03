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
exports.ApplicationStatsDto = exports.PaginatedApplicationsResponseDto = exports.ApplicationResponseDto = exports.RiskFactorsDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class RiskFactorsDto {
}
exports.RiskFactorsDto = RiskFactorsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 75 }),
    __metadata("design:type", Number)
], RiskFactorsDto.prototype, "debtToIncome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 82 }),
    __metadata("design:type", Number)
], RiskFactorsDto.prototype, "creditHistory", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 90 }),
    __metadata("design:type", Number)
], RiskFactorsDto.prototype, "employment", void 0);
class ApplicationResponseDto {
}
exports.ApplicationResponseDto = ApplicationResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '550e8400-e29b-41d4-a716-446655440000' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'ES' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Juan García López' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "fullName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'juan.garcia@email.com' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '+34612345678' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'DNI' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "documentType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '12345678Z' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "documentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10000 }),
    __metadata("design:type", Number)
], ApplicationResponseDto.prototype, "requestedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'EUR' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3000 }),
    __metadata("design:type", Number)
], ApplicationResponseDto.prototype, "monthlyIncome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'EMPLOYED' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "employmentType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 24 }),
    __metadata("design:type", Number)
], ApplicationResponseDto.prototype, "employmentMonths", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'PENDING' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 720 }),
    __metadata("design:type", Number)
], ApplicationResponseDto.prototype, "riskScore", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'MEDIUM' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "riskLevel", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: RiskFactorsDto }),
    __metadata("design:type", RiskFactorsDto)
], ApplicationResponseDto.prototype, "riskFactors", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'High debt-to-income ratio' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "rejectionReason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15T10:30:00.000Z' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2024-01-15T10:30:00.000Z' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: '2024-01-15T11:00:00.000Z' }),
    __metadata("design:type", String)
], ApplicationResponseDto.prototype, "processedAt", void 0);
class PaginatedApplicationsResponseDto {
}
exports.PaginatedApplicationsResponseDto = PaginatedApplicationsResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ApplicationResponseDto] }),
    __metadata("design:type", Array)
], PaginatedApplicationsResponseDto.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 100 }),
    __metadata("design:type", Number)
], PaginatedApplicationsResponseDto.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1 }),
    __metadata("design:type", Number)
], PaginatedApplicationsResponseDto.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 50 }),
    __metadata("design:type", Number)
], PaginatedApplicationsResponseDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2 }),
    __metadata("design:type", Number)
], PaginatedApplicationsResponseDto.prototype, "totalPages", void 0);
class ApplicationStatsDto {
}
exports.ApplicationStatsDto = ApplicationStatsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "PENDING", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "RISK_EVALUATION", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "ADDITIONAL_REVIEW", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 50 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "APPROVED", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 20 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "REJECTED", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 3 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "CANCELLED", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 45 }),
    __metadata("design:type", Number)
], ApplicationStatsDto.prototype, "DISBURSED", void 0);
//# sourceMappingURL=application-response.dto.js.map