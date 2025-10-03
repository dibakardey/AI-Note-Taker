import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from './index';

describe('backend API', () => {
  it('GET /api/notes returns array', async () => {
    const res = await request(app).get('/api/notes');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /api/notes requires content', async () => {
    const res = await request(app).post('/api/notes').send({ title: 'x' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('POST /api/notes creates note', async () => {
    const res = await request(app).post('/api/notes').send({ title: 't', content: 'hello' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.content).toBe('hello');
  });

  it('POST /api/summarize requires text', async () => {
    const res = await request(app).post('/api/summarize').send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('POST /api/summarize returns summary', async () => {
    const res = await request(app)
      .post('/api/summarize')
      .send({ text: 'Hello world. This is a test. Third sentence.' });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('summary');
    expect(typeof res.body.summary).toBe('string');
  });
});
