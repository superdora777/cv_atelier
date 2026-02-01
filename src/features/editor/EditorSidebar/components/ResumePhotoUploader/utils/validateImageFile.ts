import { MAX_IMAGE_SIZE_BYTES, PHOTO_UPLOADER_ERRORS } from '../constants/constants';

export const validateImageFile = (file: File): string | null => {
  if (!file.type.startsWith('image/')) {
    return PHOTO_UPLOADER_ERRORS.invalidType;
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return PHOTO_UPLOADER_ERRORS.tooLarge;
  }

  return null;
};
