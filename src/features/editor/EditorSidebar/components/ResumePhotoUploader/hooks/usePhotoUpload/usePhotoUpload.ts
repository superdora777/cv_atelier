import { useState } from 'react';
import type { ChangeEvent, Dispatch } from 'react';

import type { ResumeAction } from '@entities/resume/model';

import { PHOTO_UPLOADER_ERRORS } from '../../constants/constants';
import { readImageFile } from '../../utils/readImageFile';
import { validateImageFile } from '../../utils/validateImageFile';

export interface UsePhotoUploadResult {
  errorMessage: string | null;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
  clearError: () => void;
}

export const usePhotoUpload = (dispatch: Dispatch<ResumeAction>): UsePhotoUploadResult => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    const validationError = validateImageFile(file);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    try {
      const photoUrl = await readImageFile(file);
      dispatch({
        type: 'update-basics-field',
        payload: { key: 'photoUrl', value: photoUrl },
      });
      setErrorMessage(null);
    } catch {
      setErrorMessage(PHOTO_UPLOADER_ERRORS.readFailed);
    }
  };

  const clearError = () => setErrorMessage(null);

  return { errorMessage, handleFileChange, clearError };
};
