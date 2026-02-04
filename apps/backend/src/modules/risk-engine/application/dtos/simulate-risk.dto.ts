import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsIn, IsNumber, IsPositive, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class SimulateRiskDto {
  @ApiProperty({
    description: 'Country code (ISO 3166-1 alpha-2)',
    example: 'ES',
    enum: ['ES', 'MX', 'PT'],
  })
  @IsString({ message: 'Country must be a string' })
  @IsIn(['ES', 'MX', 'PT'], { message: 'Country must be one of: ES, MX, PT' })
  country: string;

  @ApiProperty({
    description: 'Requested amount',
    example: 1000,
    minimum: 1,
    maximum: 1000000,
  })
  @Type(() => Number)
  @IsNumber({}, { message: 'Requested amount must be a number' })
  @IsPositive({ message: 'Requested amount must be positive' })
  @Min(1, { message: 'Requested amount must be at least 1' })
  @Max(1000000, { message: 'Requested amount must not exceed 1,000,000' })
  requestedAmount: number;

  @ApiProperty({
    description: 'Monthly income',
    example: 1000,
    minimum: 1,
    maximum: 100000,
  })
  @Type(() => Number)
  @IsNumber({}, { message: 'Monthly income must be a number' })
  @IsPositive({ message: 'Monthly income must be positive' })
  @Min(1, { message: 'Monthly income must be at least 1' })
  @Max(100000, { message: 'Monthly income must not exceed 100,000' })
  monthlyIncome: number;

  @ApiProperty({
    description: 'Employment type',
    example: 'EMPLOYED',
    enum: ['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'],
  })
  @IsString({ message: 'Employment type must be a string' })
  @IsIn(['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'], {
    message: 'Employment type must be one of: EMPLOYED, SELF_EMPLOYED, CONTRACTOR, UNEMPLOYED, RETIRED',
  })
  employmentType: string;

  @ApiProperty({
    description: 'Employment months',
    example: 12,
    minimum: 0,
    maximum: 600,
  })
  @Type(() => Number)
  @IsNumber({}, { message: 'Employment months must be a number' })
  @IsPositive({ message: 'Employment months must be positive' })
  @Min(0, { message: 'Employment months must be at least 0' })
  @Max(600, { message: 'Employment months must not exceed 600 (50 years)' })
  employmentMonths: number;
}
