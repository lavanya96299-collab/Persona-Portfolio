import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../server.js';
import { connectDatabase } from '../config/db.js';
import Contact from '../models/Contact.js';

let mongoServer;
let httpServer;
let baseUrl;

test.before(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await connectDatabase(uri);

  const app = createApp();
  await new Promise((resolve) => {
    httpServer = app.listen(0, '127.0.0.1', () => {
      const { port } = httpServer.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (httpServer) {
    await new Promise((resolve) => httpServer.close(resolve));
  }
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

test('GET /api/health returns connected status', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  const data = await res.json();

  assert.equal(res.status, 200);
  assert.equal(data.success, true);
  assert.equal(data.database, 'connected');
});

test('POST /api/contact rejects empty submission and invalid email', async () => {
  const res = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: '',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Short',
    }),
  });
  const data = await res.json();

  assert.equal(res.status, 400);
  assert.equal(data.success, false);
  assert.ok(data.errors.fullName);
  assert.ok(data.errors.email);
  assert.ok(data.errors.subject);
  assert.ok(data.errors.message);
});

test('POST /api/contact saves valid message in MongoDB', async () => {
  const payload = {
    fullName: 'Ananya Sharma',
    email: 'ananya.sharma@example.com',
    subject: 'Internship Collaboration',
    message: 'Hi Lavanya, we would love to discuss a full-stack internship opportunity.',
  };

  const res = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();

  assert.equal(res.status, 201);
  assert.equal(data.success, true);
  assert.ok(data.data.id);

  const stored = await Contact.findById(data.data.id).lean();
  assert.ok(stored, 'Contact document should exist in MongoDB');
  assert.equal(stored.fullName, payload.fullName);
  assert.equal(stored.email, payload.email);
  assert.equal(stored.subject, payload.subject);
  assert.equal(stored.message, payload.message);
  assert.equal(stored.status, 'new');
});
