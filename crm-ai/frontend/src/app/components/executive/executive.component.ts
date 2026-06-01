import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OpportunityService } from '../../services/opportunity.service';
import { Opportunity, OpportunityStage } from '../../models/opportunity.model';

interface StageMetric {
  stage: OpportunityStage;
  label: string;
  count: number;
  value: number;
  percentage: number; // para escalar las barras en el UI
  colorVar: string;
}

@Component({
  selector: 'app-executive',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './executive.component.html',
  styleUrl: './executive.component.css'
})
export class ExecutiveComponent implements OnInit {
  opportunities: Opportunity[] = [];
  criticalOpportunities: Opportunity[] = [];
  upcomingFollowUps: Opportunity[] = [];

  // KPIs
  pipelineValue = 0;
  activeCount = 0;
  averageDealSize = 0;
  winRate = 0;
  conversionRate = 0;
  
  // Distribución del pipeline
  stageMetrics: StageMetric[] = [];
  
  isLoading = true;

  constructor(private oppService: OpportunityService) {}

  ngOnInit() {
    this.loadExecutiveData();
  }

  loadExecutiveData() {
    this.isLoading = true;
    this.oppService.getAll(0, 300).subscribe({
      next: (res) => {
        this.opportunities = res.data;
        this.activeCount = this.opportunities.filter(o => o.isActive !== false).length;

        this.calculateMetrics();
        this.buildStageMetrics();
        this.loadCriticalAndUpcoming();
      },
      error: (err) => {
        console.error('Error loading executive dashboard', err);
        this.isLoading = false;
      }
    });
  }

  calculateMetrics() {
    let totalVal = 0;
    let closedCount = 0;
    let wonCount = 0;
    let activeVal = 0;
    let activeWithValCount = 0;

    this.opportunities.forEach(opp => {
      const val = Number(opp.estimatedValue);
      totalVal += val;

      if (opp.stage === 'GANADO' || opp.stage === 'PERDIDO') {
        closedCount++;
        if (opp.stage === 'GANADO') {
          wonCount++;
        }
      }

      if (opp.isActive !== false) {
        activeVal += val;
        activeWithValCount++;
      }
    });

    this.pipelineValue = activeVal;
    this.averageDealSize = activeWithValCount > 0 ? Math.round(activeVal / activeWithValCount) : 0;
    this.winRate = closedCount > 0 ? Math.round((wonCount / closedCount) * 100) : 0;
    
    // Tasa de conversión general (ganados / total registros)
    this.conversionRate = this.opportunities.length > 0 
      ? Math.round((this.opportunities.filter(o => o.stage === 'GANADO').length / this.opportunities.length) * 100) 
      : 0;
  }

  buildStageMetrics() {
    const stagesDef: { stage: OpportunityStage; label: string; colorVar: string }[] = [
      { stage: 'LEAD_NUEVO', label: 'Lead Nuevo', colorVar: '--color-lead' },
      { stage: 'CONTACTADO', label: 'Contactado', colorVar: '--color-contactado' },
      { stage: 'DIAGNOSTICO', label: 'Diagnóstico', colorVar: '--color-diagnostico' },
      { stage: 'PROPUESTA_ENVIADA', label: 'Propuesta Enviada', colorVar: '--color-propuesta' },
      { stage: 'NEGOCIACION', label: 'Negociación', colorVar: '--color-negociacion' },
      { stage: 'GANADO', label: 'Ganado (Cerrado)', colorVar: '--color-ganado' },
      { stage: 'PERDIDO', label: 'Perdido (Cerrado)', colorVar: '--color-perdido' }
    ];

    const tempMetrics: StageMetric[] = stagesDef.map(def => {
      const stageOpps = this.opportunities.filter(o => o.stage === def.stage);
      const valSum = stageOpps.reduce((sum, o) => sum + Number(o.estimatedValue), 0);
      return {
        stage: def.stage,
        label: def.label,
        count: stageOpps.length,
        value: valSum,
        percentage: 0,
        colorVar: def.colorVar
      };
    });

    // Encontrar el valor máximo para escalar el gráfico de barras
    const maxValue = Math.max(...tempMetrics.map(m => m.value), 1);
    
    this.stageMetrics = tempMetrics.map(m => ({
      ...m,
      percentage: Math.max(Math.round((m.value / maxValue) * 100), 2) // mínimo 2% para visibilidad
    }));
  }

  loadCriticalAndUpcoming() {
    this.oppService.getCritical().subscribe({
      next: (data) => {
        this.criticalOpportunities = data;
      }
    });

    this.oppService.getUpcomingFollowUps(14).subscribe({
      next: (data) => {
        this.upcomingFollowUps = data;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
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
