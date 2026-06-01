#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const baseDir = __dirname;

// Crear estructura de carpetas
const dirs = [
  'src/modules/opportunity/dto',
  'src/modules/opportunity/entities',
];

dirs.forEach((dir) => {
  const fullPath = path.join(baseDir, dir);
  fs.mkdirSync(fullPath, { recursive: true });
  console.log(`✓ Carpeta creada: ${dir}`);
});

// Crear DTOs
const dtoDir = path.join(baseDir, 'src/modules/opportunity/dto');

// create-opportunity.dto.ts
fs.writeFileSync(
  path.join(dtoDir, 'create-opportunity.dto.ts'),
  `import {
  IsString,
  IsEmail,
  IsDecimal,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsDateString,
  Length,
  MinLength,
} from 'class-validator';
import { OpportunityStage, OpportunityPriority } from '@prisma/client';

export class CreateOpportunityDto {
  @IsString()
  @Length(1, 255)
  companyName: string;

  @IsString()
  @Length(1, 255)
  contactName: string;

  @IsEmail()
  contactEmail: string;

  @IsString()
  @Length(1, 255)
  opportunityName: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsDecimal({ decimal_digits: '1,2' })
  estimatedValue: number;

  @IsOptional()
  @IsString()
  @Length(3, 3)
  currency?: string = 'USD';

  @IsEnum(OpportunityStage)
  @IsOptional()
  stage?: OpportunityStage = OpportunityStage.LEAD_NUEVO;

  @IsEnum(OpportunityPriority)
  @IsOptional()
  priority?: OpportunityPriority = OpportunityPriority.MEDIA;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  probability?: number = 0;

  @IsOptional()
  @IsString()
  @Length(1, 255)
  owner?: string;

  @IsOptional()
  @IsDateString()
  nextFollowUpDate?: string;

  @IsOptional()
  @IsString()
  lastInteractionSummary?: string;
}
`
);
console.log('✓ create-opportunity.dto.ts creado');

// update-opportunity.dto.ts
fs.writeFileSync(
  path.join(dtoDir, 'update-opportunity.dto.ts'),
  `import {
  IsString,
  IsEmail,
  IsDecimal,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsDateString,
  Length,
  IsBoolean,
} from 'class-validator';
import { OpportunityStage, OpportunityPriority } from '@prisma/client';

export class UpdateOpportunityDto {
  @IsOptional()
  @IsString()
  @Length(1, 255)
  companyName?: string;

  @IsOptional()
  @IsString()
  @Length(1, 255)
  contactName?: string;

  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @IsOptional()
  @IsString()
  @Length(1, 255)
  opportunityName?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsDecimal({ decimal_digits: '1,2' })
  estimatedValue?: number;

  @IsOptional()
  @IsString()
  @Length(3, 3)
  currency?: string;

  @IsOptional()
  @IsEnum(OpportunityStage)
  stage?: OpportunityStage;

  @IsOptional()
  @IsEnum(OpportunityPriority)
  priority?: OpportunityPriority;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  probability?: number;

  @IsOptional()
  @IsString()
  owner?: string;

  @IsOptional()
  @IsDateString()
  nextFollowUpDate?: string;

  @IsOptional()
  @IsString()
  lastInteractionSummary?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
`
);
console.log('✓ update-opportunity.dto.ts creado');

// opportunity.dto.ts
fs.writeFileSync(
  path.join(dtoDir, 'opportunity.dto.ts'),
  `import { Opportunity } from '@prisma/client';

export class OpportunityDto {
  id: string;
  companyName: string;
  contactName: string;
  contactEmail: string;
  opportunityName: string;
  description?: string;
  estimatedValue: number;
  currency: string;
  stage: string;
  priority: string;
  probability: number;
  owner?: string;
  nextFollowUpDate?: Date;
  lastInteractionSummary?: string;
  aiRecommendation?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;

  static fromEntity(opportunity: Opportunity): OpportunityDto {
    const dto = new OpportunityDto();
    dto.id = opportunity.id;
    dto.companyName = opportunity.companyName;
    dto.contactName = opportunity.contactName;
    dto.contactEmail = opportunity.contactEmail;
    dto.opportunityName = opportunity.opportunityName;
    dto.description = opportunity.description;
    dto.estimatedValue = Number(opportunity.estimatedValue);
    dto.currency = opportunity.currency;
    dto.stage = opportunity.stage;
    dto.priority = opportunity.priority;
    dto.probability = opportunity.probability;
    dto.owner = opportunity.owner;
    dto.nextFollowUpDate = opportunity.nextFollowUpDate;
    dto.lastInteractionSummary = opportunity.lastInteractionSummary;
    dto.aiRecommendation = opportunity.aiRecommendation;
    dto.isActive = opportunity.isActive;
    dto.createdAt = opportunity.createdAt;
    dto.updatedAt = opportunity.updatedAt;
    return dto;
  }
}
`
);
console.log('✓ opportunity.dto.ts creado');

// Crear entities
const entityDir = path.join(baseDir, 'src/modules/opportunity/entities');

fs.writeFileSync(
  path.join(entityDir, 'opportunity.entity.ts'),
  `import { Opportunity } from '@prisma/client';

export class OpportunityEntity implements Opportunity {
  id: string;
  companyName: string;
  contactName: string;
  contactEmail: string;
  opportunityName: string;
  description: string | null;
  estimatedValue: import('decimal.js').Decimal;
  currency: string;
  stage: import('@prisma/client').OpportunityStage;
  priority: import('@prisma/client').OpportunityPriority;
  probability: number;
  owner: string | null;
  nextFollowUpDate: Date | null;
  lastInteractionSummary: string | null;
  aiRecommendation: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
`
);
console.log('✓ opportunity.entity.ts creado');

// Crear service
const moduleDir = path.join(baseDir, 'src/modules/opportunity');

fs.writeFileSync(
  path.join(moduleDir, 'opportunity.service.ts'),
  `import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma-service';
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
        stage: createOpportunityDto.stage,
        priority: createOpportunityDto.priority,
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

  async findByStage(stage: string, skip = 0, take = 20) {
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
      where: { priority: 'CRITICA', isActive: true },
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
`
);
console.log('✓ opportunity.service.ts creado');

// Crear controller
fs.writeFileSync(
  path.join(moduleDir, 'opportunity.controller.ts'),
  `import {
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
  constructor(private opportunityService: OpportunityService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createOpportunityDto: CreateOpportunityDto): Promise<OpportunityDto> {
    return this.opportunityService.create(createOpportunityDto);
  }

  @Get()
  async findAll(
    @Query('skip') skip = 0,
    @Query('take') take = 20,
  ): Promise<{ data: OpportunityDto[]; total: number }> {
    return this.opportunityService.findAll(Number(skip), Number(take));
  }

  @Get('critical')
  async getCritical(@Query('take') take = 20): Promise<any[]> {
    return this.opportunityService.findByCriticality(0, Number(take));
  }

  @Get('pipeline-value')
  async getPipelineValue(): Promise<{ totalValue: number }> {
    const totalValue = await this.opportunityService.getPipelineValue();
    return { totalValue };
  }

  @Get('stage/:stage')
  async findByStage(
    @Param('stage') stage: string,
    @Query('skip') skip = 0,
    @Query('take') take = 20,
  ): Promise<OpportunityDto[]> {
    return this.opportunityService.findByStage(stage, Number(skip), Number(take));
  }

  @Get(':id')
  async findById(@Param('id') id: string): Promise<OpportunityDto> {
    return this.opportunityService.findById(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateOpportunityDto: UpdateOpportunityDto,
  ): Promise<OpportunityDto> {
    return this.opportunityService.update(id, updateOpportunityDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    await this.opportunityService.remove(id);
  }
}
`
);
console.log('✓ opportunity.controller.ts creado');

// Crear module
fs.writeFileSync(
  path.join(moduleDir, 'opportunity.module.ts'),
  `import { Module } from '@nestjs/common';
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
`
);
console.log('✓ opportunity.module.ts creado');

console.log('\n✅ Estructura de módulo Opportunity completada');
