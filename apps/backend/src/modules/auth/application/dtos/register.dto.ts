import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength, IsOptional, IsArray } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ description: 'The email of the user', example: 'admin@example.com' })
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty({ description: 'The password of the user', example: 'password123' })
  @IsString()
  @MinLength(8)
  password: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ description: 'The country of the user', example: 'ES' })
  country?: string;

  @IsOptional()
  @IsArray()
  @ApiProperty({ description: 'The roles of the user', example: ['ADMIN', 'ANALYST'] })
  roles?: string[];
}
