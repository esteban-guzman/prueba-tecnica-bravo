import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNumber,
  IsEmail,
  IsIn,
  IsPositive,
  MinLength,
  MaxLength,
  Matches,
  IsOptional,
} from 'class-validator';

export class CreateCreditDto {
  @ApiProperty({
    description: 'Country code (ISO 3166-1 alpha-2)',
    example: 'ES',
    enum: ['ES', 'MX', 'PT'],
  })
  @IsString()
  @IsIn(['ES', 'MX', 'PT'])
  country: string;

  @ApiProperty({
    description: 'Applicant full name',
    example: 'Juan García López',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  fullName: string;

  @ApiProperty({
    description: 'Applicant email address',
    example: 'juan.garcia@email.com',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'Applicant phone number',
    example: '+34612345678',
  })
  @IsString()
  @Matches(/^\+?[1-9]\d{6,14}$/, {
    message: 'Phone number must be valid international format',
  })
  phone: string;

  @ApiProperty({
    description: 'Document number (DNI for ES, CURP for MX, NIF for PT)',
    example: '12345678Z',
  })
  @IsString()
  @MinLength(8)
  @MaxLength(20)
  documentNumber: string;

  @ApiProperty({
    description: 'Requested loan amount',
    example: 10000,
  })
  @IsNumber()
  @IsPositive()
  requestedAmount: number;

  @ApiProperty({
    description: 'Monthly income',
    example: 3000,
  })
  @IsNumber()
  @IsPositive()
  monthlyIncome: number;

  @ApiProperty({
    description: 'Type of employment',
    example: 'EMPLOYED',
    enum: ['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'],
  })
  @IsString()
  @IsIn(['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'])
  employmentType: string;

  @ApiProperty({
    description: 'Months at current employment',
    example: 24,
  })
  @IsNumber()
  @IsPositive()
  employmentMonths: number;

  @ApiProperty({
    description: 'Timezone (IANA timezone identifier)',
    example: 'America/Mexico_City',
    required: false,
  })
  @IsString()
  @IsOptional()
  timezone?: string;
}
