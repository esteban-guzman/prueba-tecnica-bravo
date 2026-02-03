import { Module, Global } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './application/services/auth.service';
import { LoginUseCase } from './application/use-cases/login.usecase';
import { JwtStrategy } from './infrastructure/strategies/jwt.strategy';
import { JwtAuthGuard } from './infrastructure/guards/jwt-auth.guard';
import { CountryAccessGuard } from './infrastructure/guards/country-access.guard';
import { LoginController } from './infrastructure/controllers/login.controller';
import { ProfileController } from './infrastructure/controllers/profile.controller';

@Global()
@Module({
  imports: [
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
  controllers: [LoginController, ProfileController],
  providers: [AuthService, LoginUseCase, JwtStrategy, JwtAuthGuard, CountryAccessGuard],
  exports: [AuthService, JwtAuthGuard, CountryAccessGuard, JwtModule],
})
export class AuthModule {}
