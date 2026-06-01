import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { OpportunityService } from '../../services/opportunity.service';
import { Opportunity } from '../../models/opportunity.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-opportunity-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './opportunity-detail.component.html',
  styleUrl: './opportunity-detail.component.css'
})
export class OpportunityDetailComponent implements OnInit {
  opportunity: Opportunity | null = null;
  isLoading = true;
  isAnalyzing = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private oppService: OpportunityService,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadOpportunity(id);
      }
    });
  }

  loadOpportunity(id: string) {
    this.isLoading = true;
    this.oppService.getById(id).subscribe({
      next: (opp) => {
        this.opportunity = opp;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching opportunity detail', err);
        this.isLoading = false;
      }
    });
  }

  deleteOpportunity() {
    if (this.opportunity?.id && confirm('¿Desea eliminar esta oportunidad?')) {
      this.oppService.delete(this.opportunity.id).subscribe({
        next: () => this.router.navigate(['/opportunities']),
        error: (err) => console.error(err)
      });
    }
  }

  analyzeWithAI() {
    if (!this.opportunity?.id) return;
    this.isAnalyzing = true;
    
    this.http.get<{ response: string }>(`http://localhost:3000/ai/analyze/${this.opportunity.id}`).subscribe({
      next: (res) => {
        if (this.opportunity) {
          this.opportunity.aiRecommendation = res.response;
        }
        this.isAnalyzing = false;
      },
      error: (err) => {
        console.error('Error de IA:', err);
        this.isAnalyzing = false;
        alert('No se pudo completar el análisis de IA. Asegúrate de tener configurada la API key de OpenAI en el backend.');
      }
    });
  }

  getStageLabel(stage: string): string {
    return stage ? stage.replace('_', ' ') : '';
  }

  getStageClass(stage: string): string {
    return stage ? `badge-${stage.toLowerCase()}` : '';
  }

  getPriorityClass(priority: string): string {
    return priority ? `priority-${priority.toLowerCase()}` : '';
  }
}
