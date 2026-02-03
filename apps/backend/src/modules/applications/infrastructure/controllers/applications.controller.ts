import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  ParseUUIDPipe,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ApplicationsService } from '../../application/services/applications.service';
import { CreateApplicationDto } from '../../application/dto/create-application.dto';
import { UpdateStatusDto } from '../../application/dto/update-status.dto';
import { FilterApplicationsDto } from '../../application/dto/filter-applications.dto';
import {
  ApplicationResponseDto,
  PaginatedApplicationsResponseDto,
  ApplicationStatsDto,
} from '../../application/dto/application-response.dto';
import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';
import { Roles } from '../../../../common/decorators/roles.decorator';
import { RolesGuard } from '../../../../common/guards/roles.guard';

@ApiTags('applications')
@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new credit application' })
  @ApiResponse({
    status: 201,
    description: 'Application created successfully',
    type: ApplicationResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(
    @Body() dto: CreateApplicationDto,
  ): Promise<ApplicationResponseDto> {
    return this.applicationsService.create(dto);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all applications with filters' })
  @ApiResponse({
    status: 200,
    description: 'List of applications',
    type: PaginatedApplicationsResponseDto,
  })
  async findAll(
    @Query() filters: FilterApplicationsDto,
  ): Promise<PaginatedApplicationsResponseDto> {
    return this.applicationsService.findAll(filters);
  }

  @Get('stats')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get application statistics by status' })
  @ApiQuery({ name: 'country', required: false, enum: ['ES', 'MX', 'PT'] })
  @ApiResponse({
    status: 200,
    description: 'Application statistics',
    type: ApplicationStatsDto,
  })
  async getStats(
    @Query('country') country?: string,
  ): Promise<ApplicationStatsDto> {
    return this.applicationsService.getStats(country);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get application by ID' })
  @ApiParam({ name: 'id', description: 'Application UUID' })
  @ApiResponse({
    status: 200,
    description: 'Application details',
    type: ApplicationResponseDto,
  })
  @ApiResponse({ status: 404, description: 'Application not found' })
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ApplicationResponseDto> {
    return this.applicationsService.findById(id);
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'ANALYST')
  @ApiBearerAuth()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update application status' })
  @ApiParam({ name: 'id', description: 'Application UUID' })
  @ApiResponse({
    status: 200,
    description: 'Application status updated',
    type: ApplicationResponseDto,
  })
  @ApiResponse({ status: 400, description: 'Invalid status transition' })
  @ApiResponse({ status: 404, description: 'Application not found' })
  async updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateStatusDto,
  ): Promise<ApplicationResponseDto> {
    return this.applicationsService.updateStatus(id, dto);
  }
}
