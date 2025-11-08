// import { Process, Processor } from '@nestjs/bull';
// import { Job } from 'bull';
// import { Injectable, Logger } from '@nestjs/common';
// import { InjectModel } from '@nestjs/mongoose';
// import { Model } from 'mongoose';
// import { Complaint } from './schemas/complaint.schema';
// import * as fs from 'fs';
// import * as path from 'path';
// import * as Handlebars from 'handlebars';
// // import { SendgridService } from '../email/resend.service';
// import { ResendService } from '../email/resend.service';
// import { NotificationsService } from '../notifications/notifications.service';

// @Processor('complaints')
// @Injectable()
// export class ComplaintsProcessor {
//     private readonly logger = new Logger(ComplaintsProcessor.name);

//     constructor(
//         @InjectModel(Complaint.name) private complaintModel: Model<Complaint>,
//         private readonly sendgrid: ResendService,
//         private readonly notifications: NotificationsService
//     ) { }

//     @Process({ name: 'send-email', concurrency: 3 })
//     async handleSendEmail(job: Job) {
//         const { complaintId, callbackUrl } = job.data;
//         const complaint = await this.complaintModel.findById(complaintId);
//         if (!complaint) throw new Error('Complaint not found');

//         // load template
//         const templatesDir = path.join(__dirname, 'templates');
//         const templateFile = path.join(templatesDir, `${complaint.templateUsed}.hbs`);
//         let templateSrc = '';
//         if (fs.existsSync(templateFile)) {
//             templateSrc = fs.readFileSync(templateFile, 'utf8');
//         } else {
//             templateSrc = `<p>Complaint regarding {{category}} at {{location}}</p><pre>{{reportText}}</pre>`;
//         }
//         const template = Handlebars.compile(templateSrc);
//         const html = template({ ...complaint.toObject() });

//         try {
//             await this.sendgrid.sendMail({
//                 to: complaint.recipientEmail,
//                 from: process.env.FROM_EMAIL,
//                 subject: `Complaint: ${complaint.category} issue at ${complaint.location || 'unknown'}`,
//                 text: complaint.reportText,
//                 html
//             });

//             complaint.status = 'sent';
//             complaint.sentAt = new Date();
//             complaint.attempts = (complaint.attempts || 0) + 1;
//             await complaint.save();

//             // notify via websocket
//             this.notifications.notifyComplaintUpdate(complaint.toObject());

//             // if callbackUrl provided, post a webhook (simple fetch)
//             if (callbackUrl) {
//                 try {
//                     await fetch(callbackUrl, {
//                         method: 'POST',
//                         headers: { 'Content-Type': 'application/json' },
//                         body: JSON.stringify({ id: complaint._id, status: 'sent' })
//                     });
//                 } catch (err) {
//                     this.logger.warn('Callback webhook failed', err);
//                 }
//             }

//             return true;
//         } catch (err) {
//             this.logger.error('Email send failed', err);
//             complaint.attempts = (complaint.attempts || 0) + 1;
//             complaint.status = 'failed';
//             await complaint.save();
//             throw err;
//         }
//     }
// }


import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Complaint } from './schemas/complaint.schema';
import * as fs from 'fs';
import * as path from 'path';
import * as Handlebars from 'handlebars';
import { ResendService } from '../notifications/resend.service';
import { NotificationsService } from '../notifications/notifications.service';

@Processor('complaints')
@Injectable()
export class ComplaintsProcessor {
    private readonly logger = new Logger(ComplaintsProcessor.name);

    constructor(
        @InjectModel(Complaint.name) private complaintModel: Model<Complaint>,
        private readonly resend: ResendService,
        private readonly notifications: NotificationsService
    ) { }

    @Process({ name: 'send-email', concurrency: 3 })
    async handleSendEmail(job: Job) {
        const { complaintId, callbackUrl } = job.data;
        const complaint = await this.complaintModel.findById(complaintId);
        if (!complaint) throw new Error('Complaint not found');

        // load template
        const templatePath = path.join(
            __dirname,
            'templates',
            `${complaint.templateUsed}.hbs`
        );

        const templateSrc = fs.existsSync(templatePath)
            ? fs.readFileSync(templatePath, 'utf8')
            : `<p>Complaint regarding {{category}} at {{location}}</p><pre>{{reportText}}</pre>`;

        const template = Handlebars.compile(templateSrc);
        const html = template({ ...complaint.toObject() });

        try {
            await this.resend.sendMail({
                to: complaint.recipientEmail,
                from: process.env.FROM_EMAIL!,
                subject: `Complaint: ${complaint.category} issue at ${complaint.location || 'unknown'
                    }`,
                text: complaint.reportText,
                html
            });

            complaint.status = 'sent';
            complaint.sentAt = new Date();
            complaint.attempts = (complaint.attempts || 0) + 1;
            await complaint.save();

            this.notifications.notifyComplaintUpdate(complaint.toObject());

            // optional callback webhook
            if (callbackUrl) {
                fetch(callbackUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id: complaint._id, status: 'sent' })
                }).catch((err) => this.logger.warn('Callback webhook failed', err));
            }

            return true;
        } catch (err) {
            this.logger.error('Email send failed', err);

            complaint.status = 'failed';
            complaint.attempts = (complaint.attempts || 0) + 1;
            await complaint.save();

            throw err;
        }
    }
}
