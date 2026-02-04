import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { FindAllCreditsUseCase } from '@modules/credits/application/use-cases/find-all-credits.usecase';
import { FilterCreditsDto } from '@modules/credits/application/dto/filter-credits.dto';
import { PaginatedCreditsResponseDto } from '@modules/credits/application/dto/credit-response.dto';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('credits')
@Controller('credits')
export class FindAllCreditsController {
  constructor(private readonly findAllCreditsUseCase: FindAllCreditsUseCase) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all credits with filters' })
  @ApiResponse({
    status: 200,
    description: 'List of credits',
    type: PaginatedCreditsResponseDto,
  })
  async findAll(@Query() filters: FilterCreditsDto): Promise<PaginatedCreditsResponseDto> {
    return this.findAllCreditsUseCase.execute(filters);
  }
}
