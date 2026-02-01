import { Button, Stack, Typography } from '@mui/material';

import { PHOTO_UPLOADER_ACCEPT, PHOTO_UPLOADER_HINT } from '../../constants/constants';
import type { PhotoUploadActionsProps } from '../../types';
import {
  PHOTO_UPLOAD_ACTION_BUTTON_SX,
  PHOTO_UPLOAD_ERROR_SX,
  PHOTO_UPLOAD_HINT_SX,
} from './constants/constants';

export const PhotoUploadActions = ({
  hasPhoto,
  inputRef,
  onFileChange,
  onRemovePhoto,
  errorMessage,
}: PhotoUploadActionsProps) => {
  return (
    <Stack spacing="var(--p-spacing-1)">
      <input
        ref={inputRef}
        hidden
        type="file"
        accept={PHOTO_UPLOADER_ACCEPT}
        onChange={onFileChange}
      />
      <Stack direction="row" spacing="var(--p-spacing-2)">
        <Button
          type="button"
          variant="outlined"
          onClick={() => inputRef.current?.click()}
          sx={PHOTO_UPLOAD_ACTION_BUTTON_SX}
        >
          Upload
        </Button>
        <Button
          type="button"
          variant="text"
          disabled={!hasPhoto}
          onClick={onRemovePhoto}
          sx={PHOTO_UPLOAD_ACTION_BUTTON_SX}
        >
          Remove
        </Button>
      </Stack>
      <Typography sx={PHOTO_UPLOAD_HINT_SX}>
        {PHOTO_UPLOADER_HINT}
      </Typography>
      {errorMessage ? (
        <Typography sx={PHOTO_UPLOAD_ERROR_SX}>
          {errorMessage}
        </Typography>
      ) : null}
    </Stack>
  );
};
