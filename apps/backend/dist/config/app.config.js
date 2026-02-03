"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('app', () => ({
    nodeEnv: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT, 10) || 3001,
    frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
    supportedCountries: ['ES', 'MX', 'PT'],
    defaultPageSize: 50,
    maxPageSize: 100,
}));
//# sourceMappingURL=app.config.js.map