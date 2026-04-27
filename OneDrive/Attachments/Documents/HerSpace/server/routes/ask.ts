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

// Models tried in order — if the first is busy/quota-exceeded, try the next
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

  // Gemini requires history to start with a 'user' message.
  // Strip any leading 'model' messages (e.g. the UI welcome message).
  const rawHistory = messages.slice(0, -1);
  const firstUserIdx = rawHistory.findIndex(m => m.role === 'user');
  const history = (firstUserIdx === -1 ? [] : rawHistory.slice(firstUserIdx)).map(m => ({
    role: m.role,
    parts: [{ text: m.parts }],
  }));
  const lastMessage = messages[messages.length - 1];

  let lastError: Error = new Error('No models available');

  for (const modelName of MODEL_FALLBACK_LIST) {
    // Try each model up to 3 times on 503
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: SYSTEM_PROMPT,
        });
        const chat = model.startChat({ history });
        const result = await chat.sendMessage(lastMessage.parts);
        console.log(`[HerSpace] replied via ${modelName} (attempt ${attempt})`);
        return result.response.text();
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        const is503 = msg.includes('503') || msg.includes('Service Unavailable') || msg.includes('high demand');
        const is429 = msg.includes('429') || msg.includes('quota');

        lastError = err instanceof Error ? err : new Error(msg);

        if (is429) {
          // Quota exhausted on this model — skip to next model immediately
          console.warn(`[HerSpace] quota exceeded on ${modelName}, trying next model`);
          break;
        } else if (is503 && attempt < 3) {
          const delay = attempt * 3000;
          console.warn(`[HerSpace] ${modelName} busy (attempt ${attempt}), retrying in ${delay}ms…`);
          await sleep(delay);
        } else {
          // Non-retryable error or max retries reached
          console.warn(`[HerSpace] ${modelName} failed: ${msg.slice(0, 80)}`);
          break;
        }
      }
    }
  }

  throw lastError;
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
    const reply = await askGemini(process.env.GEMINI_API_KEY, messages);
    res.json({ reply });
  } catch (err: unknown) {
    const raw = err instanceof Error ? err.message : String(err);
    console.error('[HerSpace] All models failed:', raw.slice(0, 200));

    if (raw.includes('429') || raw.includes('quota')) {
      res.status(429).json({
        error: 'The AI is very busy right now. Please wait a minute and try again.',
      });
    } else if (raw.includes('503') || raw.includes('Service Unavailable')) {
      res.status(503).json({
        error: 'The AI service is temporarily unavailable. Please try again in a few seconds.',
      });
    } else {
      res.status(500).json({
        error: 'Something went wrong. Please try again.',
      });
    }
  }
});

export default router;
