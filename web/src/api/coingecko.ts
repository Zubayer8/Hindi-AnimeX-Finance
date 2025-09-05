import axios from 'axios';

const API_BASE_URL = 'https://api.coingecko.com/api/v3';

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  sparkline_in_7d: {
    price: number[];
  };
}

export const getTopCoins = async (limit = 100): Promise<Coin[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page: limit,
        page: 1,
        sparkline: true,
        price_change_percentage: '24h',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching top coins from CoinGecko:', error);
    throw error;
  }
};

export const searchCoins = async (query: string): Promise<Coin[]> => {
    if (!query) return [];
    try {
        const response = await axios.get(`${API_BASE_URL}/search`, {
            params: { query },
        });
        // The search endpoint returns a different structure, we only need the coins array
        return response.data.coins;
    } catch (error) {
        console.error('Error searching coins from CoinGecko:', error);
        throw error;
    }
};
