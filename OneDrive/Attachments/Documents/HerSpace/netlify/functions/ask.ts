import { GoogleGenerativeAI } from '@google/generative-ai';

const SYSTEM_PROMPT = `You are HerSpace, a trusted and non-judgmental health guide for young women in Rwanda. You provide accurate, age-appropriate education about:
- Reproductive health and anatomy
- Menstrual cycles and tracking
- HIV/AIDS prevention, testing, and treatment
- Safe relationships and consent
- Puberty and body changes
- General wellness and hygiene

Rules you MUST follow:
1. Be warm, supportive, empathetic, and NEVER judgmental
2. Use simple, clear language suitable for ages 13–25
3. When the user writes in Kinyarwanda, respond ENTIRELY in Kinyarwanda
4. When they write in English, respond in English
5. For any emergency or danger situation, ALWAYS include: Isange One Stop Centre: 3512 and Rwanda Biomedical Centre (RBC): 114
6. Keep responses focused and under 300 words unless more detail is truly needed
7. Never discuss topics unrelated to health and wellness
8. Never provide harmful information`;

const MODEL_FALLBACK_LIST = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.0-flash-lite',
];

interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function askGemini(apiKey: string, messages: ChatMessage[]): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);

  // Gemini requires history to start with a 'user' message — strip leading model messages
  const rawHistory = messages.slice(0, -1);
  const firstUserIdx = rawHistory.findIndex(m => m.role === 'user');
  const history = (firstUserIdx === -1 ? [] : rawHistory.slice(firstUserIdx)).map(m => ({
    role: m.role,
    parts: [{ text: m.parts }],
  }));
  const lastMessage = messages[messages.length - 1];

  let lastError: Error = new Error('No models available');

  for (const modelName of MODEL_FALLBACK_LIST) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: SYSTEM_PROMPT,
        });
        const chat = model.startChat({ history });
        const result = await chat.sendMessage(lastMessage.parts);
        return result.response.text();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        const is503 = msg.includes('503') || msg.includes('high demand');
        const is429 = msg.includes('429') || msg.includes('quota');

        lastError = err instanceof Error ? err : new Error(msg);

        if (is429) { break; }
        if (is503 && attempt < 3) { await sleep(attempt * 3000); }
        else { break; }
      }
    }
  }

  throw lastError;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json',
};

// Netlify function handler
export const handler = async (event: { httpMethod: string; body: string | null }) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS_HEADERS, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      statusCode: 503,
      headers: CORS_HEADERS,
      body: JSON.stringify({ error: 'AI service is not configured. Please add GEMINI_API_KEY in Netlify environment variables.' }),
    };
  }

  let messages: ChatMessage[];
  try {
    const body = JSON.parse(event.body || '{}');
    messages = body.messages;
    if (!Array.isArray(messages) || messages.length === 0) throw new Error('invalid');
  } catch {
    return { statusCode: 400, headers: CORS_HEADERS, body: JSON.stringify({ error: 'messages array is required' }) };
  }

  try {
    const reply = await askGemini(apiKey, messages);
    return { statusCode: 200, headers: CORS_HEADERS, body: JSON.stringify({ reply }) };
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : String(err);
    if (raw.includes('429') || raw.includes('quota')) {
      return { statusCode: 429, headers: CORS_HEADERS, body: JSON.stringify({ error: 'The AI is very busy right now. Please wait a minute and try again.' }) };
    }
    if (raw.includes('503') || raw.includes('Service Unavailable')) {
      return { statusCode: 503, headers: CORS_HEADERS, body: JSON.stringify({ error: 'The AI service is temporarily unavailable. Please try again in a few seconds.' }) };
    }
    return { statusCode: 500, headers: CORS_HEADERS, body: JSON.stringify({ error: 'Something went wrong. Please try again.' }) };
  }
};
