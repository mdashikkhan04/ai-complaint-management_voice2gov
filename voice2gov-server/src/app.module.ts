// import { Module } from '@nestjs/common';
// import { MongooseModule } from '@nestjs/mongoose';
// import { BullModule } from '@nestjs/bull';
// import { ComplaintsModule } from './complaints/complaints.module';
// import { NotificationsModule } from './notifications/notifications.module';

// @Module({
//     imports: [
//         MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/voice2gov'),
//         BullModule.forRoot({
//            redis: process.env.REDIS_URL || 'redis://localhost:6379',
//         }),
//         ComplaintsModule,
//         NotificationsModule,
//     ],
// })
// export class AppModule { }


import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { BullModule } from '@nestjs/bull';
import { ComplaintsModule } from './complaints/complaints.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ConfigModule } from '@nestjs/config'; // <--- ১. নতুন ইমপোর্ট

@Module({
    imports: [
        // --- ২. ConfigModule.forRoot() যুক্ত করা হলো ---
        ConfigModule.forRoot({
            isGlobal: true, // এটি নিশ্চিত করে যে ENV ভেরিয়েবলগুলো সব মডিউলে পাওয়া যায়
            envFilePath: '.env', // .env ফাইলটির পাথ উল্লেখ করা হলো
        }),
        // --- ENV এখন লোড হয়ে গেছে, তাই MongooseModule এটি ব্যবহার করতে পারবে ---
        MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/voice2gov'),
        BullModule.forRoot({
            redis: process.env.REDIS_URL || 'redis://localhost:6379',
        }),
        ComplaintsModule,
        NotificationsModule,
    ],
})
export class AppModule { }