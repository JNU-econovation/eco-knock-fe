import { apiClient } from '@/shared/api/apiClient';

export const createImageUploadUrl = (contentType) => (
  apiClient.post('/storage/images/upload-url', { contentType })
);

// The presigned URL points at object storage, not the backend API, so it must
// skip the shared client's baseURL, credentials, and token reissue interceptor.
export const putImageToUploadUrl = async (uploadUrl, file) => {
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': file.type },
    body: file,
  });

  if (!response.ok) throw new Error('Image upload failed');
};
