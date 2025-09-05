import type { VercelRequest, VercelResponse } from '@vercel/node';
import axios from 'axios';
import NodeCache from 'node-cache';

// Instantiate caches outside the handler to persist across function invocations
const aiResponseCache = new NodeCache({ stdTTL: 300 });
const rateLimitCache = new NodeCache({ stdTTL: 60 });

const MAX_REQUESTS_PER_MINUTE = 10;

const generatePrompt = (body: any): string => {
  const { promptType, instrument, calcResult, lang, voicePreset = 'a friendly and helpful anime character' } = body;
  const languageInstruction = `Please respond in the following language: ${lang}.`;
  switch (promptType) {
    case 'market_summary':
      return `Create a short, engaging market summary (about 150 words) in the persona of ${voicePreset}. Cover the general sentiment of the crypto and stock markets. ${languageInstruction}`;
    case 'explain_instrument':
      return `In the persona of ${voicePreset}, explain what ${instrument} is to a complete beginner in finance (around 300-400 words). Make it fun and easy to understand, maybe using an analogy. ${languageInstruction}`;
    case 'explain_calculator_result':
      return `In the persona of ${voicePreset}, explain this financial calculation result in a simple, encouraging anime-style story. The calculation result is: ${JSON.stringify(calcResult)}. Focus on what the result means for the user's future goals. ${languageInstruction}`;
    case 'learn_topic':
      return `In the persona of ${voicePreset}, give a 300-600 word explanation of the financial topic: "${instrument}". Make it engaging and easy for a beginner to understand. ${languageInstruction}`;
    default:
      throw new Error('Invalid prompt type');
  }
};

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  if (request.method !== 'POST') {
    return response.status(405).json({ message: 'Only POST requests are allowed' });
  }

  const ip = (request.headers['x-forwarded-for'] || request.socket.remoteAddress) as string;
  const requests = (rateLimitCache.get<number>(ip) || 0) + 1;
  rateLimitCache.set(ip, requests);

  if (requests > MAX_REQUESTS_PER_MINUTE) {
    return response.status(429).json({ status: 'error', message: 'Too many requests. Please try again in a minute.' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
    console.error('[AI] OpenAI API key is not configured.');
    return response.status(503).json({
      status: 'error',
      message: 'Service is temporarily unavailable. AI features are not configured.',
      text: 'The AI sensei is currently meditating. Please check back later!',
      lang: request.body.lang || 'en',
    });
  }

  const cacheKey = JSON.stringify(request.body);
  const cachedResponse = aiResponseCache.get(cacheKey);
  if (cachedResponse) {
    console.log(`[AI] Cache hit for prompt: ${cacheKey}`);
    response.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
    return response.status(200).json(cachedResponse);
  }

  console.log(`[AI] Cache miss for prompt: ${cacheKey}`);

  try {
    const prompt = generatePrompt(request.body);
    const lang = request.body.lang || 'en';

    const apiResponse = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        max_tokens: 600,
      },
      { headers: { 'Authorization': `Bearer ${apiKey}`, 'Content-Type': 'application/json' } }
    );

    const aiText = apiResponse.data.choices[0]?.message?.content?.trim();
    if (!aiText) throw new Error('Empty response from AI');

    const result = { text: aiText, lang };
    aiResponseCache.set(cacheKey, result);

    response.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300');
    return response.status(200).json(result);

  } catch (error: any) {
    console.error('[AI] Error calling OpenAI API:', error.response?.data || error.message);
    return response.status(500).json({ status: 'error', message: 'Failed to get a response from the AI.' });
  }
}
