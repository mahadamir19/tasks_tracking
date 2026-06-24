import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

let app: INestApplication;
let prisma: PrismaService;
let testUserId: number;

beforeAll(async () => {
  const moduleRef = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

  app = moduleRef.createNestApplication();
  await app.init();

  prisma = app.get(PrismaService);
});

beforeEach(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      name: 'Test User',
      email: 'test@example.com',
    },
  });

  testUserId = user.id;
});

afterAll(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  await app.close();
});

describe('Health routes', () => {
  it('returns backend health status', async () => {
    const response = await request(app.getHttpServer()).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.service).toBe('week2-task-manager-backend');
  });

  it('returns database health status', async () => {
    const response = await request(app.getHttpServer()).get('/health/db');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.database).toBe('connected');
  });
});

describe('Task CRUD API', () => {
  it('returns an empty task list initially', async () => {
    const response = await request(app.getHttpServer()).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual([]);
  });

  it('creates a task', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/tasks')
      .send({
        title: 'Create backend tests',
        description: 'Write API tests using Vitest and Supertest.',
        priority: 'high',
        dueDate: '2026-06-30',
        userId: testUserId,
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Task created successfully.');
    expect(response.body.data.title).toBe('Create backend tests');
    expect(response.body.data.priority).toBe('high');
    expect(response.body.data.completed).toBe(false);
    expect(response.body.data.userId).toBe(testUserId);
  });

  it('returns all tasks', async () => {
    await prisma.task.create({
      data: {
        title: 'Existing task',
        description: 'Task already in database.',
        priority: 'medium',
        dueDate: new Date('2026-07-01'),
        userId: testUserId,
      },
    });

    const response = await request(app.getHttpServer()).get('/api/tasks');

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe('Existing task');
  });

  it('returns a single task by id', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Single task',
        description: 'Fetch this task by id.',
        priority: 'low',
        dueDate: new Date('2026-07-02'),
        userId: testUserId,
      },
    });

    const response = await request(app.getHttpServer()).get(
      `/api/tasks/${task.id}`
    );

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(task.id);
    expect(response.body.data.title).toBe('Single task');
  });

  it('updates a task', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Task to update',
        description: 'This task will be updated.',
        priority: 'low',
        dueDate: new Date('2026-07-03'),
        completed: false,
        userId: testUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .put(`/api/tasks/${task.id}`)
      .send({
        completed: true,
        priority: 'high',
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Task updated successfully.');
    expect(response.body.data.completed).toBe(true);
    expect(response.body.data.priority).toBe('high');
  });

  it('deletes a task', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Task to delete',
        description: 'This task will be deleted.',
        priority: 'medium',
        dueDate: new Date('2026-07-04'),
        userId: testUserId,
      },
    });

    const deleteResponse = await request(app.getHttpServer()).delete(
      `/api/tasks/${task.id}`
    );

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.message).toBe('Task deleted successfully.');

    const fetchResponse = await request(app.getHttpServer()).get(
      `/api/tasks/${task.id}`
    );

    expect(fetchResponse.status).toBe(404);
    expect(fetchResponse.body.message).toBe('Task not found.');
  });

  it('returns 400 for invalid task creation data', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/tasks')
      .send({
        title: 'Hi',
        description: 'Invalid because title is too short.',
        priority: 'high',
        dueDate: '2026-06-30',
        userId: testUserId,
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Invalid task data.');
    expect(response.body.errors.title).toBeDefined();
  });

  it('returns 400 for an invalid task id', async () => {
    const response = await request(app.getHttpServer()).get('/api/tasks/abc');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Task ID must be a positive number.');
  });

  it('returns 404 for a missing task', async () => {
    const response = await request(app.getHttpServer()).get(
      '/api/tasks/999999'
    );

    expect(response.status).toBe(404);
    expect(response.body.message).toBe('Task not found.');
  });
});
