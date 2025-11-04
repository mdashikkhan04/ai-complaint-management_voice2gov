import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import Fuse from 'fuse.js';
import { ROUTES } from '../config/complaint-routes';
import { Complaint } from './schemas/complaint.schema';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class ComplaintsService {
    private fuse;
    constructor(
        @InjectModel(Complaint.name) private complaintModel: Model<Complaint>,
        @InjectQueue('complaints') private complaintQueue: Queue
    ) {
        const allKeywords = ROUTES.flatMap(r => r.keywords.map(k => ({ category: r.category, keyword: k })));
        this.fuse = new Fuse(allKeywords, { keys: ['keyword'], threshold: 0.4 });
    }

    private extractCategories(text: string) {
        const lower = (text || '').toLowerCase();
        const found = new Set<string>();
        for (const r of ROUTES) {
            for (const kw of r.keywords) {
                if (lower.includes(kw.toLowerCase())) found.add(r.category);
            }
        }
        const fuseRes = this.fuse.search(text);
        for (const f of fuseRes.slice(0, 5)) {
            if (f.item && f.item.category) found.add(f.item.category);
        }
        return Array.from(found);
    }

    private pickRoute(categories: string[]) {
        if (!categories || categories.length === 0) return null;
        return ROUTES.find(r => r.category === categories[0]) || null;
    }

    async enqueueComplaint(payload: { reportText: string; reporter?: any; location?: string; callbackUrl?: string }) {
        if (!payload || !payload.reportText) throw new BadRequestException('reportText required');

        const categories = this.extractCategories(payload.reportText);
        const route = this.pickRoute(categories) || {
            category: 'general',
            recipientEmail: process.env.DEFAULT_COMPLAINT_EMAIL,
            template: 'general'
        };

        const doc = await this.complaintModel.create({
            reportText: payload.reportText,
            keywords: categories,
            category: route.category,
            recipientEmail: route.recipientEmail,
            templateUsed: route.template,
            status: 'queued',
            reporter: payload.reporter || {},
            location: payload.location || '',
            rawPayload: payload
        });

        await this.complaintQueue.add('send-email', { complaintId: doc._id.toString(), callbackUrl: payload.callbackUrl }, { attempts: 5, backoff: { type: 'exponential', delay: 1000 } });

        return { success: true, id: doc._id, status: 'queued' };
    }
}
