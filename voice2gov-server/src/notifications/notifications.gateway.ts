import { WebSocketGateway, WebSocketServer, SubscribeMessage, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable } from '@nestjs/common';

@WebSocketGateway({ cors: true })
export class NotificationsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    @WebSocketServer() server: Server;

    afterInit(server: Server) { /* init */ }

    handleConnection(client: Socket, ...args: any[]) { /* on connect */ }

    handleDisconnect(client: Socket) { /* on disconnect */ }

    @SubscribeMessage('join')
    handleJoin(@MessageBody() data: { room: string }, @ConnectedSocket() client: Socket) {
        if (data?.room) client.join(data.room);
    }
}
