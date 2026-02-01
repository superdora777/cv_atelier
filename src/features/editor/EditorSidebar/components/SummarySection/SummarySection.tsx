import type { Dispatch } from 'react';

import { TextAreaField } from '@shared/ui/form';
import type { ResumeAction } from '@entities/resume/model';

import { SUMMARY_LABEL } from '../../constants/constants';
import { EditorSectionCard } from '../EditorSectionCard';

export interface SummarySectionProps {
  summary: string;
  dispatch: Dispatch<ResumeAction>;
}

export const SummarySection = ({ summary, dispatch }: SummarySectionProps) => {
  return (
    <EditorSectionCard title="Summary">
      <TextAreaField
        label={SUMMARY_LABEL}
        value={summary}
        onChange={(value) => dispatch({ type: 'update-summary', payload: value })}
      />
    </EditorSectionCard>
  );
};
