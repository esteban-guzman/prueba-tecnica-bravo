"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParseCountryPipe = void 0;
const common_1 = require("@nestjs/common");
const SUPPORTED_COUNTRIES = ['ES', 'MX', 'PT'];
let ParseCountryPipe = class ParseCountryPipe {
    transform(value, metadata) {
        if (!value) {
            throw new common_1.BadRequestException('Country code is required');
        }
        const country = value.toUpperCase();
        if (!SUPPORTED_COUNTRIES.includes(country)) {
            throw new common_1.BadRequestException(`Invalid country code. Supported: ${SUPPORTED_COUNTRIES.join(', ')}`);
        }
        return country;
    }
};
exports.ParseCountryPipe = ParseCountryPipe;
exports.ParseCountryPipe = ParseCountryPipe = __decorate([
    (0, common_1.Injectable)()
], ParseCountryPipe);
//# sourceMappingURL=parse-country.pipe.js.map