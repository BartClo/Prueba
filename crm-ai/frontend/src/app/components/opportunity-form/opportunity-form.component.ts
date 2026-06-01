import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { OpportunityService } from '../../services/opportunity.service';
import { Opportunity, OpportunityStage, OpportunityPriority } from '../../models/opportunity.model';

@Component({
  selector: 'app-opportunity-form',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './opportunity-form.component.html',
  styleUrl: './opportunity-form.component.css'
})
export class OpportunityFormComponent implements OnInit {
  oppForm!: FormGroup;
  isEditMode = false;
  oppId: string | null = null;
  isLoading = false;
  isSaving = false;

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

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private oppService: OpportunityService
  ) {
    this.initForm();
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.oppId = id;
        this.loadOpportunity(id);
      }
    });
  }

  initForm() {
    this.oppForm = this.fb.group({
      opportunityName: ['', [Validators.required, Validators.maxLength(255)]],
      companyName: ['', [Validators.required, Validators.maxLength(255)]],
      contactName: ['', [Validators.required, Validators.maxLength(255)]],
      contactEmail: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      estimatedValue: [0, [Validators.required, Validators.min(0)]],
      currency: ['USD', [Validators.required, Validators.maxLength(3)]],
      stage: ['LEAD_NUEVO', [Validators.required]],
      priority: ['MEDIA', [Validators.required]],
      probability: [10, [Validators.required, Validators.min(0), Validators.max(100)]],
      owner: ['', [Validators.maxLength(255)]],
      nextFollowUpDate: [''],
      description: [''],
      lastInteractionSummary: ['']
    });
  }

  loadOpportunity(id: string) {
    this.isLoading = true;
    this.oppService.getById(id).subscribe({
      next: (opp) => {
        let formattedDate = '';
        if (opp.nextFollowUpDate) {
          formattedDate = new Date(opp.nextFollowUpDate).toISOString().substring(0, 10);
        }
        
        this.oppForm.patchValue({
          ...opp,
          estimatedValue: Number(opp.estimatedValue),
          nextFollowUpDate: formattedDate
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching opportunity details', err);
        this.isLoading = false;
      }
    });
  }

  onSubmit() {
    if (this.oppForm.invalid) {
      this.oppForm.markAllAsTouched();
      return;
    }

    this.isSaving = true;
    const formValue = { ...this.oppForm.value };
    
    if (!formValue.nextFollowUpDate) {
      formValue.nextFollowUpDate = null;
    } else {
      formValue.nextFollowUpDate = new Date(formValue.nextFollowUpDate).toISOString();
    }

    const request$ = this.isEditMode && this.oppId
      ? this.oppService.update(this.oppId, formValue)
      : this.oppService.create(formValue);

    request$.subscribe({
      next: () => {
        this.isSaving = false;
        this.router.navigate(['/opportunities']);
      },
      error: (err) => {
        console.error('Error saving opportunity', err);
        this.isSaving = false;
        alert('Hubo un error al guardar la oportunidad. Intente nuevamente.');
      }
    });
  }

  hasError(controlName: string, errorName: string): boolean {
    const control = this.oppForm.get(controlName);
    return !!(control && control.hasError(errorName) && (control.dirty || control.touched));
  }
}
