import { ApplicationCreatedEvent } from '../../domain/events/application-created.event';
import { StatusChangedEvent } from '../../domain/events/status-changed.event';
import { EventsService } from '../../../events/services/events.service';
export declare class ApplicationEventsListener {
    private readonly eventsService;
    private readonly logger;
    constructor(eventsService: EventsService);
    handleApplicationCreated(event: ApplicationCreatedEvent): Promise<void>;
    handleStatusChanged(event: StatusChangedEvent): Promise<void>;
}
