import {
  IsString,
  IsEmail,
  IsNumber,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsDateString,
  Length,
} from 'class-validator';
import { OpportunityStage, OpportunityPriority } from '@prisma/client';

export class CreateOpportunityDto {
  @IsString()
  @Length(1, 255)
  companyName!: string;

  @IsString()
  @Length(1, 255)
  contactName!: string;

  @IsEmail()
  contactEmail!: string;

  @IsString()
  @Length(1, 255)
  opportunityName!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  estimatedValue!: number;

  @IsOptional()
  @IsString()
  @Length(3, 3)
  currency?: string;

  @IsEnum(OpportunityStage)
  @IsOptional()
  stage?: OpportunityStage;

  @IsEnum(OpportunityPriority)
  @IsOptional()
  priority?: OpportunityPriority;

  @IsInt()
  @Min(0)
  @Max(100)
  @IsOptional()
  probability?: number;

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
