import type { ResumeBasics } from '@entities/resume';

export interface BasicFieldConfig {
  key: keyof ResumeBasics;
  label: string;
  type?: 'text' | 'email' | 'url' | 'tel';
}
