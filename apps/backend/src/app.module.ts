import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { DatabaseModule } from './database/database.module';
import { CacheModule } from './modules/cache/cache.module';
import { ApplicationsModule } from './modules/applications/applications.module';
import { RiskEngineModule } from './modules/risk-engine/risk-engine.module';
import { CountriesModule } from './modules/countries/countries.module';
import { BankProvidersModule } from './modules/bank-providers/bank-providers.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { EventsModule } from './modules/events/events.module';
import { AuthModule } from './modules/auth/auth.module';
import appConfig from './config/app.config';
import jwtConfig from './config/jwt.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, jwtConfig],
      envFilePath: ['.env.local', '.env'],
    }),

    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter: '.',
      maxListeners: 10,
      verboseMemoryLeak: true,
    }),

    ScheduleModule.forRoot(),

    DatabaseModule,

    CacheModule,
    JobsModule,
    EventsModule,

    ApplicationsModule,
    RiskEngineModule,
    CountriesModule,
    BankProvidersModule,
    NotificationsModule,
    WebhooksModule,
    AuthModule,
  ],
})
export class AppModule {}
