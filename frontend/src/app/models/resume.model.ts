export interface ResumeContent {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface EducationItem {
  school: string;
  degree: string;
  year: string;
}

export interface Resume {
  id?: number;
  title: string;
  template_id: number | null;
  content: ResumeContent;
  created_at?: string;
  updated_at?: string;
}

export interface Template {
  id: number;
  name: string;
  description: string;
  preview_image: string;
  layout_key: string;
}
