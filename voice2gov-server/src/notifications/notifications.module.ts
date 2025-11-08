import { Module } from '@nestjs/common';
import { NotificationsGateway } from './notifications.gateway';
import { NotificationsService } from './notifications.service';
import { ResendService } from './resend.service';

@Module({
    providers: [NotificationsGateway, NotificationsService, ResendService],
    exports: [NotificationsService, ResendService],
})
export class NotificationsModule { }
