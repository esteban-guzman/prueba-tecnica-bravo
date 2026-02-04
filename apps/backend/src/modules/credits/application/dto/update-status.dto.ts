import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsIn, MaxLength, ValidateIf } from 'class-validator';

export class UpdateStatusDto {
  @ApiProperty({
    description: 'New status for the application',
    example: 'APPROVED',
    enum: ['APPROVED', 'REJECTED', 'CANCELLED'],
  })
  @IsString({ message: 'Status must be a string' })
  @IsIn(['APPROVED', 'REJECTED', 'CANCELLED'], {
    message: 'Status must be one of: APPROVED, REJECTED, CANCELLED',
  })
  status: string;

  @ApiPropertyOptional({
    description: 'Reason for status change (required for REJECTED)',
    example: 'High risk score',
  })
  @ValidateIf((o) => o.status === 'REJECTED' || o.status === 'CANCELLED')
  @IsString({ message: 'Reason must be a string' })
  @MaxLength(500, { message: 'Reason must not exceed 500 characters' })
  reason?: string;
}
