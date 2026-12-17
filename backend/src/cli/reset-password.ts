import 'dotenv/config';
import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  let newPassword = process.argv[2];

  if (!newPassword) {
    const rl = createInterface({ input, output });
    try {
      newPassword = (await rl.question('Yangi admin parolini kiriting (kamida 8 belgi): ')).trim();
    } finally {
      rl.close();
    }
  }

  if (!newPassword || newPassword.length < 8) {
    console.error('Xato: parol kamida 8 ta belgidan iborat bo‘lishi kerak.');
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);

  await prisma.adminConfig.upsert({
    where: { id: 'singleton' },
    update: {
      passwordHash,
      mustChangePassword: false,
    },
    create: {
      id: 'singleton',
      passwordHash,
      mustChangePassword: false,
    },
  });

  console.log('Admin paroli muvaffaqiyatli yangilandi.');
}

main()
  .catch((err) => {
    console.error('Parolni tiklashda xatolik:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
