const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = 'logitrixsolutions@gmail.com';
  const password = 'Admin@Logitrix786'; // You can change this later
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await prisma.user.upsert({
      where: { email },
      update: {
        password: hashedPassword,
        role: 'ADMIN',
      },
      create: {
        email,
        name: 'Madha Arif',
        password: hashedPassword,
        role: 'ADMIN',
      },
    });
    console.log('✅ Admin user created/updated successfully:', user.email);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

main();
