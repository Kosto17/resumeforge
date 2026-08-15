import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Resume, Template } from '../models/resume.model';

@Injectable({ providedIn: 'root' })
export class ResumeService {
  private apiUrl = `${environment.apiUrl}/resumes`;
  private templatesUrl = `${environment.apiUrl}/templates`;

  constructor(private http: HttpClient) {}

  getResumes(): Observable<Resume[]> {
    return this.http.get<Resume[]>(this.apiUrl);
  }

  getResume(id: number): Observable<Resume> {
    return this.http.get<Resume>(`${this.apiUrl}/${id}`);
  }

  createResume(resume: Resume): Observable<{ message: string; id: number }> {
    return this.http.post<{ message: string; id: number }>(this.apiUrl, resume);
  }

  updateResume(id: number, resume: Resume): Observable<{ message: string }> {
    return this.http.put<{ message: string }>(`${this.apiUrl}/${id}`, resume);
  }

  deleteResume(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`);
  }

  getTemplates(): Observable<Template[]> {
    return this.http.get<Template[]>(this.templatesUrl);
  }
}
