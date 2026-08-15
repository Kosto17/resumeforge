import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ResumeService } from '../../services/resume.service';
import { Resume } from '../../models/resume.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  resumes: Resume[] = [];
  loading = true;
  errorMessage = '';

  constructor(private resumeService: ResumeService) {}

  ngOnInit(): void {
    this.loadResumes();
  }

  loadResumes(): void {
    this.loading = true;
    this.resumeService.getResumes().subscribe({
      next: (data) => {
        this.resumes = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load your resumes.';
        this.loading = false;
      }
    });
  }

  deleteResume(id?: number): void {
    if (!id) return;
    if (!confirm('Delete this resume? This cannot be undone.')) return;

    this.resumeService.deleteResume(id).subscribe({
      next: () => this.loadResumes(),
      error: () => alert('Failed to delete resume.')
    });
  }
}
