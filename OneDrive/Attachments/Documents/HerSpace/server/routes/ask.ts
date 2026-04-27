import { Router, Request, Response } from 'express';
import { GoogleGenerativeAI } from '@google/generative-ai';

const router = Router();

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

interface ChatMessage {
  role: 'user' | 'model';
  parts: string;
}

/** Attempt a Gemini request, retrying up to maxRetries times on 503 (overloaded). */
async function askWithRetry(
  apiKey: string,
  modelName: string,
  messages: ChatMessage[],
  maxRetries = 3
): Promise<string> {
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: modelName,
    systemInstruction: SYSTEM_PROMPT,
  });

  const history = messages.slice(0, -1).map((m) => ({
    role: m.role,
    parts: [{ text: m.parts }],
  }));

  let attempt = 0;
  while (attempt <= maxRetries) {
    try {
      const chat = model.startChat({ history });
      const last = messages[messages.length - 1];
      const result = await chat.sendMessage(last.parts);
      return result.response.text();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      const is503 = msg.includes('503') || msg.includes('Service Unavailable') || msg.includes('high demand');
      if (is503 && attempt < maxRetries) {
        const delay = 2000 * (attempt + 1); // 2s, 4s, 6s
        console.warn(`Gemini 503 on attempt ${attempt + 1}, retrying in ${delay}ms…`);
        await new Promise(resolve => setTimeout(resolve, delay));
        attempt++;
      } else {
        throw err;
      }
    }
  }
  throw new Error('Max retries exceeded');
}

router.post('/ask', async (req: Request, res: Response) => {
  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'AI service is not configured. Please add GEMINI_API_KEY to your .env file.',
    });
    return;
  }

  const { messages } = req.body as { messages: ChatMessage[] };

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: 'messages array is required' });
    return;
  }

  try {
    const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const reply = await askWithRetry(process.env.GEMINI_API_KEY, modelName, messages);
    res.json({ reply });
  } catch (err: unknown) {
    console.error('Gemini API error:', err);
    const raw = err instanceof Error ? err.message : String(err);

    // Return user-friendly messages for known error types
    if (raw.includes('429') || raw.includes('quota')) {
      res.status(429).json({
        error: 'The AI is very busy right now. Please wait a minute and try again.',
      });
    } else if (raw.includes('503') || raw.includes('Service Unavailable')) {
      res.status(503).json({
        error: 'The AI service is temporarily unavailable. Please try again in a few moments.',
      });
    } else {
      res.status(500).json({ error: 'Something went wrong. Please try again.' });
    }
  }
});

export default router;
