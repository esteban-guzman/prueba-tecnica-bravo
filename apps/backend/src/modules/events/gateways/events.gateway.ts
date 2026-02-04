import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
  namespace: '/events',
})
export class EventsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private readonly logger = new Logger(EventsGateway.name);

  afterInit(_server: Server) {
    this.logger.log('WebSocket Gateway initialized');
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribe:application')
  handleSubscribeApplication(@ConnectedSocket() client: Socket, @MessageBody() data: { creditId: string }) {
    const room = `application:${data.creditId}`;
    client.join(room);
    this.logger.debug(`Client ${client.id} subscribed to ${room}`);
    return { subscribed: true, room };
  }

  @SubscribeMessage('subscribe:country')
  handleSubscribeCountry(@ConnectedSocket() client: Socket, @MessageBody() data: { country: string }) {
    const room = `country:${data.country}`;
    client.join(room);
    this.logger.debug(`Client ${client.id} subscribed to ${room}`);
    return { subscribed: true, room };
  }

  @SubscribeMessage('unsubscribe')
  handleUnsubscribe(@ConnectedSocket() client: Socket, @MessageBody() data: { room: string }) {
    client.leave(data.room);
    this.logger.debug(`Client ${client.id} unsubscribed from ${data.room}`);
    return { unsubscribed: true, room: data.room };
  }

  emitToApplication(creditId: string, event: string, data: unknown) {
    const room = `application:${creditId}`;
    this.server.to(room).emit(event, data);
    this.logger.debug(`Emitted ${event} to ${room}`);
  }

  emitToCountry(country: string, event: string, data: unknown) {
    const room = `country:${country}`;
    this.server.to(room).emit(event, data);
    this.logger.debug(`Emitted ${event} to ${room}`);
  }

  broadcast(event: string, data: unknown) {
    this.server.emit(event, data);
    this.logger.debug(`Broadcast ${event} to all clients`);
  }
}
