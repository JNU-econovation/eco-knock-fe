// Must match the backend's allowed image Content-Types for presigned uploads.
export const LOGO_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

export const LOGO_UPLOAD_MESSAGES = {
  invalidType: 'PNG, JPG, WEBP 이미지만 올릴 수 있어요.',
  tooSmall: '가로세로 48px 이상인 이미지를 골라주세요.',
  uploadFailed: '아이콘 이미지를 올리지 못했습니다.',
};
