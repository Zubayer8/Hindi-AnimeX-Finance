import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AdPlaceholder from './AdPlaceholder';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <AdPlaceholder height="h-32" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Navigation</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('home')}</Link></li>
              <li><Link to="/markets" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('markets')}</Link></li>
              <li><Link to="/tools" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('tools')}</Link></li>
              <li><Link to="/learn" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('learn')}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Legal</h3>
            <ul className="mt-4 space-y-4">
              <li><Link to="/about" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('about')}</Link></li>
              <li><Link to="/contact" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('contact')}</Link></li>
              <li><Link to="/privacy-policy" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('privacy_policy')}</Link></li>
              <li><Link to="/terms" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('terms_of_service')}</Link></li>
              <li><Link to="/financial-disclaimer" className="text-base text-gray-600 dark:text-gray-300 hover:text-primary">{t('financial_disclaimer')}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-8 text-center text-base text-gray-500 dark:text-gray-400">
          <p>&copy; {currentYear} Hindi AnimeX. All rights reserved.</p>
          <p className="mt-2 text-xs">
            All data is provided for informational purposes only. Not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
