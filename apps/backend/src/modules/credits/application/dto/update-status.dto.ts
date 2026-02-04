import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsIn, IsOptional, MaxLength } from 'class-validator';

export class UpdateStatusDto {
  @ApiProperty({
    description: 'New status for the application',
    example: 'APPROVED',
    enum: ['APPROVED', 'REJECTED', 'CANCELLED'],
  })
  @IsString()
  @IsIn(['APPROVED', 'REJECTED', 'CANCELLED'])
  status: string;

  @ApiPropertyOptional({
    description: 'Reason for status change (required for REJECTED)',
    example: 'High risk score',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  reason?: string;
}
