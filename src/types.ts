export interface UserData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    title: string;
    photo?: string;
    links: { label: string; url: string }[];
  };
  summary: string;
  experience: {
    id: string;
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }[];
  education: {
    id: string;
    school: string;
    degree: string;
    location: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  skills: {
    category: string;
    items: string[];
  }[];
  languages: {
    language: string;
    level: string;
  }[];
  projects: {
    id: string;
    name: string;
    description: string;
    link?: string;
  }[];
  certifications: string[];
  interests: string[];
}

export type ProfileType = 
  | 'student' 
  | 'junior' 
  | 'experienced' 
  | 'manager' 
  | 'freelance' 
  | 'technician' 
  | 'reconversion' 
  | 'no_exp' 
  | 'international';

export type TemplateType = 'modern' | 'classic' | 'minimal' | 'creative' | 'corporate' | 'ats';
