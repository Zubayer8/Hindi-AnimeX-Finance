import axios from 'axios';

const API_BASE_URL = 'https://api.exchangerate.host';

export interface FxRates {
  [key: string]: number;
}

export interface FxData {
  base: string;
  date: string;
  rates: FxRates;
}

/**
 * Fetches the latest foreign exchange rates for a given base currency.
 * @param base - The base currency code (e.g., 'USD').
 * @param symbols - A comma-separated string of currency codes to fetch (e.g., 'INR,JPY,CNY,KRW').
 */
export const getFxRates = async (base = 'USD', symbols: string): Promise<FxData> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/latest`, {
      params: {
        base,
        symbols,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching FX rates from ExchangeRate.host:', error);
    throw error;
  }
};
