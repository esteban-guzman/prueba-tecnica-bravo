import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { BankProviderService } from '../../application/services/bank-provider.service';
import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';

@ApiTags('bank-providers')
@Controller('bank-providers')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BankProvidersController {
  constructor(private readonly bankService: BankProviderService) {}

  @Get('providers')
  @ApiOperation({ summary: 'Get list of available bank providers' })
  @ApiResponse({
    status: 200,
    description: 'List of bank providers with availability status',
  })
  async getProviders() {
    return this.bankService.getAvailableProviders();
  }

  @Get('customer-data')
  @ApiOperation({ summary: 'Fetch customer data from bank' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'document', description: 'Document number' })
  @ApiResponse({
    status: 200,
    description: 'Customer bank data',
  })
  async getCustomerData(
    @Query('country') country: string,
    @Query('document') document: string,
  ) {
    return this.bankService.fetchCustomerData(country, document);
  }

  @Get('verify-account')
  @ApiOperation({ summary: 'Verify bank account ownership' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'document', description: 'Document number' })
  @ApiQuery({ name: 'account', description: 'Account number' })
  @ApiResponse({
    status: 200,
    description: 'Account verification result',
  })
  async verifyAccount(
    @Query('country') country: string,
    @Query('document') document: string,
    @Query('account') account: string,
  ) {
    const verified = await this.bankService.verifyAccount(country, document, account);
    return { verified };
  }

  @Get('income-analysis')
  @ApiOperation({ summary: 'Analyze income from bank transactions' })
  @ApiQuery({ name: 'country', description: 'Country code' })
  @ApiQuery({ name: 'document', description: 'Document number' })
  @ApiResponse({
    status: 200,
    description: 'Income analysis result',
  })
  async analyzeIncome(
    @Query('country') country: string,
    @Query('document') document: string,
  ) {
    return this.bankService.analyzeIncome(country, document);
  }
}
