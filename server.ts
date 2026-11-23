import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

interface InstagramMediaItem {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
}

let cachedFeed: { timestamp: number; posts: InstagramMediaItem[] } | null = null;
const CACHE_TTL_MS = 10 * 60 * 1000;

app.get('/api/instagram', async (_req, res) => {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;

  if (!token) {
    res.json({ configured: false, posts: [] });
    return;
  }

  if (cachedFeed && Date.now() - cachedFeed.timestamp < CACHE_TTL_MS) {
    res.json({ configured: true, posts: cachedFeed.posts });
    return;
  }

  try {
    const url = new URL('https://graph.instagram.com/me/media');
    url.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp');
    url.searchParams.set('limit', '8');
    url.searchParams.set('access_token', token);

    const response = await fetch(url.toString());
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Instagram Graph API error:', response.status, errorText);
      res.status(502).json({ configured: true, error: 'Impossibile recuperare i post da Instagram', posts: [] });
      return;
    }

    const data = (await response.json()) as { data?: InstagramMediaItem[] };
    const posts = Array.isArray(data.data) ? data.data : [];

    cachedFeed = { timestamp: Date.now(), posts };
    res.json({ configured: true, posts });
  } catch (err) {
    console.error('Instagram fetch error:', err);
    res.status(500).json({ configured: true, error: 'Errore di connessione con Instagram', posts: [] });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Olympia Gym DS server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
