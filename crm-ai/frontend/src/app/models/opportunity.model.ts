export type OpportunityStage = 
  | 'LEAD_NUEVO'
  | 'CONTACTADO'
  | 'DIAGNOSTICO'
  | 'PROPUESTA_ENVIADA'
  | 'NEGOCIACION'
  | 'GANADO'
  | 'PERDIDO';

export type OpportunityPriority = 
  | 'BAJA'
  | 'MEDIA'
  | 'ALTA'
  | 'CRITICA';

export interface Opportunity {
  id?: string;
  companyName: string;
  contactName: string;
  contactEmail: string;
  opportunityName: string;
  description?: string;
  estimatedValue: number;
  currency: string;
  stage: OpportunityStage;
  priority: OpportunityPriority;
  probability: number;
  owner?: string;
  nextFollowUpDate?: string;
  lastInteractionSummary?: string;
  aiRecommendation?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}
