import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { checkHealth } from '../../api/internal';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Loader2, ShieldCheck, ShieldX } from 'lucide-react';

const HealthCheckPage = () => {
  const { t } = useTranslation();
  const [token, setToken] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    const res = await checkHealth(token);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">Admin Health Check</h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        Enter the admin health token to check the status of the backend services.
      </p>

      <form onSubmit={handleSubmit} className="flex items-end gap-4">
        <div className="flex-grow">
          <Input
            label="Admin Token"
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
            placeholder="Paste your token here"
          />
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? <Loader2 className="animate-spin" /> : 'Check Status'}
        </Button>
      </form>

      {result && (
        <div className="mt-8 p-6 rounded-lg bg-white dark:bg-gray-800 shadow-md">
          <h2 className="text-xl font-bold mb-4">Health Check Result</h2>
          {result.status === 'ok' ? (
            <div className="flex items-center gap-4 text-green-500">
              <ShieldCheck size={48} />
              <div>
                <p className="font-bold text-lg">Success!</p>
                <p>{result.message}</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-4 text-red-500">
              <ShieldX size={48} />
              <div>
                <p className="font-bold text-lg">Error</p>
                <p>{result.message || 'An unknown error occurred.'}</p>
              </div>
            </div>
          )}
          <pre className="mt-4 p-4 bg-gray-100 dark:bg-gray-900 rounded text-xs overflow-x-auto">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default HealthCheckPage;
