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
exports.CreateApplicationDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateApplicationDto {
}
exports.CreateApplicationDto = CreateApplicationDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Country code (ISO 3166-1 alpha-2)',
        example: 'ES',
        enum: ['ES', 'MX', 'PT'],
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ES', 'MX', 'PT']),
    __metadata("design:type", String)
], CreateApplicationDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Applicant full name',
        example: 'Juan García López',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(3),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateApplicationDto.prototype, "fullName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Applicant email address',
        example: 'juan.garcia@email.com',
    }),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], CreateApplicationDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Applicant phone number',
        example: '+34612345678',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^\+?[1-9]\d{6,14}$/, {
        message: 'Phone number must be valid international format',
    }),
    __metadata("design:type", String)
], CreateApplicationDto.prototype, "phone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Document number (DNI for ES, CURP for MX, NIF for PT)',
        example: '12345678Z',
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(8),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], CreateApplicationDto.prototype, "documentNumber", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Requested loan amount',
        example: 10000,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateApplicationDto.prototype, "requestedAmount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Monthly income',
        example: 3000,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateApplicationDto.prototype, "monthlyIncome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Type of employment',
        example: 'EMPLOYED',
        enum: ['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'],
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED']),
    __metadata("design:type", String)
], CreateApplicationDto.prototype, "employmentType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Months at current employment',
        example: 24,
    }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.IsPositive)(),
    __metadata("design:type", Number)
], CreateApplicationDto.prototype, "employmentMonths", void 0);
//# sourceMappingURL=create-application.dto.js.map