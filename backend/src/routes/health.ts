import { Router } from 'express';
import { prisma } from '../lib/prisma';

export const healthRouter = Router();

healthRouter.get('/', async (_req, res) => {
  let database: 'up' | 'down' = 'up';
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err) {
    database = 'down';
    console.error('[db] health check failed:', err instanceof Error ? err.message : err);
  }
  res.json({ status: 'ok', database });
});
