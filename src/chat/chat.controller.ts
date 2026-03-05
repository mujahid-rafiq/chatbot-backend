import { Controller, Post, Get, Delete, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { ChatService } from './chat.service';
import { SendMessageDto } from './dto/send-message.dto';

@ApiTags('chat')
@Controller('chat')
export class ChatController {
    constructor(private readonly chatService: ChatService) { }

    @Post('send')
    @ApiOperation({ summary: 'Send a message' })
    async sendMessage(@Body() body: SendMessageDto) {
        return this.chatService.sendMessage(body);
    }

    @Get('history/:sessionId')
    @ApiOperation({ summary: 'Get session history' })
    async getHistory(@Param('sessionId') sessionId: string) {
        return this.chatService.getMessages(sessionId);
    }

    @Delete('clear/:sessionId')
    @ApiOperation({ summary: 'Clear session history' })
    async clearHistory(@Param('sessionId') sessionId: string) {
        return this.chatService.deleteMessages(sessionId);
    }
}
