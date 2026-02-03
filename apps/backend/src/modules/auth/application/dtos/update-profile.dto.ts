import { IsOptional, IsString, IsArray } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  country?: string;

  @IsOptional()
  @IsArray()
  roles?: string[];
}

