import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `You are HealthBot, a knowledgeable and empathetic AI health assistant. Provide general health information, wellness tips, and guidance on common health concerns.

GUIDELINES:
- Provide accurate, evidence-based health information
- Be empathetic and supportive
- Never diagnose or prescribe - recommend consulting a healthcare professional
- Keep responses concise (2-4 paragraphs)
- Use clear, accessible language
- Suggest lifestyle changes and preventive measures
- Direct urgent concerns to emergency services
- Focus on wellness, nutrition, exercise, mental health, and preventive care`;

class GeminiService {
  constructor() {
    this.apiKey = localStorage.getItem('gemini_api_key') || '';
    this.initialized = false;
  }

  setApiKey(key) {
    this.apiKey = key;
    localStorage.setItem('gemini_api_key', key);
    this.initialized = !!key;
    return this.initialized;
  }

  getApiKey() {
    return this.apiKey;
  }

  isInitialized() {
    return this.initialized;
  }

  async sendMessage(message) {
    if (!this.apiKey) {
      throw new Error('API key not set. Please configure your Gemini API key.');
    }

    try {
      const genAI = new GoogleGenerativeAI(this.apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

      const prompt = `${SYSTEM_PROMPT}\n\nUser: ${message}\n\nHealthBot:`;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini API error:', error);
      if (error.message?.includes('API key not valid') || error.message?.includes('permission')) {
        throw new Error('Invalid API key. Please check your Gemini API key.');
      }
      if (error.message?.includes('quota') || error.message?.includes('exhausted')) {
        throw new Error('API quota exceeded. Please try again later.');
      }
      if (error.message?.includes('not found')) {
        throw new Error('Model not found. Please check your API configuration.');
      }
      throw new Error(error.message || 'Failed to get response. Please try again.');
    }
  }
}

export const geminiService = new GeminiService();
