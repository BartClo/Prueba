import { Component, OnInit, ElementRef, ViewChild, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AiService, ChatMessage, AiLogItem } from '../../services/ai.service';

interface LocalMessage {
  role: 'user' | 'assistant';
  content: string;
  toolsUsed?: string[];
  tokensUsed?: number;
  responseTimeMs?: number;
  model?: string;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('chatWindow') private chatWindow!: ElementRef;

  messages: LocalMessage[] = [
    {
      role: 'assistant',
      content: '¡Hola! Soy tu asistente comercial de IA. Puedo ayudarte a analizar oportunidades, revisar tu pipeline de ventas, calcular montos totales o encontrar seguimientos próximos. ¿En qué te puedo asistir hoy?'
    }
  ];

  userInput = '';
  isTyping = false;

  suggestedPrompts = [
    '¿Cuál es el valor total de mi pipeline?',
    '¿Cuáles son las oportunidades críticas?',
    '¿Qué seguimientos tengo para esta semana?',
    'Dame recomendaciones generales del pipeline'
  ];

  pastLogs: AiLogItem[] = [];
  isLoadingLogs = false;
  selectedPastLog: AiLogItem | null = null;

  constructor(private aiService: AiService) {}

  ngOnInit() {
    this.loadPastLogs();
  }

  ngAfterViewChecked() {
    this.scrollToBottom();
  }

  loadPastLogs() {
    this.isLoadingLogs = true;
    this.aiService.getLogs(0, 30).subscribe({
      next: (res) => {
        this.pastLogs = res.data;
        this.isLoadingLogs = false;
      },
      error: (err) => {
        console.error('Error loading AI logs', err);
        this.isLoadingLogs = false;
      }
    });
  }

  sendMessage(text?: string) {
    const messageText = text ? text : this.userInput.trim();
    if (!messageText || this.isTyping) return;

    this.messages.push({ role: 'user', content: messageText });
    if (!text) this.userInput = '';
    
    this.isTyping = true;
    this.scrollToBottom();

    const conversationHistory: ChatMessage[] = this.messages
      .slice(1, this.messages.length - 1)
      .map(m => ({ role: m.role, content: m.content }));

    this.aiService.postChat({ message: messageText, history: conversationHistory }).subscribe({
      next: (res) => {
        this.messages.push({
          role: 'assistant',
          content: res.response,
          toolsUsed: res.toolsUsed,
          tokensUsed: res.tokensUsed,
          responseTimeMs: res.responseTimeMs,
          model: res.model
        });
        this.isTyping = false;
        this.scrollToBottom();
        this.loadPastLogs();
      },
      error: (err) => {
        console.error('Chat error', err);
        this.messages.push({
          role: 'assistant',
          content: 'Lo siento, no pude procesar tu solicitud. Asegúrate de que el backend de NestJS esté arriba y que la API key de OpenAI esté configurada.'
        });
        this.isTyping = false;
        this.scrollToBottom();
      }
    });
  }

  useSuggestedPrompt(prompt: string) {
    this.sendMessage(prompt);
  }

  viewPastLog(log: AiLogItem) {
    this.selectedPastLog = log;
  }

  closePastLogModal() {
    this.selectedPastLog = null;
  }

  clearChat() {
    this.messages = [
      {
        role: 'assistant',
        content: 'Chat reiniciado. ¿En qué te puedo ayudar ahora?'
      }
    ];
    this.selectedPastLog = null;
  }

  getToolLabel(toolName: string): string {
    const labels: Record<string, string> = {
      get_all_opportunities: 'Listó oportunidades activas',
      get_opportunity_by_id: 'Consultó detalles de oportunidad',
      get_critical_opportunities: 'Buscó oportunidades críticas',
      get_pipeline_value: 'Calculó valor total del pipeline',
      get_upcoming_followups: 'Revisó fechas de seguimiento',
      get_opportunities_by_stage: 'Filtró oportunidades por etapa',
      update_opportunity: 'Actualizó campos de oportunidad'
    };
    return labels[toolName] || toolName;
  }

  getFriendlyTime(isoString: string): string {
    return new Date(isoString).toLocaleString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short'
    });
  }

  private scrollToBottom(): void {
    try {
      this.chatWindow.nativeElement.scrollTop = this.chatWindow.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
