import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export const typeOrmConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt((process.env.DB_PORT as string) ?? '5432', 10),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres123',
  database: process.env.DB_NAME || 'loan_db',

  entities: [__dirname + '/../**/*.typeorm-entity{.ts,.js}'],

  migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
  migrationsRun: false,

  synchronize: false,

  logging: process.env.NODE_ENV === 'development',

  extra: {
    max: 20,
    min: 5,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  },
});

export default typeOrmConfig;
