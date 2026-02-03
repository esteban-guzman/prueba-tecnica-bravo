import { Module, forwardRef } from '@nestjs/common';
import { WebhooksService } from './application/services/webhooks.service';
import { WebhooksController } from './infrastructure/controllers/webhooks.controller';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [forwardRef(() => AuthModule)],
  controllers: [WebhooksController],
  providers: [WebhooksService],
  exports: [WebhooksService],
})
export class WebhooksModule {}
