import { Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { OpportunityListComponent } from './components/opportunity-list/opportunity-list.component';
import { OpportunityDetailComponent } from './components/opportunity-detail/opportunity-detail.component';
import { OpportunityFormComponent } from './components/opportunity-form/opportunity-form.component';
import { ChatComponent } from './components/chat/chat.component';
import { ExecutiveComponent } from './components/executive/executive.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'opportunities', component: OpportunityListComponent },
      { path: 'opportunities/new', component: OpportunityFormComponent },
      { path: 'opportunities/edit/:id', component: OpportunityFormComponent },
      { path: 'opportunities/detail/:id', component: OpportunityDetailComponent },
      { path: 'chat', component: ChatComponent },
      { path: 'executive', component: ExecutiveComponent },
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
