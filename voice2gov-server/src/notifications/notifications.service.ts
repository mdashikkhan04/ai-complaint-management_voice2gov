import { Injectable } from '@nestjs/common';
import { NotificationsGateway } from './notifications.gateway';

@Injectable()
export class NotificationsService {
    constructor(private readonly gateway: NotificationsGateway) { }

    notifyComplaintUpdate(payload: any) {
        const room = payload.reporter?.email || 'public';
        this.gateway.server.to(room).emit('complaint.update', payload);
    }
}
