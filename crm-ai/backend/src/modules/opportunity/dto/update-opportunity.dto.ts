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
  @IsNumber()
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
