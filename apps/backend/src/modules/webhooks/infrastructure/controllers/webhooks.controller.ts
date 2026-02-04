import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { WebhooksService } from '@modules/webhooks/application/services/webhooks.service';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { RolesGuard } from '@common/guards/roles.guard';
import { RegisterWebhookDto } from '../dto/register.dto';

@ApiTags('webhooks')
@Controller('webhooks')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all registered webhooks' })
  @ApiResponse({
    status: 200,
    description: 'List of webhooks',
  })
  getWebhooks() {
    return this.webhooksService.getWebhooks();
  }

  @Post()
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
        'credit.created',
        'credit.approved',
        'credit.rejected',
        'credit.status_changed',
        'credit.risk_evaluated',
        '*',
      ],
    };
  }
}
