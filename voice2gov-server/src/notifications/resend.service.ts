// // import { Injectable, Logger } from '@nestjs/common';
// // import { Resend } from 'resend';
// // import { Complaint } from 'src/complaints/interfaces/complaint.interface';
// // import { ConfigService } from '@nestjs/config';

// // @Injectable()
// // export class ResendService {
// //     sendMail(arg0: { to: string; from: string; subject: string; text: string; html: string; }) {
// //         throw new Error('Method not implemented.');
// //     }
// //     private readonly logger = new Logger(ResendService.name);
// //     private resend: Resend;
// //     private readonly defaultComplaintEmail: string;

// //     constructor(private configService: ConfigService) {
// //         // ... (অন্যান্য initialization কোড)
// //     }

// //     // --- এই ফাংশনটি আপডেট করুন ---
// //     async sendComplaintReceivedEmail(complaint: Complaint) {
// //         try {
// //             // 1. Complaintকারীকে নিশ্চিতকরণ ইমেইল
// //             await this.resend.emails.send({
// //                 // FROM ঠিকানা পরিবর্তন করুন: 
// //                 // আপনার নিজের ডোমেইন না থাকলে, 'onboarding@resend.dev' ব্যবহার করুন।
// //                 from: 'onboarding@resend.dev',
// //                 to: [complaint.complainantEmail],
// //                 subject: `[Complaint #${complaint._id}] Received: ${complaint.title}`,
// //                 html: `<strong>Dear ${complaint.complainantName},</strong><p>Thank you for submitting your complaint. We have received your report regarding "${complaint.title}" and are now processing it.</p><p>You will be notified once the status changes.</p>`,
// //             });

// //             // 2. অ্যাডমিন/সংশ্লিষ্ট বিভাগকে নোটিফিকেশন ইমেইল
// //             await this.resend.emails.send({
// //                 // FROM ঠিকানা পরিবর্তন করুন: 
// //                 from: 'onboarding@resend.dev',
// //                 to: [this.defaultComplaintEmail], // আপনার Gmail/Admin ইমেইল
// //                 subject: `[NEW COMPLAINT] ${complaint.title}`,
// //                 html: `<p>A new complaint has been submitted by ${complaint.complainantName}.</p><p>Details: ${complaint.description}</p>`,
// //             });

// //             this.logger.log(`📧 Resend emails successfully queued.`);
// //             return true;
// //         } catch (error) {
// //             // ... (error handling code)
// //         }
// //     }
// // }

// import { Injectable, Logger } from '@nestjs/common';
// import { Resend } from 'resend';
// import { ConfigService } from '@nestjs/config';
// import { Complaint } from 'src/complaints/schemas/complaint.schema'; // ✅ Correct import

// @Injectable()
// export class ResendService {
//     private readonly logger = new Logger(ResendService.name);
//     private resend: Resend | null = null;
//     private readonly defaultComplaintEmail: string;

//     constructor(private readonly configService: ConfigService) {
//         const apiKey = this.configService.get<string>('RESEND_API_KEY');
//         const adminEmail =
//             this.configService.get<string>('DEFAULT_COMPLAINT_EMAIL') ||
//             process.env.DEFAULT_COMPLAINT_EMAIL;

//         if (!apiKey) {
//             this.logger.warn('⚠️ RESEND_API_KEY not set — emails will fail');
//         } else {
//             this.resend = new Resend(apiKey);
//             this.logger.log('✅ Resend initialized successfully');
//         }

//         this.defaultComplaintEmail = adminEmail || 'admin@example.com';
//     }

//     /**
//      * Generic email sender — can be used anywhere
//      */
//     async sendMail({
//         to,
//         from,
//         subject,
//         text,
//         html,
//     }: {
//         to: string;
//         from: string;
//         subject: string;
//         text?: string;
//         html?: string;
//     }) {
//         if (!this.resend) {
//             this.logger.error('❌ Resend client not initialized');
//             throw new Error('Resend client not initialized');
//         }

//         try {
//             const response = await this.resend.emails.send({
//                 from,
//                 to,
//                 subject,
//                 text,
//                 html,
//             });

//             this.logger.log(`📨 Email sent via Resend. ID: ${response.id}`);
//             return response;
//         } catch (error) {
//             this.logger.error('❌ Resend sendMail() failed', error);
//             throw error;
//         }
//     }

//     /**
//      * Specialized complaint email handler
//      */
//     async sendComplaintReceivedEmail(complaint: Complaint) {
//         if (!this.resend) {
//             this.logger.error('❌ Resend client not initialized');
//             throw new Error('Resend client not initialized');
//         }

//         try {
//             // 1️⃣ Acknowledgement to complainant
//             await this.resend.emails.send({
//                 from: 'onboarding@resend.dev',
//                 to: [complaint.complainantEmail],
//                 subject: `[Complaint #${complaint._id}] Received: ${complaint.title}`,
//                 html: `
//           <strong>Dear ${complaint.complainantName},</strong>
//           <p>Thank you for submitting your complaint.</p>
//           <p>We have received your report regarding "<b>${complaint.title}</b>" and are now processing it.</p>
//           <p>You will be notified once the status changes.</p>
//         `,
//             });

//             // 2️⃣ Notify admin or department
//             await this.resend.emails.send({
//                 from: 'onboarding@resend.dev',
//                 to: [this.defaultComplaintEmail],
//                 subject: `[NEW COMPLAINT] ${complaint.title}`,
//                 html: `
//           <p>A new complaint has been submitted by <strong>${complaint.complainantName}</strong>.</p>
//           <p><b>Category:</b> ${complaint.category}</p>
//           <p><b>Description:</b> ${complaint.description}</p>
//         `,
//             });

//             this.logger.log('📧 Complaint notification emails sent successfully.');
//             return true;
//         } catch (error) {
//             this.logger.error('❌ Error sending complaint emails', error);
//             throw error;
//         }
//     }
// }

import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';
import { ConfigService } from '@nestjs/config';
import { Complaint } from 'src/complaints/schemas/complaint.schema'; // ✅ Correct import

@Injectable()
export class ResendService {
    private readonly logger = new Logger(ResendService.name);
    private resend: Resend | null = null;
    private readonly defaultComplaintEmail: string;

    constructor(private readonly configService: ConfigService) {
        const apiKey = this.configService.get<string>('RESEND_API_KEY');
        const adminEmail =
            this.configService.get<string>('DEFAULT_COMPLAINT_EMAIL') ||
            process.env.DEFAULT_COMPLAINT_EMAIL;

        if (!apiKey) {
            this.logger.warn('⚠️ RESEND_API_KEY not set — emails will fail');
        } else {
            this.resend = new Resend(apiKey);
            this.logger.log('✅ Resend initialized successfully');
        }

        this.defaultComplaintEmail = adminEmail || 'admin@example.com';
    }

    /**
     * Generic email sender
     */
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
            this.logger.error('❌ Resend client not initialized');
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

            // ✅ Fix: Resend SDK response safely accessed
            const emailId = (response as any)?.id || (response as any)?.data?.id;
            this.logger.log(`📨 Email sent via Resend. ID: ${emailId || 'unknown'}`);

            return response;
        } catch (error) {
            this.logger.error('❌ Resend sendMail() failed', error);
            throw error;
        }
    }

    /**
     * Specialized complaint email handler
     */
    async sendComplaintReceivedEmail(complaint: Complaint) {
        if (!this.resend) {
            this.logger.error('❌ Resend client not initialized');
            throw new Error('Resend client not initialized');
        }

        try {
            // 🧩 Fix: complainantName fallback safely handled
            const complainantName =
                (complaint as any).complainantName ||
                complaint['name'] ||
                complaint['title'] ||
                complaint.complainantEmail?.split('@')[0] ||
                'User';

            // 1️⃣ Acknowledgement to complainant
            await this.resend.emails.send({
                from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
                to: [complaint.complainantEmail],
                subject: `[Complaint #${complaint._id}] Received: ${complaint.title}`,
                html: `
          <strong>Dear ${complainantName},</strong>
          <p>Thank you for submitting your complaint.</p>
          <p>We have received your report regarding "<b>${complaint.title}</b>" and are now processing it.</p>
          <p>You will be notified once the status changes.</p>
        `,
            });

            // 2️⃣ Notify admin/department
            await this.resend.emails.send({
                from: process.env.FROM_EMAIL || 'onboarding@resend.dev',
                to: [this.defaultComplaintEmail],
                subject: `[NEW COMPLAINT] ${complaint.title}`,
                html: `
          <p>A new complaint has been submitted by <strong>${complainantName}</strong>.</p>
          <p><b>Category:</b> ${complaint.category}</p>
          <p><b>Description:</b> ${complaint.description}</p>
        `,
            });

            this.logger.log('📧 Complaint notification emails sent successfully.');
            return true;
        } catch (error) {
            this.logger.error('❌ Error sending complaint emails', error);
            throw error;
        }
    }
}
