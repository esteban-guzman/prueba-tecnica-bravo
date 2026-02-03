import { OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class EventsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private readonly logger;
    afterInit(server: Server): void;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleSubscribeApplication(client: Socket, data: {
        applicationId: string;
    }): {
        subscribed: boolean;
        room: string;
    };
    handleSubscribeCountry(client: Socket, data: {
        country: string;
    }): {
        subscribed: boolean;
        room: string;
    };
    handleUnsubscribe(client: Socket, data: {
        room: string;
    }): {
        unsubscribed: boolean;
        room: string;
    };
    emitToApplication(applicationId: string, event: string, data: any): void;
    emitToCountry(country: string, event: string, data: any): void;
    broadcast(event: string, data: any): void;
}
