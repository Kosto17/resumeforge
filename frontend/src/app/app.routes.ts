import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ResumeEditorComponent } from './components/resume-editor/resume-editor.component';
import { TemplateGalleryComponent } from './components/template-gallery/template-gallery.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'templates', component: TemplateGalleryComponent, canActivate: [authGuard] },
  { path: 'resume/new', component: ResumeEditorComponent, canActivate: [authGuard] },
  { path: 'resume/:id', component: ResumeEditorComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
