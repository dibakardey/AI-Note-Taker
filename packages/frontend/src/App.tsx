import React, { useEffect, useState } from 'react';

type Note = { id: string; title: string; content: string; createdAt: string };

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    fetch('/api/notes').then((r) => r.json()).then(setNotes).catch(() => setNotes([]));
  }, []);

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, content }) });
    const note = await res.json();
    setNotes((s) => [note, ...s]);
    setTitle('');
    setContent('');
  }

  async function summarize(note: Note) {
    const res = await fetch('/api/summarize', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: note.content }) });
    const { summary } = await res.json();
    setSummary(summary);
  }

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1>AI Note Taker</h1>
      <form onSubmit={addNote} style={{ marginBottom: 16 }}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} style={{ width: '100%', padding: 8, marginBottom: 8 }} />
        <textarea placeholder="Write a note..." value={content} onChange={(e) => setContent(e.target.value)} style={{ width: '100%', padding: 8, height: 120 }} />
        <div style={{ marginTop: 8 }}>
          <button type="submit">Add note</button>
        </div>
      </form>

      <section>
        <h2>Notes</h2>
        {notes.length === 0 && <p>No notes yet.</p>}
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {notes.map((n) => (
            <li key={n.id} style={{ border: '1px solid #eee', padding: 12, marginBottom: 8 }}>
              <strong>{n.title || 'Untitled'}</strong>
              <p style={{ whiteSpace: 'pre-wrap' }}>{n.content}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => summarize(n)}>Summarize</button>
                <small style={{ color: '#666' }}>{new Date(n.createdAt).toLocaleString()}</small>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {summary && (
        <section style={{ marginTop: 24 }}>
          <h2>Summary</h2>
          <p style={{ whiteSpace: 'pre-wrap' }}>{summary}</p>
        </section>
      )}
    </div>
  );
}
