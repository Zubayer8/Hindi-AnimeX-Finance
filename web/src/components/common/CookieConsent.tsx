import { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Button } from '../ui/Button';
import { useTranslation } from 'react-i18next';

const CookieConsent = () => {
  const { t } = useTranslation();
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const consent = Cookies.get('cookie_consent');
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set('cookie_consent', 'true', { expires: 365 });
    setShowBanner(false);
    // Here you would typically initialize analytics or ad services
    // e.g., window.gtag('consent', 'update', { 'analytics_storage': 'granted' });
  };

  const handleDecline = () => {
    Cookies.set('cookie_consent', 'false', { expires: 365 });
    setShowBanner(false);
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-800 dark:bg-gray-900 text-white p-4 shadow-lg z-50">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          {t('cookie_consent.message')}{' '}
          <a href="/privacy-policy" className="underline hover:text-primary">{t('privacy_policy')}</a>.
        </p>
        <div className="flex-shrink-0 flex gap-4">
          <Button onClick={handleDecline} variant="secondary" className="bg-gray-600 hover:bg-gray-700">
            {t('cookie_consent.decline')}
          </Button>
          <Button onClick={handleAccept} variant="primary">
            {t('cookie_consent.accept')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
