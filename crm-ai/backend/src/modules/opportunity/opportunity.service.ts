import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma-service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { OpportunityDto } from './dto/opportunity.dto';
import { OpportunityStage } from '@prisma/client';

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
      throw new NotFoundException(`Opportunity ${id} not found`);
    }

    return OpportunityDto.fromEntity(opportunity);
  }

  async update(id: string, updateOpportunityDto: UpdateOpportunityDto): Promise<OpportunityDto> {
    await this.findById(id);

    const data: Record<string, unknown> = { ...updateOpportunityDto };
    if (updateOpportunityDto.nextFollowUpDate) {
      data.nextFollowUpDate = new Date(updateOpportunityDto.nextFollowUpDate);
    }

    const opportunity = await this.prisma.opportunity.update({
      where: { id },
      data,
    });

    return OpportunityDto.fromEntity(opportunity);
  }

  async remove(id: string): Promise<void> {
    await this.findById(id);

    await this.prisma.opportunity.update({
      where: { id },
      data: { isActive: false },
    });
  }

  async findByStage(stage: string, skip = 0, take = 20): Promise<OpportunityDto[]> {
    const validStage = stage as OpportunityStage;
    const opportunities = await this.prisma.opportunity.findMany({
      where: { stage: validStage, isActive: true },
      skip,
      take,
      orderBy: { probability: 'desc' },
    });

    return opportunities.map((opp) => OpportunityDto.fromEntity(opp));
  }

  async findByCriticality(skip = 0, take = 20): Promise<OpportunityDto[]> {
    const opportunities = await this.prisma.opportunity.findMany({
      where: { priority: 'CRITICA', isActive: true },
      skip,
      take,
      orderBy: { probability: 'desc' },
    });

    return opportunities.map((opp) => OpportunityDto.fromEntity(opp));
  }

  async getPipelineValue(): Promise<number> {
    const result = await this.prisma.opportunity.aggregate({
      where: { isActive: true },
      _sum: { estimatedValue: true },
    });

    return result._sum.estimatedValue ? Number(result._sum.estimatedValue) : 0;
  }

  async getUpcomingFollowUps(days = 7): Promise<OpportunityDto[]> {
    const now = new Date();
    const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

    const opportunities = await this.prisma.opportunity.findMany({
      where: {
        nextFollowUpDate: { gte: now, lte: future },
        isActive: true,
      },
      orderBy: { nextFollowUpDate: 'asc' },
    });

    return opportunities.map((opp) => OpportunityDto.fromEntity(opp));
  }
}
