import { PrismaClient } from '../generated/prisma';
import * as crypto from 'node:crypto';

const prisma = new PrismaClient();

function hashPassword(plain: string): string {
  return crypto.createHash('sha256').update(plain).digest('hex');
}

async function main() {
  const users = [
    { email: 'alice@example.com', password: 'password123' },
    { email: 'bob@example.com', password: 'password123' },
    { email: 'charlie@example.com', password: 'password123' },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: {
        email: u.email,
        passwordHash: hashPassword(u.password),
      },
    });
  }

  const count = await prisma.user.count();
  console.log(`Seeded users count: ${count}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
