import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OpportunityService } from '../../services/opportunity.service';
import { Opportunity } from '../../models/opportunity.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  opportunities: Opportunity[] = [];
  criticalOpportunities: Opportunity[] = [];
  upcomingFollowUps: Opportunity[] = [];
  
  pipelineValue = 0;
  activeCount = 0;
  averageProbability = 0;
  closedWonValue = 0;
  
  isLoading = true;

  constructor(private oppService: OpportunityService) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;
    this.oppService.getAll(0, 100).subscribe({
      next: (res) => {
        this.opportunities = res.data;
        this.activeCount = this.opportunities.filter(o => o.isActive !== false).length;
        
        let totalVal = 0;
        let totalProb = 0;
        let wonVal = 0;
        let activeCountWithProb = 0;

        this.opportunities.forEach(o => {
          const val = Number(o.estimatedValue);
          totalVal += val;
          if (o.stage === 'GANADO') {
            wonVal += val;
          }
          if (o.isActive !== false) {
            totalProb += o.probability;
            activeCountWithProb++;
          }
        });

        this.pipelineValue = totalVal;
        this.closedWonValue = wonVal;
        this.averageProbability = activeCountWithProb > 0 ? Math.round(totalProb / activeCountWithProb) : 0;
        
        this.loadCriticalAndUpcoming();
      },
      error: (err) => {
        console.error('Error loading dashboard data', err);
        this.isLoading = false;
      }
    });
  }

  loadCriticalAndUpcoming() {
    this.oppService.getCritical().subscribe({
      next: (data) => {
        this.criticalOpportunities = data.slice(0, 5);
      }
    });

    this.oppService.getUpcomingFollowUps(7).subscribe({
      next: (data) => {
        this.upcomingFollowUps = data.slice(0, 5);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  getStageLabel(stage: string): string {
    return stage.replace('_', ' ');
  }

  getStageClass(stage: string): string {
    return `badge-${stage.toLowerCase()}`;
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority.toLowerCase()}`;
  }
}
