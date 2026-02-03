import { Module, Global } from '@nestjs/common';
import { EventsGateway } from './gateways/events.gateway';
import { EventsService } from './services/events.service';

@Global()
@Module({
  providers: [EventsGateway, EventsService],
  exports: [EventsService],
})
export class EventsModule {}
