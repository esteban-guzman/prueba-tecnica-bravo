import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { ValidateAmountUseCase } from '@modules/countries/application/use-cases/validate-amount.usecase';
import { AmountValidationResult } from '@modules/countries/domain/validators/country-validator.interface';

@ApiTags('countries')
@Controller('countries')
export class ValidateAmountController {
  constructor(private readonly validateAmountUseCase: ValidateAmountUseCase) {}

  @Get('validate/amount')
  @ApiOperation({ summary: 'Validate an amount' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'amount', description: 'Amount to validate' })
  @ApiResponse({
    status: 200,
    description: 'Amount validation result',
  })
  validateAmount(@Query('country') country: string, @Query('amount') amount: number): AmountValidationResult {
    return this.validateAmountUseCase.execute(country, amount);
  }
}
