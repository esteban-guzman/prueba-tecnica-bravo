import { Controller, Patch, Param, Body, ParseUUIDPipe, UseGuards, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiParam } from '@nestjs/swagger';
import { UpdateCreditStatusUseCase } from '@modules/credits/application/use-cases/update-credit-status.usecase';
import { UpdateStatusDto } from '@modules/credits/application/dto/update-status.dto';
import { CreditResponseDto } from '@modules/credits/application/dto/credit-response.dto';
import { JwtAuthGuard } from '@modules/auth/infrastructure/guards/jwt-auth.guard';
import { Roles } from '@common/decorators/roles.decorator';
import { RolesGuard } from '@common/guards/roles.guard';

@ApiTags('credits')
@Controller('credits')
export class UpdateCreditStatusController {
  constructor(private readonly updateCreditStatusUseCase: UpdateCreditStatusUseCase) {}

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'ANALYST')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update credit status' })
  @ApiParam({ name: 'id', description: 'Credit UUID' })
  @ApiResponse({
    status: 200,
    description: 'Credit status updated',
    type: CreditResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid status transition' })
  @ApiResponse({ status: 404, description: 'Credit not found' })
  async updateStatus(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateStatusDto): Promise<CreditResponseDto> {
    return this.updateCreditStatusUseCase.execute(id, dto);
  }
}
