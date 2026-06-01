import { Opportunity, OpportunityStage, OpportunityPriority } from '@prisma/client';

export class OpportunityDto {
  id!: string;
  companyName!: string;
  contactName!: string;
  contactEmail!: string;
  opportunityName!: string;
  description!: string | null;
  estimatedValue!: number;
  currency!: string;
  stage!: OpportunityStage;
  priority!: OpportunityPriority;
  probability!: number;
  owner!: string | null;
  nextFollowUpDate!: Date | null;
  lastInteractionSummary!: string | null;
  aiRecommendation!: string | null;
  isActive!: boolean;
  createdAt!: Date;
  updatedAt!: Date;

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
