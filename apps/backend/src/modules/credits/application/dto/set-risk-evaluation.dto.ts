import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsString, IsObject, Min, Max } from 'class-validator';

export class SetRiskEvaluationDto {
  @ApiProperty({
    description: 'Risk score (0-100)',
    example: 75,
  })
  @IsNumber()
  @Min(0)
  @Max(100)
  score: number;

  @ApiProperty({
    description: 'Risk level',
    example: 'MEDIUM',
    enum: ['LOW', 'MEDIUM', 'HIGH'],
  })
  @IsString()
  level: string;

  @ApiProperty({
    description: 'Risk factors',
    example: { income: 0.8, employment: 0.9, creditHistory: 0.7 },
  })
  @IsObject()
  factors: Record<string, number>;
}
