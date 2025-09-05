import { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Tabs } from '../components/ui/Tabs';
import { getTopCoins, Coin } from '../api/coingecko';
import SparklineChart from '../components/ui/SparklineChart';
import { Input } from '../components/ui/Input';
import { Loader2 } from 'lucide-react';

const CryptoMarket = () => {
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    getTopCoins(100).then(data => {
      setCoins(data);
      setLoading(false);
    });
  }, []);

  const filteredCoins = useMemo(() => {
    return coins.filter(coin =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
    );
  }, [coins, search]);

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin h-12 w-12 text-primary" /></div>;
  }

  return (
    <div>
      <Input
        label="Search Coins"
        placeholder="e.g. Bitcoin or BTC"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="mb-6"
      />
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Coin</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">24h %</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Market Cap</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">7d Chart</th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {filteredCoins.map((coin, index) => (
              <tr key={coin.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{index + 1}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex items-center">
                  <img src={coin.image} alt={coin.name} className="w-6 h-6 mr-2" />
                  {coin.name} <span className="text-gray-500 ml-2">{coin.symbol.toUpperCase()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">${coin.current_price.toLocaleString()}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm ${coin.price_change_percentage_24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">${coin.market_cap.toLocaleString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <SparklineChart data={coin.sparkline_in_7d.price.map(p => ({price: p}))} isPositive={coin.price_change_percentage_24h >= 0} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


const MarketsPage = () => {
  const { t } = useTranslation();

  const tabs = [
    { label: 'Cryptocurrencies', content: <CryptoMarket /> },
    { label: 'Stocks', content: <div>Stocks content coming soon...</div> },
    { label: 'Forex', content: <div>Forex content coming soon...</div> },
    { label: 'Metals', content: <div>Metals content coming soon...</div> },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">{t('markets')}</h1>
      <Tabs tabs={tabs} />
    </div>
  );
};

export default MarketsPage;
