import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { ToolExecutor } from './tools/tool-executor';
import { PrismaModule } from '../../prisma-module';
import { OpportunityModule } from '../opportunity/opportunity.module';

@Module({
  imports: [PrismaModule, OpportunityModule],
  controllers: [AiController],
  providers: [AiService, ToolExecutor],
  exports: [AiService],
})
export class AiModule {}
