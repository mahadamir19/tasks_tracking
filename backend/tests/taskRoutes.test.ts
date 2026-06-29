import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import bcrypt from 'bcrypt';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

let app: INestApplication;
let prisma: PrismaService;

let normalUserId: number;
let adminUserId: number;
let normalUserToken: string;
let adminUserToken: string;

async function loginAndGetToken(email: string, password = 'password123') {
  const response = await request(app.getHttpServer())
    .post('/api/auth/login')
    .send({
      email,
      password,
    });

  return response.body.data.accessToken as string;
}

beforeAll(async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'test_jwt_secret';
  process.env.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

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

  const passwordHash = await bcrypt.hash('password123', 10);

  const normalUser = await prisma.user.create({
    data: {
      name: 'Normal User',
      email: 'normal@example.com',
      passwordHash,
      role: 'user',
    },
  });

  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash,
      role: 'admin',
    },
  });

  normalUserId = normalUser.id;
  adminUserId = adminUser.id;

  normalUserToken = await loginAndGetToken('normal@example.com');
  adminUserToken = await loginAndGetToken('admin@example.com');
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

describe('Auth API', () => {
  it('registers a new user and returns a JWT token', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({
        name: 'Registered User',
        email: 'registered@example.com',
        password: 'password123',
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('User registered successfully.');
    expect(response.body.data.user.email).toBe('registered@example.com');
    expect(response.body.data.user.role).toBe('user');
    expect(response.body.data.accessToken).toBeDefined();
    expect(response.body.data.user.passwordHash).toBeUndefined();
  });

  it('logs in an existing user and returns a JWT token', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({
        email: 'normal@example.com',
        password: 'password123',
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('User logged in successfully.');
    expect(response.body.data.user.email).toBe('normal@example.com');
    expect(response.body.data.accessToken).toBeDefined();
    expect(response.body.data.user.passwordHash).toBeUndefined();
  });

  it('rejects login with an invalid password', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({
        email: 'normal@example.com',
        password: 'wrongpassword',
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid email or password.');
  });

  it('rejects duplicate registration email', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({
        name: 'Duplicate User',
        email: 'normal@example.com',
        password: 'password123',
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe(
      'A user with this email already exists.'
    );
  });
});

describe('Protected Task CRUD API', () => {
  it('rejects task requests without a JWT token', async () => {
    const response = await request(app.getHttpServer()).get('/api/tasks');

    expect(response.status).toBe(401);
  });

  it('creates a task for the authenticated user', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/tasks')
      .set('Authorization', `Bearer ${normalUserToken}`)
      .send({
        title: 'Create protected task',
        description: 'This task is created using JWT auth.',
        priority: 'high',
        dueDate: '2026-07-10',
      });

    expect(response.status).toBe(201);
    expect(response.body.message).toBe('Task created successfully.');
    expect(response.body.data.title).toBe('Create protected task');
    expect(response.body.data.priority).toBe('high');
    expect(response.body.data.completed).toBe(false);
    expect(response.body.data.userId).toBe(normalUserId);
  });

  it('returns only the authenticated normal user tasks', async () => {
    await prisma.task.create({
      data: {
        title: 'Normal user task',
        description: 'This belongs to the normal user.',
        priority: 'medium',
        dueDate: new Date('2026-07-11'),
        userId: normalUserId,
      },
    });

    await prisma.task.create({
      data: {
        title: 'Admin user task',
        description: 'This belongs to the admin user.',
        priority: 'high',
        dueDate: new Date('2026-07-12'),
        userId: adminUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .get('/api/tasks')
      .set('Authorization', `Bearer ${normalUserToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].title).toBe('Normal user task');
    expect(response.body.data[0].userId).toBe(normalUserId);
  });

  it('allows admin users to view all tasks', async () => {
    await prisma.task.create({
      data: {
        title: 'Normal user task',
        description: 'This belongs to the normal user.',
        priority: 'medium',
        dueDate: new Date('2026-07-11'),
        userId: normalUserId,
      },
    });

    await prisma.task.create({
      data: {
        title: 'Admin user task',
        description: 'This belongs to the admin user.',
        priority: 'high',
        dueDate: new Date('2026-07-12'),
        userId: adminUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .get('/api/tasks')
      .set('Authorization', `Bearer ${adminUserToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
  });

  it('returns a single owned task by id', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Owned task',
        description: 'Normal user owns this task.',
        priority: 'low',
        dueDate: new Date('2026-07-13'),
        userId: normalUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .get(`/api/tasks/${task.id}`)
      .set('Authorization', `Bearer ${normalUserToken}`);

    expect(response.status).toBe(200);
    expect(response.body.data.id).toBe(task.id);
    expect(response.body.data.title).toBe('Owned task');
  });

  it('blocks a normal user from viewing another user task', async () => {
    const adminTask = await prisma.task.create({
      data: {
        title: 'Private admin task',
        description: 'Normal user should not access this.',
        priority: 'high',
        dueDate: new Date('2026-07-14'),
        userId: adminUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .get(`/api/tasks/${adminTask.id}`)
      .set('Authorization', `Bearer ${normalUserToken}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toBe(
      'You do not have permission to access this task.'
    );
  });

  it('updates an owned task', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Task to update',
        description: 'This task will be updated.',
        priority: 'low',
        dueDate: new Date('2026-07-15'),
        completed: false,
        userId: normalUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .put(`/api/tasks/${task.id}`)
      .set('Authorization', `Bearer ${normalUserToken}`)
      .send({
        completed: true,
        priority: 'high',
      });

    expect(response.status).toBe(200);
    expect(response.body.message).toBe('Task updated successfully.');
    expect(response.body.data.completed).toBe(true);
    expect(response.body.data.priority).toBe('high');
  });

  it('blocks a normal user from updating another user task', async () => {
    const adminTask = await prisma.task.create({
      data: {
        title: 'Admin task to update',
        description: 'Normal user should not update this.',
        priority: 'medium',
        dueDate: new Date('2026-07-16'),
        userId: adminUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .put(`/api/tasks/${adminTask.id}`)
      .set('Authorization', `Bearer ${normalUserToken}`)
      .send({
        completed: true,
      });

    expect(response.status).toBe(403);
    expect(response.body.message).toBe(
      'You do not have permission to update this task.'
    );
  });

  it('blocks a normal user from deleting a task', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Task normal user cannot delete',
        description: 'Only admin should be able to delete.',
        priority: 'medium',
        dueDate: new Date('2026-07-17'),
        userId: normalUserId,
      },
    });

    const response = await request(app.getHttpServer())
      .delete(`/api/tasks/${task.id}`)
      .set('Authorization', `Bearer ${normalUserToken}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toBe(
      'You do not have permission to perform this action.'
    );
  });

  it('allows an admin user to delete a task', async () => {
    const task = await prisma.task.create({
      data: {
        title: 'Task admin can delete',
        description: 'Admin should be able to delete this.',
        priority: 'medium',
        dueDate: new Date('2026-07-18'),
        userId: normalUserId,
      },
    });

    const deleteResponse = await request(app.getHttpServer())
      .delete(`/api/tasks/${task.id}`)
      .set('Authorization', `Bearer ${adminUserToken}`);

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.message).toBe('Task deleted successfully.');

    const taskInDb = await prisma.task.findUnique({
      where: {
        id: task.id,
      },
    });

    expect(taskInDb).toBeNull();
  });

  it('returns 400 for invalid task creation data', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/tasks')
      .set('Authorization', `Bearer ${normalUserToken}`)
      .send({
        title: 'Hi',
        description: 'Invalid because title is too short.',
        priority: 'high',
        dueDate: '2026-07-19',
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Invalid task data.');
    expect(response.body.errors.title).toBeDefined();
  });

  it('returns 400 for an invalid task id', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/tasks/abc')
      .set('Authorization', `Bearer ${normalUserToken}`);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Task ID must be a positive number.');
  });

  it('returns 404 for a missing task', async () => {
    const response = await request(app.getHttpServer())
      .get('/api/tasks/999999')
      .set('Authorization', `Bearer ${normalUserToken}`);

    expect(response.status).toBe(404);
    expect(response.body.message).toBe('Task not found.');
  });
});

describe('Happy path integration test', () => {
  it('runs the full auth + CRUD happy path end-to-end', async () => {
    const registerResponse = await request(app.getHttpServer())
      .post('/api/auth/register')
      .send({
        name: 'Integration User',
        email: 'integration@example.com',
        password: 'password123',
      });

    expect(registerResponse.status).toBe(201);
    expect(registerResponse.body.message).toBe(
      'User registered successfully.'
    );
    expect(registerResponse.body.data.user.email).toBe(
      'integration@example.com'
    );
    expect(registerResponse.body.data.accessToken).toBeDefined();

    const loginResponse = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({
        email: 'integration@example.com',
        password: 'password123',
      });

    expect(loginResponse.status).toBe(201);
    expect(loginResponse.body.message).toBe('User logged in successfully.');

    const userToken = loginResponse.body.data.accessToken as string;
    expect(userToken).toBeDefined();

    const createResponse = await request(app.getHttpServer())
      .post('/api/tasks')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        title: 'End-to-end integration task',
        description: 'This task is created during the integration test.',
        priority: 'high',
        dueDate: '2026-08-01',
      });

    expect(createResponse.status).toBe(201);
    expect(createResponse.body.message).toBe('Task created successfully.');
    expect(createResponse.body.data.title).toBe(
      'End-to-end integration task'
    );
    expect(createResponse.body.data.completed).toBe(false);

    const createdTaskId = createResponse.body.data.id as number;

    const listResponse = await request(app.getHttpServer())
      .get('/api/tasks')
      .set('Authorization', `Bearer ${userToken}`);

    expect(listResponse.status).toBe(200);
    expect(listResponse.body.data).toHaveLength(1);
    expect(listResponse.body.data[0].id).toBe(createdTaskId);

    const updateResponse = await request(app.getHttpServer())
      .put(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        completed: true,
        priority: 'medium',
      });

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.message).toBe('Task updated successfully.');
    expect(updateResponse.body.data.completed).toBe(true);
    expect(updateResponse.body.data.priority).toBe('medium');

    const singleTaskResponse = await request(app.getHttpServer())
      .get(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(singleTaskResponse.status).toBe(200);
    expect(singleTaskResponse.body.data.id).toBe(createdTaskId);
    expect(singleTaskResponse.body.data.completed).toBe(true);

    const deleteResponse = await request(app.getHttpServer())
      .delete(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${adminUserToken}`);

    expect(deleteResponse.status).toBe(200);
    expect(deleteResponse.body.message).toBe('Task deleted successfully.');

    const deletedTaskResponse = await request(app.getHttpServer())
      .get(`/api/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${adminUserToken}`);

    expect(deletedTaskResponse.status).toBe(404);
    expect(deletedTaskResponse.body.message).toBe('Task not found.');
  });
});