import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { calculateCryptoPl, CryptoPlResult } from '../../lib/calculators';
import { getAiExplanation } from '../../api/internal';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { Loader2 } from 'lucide-react';

const CryptoPlCalculator = () => {
  const { t, i18n } = useTranslation();
  const [investment, setInvestment] = useState('1000');
  const [finalValue, setFinalValue] = useState('1500');
  const [result, setResult] = useState<CryptoPlResult | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = calculateCryptoPl({
      investment: Number(investment),
      finalValue: Number(finalValue),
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
          calculator: 'Crypto P/L',
          inputs: { investment, finalValue },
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
        <h3 className="text-xl font-bold mb-4">{t('tools.pl.title')}</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label={t('tools.pl.investment')} type="number" value={investment} onChange={(e) => setInvestment(e.target.value)} required />
          <Input label={t('tools.pl.final_value')} type="number" value={finalValue} onChange={(e) => setFinalValue(e.target.value)} required />
          <div className="md:col-span-2">
            <Button type="submit" className="w-full">{t('tools.calculate')}</Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg">
            <h4 className="text-lg font-bold mb-2">{t('tools.results')}</h4>
            <div className="space-y-2">
              <p>{t('tools.pl.profit_loss')}: <span className={`font-bold ${result.profitLoss >= 0 ? 'text-green-500' : 'text-red-500'}`}>{result.profitLoss.toLocaleString()}</span></p>
              <p>{t('tools.pl.percentage_change')}: <span className={`font-bold ${result.percentageChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>{result.percentageChange.toFixed(2)}%</span></p>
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

export default CryptoPlCalculator;
