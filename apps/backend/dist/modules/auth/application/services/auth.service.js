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
var AuthService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = require("bcrypt");
const MOCK_USERS = [
    {
        id: '1',
        email: 'admin@example.com',
        password: '$2b$10$rQZqFJ.VuPdT9UKp8T5VhOiR7i6VL3lN0xmS5lF3M7R8Y.Qv6aUeW',
        country: 'ES',
        roles: ['ADMIN', 'ANALYST'],
    },
    {
        id: '2',
        email: 'analyst.es@example.com',
        password: '$2b$10$rQZqFJ.VuPdT9UKp8T5VhOiR7i6VL3lN0xmS5lF3M7R8Y.Qv6aUeW',
        country: 'ES',
        roles: ['ANALYST'],
    },
    {
        id: '3',
        email: 'analyst.mx@example.com',
        password: '$2b$10$rQZqFJ.VuPdT9UKp8T5VhOiR7i6VL3lN0xmS5lF3M7R8Y.Qv6aUeW',
        country: 'MX',
        roles: ['ANALYST'],
    },
];
let AuthService = AuthService_1 = class AuthService {
    constructor(jwtService, configService) {
        this.jwtService = jwtService;
        this.configService = configService;
        this.logger = new common_1.Logger(AuthService_1.name);
    }
    async validateUser(email, password) {
        const user = MOCK_USERS.find((u) => u.email === email);
        if (!user) {
            return null;
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return null;
        }
        return {
            id: user.id,
            email: user.email,
            country: user.country,
            roles: user.roles,
        };
    }
    async login(dto) {
        const user = await this.validateUser(dto.email, dto.password);
        if (!user) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const payload = {
            id: user.id,
            email: user.email,
            country: user.country,
            roles: user.roles,
        };
        const accessToken = this.jwtService.sign(payload);
        this.logger.log(`User logged in: ${user.email}`);
        return {
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                country: user.country,
                roles: user.roles,
            },
        };
    }
    async verifyToken(token) {
        try {
            return this.jwtService.verify(token);
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Invalid or expired token');
        }
    }
    async hashPassword(password) {
        return bcrypt.hash(password, 10);
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = AuthService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map