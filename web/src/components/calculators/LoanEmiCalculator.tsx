import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { calculateEmi, EmiResult } from '../../lib/calculators';
import { getAiExplanation } from '../../api/internal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Loader2 } from 'lucide-react';

const LoanEmiCalculator = () => {
  const { t, i18n } = useTranslation();
  const [principal, setPrincipal] = useState('1000000');
  const [rate, setRate] = useState('8.5');
  const [years, setYears] = useState('20');
  const [result, setResult] = useState<EmiResult | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = calculateEmi({
      principal: Number(principal),
      rate: Number(rate),
      years: Number(years),
    });
    setResult(res);
  };

  const handleAiExplain = async () => {
    if (!result) return;
    setIsModalOpen(true);
    setIsAiLoading(true);
    try {
      const response = await getAiExplanation({
        promptType: 'explain_calculator_result',
        calcResult: {
          calculator: 'Loan EMI',
          inputs: { principal, rate, years },
          outputs: result,
        },
        lang: i18n.language,
      });
      setAiContent(response.text);
    } catch (error) {
      setAiContent('Sorry, our AI sensei is unavailable right now. Please try again later.');
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-bold mb-4">{t('tools.emi.title')}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label={t('tools.emi.principal')} type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} required />
          <Input label={t('tools.emi.rate')} type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} required />
          <Input label={t('tools.emi.years')} type="number" value={years} onChange={(e) => setYears(e.target.value)} required />
          <div className="md:col-span-2">
            <Button type="submit" className="w-full">{t('tools.calculate')}</Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg">
            <h4 className="text-lg font-bold mb-2">{t('tools.results')}</h4>
            <div className="space-y-2">
              <p>{t('tools.emi.monthly_emi')}: <span className="font-bold text-primary">{result.monthlyEmi.toLocaleString()}</span></p>
              <p>{t('tools.emi.total_interest')}: <span className="font-bold text-red-500">{result.totalInterest.toLocaleString()}</span></p>
              <p>{t('tools.emi.total_payable')}: <span className="font-bold">{result.totalPayable.toLocaleString()}</span></p>
            </div>
            <Button variant="secondary" className="mt-4 w-full" onClick={handleAiExplain} disabled={isAiLoading}>
              {isAiLoading ? <Loader2 className="animate-spin" /> : t('explain_result_ai')}
            </Button>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="AI Sensei's Explanation">
        {isAiLoading ? (
          <div className="flex justify-center items-center h-48"><Loader2 className="animate-spin h-12 w-12 text-primary" /></div>
        ) : (
          <div className="prose dark:prose-invert max-w-none">
            {aiContent.split('\n').map((p, i) => <p key={i}>{p}</p>)}
          </div>
        )}
      </Modal>
    </>
  );
};

export default LoanEmiCalculator;
