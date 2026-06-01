/**
 * Tool Executor: Conecta las tool calls de OpenAI con el OpportunityService
 * Recibe el nombre de la función y sus argumentos, ejecuta la operación y retorna el resultado.
 */
import { Injectable, Logger } from '@nestjs/common';
import { OpportunityService } from '../../opportunity/opportunity.service';

@Injectable()
export class ToolExecutor {
  private readonly logger = new Logger(ToolExecutor.name);

  constructor(private readonly opportunityService: OpportunityService) {}

  /**
   * Ejecuta una tool call y retorna el resultado como string JSON
   */
  async execute(functionName: string, args: Record<string, unknown>): Promise<string> {
    this.logger.log(`🔧 Ejecutando tool: ${functionName} con args: ${JSON.stringify(args)}`);

    try {
      let result: unknown;

      switch (functionName) {
        case 'get_all_opportunities': {
          const skip = (args.skip as number) || 0;
          const take = (args.take as number) || 20;
          result = await this.opportunityService.findAll(skip, take);
          break;
        }

        case 'get_opportunity_by_id': {
          const id = args.id as string;
          result = await this.opportunityService.findById(id);
          break;
        }

        case 'get_critical_opportunities': {
          result = await this.opportunityService.findByCriticality();
          break;
        }

        case 'get_pipeline_value': {
          const value = await this.opportunityService.getPipelineValue();
          result = { totalPipelineValue: value, currency: 'USD' };
          break;
        }

        case 'get_upcoming_followups': {
          const days = (args.days as number) || 7;
          result = await this.opportunityService.getUpcomingFollowUps(days);
          break;
        }

        case 'get_opportunities_by_stage': {
          const stage = args.stage as string;
          result = await this.opportunityService.findByStage(stage);
          break;
        }

        case 'update_opportunity': {
          const updateId = args.id as string;
          const updateData: Record<string, unknown> = {};
          if (args.stage) updateData.stage = args.stage;
          if (args.priority) updateData.priority = args.priority;
          if (args.probability !== undefined) updateData.probability = args.probability;
          if (args.lastInteractionSummary) updateData.lastInteractionSummary = args.lastInteractionSummary;
          if (args.aiRecommendation) updateData.aiRecommendation = args.aiRecommendation;
          result = await this.opportunityService.update(updateId, updateData as any);
          break;
        }

        default:
          result = { error: `Tool desconocida: ${functionName}` };
      }

      const jsonResult = JSON.stringify(result);
      this.logger.log(`✅ Tool ${functionName} ejecutada. Resultado: ${jsonResult.substring(0, 200)}...`);
      return jsonResult;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(`❌ Error ejecutando tool ${functionName}: ${errorMessage}`);
      return JSON.stringify({ error: errorMessage });
    }
  }
}
