import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT as string, 10) || 3001,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',

  supportedCountries: ['ES', 'MX', 'PT'],

  defaultPageSize: 50,
  maxPageSize: 100,
}));
