import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class ResendService {
    private readonly logger = new Logger(ResendService.name);
    private resend: Resend | null = null;

    constructor() {
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            this.logger.warn('⚠️ RESEND_API_KEY not set — emails will fail');
        } else {
            this.resend = new Resend(apiKey);
            this.logger.log('✅ Resend initialized successfully');
        }
    }

    async sendMail({
        to,
        from,
        subject,
        text,
        html,
    }: {
        to: string;
        from: string;
        subject: string;
        text?: string;
        html?: string;
    }) {
        if (!this.resend) {
            this.logger.error('❌ Resend client not initialized — missing RESEND_API_KEY');
            throw new Error('Resend client not initialized');
        }

        try {
            const response = await this.resend.emails.send({
                from,
                to,
                subject,
                text,
                html,
            });

            // Response এ error আছে কিনা দেখুন
            if (response.error) {
                this.logger.error('❌ Resend send error (API returned error):', response.error);
                throw new Error(response.error.message);
            }

            // যদি error না থাকে, তবে data সফলভাবে পাঠানো হয়েছে
            // response এ data/error দুটোই থাকতে পারে, তাই TypeScript কে নিশ্চিত করতে হবে যে এটি সফল response
            // আমরা শুধু নিশ্চিত করছি যে 'id' প্রোপার্টিটি আছে
            if ('id' in response) {
                this.logger.log(`📧 Resend email sent successfully. ID: ${response.id}`);
                return response;
            } else {
                // এটি একটি আনইউজুয়াল সিনারিও, কিন্তু নিরাপদ থাকার জন্য এটি রাখা হলো।
                this.logger.error('❌ Resend send error: Unexpected response structure from API.');
                throw new Error('Unexpected response structure from Resend API.');
            }

        } catch (error) {
            this.logger.error('❌ Resend send error (Network/Runtime)', error);
            throw error;
        }
    }
}

