// pages/CollectionPage.jsx
import CollectionGrid from '@/features/collection/components/CollectionGrid';
import { useProfile } from '@/features/mypage/hooks/useProfile';
import MainPageFrame from '@/shared/components/layout/MainPageFrame';

const CollectionPage = () => {
  const profile = useProfile();
  // Guests can edit shortcuts but cannot request image upload URLs.
  const canUploadLogo = Boolean(profile?.role && profile.role !== 'GUEST');

  return (
    <MainPageFrame title="ECO-KNOCK">
      <CollectionGrid canUploadLogo={canUploadLogo} />
    </MainPageFrame>
  );
};

export default CollectionPage;
