import { useTranslation } from 'react-i18next';
import CompoundInterestCalculator from '../components/calculators/CompoundInterestCalculator';
import SipCalculator from '../components/calculators/SipCalculator';
import LoanEmiCalculator from '../components/calculators/LoanEmiCalculator';
import CryptoPlCalculator from '../components/calculators/CryptoPlCalculator';

const ToolsPage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{t('tools')}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CompoundInterestCalculator />
        <SipCalculator />
        <LoanEmiCalculator />
        <CryptoPlCalculator />
      </div>
    </div>
  );
};

export default ToolsPage;
