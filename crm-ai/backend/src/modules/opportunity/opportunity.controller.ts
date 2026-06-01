import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { OpportunityService } from './opportunity.service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { OpportunityDto } from './dto/opportunity.dto';

@Controller('opportunities')
export class OpportunityController {
  constructor(private readonly service: OpportunityService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreateOpportunityDto): Promise<OpportunityDto> {
    return this.service.create(dto);
  }

  @Get()
  async findAll(
    @Query('skip') skip = '0',
    @Query('take') take = '20',
  ): Promise<{ data: OpportunityDto[]; total: number }> {
    return this.service.findAll(parseInt(skip, 10), parseInt(take, 10));
  }

  @Get('critical')
  async getCritical(): Promise<OpportunityDto[]> {
    return this.service.findByCriticality();
  }

  @Get('upcoming-followups')
  async getUpcomingFollowUps(@Query('days') days = '7'): Promise<OpportunityDto[]> {
    return this.service.getUpcomingFollowUps(parseInt(days, 10));
  }

  @Get('pipeline-value')
  async getPipelineValue(): Promise<{ totalValue: number }> {
    const totalValue = await this.service.getPipelineValue();
    return { totalValue };
  }

  @Get('stage/:stage')
  async findByStage(
    @Param('stage') stage: string,
    @Query('skip') skip = '0',
    @Query('take') take = '20',
  ): Promise<OpportunityDto[]> {
    return this.service.findByStage(stage, parseInt(skip, 10), parseInt(take, 10));
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<OpportunityDto> {
    return this.service.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() dto: UpdateOpportunityDto,
  ): Promise<OpportunityDto> {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.service.remove(id);
  }
}
