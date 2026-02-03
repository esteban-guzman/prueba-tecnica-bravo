import { Controller, Get, UseGuards, Request, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@ApiTags('auth')
@Controller('auth')
export class ProfileController {
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile' })
  @ApiResponse({ status: 200, description: 'User profile' })
  getProfile(@Request() req: any) {
    return {
      id: req.user.id,
      email: req.user.email,
      country: req.user.country,
      roles: req.user.roles,
    };
  }

  @Post('verify')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Verify token validity' })
  @ApiResponse({ status: 200, description: 'Token is valid' })
  verifyToken(@Request() req: any) {
    return {
      valid: true,
      user: {
        id: req.user.id,
        email: req.user.email,
        country: req.user.country,
        roles: req.user.roles,
      },
    };
  }
}

