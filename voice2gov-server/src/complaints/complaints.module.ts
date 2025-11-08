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

// import { Module } from '@nestjs/common';
// import { MongooseModule } from '@nestjs/mongoose';
// import { BullModule } from '@nestjs/bull';
// import { ComplaintsController } from './complaints.controller';
// import { ComplaintsService } from './complaints.service';
// import { ComplaintsProcessor } from './complaints.processor';
// import { Complaint, ComplaintSchema } from './schemas/complaint.schema';
// import { SendgridService } from '../email/resend.service';
// import { NotificationsModule } from '../notifications/notifications.module'; // <-- ১. নতুন Import

// @Module({
//     imports: [
//         MongooseModule.forFeature([{ name: Complaint.name, schema: ComplaintSchema }]),
//         BullModule.registerQueue({ name: 'complaints' }),
//         NotificationsModule, // <-- ২. Imports অ্যারেতে যোগ করা হয়েছে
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
// 1. নতুন ফাইলের নাম অনুযায়ী Import পরিবর্তন করা হয়েছে
import { ResendService } from '../email/resend.service';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Complaint.name, schema: ComplaintSchema }]),
        BullModule.registerQueue({ name: 'complaints' }),
        NotificationsModule,
    ],
    controllers: [ComplaintsController],
    providers: [
        ComplaintsService,
        ComplaintsProcessor,
        // 2. 'SendgridService' এর বদলে 'ResendService' যুক্ত করা হয়েছে
        ResendService
    ],
})
export class ComplaintsModule { }