import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './application/services/auth.service';
import { LoginUseCase } from './application/use-cases/login.usecase';
import { RegisterUseCase } from './application/use-cases/register.usecase';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { JwtAuthGuard } from './infrastructure/guards/jwt-auth.guard';
import { CountryAccessGuard } from './infrastructure/guards/country-access.guard';
import { ProfileController } from './infrastructure/controllers/profile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegisterController } from './infrastructure/controllers/register.controller';
import { UserTypeOrmEntity } from './infrastructure/persistence/typeorm/entities/user.typeorm-entity';
import { TypeOrmUserRepository } from './infrastructure/persistence/typeorm/repositories/typeorm-user.repository';
import { USER_REPOSITORY } from './domain/interfaces/user-repository.interface';
import { AuthController } from './infrastructure/controllers/auth.controller';

@Global()
@Module({
  imports: [
    TypeOrmModule.forFeature([UserTypeOrmEntity]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('jwt.secret'),
        signOptions: {
          expiresIn: configService.get<string>('jwt.expiresIn', '1d'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [ProfileController, AuthController, RegisterController],
  providers: [
    AuthService,
    LoginUseCase,
    RegisterUseCase,
    {
      provide: USER_REPOSITORY,
      useClass: TypeOrmUserRepository,
    },
    TypeOrmUserRepository,
    JwtStrategy,
    JwtAuthGuard,
    CountryAccessGuard,
  ],
  exports: [AuthService, JwtAuthGuard, CountryAccessGuard, JwtModule],
})
export class AuthModule {}
