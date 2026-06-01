#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const baseDir = __dirname;

console.log('🔧 Corrigiendo archivos TypeScript...');

// 1. Arreglar opportunity.entity.ts
const entityPath = path.join(baseDir, 'src/modules/opportunity/entities/opportunity.entity.ts');
const entityContent = `import { Opportunity } from '@prisma/client';

export type OpportunityEntity = Opportunity;
`;
fs.writeFileSync(entityPath, entityContent);
console.log('✓ opportunity.entity.ts corregido');

// 2. Arreglar opportunity.module.ts
const modulePath = path.join(baseDir, 'src/modules/opportunity/opportunity.module.ts');
const moduleContent = `import { Module } from '@nestjs/common';
import { OpportunityService } from './opportunity.service';
import { OpportunityController } from './opportunity.controller';
import { PrismaModule } from '../../prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [OpportunityController],
  providers: [OpportunityService],
  exports: [OpportunityService],
})
export class OpportunityModule {}
`;
fs.writeFileSync(modulePath, moduleContent);
console.log('✓ opportunity.module.ts corregido');

// 3. Arreglar opportunity.service.ts - cambiar string a enum
const servicePath = path.join(baseDir, 'src/modules/opportunity/opportunity.service.ts');
const serviceContent = `import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma-service';
import { OpportunityStage, OpportunityPriority } from '@prisma/client';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { OpportunityDto } from './dto/opportunity.dto';

@Injectable()
export class OpportunityService {
  constructor(private prisma: PrismaService) {}

  async create(createOpportunityDto: CreateOpportunityDto): Promise<OpportunityDto> {
    const opportunity = await this.prisma.opportunity.create({
      data: {
        companyName: createOpportunityDto.companyName,
        contactName: createOpportunityDto.contactName,
        contactEmail: createOpportunityDto.contactEmail,
        opportunityName: createOpportunityDto.opportunityName,
        description: createOpportunityDto.description,
        estimatedValue: createOpportunityDto.estimatedValue,
        currency: createOpportunityDto.currency || 'USD',
        stage: createOpportunityDto.stage || OpportunityStage.LEAD_NUEVO,
        priority: createOpportunityDto.priority || OpportunityPriority.MEDIA,
        probability: createOpportunityDto.probability || 0,
        owner: createOpportunityDto.owner,
        nextFollowUpDate: createOpportunityDto.nextFollowUpDate
          ? new Date(createOpportunityDto.nextFollowUpDate)
          : null,
        lastInteractionSummary: createOpportunityDto.lastInteractionSummary,
      },
    });

    return OpportunityDto.fromEntity(opportunity);
  }

  async findAll(skip = 0, take = 20): Promise<{ data: OpportunityDto[]; total: number }> {
    const [opportunities, total] = await Promise.all([
      this.prisma.opportunity.findMany({
        where: { isActive: true },
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.opportunity.count({ where: { isActive: true } }),
    ]);

    return {
      data: opportunities.map((opp) => OpportunityDto.fromEntity(opp)),
      total,
    };
  }

  async findById(id: string): Promise<OpportunityDto> {
    const opportunity = await this.prisma.opportunity.findUnique({
      where: { id },
    });

    if (!opportunity || !opportunity.isActive) {
      throw new NotFoundException(\`Opportunity \${id} not found\`);
    }

    return OpportunityDto.fromEntity(opportunity);
  }

  async update(id: string, updateOpportunityDto: UpdateOpportunityDto): Promise<OpportunityDto> {
    await this.findById(id);

    const opportunity = await this.prisma.opportunity.update({
      where: { id },
      data: {
        ...updateOpportunityDto,
        nextFollowUpDate: updateOpportunityDto.nextFollowUpDate
          ? new Date(updateOpportunityDto.nextFollowUpDate)
          : undefined,
      },
    });

    return OpportunityDto.fromEntity(opportunity);
  }

  async remove(id: string): Promise<{ message: string }> {
    await this.findById(id);

    await this.prisma.opportunity.update({
      where: { id },
      data: { isActive: false },
    });

    return { message: \`Opportunity \${id} deactivated successfully\` };
  }

  async findByStage(stage: OpportunityStage, skip = 0, take = 20) {
    const opportunities = await this.prisma.opportunity.findMany({
      where: { stage, isActive: true },
      skip,
      take,
      orderBy: { probability: 'desc' },
    });

    return opportunities.map((opp) => OpportunityDto.fromEntity(opp));
  }

  async findByCriticality(skip = 0, take = 20) {
    return this.prisma.opportunity.findMany({
      where: { priority: OpportunityPriority.CRITICA, isActive: true },
      skip,
      take,
      orderBy: { probability: 'desc' },
    });
  }

  async getPipelineValue(): Promise<number> {
    const result = await this.prisma.opportunity.aggregate({
      where: { isActive: true },
      _sum: { estimatedValue: true },
    });

    return result._sum.estimatedValue ? Number(result._sum.estimatedValue) : 0;
  }
}
`;
fs.writeFileSync(servicePath, serviceContent);
console.log('✓ opportunity.service.ts corregido');

// 4. Arreglar opportunity.controller.ts - quitar parámetros por defecto
const controllerPath = path.join(baseDir, 'src/modules/opportunity/opportunity.controller.ts');
const controllerContent = `import {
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
import { OpportunityStage } from '@prisma/client';
import { OpportunityService } from './opportunity.service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { OpportunityDto } from './dto/opportunity.dto';

@Controller('opportunities')
export class OpportunityController {
  constructor(private opportunityService: OpportunityService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createOpportunityDto: CreateOpportunityDto): Promise<OpportunityDto> {
    return this.opportunityService.create(createOpportunityDto);
  }

  @Get()
  findAll(
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ): Promise<{ data: OpportunityDto[]; total: number }> {
    return this.opportunityService.findAll(
      skip ? parseInt(skip, 10) : 0,
      take ? parseInt(take, 10) : 20,
    );
  }

  @Get('critical')
  getCritical(@Query('take') take?: string): Promise<any[]> {
    return this.opportunityService.findByCriticality(0, take ? parseInt(take, 10) : 20);
  }

  @Get('pipeline-value')
  getPipelineValue(): Promise<{ totalValue: number }> {
    return this.opportunityService.getPipelineValue().then((totalValue) => ({ totalValue }));
  }

  @Get('stage/:stage')
  findByStage(
    @Param('stage') stage: string,
    @Query('skip') skip?: string,
    @Query('take') take?: string,
  ): Promise<OpportunityDto[]> {
    return this.opportunityService.findByStage(
      stage as OpportunityStage,
      skip ? parseInt(skip, 10) : 0,
      take ? parseInt(take, 10) : 20,
    );
  }

  @Get(':id')
  findById(@Param('id') id: string): Promise<OpportunityDto> {
    return this.opportunityService.findById(id);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateOpportunityDto: UpdateOpportunityDto,
  ): Promise<OpportunityDto> {
    return this.opportunityService.update(id, updateOpportunityDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.opportunityService.remove(id).then();
  }
}
`;
fs.writeFileSync(controllerPath, controllerContent);
console.log('✓ opportunity.controller.ts corregido');

console.log('\n✅ Todos los archivos corregidos exitosamente');
