import type { Dispatch } from 'react';
import { Stack } from '@mui/material';

import { TextInputField } from '@shared/ui/form';
import type { ResumeDocument } from '@entities/resume';
import type { ResumeAction } from '@entities/resume/model';

import { BASIC_FIELDS } from '../../constants/constants';
import { EditorSectionCard } from '../EditorSectionCard';
import { ResumePhotoUploader } from '../ResumePhotoUploader';

export interface BasicsSectionProps {
  basics: ResumeDocument['basics'];
  dispatch: Dispatch<ResumeAction>;
}

export const BasicsSection = ({ basics, dispatch }: BasicsSectionProps) => {
  return (
    <EditorSectionCard title="Basics">
      <Stack spacing="var(--s-space-block-gap)">
        <ResumePhotoUploader basics={basics} dispatch={dispatch} />
        <Stack spacing="var(--s-space-block-gap)">
          {BASIC_FIELDS.map((field) => (
            <TextInputField
              key={field.key}
              label={field.label}
              type={field.type}
              value={basics[field.key] ?? ''}
              onChange={(value) =>
                dispatch({
                  type: 'update-basics-field',
                  payload: { key: field.key, value },
                })
              }
            />
          ))}
        </Stack>
      </Stack>
    </EditorSectionCard>
  );
};
