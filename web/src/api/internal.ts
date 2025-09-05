import axios from 'axios';

// The base URL will be the current host, and Vite's proxy will handle it in development.
// In production, it will correctly point to the same domain.
const internalApiClient = axios.create({
  baseURL: '/functions',
});

/**
 * Fetches stock data from our own backend proxy.
 * @param symbol - The stock symbol (e.g., 'IBM', 'GLD').
 */
export const getStockData = async (symbol: string) => {
  try {
    const response = await internalApiClient.get('/stocks', {
      params: { symbol },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching internal stock data for ${symbol}:`, error);
    throw error;
  }
};

/**
 * Pings the backend health check endpoint with an admin token.
 * @param token - The admin health token.
 */
export const checkHealth = async (token: string) => {
  try {
    const response = await internalApiClient.get('/health', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    // Return the error response from the server if available
    if (error.response) {
      return error.response.data;
    }
    throw error;
  }
};

/**
 * Fetches an AI explanation from our own backend proxy.
 * @param payload - The request body for the AI function.
 */
export const getAiExplanation = async (payload: {
  promptType: string;
  instrument?: string;
  calcResult?: any;
  lang: string;
  voicePreset?: string;
}) => {
  try {
    const response = await internalApiClient.post('/ai/explain', payload);
    return response.data;
  } catch (error) {
    console.error('Error fetching AI explanation:', error);
    throw error;
  }
};
