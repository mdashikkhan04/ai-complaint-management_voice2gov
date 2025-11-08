import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as process from 'process';

async function bootstrap() {

    // --- TEMPORARY CHECK START ---
    console.log('--- ENV CHECK START ---');
    console.log('MONGO_URI is set:', !!process.env.MONGO_URI);
    console.log('APP_API_KEY is set:', !!process.env.APP_API_KEY);

    // RESEND API Key এর প্রথম এবং শেষ অংশ চেক করুন
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
        console.log(`RESEND_API_KEY is: ${resendKey.substring(0, 4)}...${resendKey.substring(resendKey.length - 4)}`);
    } else {
        console.log('RESEND_API_KEY is NOT set.');
    }
    console.log('--- ENV CHECK END ---');
    // --- TEMPORARY CHECK END ---
    const app = await NestFactory.create(AppModule);
    app.enableCors({ origin: '*' });
    const port = process.env.PORT || 3000;
    await app.listen(3000, '0.0.0.0');
    console.log(`Voice2Gov server listening on ${port}`);
}
bootstrap();
