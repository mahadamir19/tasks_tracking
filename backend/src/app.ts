import cors from 'cors';
import express from 'express';
import prisma from './lib/prisma';
import taskRoutes from './routes/taskRoutes';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);

app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({
    message: 'Task Manager Backend API is running',
    health: '/health',
    databaseHealth: '/health/db',
    tasks: '/api/tasks',
  });
});

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'week2-task-manager-backend',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health/db', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.status(200).json({
      status: 'ok',
      database: 'connected',
    });
  } catch {
    res.status(500).json({
      status: 'error',
      database: 'not connected',
    });
  }
});

app.use('/api/tasks', taskRoutes);

app.use((_req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

export default app;
