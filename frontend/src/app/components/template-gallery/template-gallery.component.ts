import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ResumeService } from '../../services/resume.service';
import { Template } from '../../models/resume.model';

@Component({
  selector: 'app-template-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './template-gallery.component.html',
  styleUrl: './template-gallery.component.css'
})
export class TemplateGalleryComponent implements OnInit {
  templates: Template[] = [];
  loading = true;

  constructor(private resumeService: ResumeService, private router: Router) {}

  ngOnInit(): void {
    this.resumeService.getTemplates().subscribe({
      next: (data) => {
        this.templates = data;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  selectTemplate(templateId: number): void {
    this.router.navigate(['/resume/new'], { queryParams: { templateId } });
  }

  startFromScratch(): void {
    this.router.navigate(['/resume/new']);
  }
}
