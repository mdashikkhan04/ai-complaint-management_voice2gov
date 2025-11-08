// import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
// import { Document } from 'mongoose';

// @Schema({ timestamps: true })
// export class Complaint extends Document {
//     @Prop() reportText: string;
//     @Prop([String]) keywords: string[];
//     @Prop() category: string;
//     @Prop() recipientEmail: string;
//     @Prop() templateUsed: string;
//     @Prop() status: string;
//     @Prop() sentAt?: Date;
//     @Prop(Object) reporter?: any;
//     @Prop() location?: string;
//     @Prop(Object) rawPayload?: any;
//     @Prop() attempts?: number;
// }

// export const ComplaintSchema = SchemaFactory.createForClass(Complaint);

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import * as mongoose from 'mongoose'; // <-- এই লাইনটি অ্যাড করুন

@Schema({ timestamps: true })
export class Complaint extends Document {
    @Prop() reportText: string;
    @Prop([String]) keywords: string[];
    @Prop() category: string;
    @Prop() recipientEmail: string;
    @Prop() templateUsed: string;
    @Prop() status: string;
    @Prop() sentAt?: Date;

    // পরিবর্তন এখানে
    @Prop({ type: mongoose.Schema.Types.Mixed }) // <-- @Prop(Object) এর পরিবর্তে এটি ব্যবহার করুন
    reporter?: any;

    @Prop() location?: string;

    // পরিবর্তন এখানে
    @Prop({ type: mongoose.Schema.Types.Mixed }) // <-- @Prop(Object) এর পরিবর্তে এটি ব্যবহার করুন
    rawPayload?: any;

    @Prop() attempts?: number;
    description: any;
    complainantName: any;
    title: any;
    complainantEmail: string;
}

export const ComplaintSchema = SchemaFactory.createForClass(Complaint);