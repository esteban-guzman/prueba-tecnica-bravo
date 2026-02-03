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
exports.ValidatorFactory = void 0;
const common_1 = require("@nestjs/common");
const spain_validator_1 = require("../../domain/validators/spain.validator");
const mexico_validator_1 = require("../../domain/validators/mexico.validator");
const portugal_validator_1 = require("../../domain/validators/portugal.validator");
let ValidatorFactory = class ValidatorFactory {
    constructor(spainValidator, mexicoValidator, portugalValidator) {
        this.spainValidator = spainValidator;
        this.mexicoValidator = mexicoValidator;
        this.portugalValidator = portugalValidator;
        this.validators = new Map([
            ['ES', this.spainValidator],
            ['MX', this.mexicoValidator],
            ['PT', this.portugalValidator],
        ]);
    }
    getValidator(countryCode) {
        const validator = this.validators.get(countryCode.toUpperCase());
        if (!validator) {
            throw new common_1.BadRequestException(`Country ${countryCode} is not supported. Supported countries: ${this.getSupportedCountries().join(', ')}`);
        }
        return validator;
    }
    getSupportedCountries() {
        return Array.from(this.validators.keys());
    }
    isCountrySupported(countryCode) {
        return this.validators.has(countryCode.toUpperCase());
    }
};
exports.ValidatorFactory = ValidatorFactory;
exports.ValidatorFactory = ValidatorFactory = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [spain_validator_1.SpainValidator,
        mexico_validator_1.MexicoValidator,
        portugal_validator_1.PortugalValidator])
], ValidatorFactory);
//# sourceMappingURL=validator.factory.js.map