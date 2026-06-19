import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  const user = await prisma.user.create({
    data: {
      name: 'Demo User',
      email: 'demo@example.com',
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

  console.log('Database seeded successfully.');
  console.log(user);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
