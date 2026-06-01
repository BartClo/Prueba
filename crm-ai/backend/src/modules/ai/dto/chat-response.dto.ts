export class ChatResponseDto {
  response!: string;
  toolsUsed!: string[];
  tokensUsed!: number;
  model!: string;
  responseTimeMs!: number;
}
