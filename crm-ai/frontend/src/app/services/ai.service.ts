import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatMessage[];
}

export interface ChatResponse {
  response: string;
  toolsUsed: string[];
  tokensUsed: number;
  model: string;
  responseTimeMs: number;
}

export interface AiLogItem {
  id: string;
  userMessage: string;
  aiResponse: string;
  toolsUsed: string[];
  tokensUsed: number;
  model: string;
  responseTimeMs: number;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private apiUrl = 'http://localhost:3000/ai';

  constructor(private http: HttpClient) {}

  postChat(request: ChatRequest): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(`${this.apiUrl}/chat`, request);
  }

  getLogs(skip = 0, take = 30): Observable<{ data: AiLogItem[]; total: number }> {
    return this.http.get<{ data: AiLogItem[]; total: number }>(`${this.apiUrl}/logs?skip=${skip}&take=${take}`);
  }

  getRecommendations(): Observable<ChatResponse> {
    return this.http.get<ChatResponse>(`${this.apiUrl}/recommendations`);
  }
}
