import { useRef } from 'react';
import { Stack } from '@mui/material';

import { usePhotoUpload } from './hooks/usePhotoUpload';
import { PhotoPreview } from './components/PhotoPreview';
import { PhotoUploadActions } from './components/PhotoUploadActions';
import type { ResumePhotoUploaderProps } from './types';

export const ResumePhotoUploader = ({ basics, dispatch }: ResumePhotoUploaderProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { errorMessage, handleFileChange, clearError } = usePhotoUpload(dispatch);

  const handleRemovePhoto = () => {
    dispatch({
      type: 'update-basics-field',
      payload: { key: 'photoUrl', value: undefined },
    });
    clearError();
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <Stack spacing="var(--p-spacing-2)">
      <Stack direction="row" spacing="var(--s-space-block-gap)" alignItems="center">
        <PhotoPreview photoUrl={basics.photoUrl} name={basics.name} />
        <PhotoUploadActions
          hasPhoto={Boolean(basics.photoUrl)}
          inputRef={inputRef}
          onFileChange={handleFileChange}
          onRemovePhoto={handleRemovePhoto}
          errorMessage={errorMessage}
        />
      </Stack>
    </Stack>
  );
};
