import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Opportunity } from '../models/opportunity.model';

@Injectable({
  providedIn: 'root'
})
export class OpportunityService {
  private apiUrl = 'http://localhost:3000/opportunities';

  constructor(private http: HttpClient) {}

  getAll(skip = 0, take = 100): Observable<{ data: Opportunity[]; total: number }> {
    return this.http.get<{ data: Opportunity[]; total: number }>(`${this.apiUrl}?skip=${skip}&take=${take}`);
  }

  getById(id: string): Observable<Opportunity> {
    return this.http.get<Opportunity>(`${this.apiUrl}/${id}`);
  }

  create(opportunity: Opportunity): Observable<Opportunity> {
    return this.http.post<Opportunity>(this.apiUrl, opportunity);
  }

  update(id: string, opportunity: Partial<Opportunity>): Observable<Opportunity> {
    return this.http.put<Opportunity>(`${this.apiUrl}/${id}`, opportunity);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getPipelineValue(): Observable<{ totalValue: number }> {
    return this.http.get<{ totalValue: number }>(`${this.apiUrl}/pipeline-value`);
  }

  getCritical(): Observable<Opportunity[]> {
    return this.http.get<Opportunity[]>(`${this.apiUrl}/critical`);
  }

  getUpcomingFollowUps(days = 7): Observable<Opportunity[]> {
    return this.http.get<Opportunity[]>(`${this.apiUrl}/upcoming-followups?days=${days}`);
  }
}
