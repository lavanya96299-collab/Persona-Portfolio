import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import contactRoutes from './routes/contactRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import { connectDatabase, getDatabaseStatus } from './config/db.js';
import { seedProjectsIfEmpty } from './data/projectSeed.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

dotenv.config();

export function createApp() {
  const app = express();

  const rawOrigins = process.env.CLIENT_URL || 'http://localhost:5173';
  const allowedOrigins = rawOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  if (process.env.NODE_ENV !== 'production') {
    for (const localOrigin of ['http://localhost:5173', 'http://127.0.0.1:5173']) {
      if (!allowedOrigins.includes(localOrigin)) {
        allowedOrigins.push(localOrigin);
      }
    }
  }

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        // Allow requests with no origin (e.g., server-to-server, curl, or same-origin)
        if (!origin || allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error(`CORS: Origin ${origin} is not allowed.`));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept'],
    })
  );

  app.use(express.json({ limit: '10kb' }));

  app.get('/api/health', (req, res) => {
    const dbStatus = getDatabaseStatus();
    const isConnected = dbStatus === 'connected';
    res.status(isConnected ? 200 : 503).json({
      success: isConnected,
      status: isConnected ? 'ok' : 'degraded',
      database: dbStatus,
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/contact', contactRoutes);
  app.use('/api/projects', projectRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();

async function startServer() {
  const PORT = process.env.PORT || 5000;
  const MONGO_URI = process.env.MONGO_URI;

  if (MONGO_URI) {
    try {
      const conn = await connectDatabase(MONGO_URI);
      console.log(`MongoDB connected: ${conn.connection.host}`);
      await seedProjectsIfEmpty();
    } catch (error) {
      console.error(`MongoDB connection failed: ${error.message}`);
    }
  } else {
    console.warn(
      'Warning: MONGO_URI is not set. Create backend/.env from .env.example to connect MongoDB.'
    );
  }

  app.listen(PORT, () => {
    console.log(`Backend API server running on http://localhost:${PORT}`);
  });
}

const isDirectExecution = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectExecution) {
  startServer();
}

export default app;
