export interface MentorshipArea {
  id: string;
  name: string;
  category: "technical" | "career" | "personal" | "academic";
}

export interface ProfessionalExperience {
  id: string;
  position: string;
  company: string;
  startDate: string;
  endDate: string;
  current: boolean;
  responsibilities: string[];
  achievements?: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  year: string;
  grade?: string;
  gradeType?: "CGPA" | "Percentage" | "GPA";
  highlights?: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  verificationUrl?: string;
  imageUrl?: string;
  type: "upload" | "link" | "file";
  fileBase64?: string;
}

export interface MentorHighlight {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "achievement" | "speaking" | "publication" | "award" | "blog";
  images?: string[];
  tags: string[];
  link?: string;
}

export interface Highlight {
  id: string;
  title: string;
  type: string;
  date: string;
  description: string;
  tags: string[];
  image?: File | string | null;
}

export interface TimeSlot {
  id: string;
  day:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday";
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface MentorData {
  name: string;
  email: string;
  phone?: string;
  designation: string;
  institution: string;
  yearsOfExperience: number;
  profileImage?: string;
  bannerImage?: string;
  bio: string;
  expertise: string[];
  mentorshipAreas: MentorshipArea[];
  linkedinUrl?: string;
  websiteUrl?: string;
  calendlyUrl?: string;
  hourlyRate?: number;
  currency?: string;
  languages: string[];
  location: string;
  timeZone: string;
  professionalExperience?: ProfessionalExperience[];
  professionalHighlights?: MentorHighlight[];
}

export interface AvailabilityData {
  timeSlots: TimeSlot[];
  calendarUrl?: string;
  bookingInstructions?: string;
}
