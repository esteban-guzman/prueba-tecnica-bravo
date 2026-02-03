import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export const COUNTRY_ACCESS_KEY = 'countryAccess';

@Injectable()
export class CountryAccessGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredCountries = this.reflector.getAllAndOverride<string[]>(
      COUNTRY_ACCESS_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredCountries || requiredCountries.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    if (!user) {
      throw new ForbiddenException('Authentication required');
    }

    if (user.roles?.includes('ADMIN')) {
      return true;
    }

    if (!requiredCountries.includes(user.country)) {
      throw new ForbiddenException(
        `Access denied for country ${user.country}. Allowed: ${requiredCountries.join(', ')}`,
      );
    }

    return true;
  }
}
