import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OpportunityService } from '../../services/opportunity.service';
import { Opportunity, OpportunityStage, OpportunityPriority } from '../../models/opportunity.model';

@Component({
  selector: 'app-opportunity-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './opportunity-list.component.html',
  styleUrl: './opportunity-list.component.css'
})
export class OpportunityListComponent implements OnInit {
  opportunities: Opportunity[] = [];
  filteredOpportunities: Opportunity[] = [];
  
  // Filtros
  searchTerm = '';
  selectedStage = '';
  selectedPriority = '';
  selectedOwner = '';
  
  // Ordenación
  sortField: keyof Opportunity = 'createdAt';
  sortAscending = false;

  isLoading = true;

  stages: { value: OpportunityStage; label: string }[] = [
    { value: 'LEAD_NUEVO', label: 'Lead Nuevo' },
    { value: 'CONTACTADO', label: 'Contactado' },
    { value: 'DIAGNOSTICO', label: 'Diagnóstico' },
    { value: 'PROPUESTA_ENVIADA', label: 'Propuesta Enviada' },
    { value: 'NEGOCIACION', label: 'Negociación' },
    { value: 'GANADO', label: 'Ganado' },
    { value: 'PERDIDO', label: 'Perdido' }
  ];

  priorities: OpportunityPriority[] = ['BAJA', 'MEDIA', 'ALTA', 'CRITICA'];
  owners: string[] = [];

  constructor(private oppService: OpportunityService) {}

  ngOnInit() {
    this.loadOpportunities();
  }

  loadOpportunities() {
    this.isLoading = true;
    this.oppService.getAll(0, 200).subscribe({
      next: (res) => {
        this.opportunities = res.data;
        this.extractOwners();
        this.applyFilters();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching opportunities', err);
        this.isLoading = false;
      }
    });
  }

  extractOwners() {
    this.owners = Array.from(
      new Set(
        this.opportunities
          .map(o => o.owner)
          .filter((o): o is string => typeof o === 'string' && o.trim() !== '')
      )
    ).sort();
  }

  applyFilters() {
    this.filteredOpportunities = this.opportunities.filter(opp => {
      const matchesSearch = 
        opp.opportunityName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        opp.companyName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        opp.contactName.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesStage = this.selectedStage ? opp.stage === this.selectedStage : true;
      const matchesPriority = this.selectedPriority ? opp.priority === this.selectedPriority : true;
      const matchesOwner = this.selectedOwner ? opp.owner === this.selectedOwner : true;

      return matchesSearch && matchesStage && matchesPriority && matchesOwner;
    });

    this.sortData();
  }

  setSort(field: keyof Opportunity) {
    if (this.sortField === field) {
      this.sortAscending = !this.sortAscending;
    } else {
      this.sortField = field;
      this.sortAscending = true;
    }
    this.sortData();
  }

  sortData() {
    this.filteredOpportunities.sort((a, b) => {
      let valA = a[this.sortField];
      let valB = b[this.sortField];

      if (valA === undefined || valA === null) return 1;
      if (valB === undefined || valB === null) return -1;

      if (this.sortField === 'estimatedValue') {
        valA = Number(valA);
        valB = Number(valB);
      }

      if (valA < valB) return this.sortAscending ? -1 : 1;
      if (valA > valB) return this.sortAscending ? 1 : -1;
      return 0;
    });
  }

  clearFilters() {
    this.searchTerm = '';
    this.selectedStage = '';
    this.selectedPriority = '';
    this.selectedOwner = '';
    this.applyFilters();
  }

  deleteOpportunity(id: string, event: Event) {
    event.stopPropagation();
    if (confirm('¿Está seguro de eliminar esta oportunidad?')) {
      this.oppService.delete(id).subscribe({
        next: () => {
          this.opportunities = this.opportunities.filter(o => o.id !== id);
          this.applyFilters();
        },
        error: (err) => console.error('Error deleting', err)
      });
    }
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
