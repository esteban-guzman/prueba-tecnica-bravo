import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsIn, IsNumber, IsPositive } from 'class-validator';

export class SimulateRiskDto {
  @ApiProperty({
    description: 'Country code (ISO 3166-1 alpha-2)',
    example: 'ES',
    enum: ['ES', 'MX', 'PT'],
  })
  @IsString()
  @IsIn(['ES', 'MX', 'PT'])
  country: string;

  @ApiProperty({
    description: 'Requested amount',
    example: 1000,
  })
  @IsNumber()
  @IsPositive()
  requestedAmount: number;

  @ApiProperty({
    description: 'Monthly income',
    example: 1000,
  })
  @IsNumber()
  @IsPositive()
  monthlyIncome: number;

  @ApiProperty({
    description: 'Employment type',
    example: 'EMPLOYED',
    enum: ['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'],
  })
  @IsString()
  @IsIn(['EMPLOYED', 'SELF_EMPLOYED', 'CONTRACTOR', 'UNEMPLOYED', 'RETIRED'])
  employmentType: string;

  @ApiProperty({
    description: 'Employment months',
    example: 12,
  })
  @IsNumber()
  @IsPositive()
  employmentMonths: number;
}
