import { Avatar } from '@mui/material';

import type { PhotoPreviewProps } from '../../types';
import { PHOTO_PREVIEW_AVATAR_SX } from './constants/constants';

export const PhotoPreview = ({ photoUrl, name }: PhotoPreviewProps) => {
  return (
    <Avatar src={photoUrl} alt={name} sx={PHOTO_PREVIEW_AVATAR_SX}>
      {name.slice(0, 1) || 'R'}
    </Avatar>
  );
};
