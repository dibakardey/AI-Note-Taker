import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Load environment variables from .env file at the monorepo root
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const app = express();
app.use(express.json());

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;
// Resolve store path relative to this file so tests importing the app write to the
// intended `packages/backend/store.json` file regardless of process.cwd().
const STORE_PATH = path.resolve(__dirname, '..', 'store.json');

function readStore() {
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    return { notes: [] };
  }
}

function writeStore(data: any) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

app.get('/api/notes', (req: Request, res: Response) => {
  const store = readStore();
  res.json(store.notes || []);
});

app.post('/api/notes', (req: Request, res: Response) => {
  const { title, content } = req.body;
  if (!content) return res.status(400).json({ error: 'content required' });
  const store = readStore();
  const note = { id: Date.now().toString(), title: title || '', content, createdAt: new Date().toISOString() };
  store.notes = store.notes || [];
  store.notes.unshift(note);
  try {
    writeStore(store);
    res.status(201).json(note);
  } catch (err) {
    console.error('writeStore error', err);
    res.status(500).json({ error: 'failed to write store', detail: String(err) });
  }
});

app.post('/api/summarize', async (req: Request, res: Response) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'text required' });
  
  try {
    const completion = await openai.chat.completions.create({
      messages: [
        { role: 'system', content: 'You are a helpful assistant that creates concise summaries of text. Keep summaries under 200 characters while preserving key information.' },
        { role: 'user', content: `Please summarize the following text:\n${text}` }
      ],
      model: 'gpt-3.5-turbo',
    });

    const summary = completion.choices[0]?.message?.content || '';
    res.json({ summary });
  } catch (error) {
    console.error('OpenAI API error:', error);
    res.status(500).json({ error: 'Failed to generate summary', detail: String(error) });
  }
});

// Export the app for testing. Start the listener only when this file is run directly.
export default app;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}
