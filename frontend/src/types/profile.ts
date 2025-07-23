export interface Education {
  id: string;
  type: 'Schooling' | 'Degree' | 'Certification';
  institution: string;
  startYear: string;
  endYear: string;
  grade: string;
  gradeType: 'CGPA' | 'Percentage';
  highlights?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'Hackathon' | 'Research' | 'Scholarship' | 'Award' | 'Competition' | 'Other';
  images: string[];
  link?: string;
}

export interface Extracurricular {
  id: string;
  title: string;
  description: string;
  year: string;
  role: string;
  institution: string;
}

export interface Certificate {
  id: string;
  title: string;
  imageUrl: string;
  type: 'upload' | 'link';
}

export interface ProfileData {
  name: string;
  institution: string;
  course: string;
  email: string;
  phone: string;
  goals: string;
  about: string;
  profileImage?: string;
  areasOfInterest: string[];
  extracurriculars: Extracurricular[];
  resumeData?: ResumeData | null;
  educationData?: Education[];
  achievementsData?: Achievement[];
  certificates?: Certificate[];
}

export interface ResumeData {
  type: 'file' | 'link' | null;
  content: string;
  fileName?: string;
}