import { useEffect, useState } from 'react';
import { useErrorModal } from '@/shared/hooks/useErrorModal';
import {
  createImageUploadUrl,
  putImageToUploadUrl,
} from '../api/storageApi';
import { LOGO_IMAGE_TYPES, LOGO_UPLOAD_MESSAGES } from '../constants/logoUpload';
import { hasUsableFaviconSize, loadImageSize } from '../utils/collectionLink';

export const useLogoUpload = () => {
  const { showError } = useErrorModal();
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState(null);
  const [logoError, setLogoError] = useState('');

  useEffect(() => () => {
    if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
  }, [logoPreviewUrl]);

  const clearLogoFile = () => {
    setLogoFile(null);
    setLogoPreviewUrl(null);
    setLogoError('');
  };

  const rejectLogoFile = (message) => {
    setLogoFile(null);
    setLogoPreviewUrl(null);
    setLogoError(message);
  };

  const selectLogoFile = async (file) => {
    if (!file) return;

    if (!LOGO_IMAGE_TYPES.includes(file.type)) {
      rejectLogoFile(LOGO_UPLOAD_MESSAGES.invalidType);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const size = await loadImageSize(objectUrl);

    // Logos below the grid's minimum size are replaced by initials on render.
    if (!size || !hasUsableFaviconSize(size.width, size.height)) {
      URL.revokeObjectURL(objectUrl);
      rejectLogoFile(LOGO_UPLOAD_MESSAGES.tooSmall);
      return;
    }

    setLogoFile(file);
    setLogoPreviewUrl(objectUrl);
    setLogoError('');
  };

  // The upload-url request reports failures through the shared interceptor;
  // only the direct storage PUT needs its own error modal.
  const uploadLogoFile = async () => {
    const response = await createImageUploadUrl(logoFile.type);
    const { uploadUrl, fileUrl } = response.data.result;

    try {
      await putImageToUploadUrl(uploadUrl, logoFile);
    } catch (error) {
      await showError(LOGO_UPLOAD_MESSAGES.uploadFailed);
      throw error;
    }

    return fileUrl;
  };

  return {
    logoFile,
    logoPreviewUrl,
    logoError,
    selectLogoFile,
    clearLogoFile,
    uploadLogoFile,
  };
};
