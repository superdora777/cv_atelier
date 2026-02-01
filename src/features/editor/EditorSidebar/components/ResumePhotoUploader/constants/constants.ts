export const MAX_IMAGE_SIZE_BYTES = 4 * 1024 * 1024;

export const PHOTO_UPLOADER_ACCEPT = 'image/png,image/jpeg,image/webp';

export const PHOTO_UPLOADER_HINT = 'JPG, PNG or WEBP up to 4MB.';

export const PHOTO_UPLOADER_ERRORS = {
  invalidType: 'Please upload an image file (JPG, PNG, WEBP).',
  tooLarge: 'Image is too large. Max size is 4MB.',
  readFailed: 'Could not read this image. Try another file.',
} as const;
