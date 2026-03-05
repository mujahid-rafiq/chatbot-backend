import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';


@Schema({ timestamps: true })
export class Message extends Document {
    @Prop({ required: true, enum: ['user', 'ai'] })
    role: string; 

    @Prop({ required: true })
    content: string; 

    @Prop({ required: true })
    sessionId: string; 

    createdAt: Date;
    updatedAt: Date;
}

export const MessageSchema = SchemaFactory.createForClass(Message);
