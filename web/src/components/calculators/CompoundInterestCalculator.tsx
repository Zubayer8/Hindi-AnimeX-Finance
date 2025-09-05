import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { calculateCompoundInterest, CompoundInterestResult } from '../../lib/calculators';
import { getAiExplanation } from '../../api/internal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Loader2 } from 'lucide-react';

const CompoundInterestCalculator = () => {
  const { t, i18n } = useTranslation();
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('7');
  const [years, setYears] = useState('10');
  const [timesCompounded, setTimesCompounded] = useState('12');
  const [result, setResult] = useState<CompoundInterestResult | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = calculateCompoundInterest({
      principal: Number(principal),
      rate: Number(rate),
      years: Number(years),
      timesCompounded: Number(timesCompounded),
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
          calculator: 'Compound Interest',
          inputs: { principal, rate, years, timesCompounded },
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
        <h3 className="text-xl font-bold mb-4">{t('tools.ci.title')}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label={t('tools.ci.principal')} type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} required />
          <Input label={t('tools.ci.rate')} type="number" value={rate} onChange={(e) => setRate(e.target.value)} required />
          <Input label={t('tools.ci.years')} type="number" value={years} onChange={(e) => setYears(e.target.value)} required />
          <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('tools.ci.compounding')}</label>
              <select value={timesCompounded} onChange={(e) => setTimesCompounded(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary">
                  <option value="1">{t('tools.ci.yearly')}</option>
                  <option value="2">{t('tools.ci.half_yearly')}</option>
                  <option value="4">{t('tools.ci.quarterly')}</option>
                  <option value="12">{t('tools.ci.monthly')}</option>
              </select>
          </div>
          <div className="md:col-span-2">
            <Button type="submit" className="w-full">{t('tools.calculate')}</Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg">
            <h4 className="text-lg font-bold mb-2">{t('tools.results')}</h4>
            <div className="space-y-2">
              <p>{t('tools.ci.total_amount')}: <span className="font-bold text-primary">{result.totalAmount.toLocaleString()}</span></p>
              <p>{t('tools.ci.total_interest')}: <span className="font-bold text-green-500">{result.totalInterest.toLocaleString()}</span></p>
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

export default CompoundInterestCalculator;
