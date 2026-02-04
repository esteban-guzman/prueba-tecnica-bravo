import { Controller, Get, UseGuards, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { CurrentUser } from '@/common';
import type { ICurrentUser } from '@/common';

@ApiTags('auth')
@Controller('auth')
export class ProfileController {
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'User profile' })
  getProfile(@CurrentUser() user: ICurrentUser) {
    return {
      id: user.id,
      email: user.email,
      country: user.country,
      roles: user.roles,
    };
  }

  @Post('verify')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Verify token validity' })
  @ApiResponse({ status: 200, description: 'Token is valid' })
  verifyToken(@CurrentUser() user: ICurrentUser) {
    return {
      valid: true,
      user: {
        id: user.id,
        email: user.email,
        country: user.country,
        roles: user.roles,
      },
    };
  }
}
