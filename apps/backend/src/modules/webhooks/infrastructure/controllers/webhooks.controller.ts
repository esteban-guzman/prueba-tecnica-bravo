import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { WebhooksService, WebhookConfig } from '../../application/services/webhooks.service';
import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../../common/guards/roles.guard';

class RegisterWebhookDto {
  url: string;
  secret: string;
  events: string[];
}

@ApiTags('webhooks')
@Controller('webhooks')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Get()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Get all registered webhooks' })
  @ApiResponse({
    status: 200,
    description: 'List of webhooks',
  })
  getWebhooks() {
    return this.webhooksService.getWebhooks();
  }

  @Post()
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Register a new webhook' })
  @ApiResponse({
    status: 201,
    description: 'Webhook registered',
  })
  registerWebhook(@Body() dto: RegisterWebhookDto) {
    const id = `webhook-${Date.now()}`;
    this.webhooksService.registerWebhook(id, dto);
    return { id, ...dto };
  }

  @Delete(':id')
  @Roles('ADMIN')
  @ApiOperation({ summary: 'Remove a webhook' })
  @ApiResponse({
    status: 200,
    description: 'Webhook removed',
  })
  removeWebhook(@Param('id') id: string) {
    this.webhooksService.removeWebhook(id);
    return { removed: true, id };
  }

  @Get('events')
  @ApiOperation({ summary: 'Get list of available webhook events' })
  @ApiResponse({
    status: 200,
    description: 'List of events',
  })
  getAvailableEvents() {
    return {
      events: [
        'application.created',
        'application.approved',
        'application.rejected',
        'application.status_changed',
        'risk.evaluated',
        '*', // Subscribe to all events
      ],
    };
  }
}
