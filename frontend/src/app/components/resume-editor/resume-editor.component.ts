import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ResumeService } from '../../services/resume.service';
import { Resume } from '../../models/resume.model';

@Component({
  selector: 'app-resume-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './resume-editor.component.html',
  styleUrl: './resume-editor.component.css'
})
export class ResumeEditorComponent implements OnInit {
  form: FormGroup;
  resumeId: number | null = null;
  templateId: number | null = null;
  saving = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private resumeService: ResumeService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      title: ['Untitled Resume', Validators.required],
      fullName: ['', Validators.required],
      jobTitle: [''],
      email: ['', Validators.email],
      phone: [''],
      summary: [''],
      experience: this.fb.array([]),
      education: this.fb.array([]),
      skills: this.fb.array([])
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const templateParam = this.route.snapshot.queryParamMap.get('templateId');
    this.templateId = templateParam ? Number(templateParam) : null;

    if (idParam) {
      this.resumeId = Number(idParam);
      this.loadResume(this.resumeId);
    } else {
      // Start with one blank entry in each section for convenience
      this.addExperience();
      this.addEducation();
    }
  }

  get experience(): FormArray {
    return this.form.get('experience') as FormArray;
  }
  get education(): FormArray {
    return this.form.get('education') as FormArray;
  }
  get skills(): FormArray {
    return this.form.get('skills') as FormArray;
  }

  addExperience(): void {
    this.experience.push(this.fb.group({
      company: [''],
      role: [''],
      startDate: [''],
      endDate: [''],
      description: ['']
    }));
  }
  removeExperience(i: number): void {
    this.experience.removeAt(i);
  }

  addEducation(): void {
    this.education.push(this.fb.group({
      school: [''],
      degree: [''],
      year: ['']
    }));
  }
  removeEducation(i: number): void {
    this.education.removeAt(i);
  }

  addSkill(skillInput: HTMLInputElement): void {
    const value = skillInput.value.trim();
    if (value) {
      this.skills.push(this.fb.control(value));
      skillInput.value = '';
    }
  }
  removeSkill(i: number): void {
    this.skills.removeAt(i);
  }

  loadResume(id: number): void {
    this.resumeService.getResume(id).subscribe({
      next: (resume) => {
        const content: any = typeof resume.content === 'string' ? JSON.parse(resume.content as any) : resume.content;
        this.form.patchValue({
          title: resume.title,
          fullName: content.fullName,
          jobTitle: content.jobTitle,
          email: content.email,
          phone: content.phone,
          summary: content.summary
        });
        this.templateId = resume.template_id;

        (content.experience || []).forEach((exp: any) => {
          this.experience.push(this.fb.group(exp));
        });
        (content.education || []).forEach((edu: any) => {
          this.education.push(this.fb.group(edu));
        });
        (content.skills || []).forEach((skill: string) => {
          this.skills.push(this.fb.control(skill));
        });
      },
      error: () => (this.errorMessage = 'Could not load this resume.')
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    const formValue = this.form.value;
    const payload: Resume = {
      title: formValue.title,
      template_id: this.templateId,
      content: {
        fullName: formValue.fullName,
        jobTitle: formValue.jobTitle,
        email: formValue.email,
        phone: formValue.phone,
        summary: formValue.summary,
        experience: formValue.experience,
        education: formValue.education,
        skills: formValue.skills
      }
    };

    const request = this.resumeId
      ? this.resumeService.updateResume(this.resumeId, payload)
      : this.resumeService.createResume(payload);

    request.subscribe({
      next: () => {
        this.saving = false;
        this.successMessage = 'Resume saved successfully.';
        setTimeout(() => this.router.navigate(['/dashboard']), 800);
      },
      error: () => {
        this.saving = false;
        this.errorMessage = 'Failed to save resume. Please try again.';
      }
    });
  }
}
