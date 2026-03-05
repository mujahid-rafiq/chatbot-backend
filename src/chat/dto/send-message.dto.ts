import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class SendMessageDto {
    @ApiProperty({
        description: "The user's chat message",
        example: 'Hello! Can you explain how black holes work?',
    })
    @IsString()
    @IsNotEmpty({ message: 'Message cannot be empty' })
    @MinLength(1)
    message: string;

    @ApiProperty({
        description: 'A unique ID that groups messages into one chat session',
        example: 'session-1741234567890-abc123xyz',
    })
    @IsString()
    @IsNotEmpty({ message: 'Session ID is required' })
    sessionId: string;
}
