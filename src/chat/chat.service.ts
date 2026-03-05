import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ollama } from 'ollama';
import { Message } from './schemas/message.schema';
import { SendMessageDto } from './dto/send-message.dto';

@Injectable()
export class ChatService {
    private ollama: Ollama;

    constructor(
        @InjectModel(Message.name)
        private messageModel: Model<Message>,
    ) {
        this.ollama = new Ollama({
            host: process.env.OLLAMA_HOST || 'https://ollama.com',
            headers: {
                Authorization: "Bearer " + process.env.OLLAMA_API_KEY,
            },
        });

        console.log('✅ Chat Service Initialized with Ollama');
    }

    async sendMessage(dto: SendMessageDto) {
        try {
            const userMessage = await this.messageModel.create({
                role: 'user',
                content: dto.message,
                sessionId: dto.sessionId,
            });

            const previousMessages = await this.messageModel
                .find({ sessionId: dto.sessionId })
                .sort({ createdAt: 1 })
                .limit(50)
                .exec();

            const history = previousMessages.map(msg => ({
                role: msg.role === 'ai' ? 'assistant' : 'user',
                content: msg.content,
            }));

            console.log(`📡 Calling Ollama (${process.env.OLLAMA_MODEL || 'gpt-oss:120b'})...`);

            const response = await this.ollama.chat({
                model: process.env.OLLAMA_MODEL || 'gpt-oss:120b',
                messages: history,
                stream: false,
            });

            const aiResponseText = response.message.content;

            const aiMessage = await this.messageModel.create({
                role: 'ai',
                content: aiResponseText,
                sessionId: dto.sessionId,
            });

            return {
                userMessage: {
                    id: userMessage._id,
                    role: userMessage.role,
                    content: userMessage.content,
                    createdAt: userMessage.createdAt,
                },
                aiMessage: {
                    id: aiMessage._id,
                    role: aiMessage.role,
                    content: aiResponseText,
                    createdAt: aiMessage.createdAt,
                },
            };

        } catch (error: any) {
            console.error('❌ Chat Service Error:', error);
            throw new InternalServerErrorException('AI response failed. Please check Ollama connection.');
        }
    }

    async getMessages(sessionId: string) {
        const messages = await this.messageModel
            .find({ sessionId })
            .sort({ createdAt: 1 })
            .exec();

        return messages.map(msg => ({
            id: msg._id,
            role: msg.role,
            content: msg.content,
            createdAt: msg.createdAt,
        }));
    }

    async deleteMessages(sessionId: string) {
        return this.messageModel.deleteMany({ sessionId }).exec();
    }
}
