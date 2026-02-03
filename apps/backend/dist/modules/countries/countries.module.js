"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountriesModule = void 0;
const common_1 = require("@nestjs/common");
const spain_validator_1 = require("./domain/validators/spain.validator");
const mexico_validator_1 = require("./domain/validators/mexico.validator");
const portugal_validator_1 = require("./domain/validators/portugal.validator");
const validator_factory_1 = require("./application/factories/validator.factory");
const country_validation_service_1 = require("./application/services/country-validation.service");
const countries_controller_1 = require("./infrastructure/controllers/countries.controller");
let CountriesModule = class CountriesModule {
};
exports.CountriesModule = CountriesModule;
exports.CountriesModule = CountriesModule = __decorate([
    (0, common_1.Module)({
        controllers: [countries_controller_1.CountriesController],
        providers: [
            spain_validator_1.SpainValidator,
            mexico_validator_1.MexicoValidator,
            portugal_validator_1.PortugalValidator,
            validator_factory_1.ValidatorFactory,
            country_validation_service_1.CountryValidationService,
        ],
        exports: [validator_factory_1.ValidatorFactory, country_validation_service_1.CountryValidationService],
    })
], CountriesModule);
//# sourceMappingURL=countries.module.js.map