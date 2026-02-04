import { Controller, Get, Param, ParseUUIDPipe, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { FindCreditByIdUseCase } from '@modules/credits/application/use-cases/find-credit-by-id.usecase';
import { CreditResponseDto } from '@modules/credits/application/dto/credit-response.dto';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
export class FindCreditByIdController {
  constructor(private readonly findCreditByIdUseCase: FindCreditByIdUseCase) {}

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get credit by ID' })
  @ApiParam({ name: 'id', description: 'Credit UUID' })
  @ApiResponse({
    status: 200,
    description: 'Credit details',
    type: CreditResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Credit not found' })
  async findById(@Param('id', ParseUUIDPipe) id: string): Promise<CreditResponseDto> {
    return this.findCreditByIdUseCase.execute(id);
  }
}
