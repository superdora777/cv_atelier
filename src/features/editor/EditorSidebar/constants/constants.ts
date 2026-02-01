import type { BasicFieldConfig } from '../types';

export const BASIC_FIELDS: BasicFieldConfig[] = [
  { key: 'name', label: 'Full Name' },
  { key: 'title', label: 'Headline' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Phone', type: 'tel' },
  { key: 'location', label: 'Location' },
  { key: 'website', label: 'Website', type: 'url' },
];

export const SUMMARY_LABEL = 'Professional Summary';

export const EDITOR_SIDEBAR_SX = {
  display: 'grid',
  gap: 'var(--s-space-section-gap)',
  p: 'var(--s-space-section-gap)',
  borderRight: 'var(--cv-rule)',
  overflow: 'auto',
  alignContent: 'start',
  maxHeight: 'calc(100dvh - 5.75rem)',
  '@media (max-width: 74rem)': {
    maxHeight: 'none',
    borderRight: 'none',
    borderBottom: 'var(--cv-rule)',
  },
};
