import express from 'express';
import { healthRouter } from './routes/health';
import { authRouter } from './routes/auth';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(express.json());

  app.use('/api/health', healthRouter);
  app.use('/api/auth', authRouter);

  return app;
}
