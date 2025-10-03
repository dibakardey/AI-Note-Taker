import { http, HttpResponse } from 'msw';

const notes: any[] = [];

export const handlers = [
  http.get('/api/notes', () => {
    return HttpResponse.json(notes);
  }),
  http.post('/api/notes', async ({ request }) => {
    const note = await request.json();
    notes.unshift({ ...note, id: Date.now().toString(), createdAt: new Date().toISOString() });
    return HttpResponse.json(notes[0], { status: 201 });
  }),
  http.post('/api/summarize', async ({ request }) => {
    const { text } = await request.json();
    return HttpResponse.json({ summary: text.split('.')[0] });
  })
];