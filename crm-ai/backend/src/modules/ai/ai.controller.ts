import {
  Controller,
  Post,
  Get,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { AiService } from './ai.service';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatResponseDto } from './dto/chat-response.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  /**
   * POST /ai/chat
   * Chat principal con el asistente IA
   */
  @Post('chat')
  async chat(@Body() request: ChatRequestDto): Promise<ChatResponseDto> {
    return this.aiService.chat(request);
  }

  /**
   * GET /ai/analyze/:id
   * Análisis IA de una oportunidad específica
   */
  @Get('analyze/:id')
  async analyzeOpportunity(@Param('id') id: string): Promise<ChatResponseDto> {
    return this.aiService.analyzeOpportunity(id);
  }

  /**
   * GET /ai/recommendations
   * Recomendaciones generales del pipeline
   */
  @Get('recommendations')
  async getRecommendations(): Promise<ChatResponseDto> {
    return this.aiService.getRecommendations();
  }

  /**
   * GET /ai/logs
   * Historial de conversaciones IA
   */
  @Get('logs')
  async getLogs(
    @Query('skip') skip = '0',
    @Query('take') take = '20',
  ): Promise<{ data: unknown[]; total: number }> {
    return this.aiService.getLogs(parseInt(skip, 10), parseInt(take, 10));
  }
}
