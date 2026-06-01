/**
 * AI Service: Servicio principal de Inteligencia Artificial
 * Maneja la comunicación con OpenAI, el tool calling loop, y el logging.
 */
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import type {
  ChatCompletionMessageParam,
  ChatCompletionToolMessageParam,
} from 'openai/resources/chat/completions';
import { PrismaService } from '../../prisma-service';
import { ToolExecutor } from './tools/tool-executor';
import { AI_TOOLS } from './tools/ai-tools';
import {
  CRM_SYSTEM_PROMPT,
  ANALYSIS_PROMPT,
  RECOMMENDATIONS_PROMPT,
} from './prompts/system-prompts';
import { ChatRequestDto } from './dto/chat-request.dto';
import { ChatResponseDto } from './dto/chat-response.dto';
import { OpportunityService } from '../opportunity/opportunity.service';

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private openai: OpenAI;
  private readonly model: string;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly toolExecutor: ToolExecutor,
    private readonly opportunityService: OpportunityService,
  ) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY') || '';
    this.model = this.configService.get<string>('OPENAI_MODEL') || 'gpt-4-turbo';

    this.openai = new OpenAI({ apiKey });
    this.logger.log(`🤖 AI Service initialized with model: ${this.model}`);
  }

  /**
   * Chat principal con el asistente IA
   * Soporta multi-turn conversation y tool calling
   */
  async chat(request: ChatRequestDto): Promise<ChatResponseDto> {
    const startTime = Date.now();
    const toolsUsed: string[] = [];

    // Construir mensajes con historial
    const messages: ChatCompletionMessageParam[] = [
      { role: 'system', content: CRM_SYSTEM_PROMPT },
    ];

    // Agregar historial si existe
    if (request.history && request.history.length > 0) {
      for (const msg of request.history) {
        messages.push({
          role: msg.role as 'user' | 'assistant',
          content: msg.content,
        });
      }
    }

    // Agregar mensaje actual del usuario
    messages.push({ role: 'user', content: request.message });

    try {
      // Llamada inicial a OpenAI con tools
      let response = await this.openai.chat.completions.create({
        model: this.model,
        messages,
        tools: AI_TOOLS,
        tool_choice: 'auto',
        temperature: 0.7,
        max_tokens: 2000,
      });

      let assistantMessage = response.choices[0]?.message;
      let totalTokens = response.usage?.total_tokens || 0;

      // Tool calling loop (máximo 5 iteraciones para evitar loops infinitos)
      let iterations = 0;
      while (assistantMessage?.tool_calls && iterations < 5) {
        iterations++;
        this.logger.log(`🔄 Tool calling loop - iteración ${iterations}`);

        // Agregar el mensaje del asistente con tool_calls
        messages.push(assistantMessage);

        // Ejecutar cada tool call
        for (const toolCall of assistantMessage.tool_calls) {
          const functionName = toolCall.function.name;
          const args = JSON.parse(toolCall.function.arguments);
          toolsUsed.push(functionName);

          this.logger.log(`🔧 Tool call: ${functionName}(${JSON.stringify(args)})`);

          const toolResult = await this.toolExecutor.execute(functionName, args);

          const toolMessage: ChatCompletionToolMessageParam = {
            role: 'tool',
            tool_call_id: toolCall.id,
            content: toolResult,
          };
          messages.push(toolMessage);
        }

        // Re-llamar a OpenAI con los resultados de las tools
        response = await this.openai.chat.completions.create({
          model: this.model,
          messages,
          tools: AI_TOOLS,
          tool_choice: 'auto',
          temperature: 0.7,
          max_tokens: 2000,
        });

        assistantMessage = response.choices[0]?.message;
        totalTokens += response.usage?.total_tokens || 0;
      }

      const aiResponse = assistantMessage?.content || 'No se pudo generar una respuesta.';
      const responseTimeMs = Date.now() - startTime;

      // Guardar log en base de datos
      await this.saveLog(request.message, aiResponse, toolsUsed, totalTokens, responseTimeMs);

      const result = new ChatResponseDto();
      result.response = aiResponse;
      result.toolsUsed = toolsUsed;
      result.tokensUsed = totalTokens;
      result.model = this.model;
      result.responseTimeMs = responseTimeMs;
      return result;
    } catch (error) {
      const responseTimeMs = Date.now() - startTime;
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      this.logger.error(`❌ Error en chat: ${errorMessage}`);

      // Si es error de API key, dar respuesta útil
      if (errorMessage.includes('API key') || errorMessage.includes('auth')) {
        const fallbackResponse =
          '⚠️ **API Key de OpenAI no configurada**\n\n' +
          'Para usar el asistente IA, configura tu API key en el archivo `.env`:\n' +
          '```\nOPENAI_API_KEY=sk-tu-api-key-aqui\n```\n\n' +
          'Puedes obtener una en [platform.openai.com](https://platform.openai.com/api-keys)';

        const result = new ChatResponseDto();
        result.response = fallbackResponse;
        result.toolsUsed = [];
        result.tokensUsed = 0;
        result.model = this.model;
        result.responseTimeMs = responseTimeMs;
        return result;
      }

      throw error;
    }
  }

  /**
   * Analiza una oportunidad específica con IA
   */
  async analyzeOpportunity(opportunityId: string): Promise<ChatResponseDto> {
    // Obtener datos de la oportunidad
    const opportunity = await this.opportunityService.findById(opportunityId);

    const message =
      `${ANALYSIS_PROMPT}\n\n` +
      `## Datos de la Oportunidad\n` +
      `${JSON.stringify(opportunity, null, 2)}`;

    return this.chat({ message });
  }

  /**
   * Genera recomendaciones generales del pipeline
   */
  async getRecommendations(): Promise<ChatResponseDto> {
    return this.chat({ message: RECOMMENDATIONS_PROMPT });
  }

  /**
   * Obtiene el historial de logs de IA
   */
  async getLogs(skip = 0, take = 20): Promise<{ data: unknown[]; total: number }> {
    const [logs, total] = await Promise.all([
      this.prisma.aiLog.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.aiLog.count(),
    ]);

    return { data: logs, total };
  }

  /**
   * Guarda un log de conversación en la base de datos
   */
  private async saveLog(
    userMessage: string,
    aiResponse: string,
    toolsUsed: string[],
    tokensUsed: number,
    responseTimeMs: number,
  ): Promise<void> {
    try {
      await this.prisma.aiLog.create({
        data: {
          userMessage,
          aiResponse,
          toolsUsed,
          tokensUsed,
          model: this.model,
          responseTimeMs,
        },
      });
      this.logger.log(`📝 Log guardado (${tokensUsed} tokens, ${responseTimeMs}ms)`);
    } catch (error) {
      this.logger.error(`Error guardando log: ${error}`);
    }
  }
}
