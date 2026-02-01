import type { ChangeEvent, Dispatch, RefObject } from 'react';

import type { ResumeDocument } from '@entities/resume';
import type { ResumeAction } from '@entities/resume/model';

export interface ResumePhotoUploaderProps {
  basics: ResumeDocument['basics'];
  dispatch: Dispatch<ResumeAction>;
}

export interface PhotoPreviewProps {
  photoUrl?: string;
  name: string;
}

export interface PhotoUploadActionsProps {
  hasPhoto: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  onFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onRemovePhoto: () => void;
  errorMessage: string | null;
}
