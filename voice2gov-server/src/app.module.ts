import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bull';
import { ComplaintsModule } from './complaints/complaints.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
    imports: [
        MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/voice2gov'),
        BullModule.forRoot({
           redis: process.env.REDIS_URL || 'redis://localhost:6379',
        }),
        ComplaintsModule,
        NotificationsModule,
    ],
})
export class AppModule { }
