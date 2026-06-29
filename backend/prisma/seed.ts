import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  const user = await prisma.user.create({
    data: {
      name: 'Demo User',
      email: 'demo@example.com',
      passwordHash,
      role: 'user',
      tasks: {
        create: [
          {
            title: 'Set up backend database',
            description:
              'Configure Prisma, SQLite, User model, and Task model.',
            priority: 'high',
            dueDate: new Date('2026-06-25'),
            completed: false,
          },
          {
            title: 'Build task CRUD API',
            description: 'Create REST endpoints for task management.',
            priority: 'medium',
            dueDate: new Date('2026-06-28'),
            completed: false,
          },
        ],
      },
    },
    include: {
      tasks: true,
    },
  });

  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@example.com',
      passwordHash,
      role: 'admin',
      tasks: {
        create: [
          {
            title: 'Review protected task routes',
            description:
              'Verify JWT authentication and admin-only delete behavior.',
            priority: 'high',
            dueDate: new Date('2026-07-01'),
            completed: false,
          },
        ],
      },
    },
    include: {
      tasks: true,
    },
  });

  console.log('Database seeded successfully.');
  console.log('Demo user:', user);
  console.log('Admin user:', admin);
  console.log('Demo login: demo@example.com / password123');
  console.log('Admin login: admin@example.com / password123');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
