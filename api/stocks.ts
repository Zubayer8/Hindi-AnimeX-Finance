import type { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';
import NodeCache from 'node-cache';

// The cache needs to be instantiated outside the handler to persist across requests
const stockCache = new NodeCache({ stdTTL: 600 }); // 10 minute cache

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  const symbol = request.query.symbol as string;

  if (!symbol) {
    return response.status(400).json({ message: 'Missing required query parameter: symbol' });
  }

  const cachedData = stockCache.get(symbol);
  if (cachedData) {
    console.log(`[Stocks] Cache hit for symbol: ${symbol}`);
    response.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600');
    return response.status(200).json(cachedData);
  }

  console.log(`[Stocks] Cache miss for symbol: ${symbol}`);

  const apiKey = process.env.ALPHA_VANTAGE_KEY;
  if (!apiKey || apiKey === 'YOUR_ALPHA_VANTAGE_KEY_HERE') {
    console.warn('[Stocks] Alpha Vantage API key is not configured.');
    return response.status(503).json({
        message: 'Service is temporarily unavailable. Stock data is not configured.',
        "Global Quote": {
            "01. symbol": symbol,
            "05. price": "N/A",
            "09. change": "N/A"
        }
    });
  }

  const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;

  try {
    const apiResponse = await axios.get(url);
    const data = apiResponse.data;

    if (data['Error Message'] || !data['Global Quote'] || Object.keys(data['Global Quote']).length === 0) {
      console.error(`[Stocks] Invalid data for symbol ${symbol}:`, data);
      throw new Error(`Invalid or empty data received for symbol: ${symbol}`);
    }

    if (data['Note'] && data['Note'].includes('rate limit')) {
        console.warn(`[Stocks] Alpha Vantage rate limit reached for symbol: ${symbol}`);
        return response.status(429).json({ message: 'Rate limit reached. Please try again later.' });
    }

    stockCache.set(symbol, data);
    response.setHeader('Cache-Control', 'public, max-age=300, s-maxage=600');
    return response.status(200).json(data);

  } catch (error) {
    console.error(`[Stocks] Error fetching data for symbol ${symbol}:`, error);
    return response.status(500).json({ message: 'Failed to fetch stock data.' });
  }
}
