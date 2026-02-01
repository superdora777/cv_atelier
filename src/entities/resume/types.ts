export type ResumeDateRange = {
  startDate?: string;
  endDate?: string;
};

export type ResumeHighlight = {
  id: string;
  text: string;
};

export type ResumeBasics = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  photoUrl?: string;
};

export type ResumeLink = {
  id: string;
  label: string;
  url: string;
};

export type ResumeExperienceItem = ResumeDateRange & {
  id: string;
  company: string;
  role: string;
  location?: string;
  highlights: ResumeHighlight[];
};

export type ResumeEducationItem = ResumeDateRange & {
  id: string;
  institution: string;
  degree: string;
  location?: string;
  details?: string;
};

export type ResumeProjectItem = {
  id: string;
  name: string;
  summary: string;
  stack: string[];
  link?: string;
  highlights: ResumeHighlight[];
};

export type ResumeCertificationItem = {
  id: string;
  name: string;
  issuer: string;
  issuedAt: string;
};

export type ResumeSkillGroup = {
  id: string;
  category: string;
  skills: string[];
};

export type ResumeDocument = {
  schemaVersion: 1;
  locale: string;
  updatedAt: string;
  basics: ResumeBasics;
  summary: string;
  links: ResumeLink[];
  experience: ResumeExperienceItem[];
  education: ResumeEducationItem[];
  projects: ResumeProjectItem[];
  skills: ResumeSkillGroup[];
  certifications: ResumeCertificationItem[];
};
