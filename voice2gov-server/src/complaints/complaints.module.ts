// import { Module } from '@nestjs/common';
// import { MongooseModule } from '@nestjs/mongoose';
// import { BullModule } from '@nestjs/bull';
// import { ComplaintsController } from './complaints.controller';
// import { ComplaintsService } from './complaints.service';
// import { ComplaintsProcessor } from './complaints.processor';
// import { Complaint, ComplaintSchema } from './schemas/complaint.schema';
// import { SendgridService } from '../email/sendgrid.service';

// @Module({
//     imports: [
//         MongooseModule.forFeature([{ name: Complaint.name, schema: ComplaintSchema }]),
//         BullModule.registerQueue({ name: 'complaints' }),
//     ],
//     controllers: [ComplaintsController],
//     providers: [ComplaintsService, ComplaintsProcessor, SendgridService],
// })
// export class ComplaintsModule { }

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bull';
import { ComplaintsController } from './complaints.controller';
import { ComplaintsService } from './complaints.service';
import { ComplaintsProcessor } from './complaints.processor';
import { Complaint, ComplaintSchema } from './schemas/complaint.schema';
import { SendgridService } from '../email/sendgrid.service';
import { NotificationsModule } from '../notifications/notifications.module'; // <-- ১. নতুন Import

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Complaint.name, schema: ComplaintSchema }]),
        BullModule.registerQueue({ name: 'complaints' }),
        NotificationsModule, // <-- ২. Imports অ্যারেতে যোগ করা হয়েছে
    ],
    controllers: [ComplaintsController],
    providers: [ComplaintsService, ComplaintsProcessor, SendgridService],
})
export class ComplaintsModule { }
