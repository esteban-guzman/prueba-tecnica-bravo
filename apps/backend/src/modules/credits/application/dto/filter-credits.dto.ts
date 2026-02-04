import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsIn, IsNumber, Min, Max, IsDateString } from 'class-validator';
import { Type } from 'class-transformer';

export class FilterCreditsDto {
  @ApiPropertyOptional({
    description: 'Filter by country',
    example: 'ES',
    enum: ['ES', 'MX', 'PT'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['ES', 'MX', 'PT'])
  country?: string;

  @ApiPropertyOptional({
    description: 'Filter by status',
    example: 'PENDING',
    enum: ['PENDING', 'RISK_EVALUATION', 'ADDITIONAL_REVIEW', 'APPROVED', 'REJECTED', 'CANCELLED', 'DISBURSED'],
  })
  @IsOptional()
  @IsString()
  @IsIn(['PENDING', 'RISK_EVALUATION', 'ADDITIONAL_REVIEW', 'APPROVED', 'REJECTED', 'CANCELLED', 'DISBURSED'])
  status?: string;

  @ApiPropertyOptional({
    description: 'Filter applications created from this date',
    example: '2024-01-01',
  })
  @IsOptional()
  @IsDateString()
  fromDate?: string;

  @ApiPropertyOptional({
    description: 'Filter applications created until this date',
    example: '2024-12-31',
  })
  @IsOptional()
  @IsDateString()
  toDate?: string;

  @ApiPropertyOptional({
    description: 'Page number',
    example: 1,
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Page must be a number' })
  @Min(1, { message: 'Page must be at least 1' })
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Items per page',
    example: 50,
    default: 50,
    minimum: 1,
    maximum: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'Limit must be a number' })
  @Min(1, { message: 'Limit must be at least 1' })
  @Max(100, { message: 'Limit must not exceed 100' })
  limit?: number = 50;
}
