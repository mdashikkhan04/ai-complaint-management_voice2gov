import { Injectable, Logger } from '@nestjs/common';
import * as sgMail from '@sendgrid/mail';

@Injectable()
export class SendgridService {
    private readonly logger = new Logger(SendgridService.name);

    constructor() {
        const key = process.env.SENDGRID_API_KEY;
        if (!key) {
            this.logger.warn('SENDGRID_API_KEY not set — emails will fail');
        } else {
            sgMail.setApiKey(key);
        }
    }

    async sendMail({ to, from, subject, text, html }: { to: string; from: string; subject: string; text?: string; html?: string }) {
        const msg = { to, from, subject, text, html };
        try {
            const res = await sgMail.send(msg);
            this.logger.log(`SendGrid response: ${res[0]?.statusCode}`);
            return res;
        } catch (err) {
            this.logger.error('SendGrid send error', err);
            throw err;
        }
    }
}
