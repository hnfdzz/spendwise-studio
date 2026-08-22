import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  await prisma.transaction.deleteMany()
  await prisma.user.deleteMany()

  const hashedPassword = await bcrypt.hash('password123', 10)

  const user = await prisma.user.create({
    data: {
      name: 'Hanif Hafidz',
      email: 'hanif@spendwise.studio',
      password: hashedPassword,
      transactions: {
        create: [
          {
            description: 'Gaji Bulanan',
            amount: 15000000,
            type: 'INCOME',
            category: 'Gaji',
            date: new Date(),
          },
          {
            description: 'Belanja Makanan & Bulanan',
            amount: 450000,
            type: 'EXPENSE',
            category: 'Kebutuhan',
            date: new Date(),
          },
        ],
      },
    },
  })

  console.log('Database seeded successfully. User demo:', user.email)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })