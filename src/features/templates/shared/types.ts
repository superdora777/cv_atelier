import type { ReactNode } from 'react';

import type { ResumeDocument } from '@entities/resume';

export type ResumeBasics = ResumeDocument['basics'];

export interface ResumeHeaderProps {
  basics: ResumeBasics;
  headerClassName: string;
  headerMainClassName: string;
  headerInfoClassName: string;
  photoClassName: string;
  nameClassName?: string;
  titleClassName?: string;
  children?: ReactNode;
}

export interface ResumeSectionProps {
  title: string;
  className: string;
  children: ReactNode;
}

export interface HighlightListItem {
  id: string;
  text: string;
}

export interface HighlightListProps {
  items: HighlightListItem[];
  listClassName: string;
  itemClassName: string;
}

export interface ResumeContactLineProps {
  basics: ResumeBasics;
  className?: string;
  separator?: string;
}
