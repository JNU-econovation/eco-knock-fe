import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react';
import ButtonSpinner from '@/shared/components/button-spinner/ButtonSpinner';
import { LOGO_IMAGE_TYPES } from '../constants/logoUpload';
import { useLogoUpload } from '../hooks/useLogoUpload';
import {
  normalizeCollectionUrl,
  resolveFaviconUrl,
} from '../utils/collectionLink';
import './CollectionAddModal.css';

const CollectionAddModal = ({ canUploadLogo, onAdd, onCancel }) => {
  const titleId = useId();
  const logoLabelId = useId();
  const nameInputRef = useRef(null);
  const isSubmittingRef = useRef(false);
  const isMountedRef = useRef(true);
  const [name, setName] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    logoFile,
    logoPreviewUrl,
    logoError,
    selectLogoFile,
    clearLogoFile,
    uploadLogoFile,
  } = useLogoUpload();
  const normalizedUrl = useMemo(() => normalizeCollectionUrl(urlInput), [urlInput]);
  const canSubmit = Boolean(name.trim() && normalizedUrl && !isSubmitting);

  const handleCancel = useCallback(() => {
    if (!isSubmittingRef.current) onCancel();
  }, [onCancel]);

  useEffect(() => {
    isMountedRef.current = true;
    nameInputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleCancel();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      isMountedRef.current = false;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleCancel]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!canSubmit || isSubmittingRef.current) return;

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const logo = logoFile
        ? await uploadLogoFile()
        : await resolveFaviconUrl(normalizedUrl, name);

      if (!isMountedRef.current) return;

      await onAdd({
        name: name.trim(),
        url: normalizedUrl,
        logo,
      });
    } catch {
      // Keep both input values intact so the user can retry.
    } finally {
      isSubmittingRef.current = false;

      if (isMountedRef.current) setIsSubmitting(false);
    }
  };

  return (
    <div
      className="collection-add-modal__backdrop"
      onClick={handleCancel}
    >
      <form
        className="collection-add-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onSubmit={handleSubmit}
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id={titleId} className="collection-add-modal__title">링크 추가</h2>

        <label className="collection-add-modal__field">
          <span>추가할 링크 이름</span>
          <input
            ref={nameInputRef}
            type="text"
            value={name}
            placeholder="예) 홈페이지"
            maxLength={10}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

        <label className="collection-add-modal__field">
          <span>링크 주소</span>
          <input
            type="text"
            inputMode="url"
            value={urlInput}
            placeholder="링크 주소 입력"
            onChange={(event) => setUrlInput(event.target.value)}
          />
        </label>

        {canUploadLogo && (
          <div className="collection-add-modal__field">
            <span id={logoLabelId}>아이콘 이미지 (선택)</span>
            <div className="collection-add-modal__logo-row">
              <label className="collection-add-modal__logo-picker">
                {logoPreviewUrl ? (
                  <img src={logoPreviewUrl} alt="선택한 아이콘 미리보기" />
                ) : (
                  <span>선택</span>
                )}
                <input
                  className="collection-add-modal__logo-input"
                  type="file"
                  accept={LOGO_IMAGE_TYPES.join(',')}
                  aria-labelledby={logoLabelId}
                  disabled={isSubmitting}
                  onChange={(event) => {
                    selectLogoFile(event.target.files?.[0]);
                    event.target.value = '';
                  }}
                />
              </label>
              {logoFile && (
                <button
                  className="collection-add-modal__logo-clear"
                  type="button"
                  disabled={isSubmitting}
                  onClick={clearLogoFile}
                >
                  선택 해제
                </button>
              )}
            </div>
            {logoError && (
              <p className="collection-add-modal__logo-error" role="alert">
                {logoError}
              </p>
            )}
          </div>
        )}

        <button
          className="collection-add-modal__submit"
          type="submit"
          disabled={!canSubmit}
          aria-busy={isSubmitting}
          aria-label={isSubmitting ? '링크 추가 중' : undefined}
        >
          {isSubmitting ? <ButtonSpinner /> : '확인'}
        </button>
      </form>
    </div>
  );
};

export default CollectionAddModal;
