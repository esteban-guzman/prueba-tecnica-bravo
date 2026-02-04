import { Module, forwardRef } from '@nestjs/common';
import { WebhooksService } from './application/services/webhooks.service';
import { WebhooksController } from './infrastructure/controllers/webhooks.controller';
import { WebhooksEventsListener } from './infrastructure/listeners/webhooks-events.listener';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [forwardRef(() => AuthModule)],
  controllers: [WebhooksController],
  providers: [WebhooksService, WebhooksEventsListener],
  exports: [WebhooksService],
})
export class WebhooksModule {}
