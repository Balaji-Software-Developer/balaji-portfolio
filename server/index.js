// Balaji portfolio – Node.js + Express server
// • POST /api/contact   saves contact-form messages to data/messages.json
// • GET  /api/messages  lists saved messages (needs ADMIN_KEY, see README)
// • GET  /api/health    quick check that the server is running
// • In production it also serves the built React site from ../client/dist
import express from 'express';
import cors from 'cors';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 5000;
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'messages.json');
const CLIENT_DIST = path.join(__dirname, '..', 'client', 'dist');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50kb' }));

async function readMessages() {
  try {
    return JSON.parse(await readFile(DATA_FILE, 'utf8'));
  } catch {
    return [];
  }
}

async function saveMessages(list) {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(list, null, 2));
}

// Very small rate limit: 5 messages per IP per 10 minutes
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

app.get('/api/health', (_req, res) => res.json({ ok: true }));

app.post('/api/contact', async (req, res) => {
  const name = String(req.body?.name || '').trim();
  const email = String(req.body?.email || '').trim();
  const message = String(req.body?.message || '').trim();

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Name, email and message are all required.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
  }
  if (name.length > 100 || message.length > 5000) {
    return res.status(400).json({ ok: false, error: 'Message is too long.' });
  }
  if (tooMany(req.ip)) {
    return res.status(429).json({ ok: false, error: 'Too many messages. Try again in a few minutes.' });
  }

  const list = await readMessages();
  const entry = { id: Date.now().toString(36), name, email, message, receivedAt: new Date().toISOString() };
  list.push(entry);
  await saveMessages(list);
  console.log(`New message from ${name} <${email}>`);
  res.status(201).json({ ok: true, id: entry.id });
});

app.get('/api/messages', async (req, res) => {
  if (!ADMIN_KEY || req.query.key !== ADMIN_KEY) {
    return res.status(401).json({ ok: false, error: 'Set ADMIN_KEY and pass it as ?key=...' });
  }
  res.json(await readMessages());
});

// Serve the built React site (after `npm run build`)
if (existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get(/^\/(?!api\/).*/, (_req, res) => res.sendFile(path.join(CLIENT_DIST, 'index.html')));
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
