import { describe, it, expect, vi, beforeEach } from 'vitest';

// What chatWithLuby hands the model: the history and the message it sends.
const created: Array<{ history: Array<{ role: string; parts: Array<{ text: string }> }> }> = [];
const sent: string[] = [];

vi.mock('@google/genai', () => ({
  Type: {},
  GoogleGenAI: class {
    chats = {
      create: (opts: any) => {
        created.push(opts);
        // Mirrors @google/genai 1.x: sendMessage(params) reads params.message.
        return { sendMessage: async (params: { message: string }) => { sent.push(params.message); return { text: 'reply' }; } };
      },
    };
  },
}));

process.env.GEMINI_API_KEY = 'test-not-a-key';
const { chatWithLuby } = await import('../../src/services/gemini');

const stats = { calories: 0, protein: 0, fiber: 0, sugar: 0, water: 0, movementMinutes: 0 };
const turns = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ role: i % 2 === 0 ? 'user' : 'assistant', content: `m${i}` }));

describe('chatWithLuby history', () => {
  beforeEach(() => { created.length = 0; sent.length = 0; });

  it('sends a short conversation whole, the last message once', async () => {
    await chatWithLuby(turns(3), stats);
    expect(created[0].history.map(h => h.parts[0].text)).toEqual(['m0', 'm1']);
    expect(created[0].history.map(h => h.role)).toEqual(['user', 'model']);
    expect(sent).toEqual(['m2']);
  });

  it('keeps at most the last 20 messages, starting on a user turn', async () => {
    // 41 messages: the last 20 begin on an assistant turn (m21), which is dropped.
    await chatWithLuby(turns(41), stats);
    const history = created[0].history;
    expect(history.length).toBe(18);
    expect(history[0].role).toBe('user');
    expect(history[0].parts[0].text).toBe('m22');
    expect(sent).toEqual(['m40']);
  });
});
