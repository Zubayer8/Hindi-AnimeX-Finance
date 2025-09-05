import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getTopCoins, Coin } from '../api/coingecko';
import { getStockData } from '../api/internal';
import { getFxRates, FxData } from '../api/exchangerate';
import { MarketTile } from '../components/ui/MarketTile';
import { Button } from '../components/ui/Button';
import { Loader2, TrendingUp, TrendingDown, Landmark, Coins } from 'lucide-react';

const MarketMascot = ({ sentiment }: { sentiment: 'positive' | 'negative' | 'neutral' }) => {
    const mascotMap = {
        positive: '/illustrations/mascot-positive.svg',
        negative: '/illustrations/mascot-serious.svg',
        neutral: '/illustrations/mascot-neutral.svg',
    };
    return <img src={mascotMap[sentiment]} alt="Market sentiment mascot" className="w-32 h-32 mx-auto transition-opacity duration-500" />;
};

const HomePage = () => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [topCoins, setTopCoins] = useState<Coin[]>([]);
  const [stockData, setStockData] = useState<any>({});
  const [fxRates, setFxRates] = useState<FxData | null>(null);

  const marketSentiment = parseFloat(stockData.SPY?.change) >= 0 ? 'positive' : 'negative';

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const stockSymbols = ['SPY', 'INDA', 'GLD', 'SLV'];

      const results = await Promise.allSettled([
        getTopCoins(5),
        getFxRates('USD', 'INR,JPY,CNY,KRW'),
        ...stockSymbols.map(symbol => getStockData(symbol))
      ]);

      const [coinsResult, fxResult, ...stockResults] = results;

      if (coinsResult.status === 'fulfilled') setTopCoins(coinsResult.value);
      if (fxResult.status === 'fulfilled') setFxRates(fxResult.value);

      stockResults.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          const quote = result.value['Global Quote'];
          if (quote) {
            setStockData(prev => ({
              ...prev,
              [stockSymbols[index]]: {
                price: parseFloat(quote['05. price']),
                change: parseFloat(quote['09. change']),
                changePercent: quote['10. change percent'].replace('%', ''),
              }
            }));
          }
        }
      });

      if (results.some(r => r.status === 'rejected')) {
          setError('Some market data could not be loaded. The information may be incomplete.');
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const renderStockTile = (symbol: string, name: string, icon: React.ReactNode) => {
      const data = stockData[symbol];
      if (!data) return null;
      return (
        <MarketTile
            title={`${name} (${symbol})`}
            value={`$${data.price.toFixed(2)}`}
            change={`${data.change.toFixed(2)} (${data.changePercent}%)`}
            isPositive={data.change >= 0}
            icon={icon}
        />
      )
  }

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin h-12 w-12 text-primary" /></div>;
  }

  return (
    <div className="space-y-8">
      <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
        <MarketMascot sentiment={stockData.SPY ? marketSentiment : 'neutral'} />
        <h1 className="text-4xl font-bold mt-4">{t('welcome')}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mt-2">{t('tagline')}</p>
        <Button variant="primary" className="mt-6">{t('ai_market_summary_cta')}</Button>
      </div>

      {error && <p className="text-red-500 text-center p-2 bg-red-100 dark:bg-red-900 rounded-md">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {topCoins.slice(0, 2).map(coin => (
            <MarketTile key={coin.id} title={coin.name} value={`$${coin.current_price.toLocaleString()}`} change={`${coin.price_change_percentage_24h.toFixed(2)}%`} isPositive={coin.price_change_percentage_24h >= 0} icon={<img src={coin.image} alt={coin.name} className="w-8 h-8"/>} />
        ))}
        {renderStockTile('SPY', 'S&P 500', <TrendingUp className="w-8 h-8 text-blue-500"/>)}
        {renderStockTile('INDA', 'Nifty 50', <Landmark className="w-8 h-8 text-orange-500"/>)}
        {renderStockTile('GLD', 'Gold', <Coins className="w-8 h-8 text-yellow-500"/>)}
        {renderStockTile('SLV', 'Silver', <Coins className="w-8 h-8 text-gray-400"/>)}
        {fxRates && <MarketTile title="USD/INR" value={`₹${fxRates.rates.INR.toFixed(2)}`} change="" isPositive={true} icon={<Landmark className="w-8 h-8 text-green-500"/>} />}
        {topCoins.length > 2 && <MarketTile key={topCoins[2].id} title={topCoins[2].name} value={`$${topCoins[2].current_price.toLocaleString()}`} change={`${topCoins[2].price_change_percentage_24h.toFixed(2)}%`} isPositive={topCoins[2].price_change_percentage_24h >= 0} icon={<img src={topCoins[2].image} alt={topCoins[2].name} className="w-8 h-8"/>} />}
      </div>
    </div>
  );
};

export default HomePage;
