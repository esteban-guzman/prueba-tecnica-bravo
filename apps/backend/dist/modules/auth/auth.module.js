"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const passport_1 = require("@nestjs/passport");
const config_1 = require("@nestjs/config");
const auth_service_1 = require("./application/services/auth.service");
const login_usecase_1 = require("./application/use-cases/login.usecase");
const jwt_strategy_1 = require("./infrastructure/strategies/jwt.strategy");
const jwt_auth_guard_1 = require("./infrastructure/guards/jwt-auth.guard");
const country_access_guard_1 = require("./infrastructure/guards/country-access.guard");
const login_controller_1 = require("./infrastructure/controllers/login.controller");
const profile_controller_1 = require("./infrastructure/controllers/profile.controller");
let AuthModule = class AuthModule {
};
exports.AuthModule = AuthModule;
exports.AuthModule = AuthModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [
            passport_1.PassportModule.register({ defaultStrategy: 'jwt' }),
            jwt_1.JwtModule.registerAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    secret: configService.get('jwt.secret'),
                    signOptions: {
                        expiresIn: configService.get('jwt.expiresIn', '1d'),
                    },
                }),
                inject: [config_1.ConfigService],
            }),
        ],
        controllers: [login_controller_1.LoginController, profile_controller_1.ProfileController],
        providers: [auth_service_1.AuthService, login_usecase_1.LoginUseCase, jwt_strategy_1.JwtStrategy, jwt_auth_guard_1.JwtAuthGuard, country_access_guard_1.CountryAccessGuard],
        exports: [auth_service_1.AuthService, jwt_auth_guard_1.JwtAuthGuard, country_access_guard_1.CountryAccessGuard, jwt_1.JwtModule],
    })
], AuthModule);
//# sourceMappingURL=auth.module.js.map