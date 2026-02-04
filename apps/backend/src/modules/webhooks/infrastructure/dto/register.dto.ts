import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsUrl, IsNotEmpty, IsArray } from 'class-validator';

export class RegisterWebhookDto {
  @ApiProperty({
    description: 'The URL of the webhook',
    example: 'https://example.com/webhook',
  })
  @IsString()
  @IsUrl()
  url: string;

  @ApiProperty({
    description: 'The secret of the webhook',
    example: 'secret',
  })
  @IsString()
  @IsNotEmpty()
  secret: string;

  @ApiProperty({
    description: 'The events of the webhook',
    example: ['application.created', 'application.approved'],
  })
  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  events: string[];
}
