import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateCreditUseCase } from '@modules/credits/application/use-cases/create-credit.usecase';
import { CreateCreditDto } from '@modules/credits/application/dto/create-credit.dto';
import { CreditResponseDto } from '@modules/credits/application/dto/credit-response.dto';

@ApiTags('credits')
@Controller('credits')
export class CreateCreditController {
  constructor(private readonly createCreditUseCase: CreateCreditUseCase) {}

  @Post()
  @ApiOperation({ summary: 'Create a new credit application' })
  @ApiResponse({
    status: 201,
    description: 'Credit created successfully',
    type: CreditResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(@Body() dto: CreateCreditDto): Promise<CreditResponseDto> {
    console.log('dto', dto);
    return this.createCreditUseCase.execute(dto);
  }
}
